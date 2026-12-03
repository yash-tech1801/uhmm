"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type {
  HiddenSurpriseData,
  PolaroidPlaceholderData,
  SoundtrackTrackPlaceholder,
} from "@/types/scrapbook";

export type AudioPlaybackStatus =
  | "idle"
  | "loading"
  | "playing"
  | "paused"
  | "embed-active"
  | "placeholder"
  | "error";

export type EmbedProvider = "spotify" | "youtube";

interface ScrapbookInteractiveContextValue {
  tracks: readonly SoundtrackTrackPlaceholder[];
  activeTrackIndex: number;
  activeTrack: SoundtrackTrackPlaceholder;
  status: AudioPlaybackStatus;
  statusMessage: string | null;
  isPlaying: boolean;
  isMuted: boolean;
  isAwaitingSoundUnlock: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  isEmbedOpen: boolean;
  embedProvider: EmbedProvider;
  selectTrack: (index: number, startPlayback?: boolean) => void;
  togglePlayPause: () => void;
  playNextTrack: () => void;
  playPrevTrack: () => void;
  toggleMute: () => void;
  unlockSound: () => void;
  setVolumeLevel: (nextVolume: number) => void;
  seekTo: (seconds: number) => void;
  setEmbedOpen: (open: boolean) => void;
  setEmbedProvider: (provider: EmbedProvider) => void;

  activeLightboxPhoto: PolaroidPlaceholderData | null;
  openLightbox: (photo: PolaroidPlaceholderData) => void;
  closeLightbox: () => void;

  activeSurprise: HiddenSurpriseData | null;
  openSurprise: (surprise: HiddenSurpriseData) => void;
  closeSurprise: () => void;

  hasActiveOverlay: boolean;
}

const ScrapbookInteractiveContext =
  createContext<ScrapbookInteractiveContextValue | null>(null);

export interface ScrapbookInteractiveProviderProps {
  tracks: readonly SoundtrackTrackPlaceholder[];
  children: ReactNode;
}

export function ScrapbookInteractiveProvider({
  tracks,
  children,
}: ScrapbookInteractiveProviderProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);

  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [status, setStatus] = useState<AudioPlaybackStatus>("idle");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isAwaitingSoundUnlock, setIsAwaitingSoundUnlock] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isEmbedOpen, setIsEmbedOpen] = useState(false);
  const [embedProvider, setEmbedProvider] = useState<EmbedProvider>("spotify");

  const [activeLightboxPhoto, setActiveLightboxPhoto] =
    useState<PolaroidPlaceholderData | null>(null);
  const [activeSurprise, setActiveSurprise] =
    useState<HiddenSurpriseData | null>(null);

  const activeTrack = tracks[activeTrackIndex] ?? tracks[0];
  const isPlaying = status === "playing" || status === "embed-active";

  // Synchronize volume and mute state on the single audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
    audio.muted = isMuted || isAwaitingSoundUnlock;
  }, [volume, isMuted, isAwaitingSoundUnlock]);

  const stopNativeAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
  }, []);

  const attemptNativeAudioPlay = useCallback(
    async (track: SoundtrackTrackPlaceholder) => {
      const audio = audioRef.current;
      if (!audio || !track.audioSrc) return;

      setIsEmbedOpen(false);
      setIsAwaitingSoundUnlock(false);
      audio.muted = isMuted;
      audio.volume = volume;
      setStatus("loading");
      setStatusMessage("Loading audio...");

      if (audio.getAttribute("src") !== track.audioSrc) {
        audio.src = track.audioSrc;
        audio.load();
      }

      try {
        await audio.play();
        setStatus("playing");
        setStatusMessage(null);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setStatus("error");
        setStatusMessage(
          "Audio file could not be loaded. Check the track source."
        );
      }
    },
    [isMuted, volume]
  );

  const unlockSound = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !activeTrack.audioSrc) return;

    userPausedRef.current = false;
    setIsAwaitingSoundUnlock(false);
    audio.muted = isMuted;
    audio.volume = volume;

    if (audio.paused) {
      if (audio.getAttribute("src") !== activeTrack.audioSrc) {
        audio.src = activeTrack.audioSrc;
        audio.load();
      }
      void audio.play().then(() => {
        setStatus("playing");
        setStatusMessage(null);
      }).catch(() => {
        // Ignore if another gesture is needed
      });
    } else {
      setStatus("playing");
      setStatusMessage(null);
    }
  }, [activeTrack.audioSrc, isMuted, volume]);

  // Start Cinnamon Girl automatically as soon as the webapp opens (Strict Mode safe).
  // If browser autoplay policy blocks unmuted sound on initial visit, start muted
  // playback right away and unmute seamlessly on the very first click/tap/keypress.
  useEffect(() => {
    const initialTrack = tracks[0];
    const audio = audioRef.current;
    if (!initialTrack?.audioSrc || !audio) return;

    let cancelled = false;
    let listenersAttached = false;

    const removeUnlockListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      window.removeEventListener("pointerdown", handleFirstGesture, {
        capture: true,
      });
      window.removeEventListener("touchstart", handleFirstGesture, {
        capture: true,
      });
      window.removeEventListener("click", handleFirstGesture, {
        capture: true,
      });
      window.removeEventListener("keydown", handleFirstGesture, {
        capture: true,
      });
    };

    const handleFirstGesture = () => {
      removeUnlockListeners();
      if (cancelled || userPausedRef.current) return;

      setIsAwaitingSoundUnlock(false);
      audio.muted = false;
      audio.volume = volume;

      if (audio.paused) {
        void audio
          .play()
          .then(() => {
            if (!cancelled) {
              setStatus("playing");
              setStatusMessage(null);
            }
          })
          .catch(() => {
            // Handled if playback still blocked
          });
      } else {
        setStatus("playing");
        setStatusMessage(null);
      }
    };

    const attachUnlockListeners = () => {
      if (listenersAttached || cancelled) return;
      listenersAttached = true;
      window.addEventListener("pointerdown", handleFirstGesture, {
        capture: true,
        passive: true,
      });
      window.addEventListener("touchstart", handleFirstGesture, {
        capture: true,
        passive: true,
      });
      window.addEventListener("click", handleFirstGesture, {
        capture: true,
        passive: true,
      });
      window.addEventListener("keydown", handleFirstGesture, {
        capture: true,
      });
    };

    const startOnOpen = async () => {
      if (audio.getAttribute("src") !== initialTrack.audioSrc) {
        audio.src = initialTrack.audioSrc!;
        audio.load();
      }
      audio.volume = volume;
      audio.muted = false;

      try {
        await audio.play();
        if (!cancelled) {
          setIsAwaitingSoundUnlock(false);
          setStatus("playing");
          setStatusMessage(null);
        }
      } catch (err) {
        if (cancelled) return;
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }

        const isNotAllowed =
          err instanceof DOMException && err.name === "NotAllowedError";
        if (isNotAllowed) {
          // Try muted autoplay so the soundtrack and vinyl run immediately,
          // then unmute automatically on the very first interaction anywhere.
          audio.muted = true;
          try {
            await audio.play();
            if (!cancelled) {
              setIsAwaitingSoundUnlock(true);
              setStatus("playing");
              setStatusMessage("Tap anywhere for sound");
              attachUnlockListeners();
            }
          } catch {
            if (!cancelled) {
              setIsAwaitingSoundUnlock(true);
              setStatus("paused");
              setStatusMessage("Tap anywhere to start music");
              attachUnlockListeners();
            }
          }
        } else {
          setStatus("error");
          setStatusMessage(
            "Audio file could not be loaded. Check the track source."
          );
        }
      }
    };

    void startOnOpen();

    return () => {
      cancelled = true;
      removeUnlockListeners();
    };
    // Intentionally run once on mount to kick off background soundtrack on app open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activateTrack = useCallback(
    (index: number, shouldStart: boolean) => {
      const safeIndex =
        ((index % tracks.length) + tracks.length) % tracks.length;
      const track = tracks[safeIndex];
      if (!track) return;

      stopNativeAudio();
      setActiveTrackIndex(safeIndex);
      setCurrentTime(0);
      setDuration(0);
      setIsAwaitingSoundUnlock(false);

      if (!shouldStart) {
        if (track.audioSrc) {
          setStatus("paused");
          setStatusMessage(null);
          setIsEmbedOpen(false);
        } else if (track.spotifyEmbedUrl || track.youtubeEmbedUrl) {
          setStatus("idle");
          setStatusMessage("Press Play to open official player");
          setIsEmbedOpen(false);
        } else {
          setStatus("placeholder");
          setStatusMessage("Placeholder track — add a licensed audio file later");
          setIsEmbedOpen(false);
        }
        return;
      }

      userPausedRef.current = false;

      if (track.audioSrc) {
        void attemptNativeAudioPlay(track);
      } else if (track.spotifyEmbedUrl || track.youtubeEmbedUrl) {
        setIsEmbedOpen(true);
        setStatus("embed-active");
        setStatusMessage("Official player open — press play inside embed");
      } else {
        setIsEmbedOpen(false);
        setStatus("placeholder");
        setStatusMessage(
          "Audio placeholder — supply a licensed file in src/data/scrapbook.ts"
        );
      }
    },
    [attemptNativeAudioPlay, stopNativeAudio, tracks]
  );

  const selectTrack = useCallback(
    (index: number, startPlayback = true) => {
      activateTrack(index, startPlayback);
    },
    [activateTrack]
  );

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;

    if (activeTrack.audioSrc && audio) {
      if (isAwaitingSoundUnlock) {
        unlockSound();
        return;
      }
      if (status === "playing") {
        userPausedRef.current = true;
        audio.pause();
        setStatus("paused");
        setStatusMessage(null);
      } else {
        userPausedRef.current = false;
        void attemptNativeAudioPlay(activeTrack);
      }
      return;
    }

    if (activeTrack.spotifyEmbedUrl || activeTrack.youtubeEmbedUrl) {
      if (isEmbedOpen) {
        userPausedRef.current = true;
        setIsEmbedOpen(false);
        setStatus("paused");
        setStatusMessage("Official player minimized");
      } else {
        userPausedRef.current = false;
        setIsEmbedOpen(true);
        setStatus("embed-active");
        setStatusMessage("Official player open — press play inside embed");
      }
      return;
    }

    setStatus("placeholder");
    setStatusMessage(
      "Audio placeholder — supply a licensed file in src/data/scrapbook.ts"
    );
  }, [
    activeTrack,
    attemptNativeAudioPlay,
    isAwaitingSoundUnlock,
    isEmbedOpen,
    status,
    unlockSound,
  ]);

  const playNextTrack = useCallback(() => {
    activateTrack(activeTrackIndex + 1, isPlaying);
  }, [activateTrack, activeTrackIndex, isPlaying]);

  const playPrevTrack = useCallback(() => {
    activateTrack(activeTrackIndex - 1, isPlaying);
  }, [activateTrack, activeTrackIndex, isPlaying]);

  const toggleMute = useCallback(() => {
    setIsAwaitingSoundUnlock(false);
    setIsMuted((prev) => !prev);
  }, []);

  const setVolumeLevel = useCallback((nextVolume: number) => {
    const clamped = Math.min(1, Math.max(0, nextVolume));
    setVolume(clamped);
    if (clamped > 0) {
      setIsMuted(false);
      setIsAwaitingSoundUnlock(false);
    }
  }, []);

  const seekTo = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) {
      return;
    }
    const clamped = Math.min(audio.duration, Math.max(0, seconds));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  }, []);

  const openLightbox = useCallback((photo: PolaroidPlaceholderData) => {
    setActiveSurprise(null);
    setActiveLightboxPhoto(photo);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveLightboxPhoto(null);
  }, []);

  const openSurprise = useCallback((surprise: HiddenSurpriseData) => {
    setActiveLightboxPhoto(null);
    setActiveSurprise(surprise);
  }, []);

  const closeSurprise = useCallback(() => {
    setActiveSurprise(null);
  }, []);

  const value: ScrapbookInteractiveContextValue = {
    tracks,
    activeTrackIndex,
    activeTrack,
    status,
    statusMessage,
    isPlaying,
    isMuted,
    isAwaitingSoundUnlock,
    volume,
    currentTime,
    duration,
    isEmbedOpen,
    embedProvider,
    selectTrack,
    togglePlayPause,
    playNextTrack,
    playPrevTrack,
    toggleMute,
    unlockSound,
    setVolumeLevel,
    seekTo,
    setEmbedOpen: (open) => {
      setIsEmbedOpen(open);
      if (
        !open &&
        (activeTrack.spotifyEmbedUrl || activeTrack.youtubeEmbedUrl) &&
        status === "embed-active"
      ) {
        setStatus("paused");
        setStatusMessage("Official player minimized");
      } else if (
        open &&
        (activeTrack.spotifyEmbedUrl || activeTrack.youtubeEmbedUrl)
      ) {
        setStatus("embed-active");
        setStatusMessage("Official player open — press play inside embed");
      }
    },
    setEmbedProvider,
    activeLightboxPhoto,
    openLightbox,
    closeLightbox,
    activeSurprise,
    openSurprise,
    closeSurprise,
    hasActiveOverlay: Boolean(activeLightboxPhoto || activeSurprise),
  };

  return (
    <ScrapbookInteractiveContext.Provider value={value}>
      {/* Single persistent HTMLAudioElement outside page-flip engine */}
      <audio
        ref={audioRef}
        preload="auto"
        onLoadStart={() => {
          if (activeTrack.audioSrc && status !== "playing") {
            setStatus("loading");
            setStatusMessage("Loading audio...");
          }
        }}
        onLoadedMetadata={(event) => {
          const media = event.currentTarget;
          if (Number.isFinite(media.duration)) {
            setDuration(media.duration);
          }
        }}
        onTimeUpdate={(event) => {
          setCurrentTime(event.currentTarget.currentTime);
        }}
        onEnded={() => {
          const nextIdx = (activeTrackIndex + 1) % tracks.length;
          const nextTrack = tracks[nextIdx];
          if (nextTrack?.audioSrc) {
            activateTrack(nextIdx, true);
          } else if (activeTrack.audioSrc && audioRef.current) {
            audioRef.current.currentTime = 0;
            void audioRef.current.play();
          } else {
            setStatus("paused");
            setCurrentTime(0);
          }
        }}
        onError={() => {
          if (activeTrack.audioSrc) {
            setStatus("error");
            setStatusMessage(
              "Audio file missing or unsupported. Check track URL."
            );
          }
        }}
      />
      {children}
    </ScrapbookInteractiveContext.Provider>
  );
}

export function useScrapbookInteractive() {
  const ctx = useContext(ScrapbookInteractiveContext);
  if (!ctx) {
    throw new Error(
      "useScrapbookInteractive must be used inside ScrapbookInteractiveProvider"
    );
  }
  return ctx;
}
