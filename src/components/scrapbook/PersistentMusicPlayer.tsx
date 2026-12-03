"use client";

import { useReducedMotion } from "framer-motion";
import { Sparkles, VolumeX } from "lucide-react";
import { useScrapbookInteractive } from "./context/ScrapbookInteractiveContext";

function formatSeconds(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

/**
 * Persistent global song details pill mounted outside react-pageflip.
 * Displays the active track title, artist, featured badge, and live progress.
 */
export function PersistentMusicPlayer() {
  const {
    activeTrack,
    status,
    statusMessage,
    isPlaying,
    isAwaitingSoundUnlock,
    currentTime,
    duration,
    unlockSound,
  } = useScrapbookInteractive();

  const shouldReduceMotion = useReducedMotion();
  const hasNativeAudio = Boolean(activeTrack.audioSrc);

  return (
    <section
      aria-label="Now playing song details"
      className="relative z-30 mx-auto w-fit max-w-full"
    >
      <div
        onClick={isAwaitingSoundUnlock ? unlockSound : undefined}
        className={`rounded-2xl border border-brown/25 bg-cream-light/95 px-3.5 py-2 sm:px-5 sm:py-2.5 paper-elevation ${
          isAwaitingSoundUnlock ? "cursor-pointer hover:bg-blush-soft/90" : ""
        }`}
      >
        <div className="flex items-center gap-3">
          {/* Spinning mini vinyl */}
          <div
            aria-hidden="true"
            className={`relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-ink bg-ink shadow-xs ${
              isPlaying && !shouldReduceMotion
                ? "animate-[spin_7s_linear_infinite]"
                : ""
            }`}
          >
            <span className="absolute inset-1.5 rounded-full border border-cream/15" />
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-cream/50 bg-rose-deep">
              <span className="h-1 w-1 rounded-full bg-cream-light" />
            </span>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="truncate font-display text-xs sm:text-sm font-semibold text-ink">
                {activeTrack.title}
              </p>
              {activeTrack.isFeatured && (
                <span className="hidden sm:inline-flex shrink-0 items-center gap-1 rounded-full border border-rose/40 bg-blush/65 px-2 py-0.5 font-handwriting text-xs text-rose-deep">
                  <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                  {activeTrack.featuredBadge ?? "Featured"}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-ink-soft">
              <span className="truncate font-body">{activeTrack.artist}</span>
              <span aria-hidden="true" className="text-brown/45">
                •
              </span>
              <span className="inline-flex items-center gap-1 font-handwriting text-xs sm:text-sm text-brown-deep tabular-nums">
                {isAwaitingSoundUnlock && (
                  <VolumeX className="h-3 w-3 text-rose-deep" aria-hidden="true" />
                )}
                {status === "error" || status === "placeholder"
                  ? statusMessage
                  : isAwaitingSoundUnlock
                    ? statusMessage ?? "Tap anywhere for sound"
                    : hasNativeAudio && duration > 0
                      ? `${formatSeconds(currentTime)} / ${formatSeconds(duration)}`
                      : statusMessage ?? activeTrack.durationLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
