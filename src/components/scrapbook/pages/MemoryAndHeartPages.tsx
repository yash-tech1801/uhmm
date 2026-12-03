"use client";

import { useState, type MouseEvent, type TouchEvent } from "react";
import { Expand, Heart, Star } from "lucide-react";
import { useScrapbookInteractive } from "../context/ScrapbookInteractiveContext";
import type { ScrapbookInsidePageContent } from "@/types/scrapbook";
import {
  FilmStrip,
  HiddenSurpriseButton,
  PaperEnvelope,
  PressedFlower,
  StickerAccent,
  WashiTape,
} from "../decorations";

export function LittleThingsPageBody({
  page,
}: {
  page: ScrapbookInsidePageContent;
}) {
  const { openSurprise } = useScrapbookInteractive();

  return (
    <div className="relative flex flex-col gap-3">
      <PressedFlower
        variant="cosmos"
        rotation={16}
        className="pointer-events-none absolute -bottom-4 -right-2 z-0 h-22 w-18 @[420px]/page:h-28 @[420px]/page:w-24 opacity-60"
      />

      <div className="relative z-10 grid grid-cols-2 gap-2.5 @[420px]/page:gap-3.5">
        {page.items?.map((item, idx) => {
          const rotations = [-1.4, 1.2, 0.9, -1.2];
          const toneBg = idx % 2 === 0 ? "bg-cream" : "bg-blush-soft/80";
          const tapeTones = ["blush", "sage", "cream", "rose"] as const;

          return (
            <div
              key={item.id}
              style={{ transform: `rotate(${rotations[idx % rotations.length]}deg)` }}
              className={`relative rounded-md border border-brown/20 ${toneBg} p-2.5 pt-3.5 @[420px]/page:p-3.5 @[420px]/page:pt-4 paper-elevation`}
            >
              <WashiTape
                tone={tapeTones[idx % tapeTones.length]}
                pattern={idx % 2 === 0 ? "stripes" : "dots"}
                size="sm"
                rotation={idx % 2 === 0 ? -6 : 6}
                className="absolute -top-2 left-1/2 -translate-x-1/2 h-3.5 w-11"
              />

              <div className="flex items-center gap-1.5">
                <Heart
                  className="h-3 w-3 shrink-0 fill-rose text-rose-deep"
                  aria-hidden="true"
                />
                <p className="font-handwriting text-sm @[420px]/page:text-base font-semibold leading-none text-rose-deep">
                  {item.label}
                </p>
              </div>
              <p className="mt-1.5 font-body text-[10px] @[420px]/page:text-xs leading-snug text-ink-soft">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Cute heart sticker strip with subtle clickable hidden surprise */}
      <div className="relative z-10 flex items-center justify-center gap-3 pt-1">
        {page.surprise ? (
          <HiddenSurpriseButton
            variant="heart"
            tone="blush"
            rotation={-10}
            label={page.surprise.label}
            onReveal={() => openSurprise(page.surprise!)}
          />
        ) : (
          <StickerAccent variant="heart" tone="blush" rotation={-10} />
        )}
        <span className="rounded-full bg-cream-light/80 px-3 py-0.5 font-handwriting text-sm @[420px]/page:text-base text-brown-deep backdrop-blur-[1px]">
          Every tiny reason belongs in this chapter
        </span>
        <StickerAccent variant="star" tone="gold" rotation={12} />
      </div>
    </div>
  );
}

export function MomentsRelivePageBody({
  page,
}: {
  page: ScrapbookInsidePageContent;
}) {
  const { openLightbox } = useScrapbookInteractive();
  const frames = page.filmFrames ?? [];
  const defaultFrame =
    frames.find((frame) => frame.isHighlighted) ?? frames[0];
  const [selectedFrameId, setSelectedFrameId] = useState<string | undefined>(
    defaultFrame?.id
  );

  const activeFrame =
    frames.find((frame) => frame.id === selectedFrameId) ?? defaultFrame;

  const stopFlipPropagation = (
    event: MouseEvent<HTMLButtonElement> | TouchEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
  };

  return (
    <div className="flex flex-col gap-3 @[420px]/page:gap-4">
      <FilmStrip
        frames={frames}
        selectedFrameId={activeFrame?.id}
        onSelectFrame={setSelectedFrameId}
      />

      {activeFrame && (
        <div className="relative rounded-xl border border-dashed border-rose/45 bg-blush-soft/75 p-3 @[420px]/page:p-4 paper-elevation">
          <StickerAccent
            variant="star"
            tone="rose"
            rotation={8}
            className="absolute -top-3 right-3"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-deep px-2 py-0.5 font-body text-[9px] uppercase tracking-[0.12em] text-cream-light">
                <Star className="h-2.5 w-2.5 fill-cream-light" aria-hidden="true" />
                {activeFrame.isHighlighted
                  ? "Favourite Memory"
                  : `Frame ${activeFrame.frameCode}`}
              </span>
              <span className="font-handwriting text-sm text-brown-deep">
                {activeFrame.datePlaceholder}
              </span>
            </div>

            <button
              type="button"
              onMouseDown={stopFlipPropagation}
              onTouchStart={stopFlipPropagation}
              onClick={() =>
                openLightbox({
                  id: activeFrame.id,
                  imageSrc: activeFrame.imageSrc,
                  imageAlt: activeFrame.imageAlt,
                  placeholderLabel: activeFrame.frameLabel,
                  placeholderHint: activeFrame.memorySummary,
                  caption: activeFrame.caption,
                  datePlaceholder: activeFrame.datePlaceholder,
                  tapeTone: "rose",
                })
              }
              aria-label={`Expand film frame ${activeFrame.frameCode}`}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-brown/25 bg-cream px-2 py-0.5 font-body text-[10px] font-medium text-ink transition-colors hover:bg-blush/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
            >
              <Expand className="pointer-events-none h-2.5 w-2.5" aria-hidden="true" />
              <span className="pointer-events-none">Expand</span>
            </button>
          </div>
          <p className="mt-1.5 font-handwriting text-base @[420px]/page:text-lg leading-snug text-ink">
            {activeFrame.memorySummary}
          </p>
        </div>
      )}
    </div>
  );
}

export function LetterPageBody({
  page,
}: {
  page: ScrapbookInsidePageContent;
}) {
  const env = page.envelope;

  return (
    <div className="relative flex flex-1 flex-col items-center justify-center">
      <PressedFlower
        variant="rose-sprig"
        rotation={-12}
        className="pointer-events-none absolute -top-3 -left-2 z-0 h-22 w-18 @[420px]/page:h-26 @[420px]/page:w-22 opacity-50"
      />
      <PressedFlower
        variant="dried-leaf"
        rotation={18}
        className="pointer-events-none absolute -bottom-3 -right-2 z-0 h-22 w-18 @[420px]/page:h-26 @[420px]/page:w-22 opacity-50"
      />

      {env && (
        <PaperEnvelope
          mode="interactive"
          toLabel={env.toLabel}
          greeting={env.greeting}
          paragraphs={env.paragraphs}
          closing={env.closing}
          openPrompt={env.openPrompt}
          closePrompt={env.closePrompt}
          className="relative z-10"
        />
      )}
    </div>
  );
}
