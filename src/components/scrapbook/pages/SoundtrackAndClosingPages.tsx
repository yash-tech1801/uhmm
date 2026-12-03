"use client";

import type { MouseEvent, TouchEvent } from "react";
import {
  ExternalLink,
  Music,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Star,
} from "lucide-react";
import { useScrapbookInteractive } from "../context/ScrapbookInteractiveContext";
import type { ScrapbookInsidePageContent } from "@/types/scrapbook";
import {
  HiddenSurpriseButton,
  PressedFlower,
  StickerAccent,
  TornPaperNote,
  VinylRecord,
  WashiTape,
  WaxSeal,
} from "../decorations";

export function PlaylistPageBody({
  page,
}: {
  page: ScrapbookInsidePageContent;
}) {
  const {
    tracks,
    activeTrackIndex,
    isPlaying,
    selectTrack,
    togglePlayPause,
  } = useScrapbookInteractive();

  const stopFlipPropagation = (
    event:
      | MouseEvent<HTMLButtonElement | HTMLAnchorElement>
      | TouchEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => {
    event.stopPropagation();
  };

  const playlistTracks = page.tracks ?? tracks;
  const featuredTrack = playlistTracks[0];

  return (
    <div className="relative flex min-w-0 w-full flex-col gap-2 @[420px]/page:gap-3">
      {/* Top featured spotlight: Compact spinning vinyl + Cinnamon Girl card */}
      {page.vinyl && (
        <div className="flex min-w-0 w-full items-center gap-2.5 @[420px]/page:gap-4 rounded-xl border border-rose/40 bg-blush-soft/65 p-2 @[420px]/page:p-3 paper-elevation">
          <VinylRecord
            coverImageSrc={page.vinyl.coverImageSrc}
            coverImageAlt="Portrait of Khushi"
            coverPlaceholderLabel={page.vinyl.coverPlaceholderLabel}
            recordLabel={page.vinyl.recordLabel}
            isSpinning={isPlaying}
          />

          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-deep px-2 py-0.5 font-handwriting text-[11px] @[420px]/page:text-xs leading-none text-cream-light">
              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
              {featuredTrack?.featuredBadge ?? "Featured"}
            </span>
            <p className="mt-1 font-display text-sm @[420px]/page:text-base font-semibold leading-tight text-ink">
              {page.vinyl.albumTitle}
            </p>
            <p className="font-handwriting text-xs @[420px]/page:text-sm leading-tight text-brown-deep">
              {page.vinyl.albumSubtitle}
            </p>

            {featuredTrack?.spotifyUrl && (
              <div className="mt-1.5 flex flex-wrap items-center gap-2.5 text-[10px] @[420px]/page:text-xs">
                <a
                  href={featuredTrack.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseDown={stopFlipPropagation}
                  onTouchStart={stopFlipPropagation}
                  className="inline-flex items-center gap-0.5 font-body text-rose-deep underline underline-offset-2 hover:text-rose-hover"
                >
                  <span className="pointer-events-none">Spotify</span>
                  <ExternalLink
                    className="pointer-events-none h-2.5 w-2.5"
                    aria-hidden="true"
                  />
                </a>
                {featuredTrack.youtubeUrl && (
                  <a
                    href={featuredTrack.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseDown={stopFlipPropagation}
                    onTouchStart={stopFlipPropagation}
                    className="inline-flex items-center gap-0.5 font-body text-brown-deep underline underline-offset-2 hover:text-ink"
                  >
                    <span className="pointer-events-none">YouTube</span>
                    <ExternalLink
                      className="pointer-events-none h-2.5 w-2.5"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Vintage playlist integrated with persistent global player */}
      <div className="relative min-w-0 w-full rounded-xl border border-brown/20 bg-cream-light p-2 @[420px]/page:p-3 paper-elevation">
        <div className="mb-1 flex items-center justify-between border-b border-brown/12 pb-1">
          <span className="font-display text-[11px] @[420px]/page:text-xs font-medium text-ink">
            Khushi&apos;s Keepsake Playlist
          </span>
          <Music className="h-3.5 w-3.5 text-rose-deep" aria-hidden="true" />
        </div>

        <ul className="flex flex-col gap-1 @[420px]/page:gap-1.5">
          {playlistTracks.map((track, idx) => {
            const isSelected = idx === activeTrackIndex;
            const isActivePlaying = isSelected && isPlaying;

            return (
              <li key={track.id}>
                <button
                  type="button"
                  onMouseDown={stopFlipPropagation}
                  onTouchStart={stopFlipPropagation}
                  onClick={() => {
                    if (isSelected) {
                      togglePlayPause();
                    } else {
                      selectTrack(idx, true);
                    }
                  }}
                  aria-pressed={isSelected}
                  aria-label={`${isActivePlaying ? "Pause" : "Select and play"} ${track.title} by ${track.artist}`}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-2 py-1 @[420px]/page:px-2.5 @[420px]/page:py-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep ${
                    track.isFeatured
                      ? isSelected
                        ? "border-rose-deep bg-blush/75 ring-1 ring-rose/40"
                        : "border-rose/50 bg-blush-soft/80 hover:bg-blush/65"
                      : isSelected
                        ? "border-rose-deep bg-blush/45"
                        : "border-dashed border-brown/25 bg-cream/85 hover:bg-blush/35"
                  }`}
                >
                  <div className="pointer-events-none flex min-w-0 items-center gap-1.5 @[420px]/page:gap-2">
                    <span
                      className={`inline-flex h-4.5 w-4.5 @[420px]/page:h-5 @[420px]/page:w-5 shrink-0 items-center justify-center rounded-full ${
                        isSelected
                          ? "bg-rose-deep text-cream-light"
                          : "border border-brown/25 bg-cream-light text-brown-deep"
                      }`}
                    >
                      {isActivePlaying ? (
                        <Pause className="h-2.5 w-2.5" aria-hidden="true" />
                      ) : (
                        <Play className="ml-0.5 h-2.5 w-2.5" aria-hidden="true" />
                      )}
                    </span>

                    <div className="flex min-w-0 items-baseline gap-1.5">
                      <span className="truncate font-display text-[11px] @[420px]/page:text-xs font-semibold text-ink">
                        {track.title}
                      </span>
                      <span className="truncate font-handwriting text-xs @[420px]/page:text-sm text-brown-deep">
                        — {track.artist}
                      </span>
                    </div>
                  </div>

                  <span className="pointer-events-none shrink-0 font-body text-[9px] @[420px]/page:text-[10px] text-ink-soft">
                    {track.durationLabel}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function FutureMemoriesPageBody({
  page,
}: {
  page: ScrapbookInsidePageContent;
}) {
  const { openSurprise } = useScrapbookInteractive();

  return (
    <div className="relative flex flex-col gap-2.5 @[420px]/page:gap-3.5">
      <PressedFlower
        variant="dried-leaf"
        rotation={-14}
        className="pointer-events-none absolute -top-4 -left-2 z-0 h-22 w-18 opacity-50"
      />
      <PressedFlower
        variant="cosmos"
        rotation={18}
        className="pointer-events-none absolute -bottom-4 -right-2 z-0 h-22 w-18 opacity-55"
      />

      {/* Dreams & promises cards */}
      <div className="relative z-10 flex flex-col gap-2">
        {page.items?.map((item, idx) => (
          <div
            key={item.id}
            style={{ transform: `rotate(${idx % 2 === 0 ? -0.6 : 0.6}deg)` }}
            className="relative flex items-center gap-2.5 rounded-lg border border-dashed border-brown/30 bg-cream-light px-3 py-2 @[420px]/page:py-2.5 paper-elevation"
          >
            <WashiTape
              tone={idx === 0 ? "sage" : idx === 1 ? "blush" : "rose"}
              pattern="dots"
              size="sm"
              rotation={idx % 2 === 0 ? -4 : 4}
              className="absolute -top-2 right-4 h-3 w-11"
            />
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blush/65 text-rose-deep">
              <Star className="h-3.5 w-3.5 fill-rose/45" aria-hidden="true" />
            </span>
            <div>
              <p className="font-handwriting text-sm @[420px]/page:text-base font-semibold leading-tight text-ink">
                {item.label}
              </p>
              <p className="font-body text-[10px] @[420px]/page:text-xs text-ink-soft">
                {item.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Central promise note with hidden surprise sparkle */}
      {page.noteBody && (
        <div className="relative z-10 mt-0.5">
          {page.surprise ? (
            <HiddenSurpriseButton
              variant="sparkle"
              tone="gold"
              rotation={-8}
              label={page.surprise.label}
              onReveal={() => openSurprise(page.surprise!)}
              className="absolute -top-2.5 left-3 z-20"
            />
          ) : (
            <StickerAccent
              variant="sparkle"
              tone="gold"
              rotation={-8}
              className="absolute -top-2.5 left-3 z-20"
            />
          )}
          <TornPaperNote
            tone="blush"
            rotation={0.6}
            showTape={false}
            className="[&>div]:px-3.5 [&>div]:py-2.5"
          >
            <span className="block text-center font-handwriting text-sm @[420px]/page:text-base leading-snug text-ink">
              {page.noteBody}
            </span>
          </TornPaperNote>
        </div>
      )}
    </div>
  );
}

export function FinalPageBody({
  page,
  onReturnHome,
}: {
  page: ScrapbookInsidePageContent;
  onReturnHome?: () => void;
}) {
  const stopFlipPropagation = (
    event: MouseEvent<HTMLButtonElement> | TouchEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
  };

  return (
    <div className="relative flex flex-1 flex-col items-center justify-center gap-3 @[420px]/page:gap-4 text-center">
      <PressedFlower
        variant="rose-sprig"
        rotation={-18}
        className="pointer-events-none absolute -top-2 -left-2 z-0 h-24 w-20 opacity-65"
      />
      <PressedFlower
        variant="cosmos"
        rotation={20}
        className="pointer-events-none absolute -bottom-2 -right-2 z-0 h-24 w-20 opacity-65"
      />

      <WaxSeal initial="K" className="relative z-10 h-11 w-11 text-lg" />

      <TornPaperNote
        tone="blush"
        rotation={-0.8}
        tapeTone="blush"
        signature={page.noteSignature}
        className="relative z-10 w-full max-w-sm text-left [&>div]:px-3.5 [&>div]:py-3 @[420px]/page:[&>div]:px-5 @[420px]/page:[&>div]:py-4"
      >
        <span className="block font-handwriting text-base @[420px]/page:text-xl leading-snug text-ink">
          {page.noteBody}
        </span>
      </TornPaperNote>

      <div className="relative z-10 flex items-center gap-1.5 rounded-full bg-cream-light/82 px-3 py-0.5 font-handwriting text-sm @[420px]/page:text-base text-brown-deep backdrop-blur-[1px]">
        <Sparkles className="h-3.5 w-3.5 text-rose-deep" aria-hidden="true" />
        <span>Volume I • 10 of 10 Pages</span>
      </div>

      {onReturnHome && (
        <button
          type="button"
          onMouseDown={stopFlipPropagation}
          onTouchStart={stopFlipPropagation}
          onClick={onReturnHome}
          className="relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-rose-hover/50 bg-rose-deep px-4 py-2 font-display text-xs @[420px]/page:text-sm font-medium text-cream-light shadow-sm transition-colors hover:bg-rose-hover active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep focus-visible:ring-4 focus-visible:ring-blush/80"
        >
          <RotateCcw
            className="pointer-events-none h-3.5 w-3.5"
            aria-hidden="true"
          />
          <span className="pointer-events-none">Back to Front Cover</span>
        </button>
      )}
    </div>
  );
}
