"use client";

import { forwardRef, type MouseEvent, type TouchEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, Heart } from "lucide-react";
import { SCRAPBOOK_ELEVATIONS, SCRAPBOOK_MOTION } from "@/lib/tokens";
import type {
  PolaroidPlaceholderData,
  ScrapbookCoverContent,
} from "@/types/scrapbook";
import {
  PolaroidFrame,
  PressedFlower,
  SpiralBinding,
  TornPaperNote,
  WashiTape,
  WaxSeal,
} from "./decorations";

export interface ScrapbookCoverProps {
  content: ScrapbookCoverContent;
  onOpenBook?: () => void;
  onInspectPhoto?: (photo: PolaroidPlaceholderData) => void;
  isInteractive?: boolean;
  pageNumberLabel?: string;
}

export const ScrapbookCover = forwardRef<HTMLDivElement, ScrapbookCoverProps>(
  function ScrapbookCover(
    {
      content,
      onOpenBook,
      onInspectPhoto,
      isInteractive = true,
      pageNumberLabel = "01 / 10",
    },
    ref
  ) {
    const shouldReduceMotion = useReducedMotion();

    const stopFlipPropagation = (
      event: MouseEvent<HTMLButtonElement> | TouchEvent<HTMLButtonElement>
    ) => {
      event.stopPropagation();
    };

    return (
      <div ref={ref} data-density="hard" className="h-full w-full">
        <section
          aria-label={`Scrapbook cover for ${content.recipientName}`}
          className="@container/cover relative h-full w-full"
        >
          {/* Main hardcover front board */}
          <div
            style={
              content.backgroundImage
                ? { backgroundImage: `url(${content.backgroundImage})` }
                : undefined
            }
            className={`relative flex h-full w-full overflow-hidden rounded-l-md rounded-r-2xl border border-brown/25 bg-cream-light ${
              content.backgroundImage ? "bg-cover bg-center" : "linen-cover-weave"
            } paper-aged-edge book-elevation`}
          >
            {content.backgroundImage && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 bg-cream-light/30"
              />
            )}
            {/* Paper fiber overlay */}
            <div className="paper-grain pointer-events-none absolute inset-0 z-0" />

            {/* Left spiral binding */}
            <SpiralBinding variant="cover" coilCount={9} className="w-6 @[420px]/cover:w-8" />

            {/* Right outer brass-inspired corner accents */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 z-20 h-5 w-5 @[420px]/cover:h-7 @[420px]/cover:w-7 rounded-tr-2xl border-t-4 border-r-4 border-brown/30"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 z-20 h-5 w-5 @[420px]/cover:h-7 @[420px]/cover:w-7 rounded-br-2xl border-b-4 border-r-4 border-brown/30"
            />

            {/* Cover face interior */}
            <div className="relative z-10 flex flex-1 flex-col justify-between p-2 @[380px]/cover:p-4 @[450px]/cover:p-5">
              {/* Inner stitched keepsake border */}
              <div
                className={`relative flex flex-1 flex-col justify-between rounded-xl border border-dashed border-brown/30 ${
                  content.backgroundImage
                    ? "bg-cream/62 backdrop-blur-[1px]"
                    : "bg-cream/50"
                } p-2.5 @[380px]/cover:p-4 @[450px]/cover:p-6`}
              >
                {/* Top metadata strip */}
                <header className="flex flex-wrap items-center justify-between gap-1.5 border-b border-brown/15 pb-1.5 @[420px]/cover:pb-3.5">
                  <div className="flex items-center gap-2 @[420px]/cover:gap-3">
                    <WaxSeal
                      initial={content.recipientName.charAt(0)}
                      className="h-7 w-7 text-xs @[420px]/cover:h-11 @[420px]/cover:w-11 @[420px]/cover:text-lg"
                    />
                    <div>
                      <p className="font-body text-[8px] @[420px]/cover:text-[10px] font-medium uppercase tracking-[0.16em] text-brown-deep">
                        {content.editionStamp}
                      </p>
                      <p className="font-handwriting text-xs @[420px]/cover:text-lg leading-tight text-ink-soft">
                        {content.datePlaceholder}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full border border-rose/40 bg-blush/60 px-2 py-0.5 font-handwriting text-[11px] @[420px]/cover:text-base text-ink">
                    <Heart
                      className="h-2.5 w-2.5 @[420px]/cover:h-3.5 @[420px]/cover:w-3.5 fill-rose text-rose-deep"
                      aria-hidden="true"
                    />
                    Dedicated to {content.recipientName}
                  </span>
                </header>

                {/* Preserved 2-column scrapbook collage */}
                <div className="my-auto grid grid-cols-12 items-center gap-2 py-1 @[420px]/cover:gap-4 @[420px]/cover:py-3">
                  {/* Left: Title & torn dedication note */}
                  <div className="relative col-span-7 flex flex-col items-start">
                    <PressedFlower
                      variant="rose-sprig"
                      rotation={-14}
                      className="pointer-events-none absolute -top-3 -right-2 h-14 w-12 @[420px]/cover:-top-6 @[420px]/cover:-right-3 @[420px]/cover:h-24 @[420px]/cover:w-20 opacity-50"
                    />

                    <h1 className="relative z-10 font-display text-2xl @[380px]/cover:text-3xl @[450px]/cover:text-[2.35rem] leading-[1.06] tracking-tight text-ink">
                      {content.titlePrefix}{" "}
                      <span className="italic text-rose-deep underline decoration-blush decoration-4 underline-offset-4 @[420px]/cover:underline-offset-6">
                        {content.titleHighlight}
                      </span>
                    </h1>

                    <p className="relative z-10 mt-1 @[420px]/cover:mt-2 font-body text-[11px] @[380px]/cover:text-xs @[450px]/cover:text-sm leading-snug @[420px]/cover:leading-relaxed text-ink-soft">
                      {content.subtitle}
                    </p>

                    {/* Torn paper dedication note */}
                    <div className="relative z-10 mt-2.5 @[420px]/cover:mt-3.5 w-full">
                      <TornPaperNote
                        eyebrow={content.dedicationNote.eyebrow}
                        signature={content.dedicationNote.signature}
                        tone="cream"
                        ruled={false}
                        rotation={-1.1}
                        tapeTone="sage"
                        className="[&>div]:px-2.5 [&>div]:py-2 @[420px]/cover:[&>div]:px-4 @[420px]/cover:[&>div]:py-3 [&_p]:text-[11px] @[420px]/cover:[&_p]:text-sm"
                      >
                        <span className="block font-handwriting text-xs @[380px]/cover:text-sm @[450px]/cover:text-lg leading-tight @[420px]/cover:leading-snug text-ink">
                          {content.dedicationNote.body}
                        </span>
                      </TornPaperNote>
                    </div>
                  </div>

                  {/* Right: Taped Polaroid placeholder & pressed flower */}
                  <div className="relative col-span-5 flex justify-center">
                    <div className="relative w-full max-w-[124px] @[380px]/cover:max-w-[150px] @[450px]/cover:max-w-[180px]">
                      <PressedFlower
                        variant="cosmos"
                        rotation={-22}
                        className="absolute -bottom-4 -left-4 @[420px]/cover:-bottom-6 @[420px]/cover:-left-7 z-0 h-18 w-14 @[420px]/cover:h-28 @[420px]/cover:w-24 opacity-85"
                      />

                      <PolaroidFrame
                        imageSrc={content.coverPolaroid.imageSrc}
                        imageAlt={content.coverPolaroid.imageAlt}
                        placeholderLabel={content.coverPolaroid.placeholderLabel}
                        placeholderHint={content.coverPolaroid.placeholderHint}
                        caption={content.coverPolaroid.caption}
                        dateLabel={content.coverPolaroid.datePlaceholder}
                        rotation={content.coverPolaroid.rotation}
                        tapeTone={content.coverPolaroid.tapeTone}
                        onSelect={
                          isInteractive && onInspectPhoto
                            ? () => onInspectPhoto(content.coverPolaroid)
                            : undefined
                        }
                        className="relative z-10 p-1.5 pb-2 @[420px]/cover:p-2.5 @[420px]/cover:pb-3.5"
                      />

                      <WashiTape
                        tone="cream"
                        pattern="dots"
                        size="sm"
                        rotation={-26}
                        className="absolute -bottom-1.5 -right-2 z-20 w-10 h-3.5 @[420px]/cover:w-14 @[420px]/cover:h-4"
                      />
                    </div>
                  </div>
                </div>

                {/* Primary CTA button & cover page stamp */}
                <footer className="relative z-10 flex flex-wrap items-end justify-between gap-2 border-t border-brown/12 pt-2 @[420px]/cover:pt-3.5">
                  <div className="flex flex-col items-start gap-0.5 @[420px]/cover:gap-1">
                    <motion.button
                      type="button"
                      disabled={!isInteractive}
                      tabIndex={isInteractive ? 0 : -1}
                      onMouseDown={stopFlipPropagation}
                      onTouchStart={stopFlipPropagation}
                      onClick={onOpenBook}
                      whileHover={
                        isInteractive && !shouldReduceMotion
                          ? { y: -2, scale: 1.015 }
                          : undefined
                      }
                      whileTap={
                        isInteractive && !shouldReduceMotion
                          ? { y: 1, scale: 0.985 }
                          : undefined
                      }
                      transition={SCRAPBOOK_MOTION.gentleSpring}
                      style={{ boxShadow: SCRAPBOOK_ELEVATIONS.cta }}
                      className="group relative inline-flex cursor-pointer items-center gap-2 @[420px]/cover:gap-2.5 rounded-xl border border-rose-hover/50 bg-rose-deep px-3.5 py-1.5 @[420px]/cover:px-5 @[420px]/cover:py-2.5 font-display text-xs @[380px]/cover:text-sm @[450px]/cover:text-base font-medium tracking-wide text-cream-light transition-colors duration-200 hover:bg-rose-hover active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-rose-deep focus-visible:ring-4 focus-visible:ring-blush/80 disabled:cursor-default"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-1 rounded-lg border border-dashed border-cream-light/45"
                      />
                      <BookOpen
                        className="pointer-events-none relative h-3.5 w-3.5 @[420px]/cover:h-4.5 @[420px]/cover:w-4.5 transition-transform duration-300 group-hover:-rotate-6 motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
                        aria-hidden="true"
                      />
                      <span className="pointer-events-none relative">
                        {content.ctaLabel}
                      </span>
                    </motion.button>

                    <p className="font-handwriting text-[11px] @[420px]/cover:text-base text-brown-deep">
                      {content.ctaHelperText}
                    </p>
                  </div>

                  <span className="font-handwriting text-xs @[420px]/cover:text-sm text-brown-deep">
                    {pageNumberLabel}
                  </span>
                </footer>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }
);
