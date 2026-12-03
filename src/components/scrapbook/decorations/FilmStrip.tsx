"use client";

import type { MouseEvent, TouchEvent } from "react";
import { Film, Star } from "lucide-react";
import type { FilmFramePlaceholder } from "@/types/scrapbook";

export interface FilmStripProps {
  frames: readonly FilmFramePlaceholder[];
  selectedFrameId?: string;
  onSelectFrame?: (frameId: string) => void;
}

const SPROCKET_COUNT = 10;

/**
 * Vintage 35mm cinematic film strip holding photo placeholder frames.
 */
export function FilmStrip({
  frames,
  selectedFrameId,
  onSelectFrame,
}: FilmStripProps) {
  const stopFlipPropagation = (
    event: MouseEvent<HTMLButtonElement> | TouchEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
  };

  return (
    <div className="relative rounded-md border border-ink/80 bg-ink px-2 py-2.5 shadow-[0_10px_22px_-8px_rgba(81,64,57,0.35)]">
      {/* Top film perforations */}
      <div
        aria-hidden="true"
        className="mb-2 flex items-center justify-between px-1"
      >
        {Array.from({ length: SPROCKET_COUNT }).map((_, index) => (
          <span
            key={`top-sprocket-${index}`}
            className="h-1.5 w-2.5 rounded-[2px] bg-cream-aged/85"
          />
        ))}
      </div>

      {/* Film frames */}
      <div className="grid grid-cols-3 gap-2">
        {frames.map((frame) => {
          const isSelected = frame.id === selectedFrameId;
          const isHighlighted = isSelected || frame.isHighlighted;

          return (
            <button
              key={frame.id}
              type="button"
              onMouseDown={stopFlipPropagation}
              onTouchStart={stopFlipPropagation}
              onClick={() => onSelectFrame?.(frame.id)}
              aria-pressed={isSelected}
              className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-[3px] border text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blush ${
                isHighlighted
                  ? "border-blush bg-cream-light ring-2 ring-rose/75"
                  : "border-brown-light/40 bg-cream-aged hover:border-blush/80"
              }`}
            >
              <div className="pointer-events-none relative flex aspect-[4/3.2] w-full flex-col items-center justify-center bg-cream/75 px-1.5 text-center">
                {frame.imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={frame.imageSrc}
                    alt={frame.imageAlt}
                    className="h-full w-full object-cover object-[50%_28%]"
                  />
                ) : (
                  <>
                    <Film className="h-3.5 w-3.5 @[420px]/page:h-4 @[420px]/page:w-4 text-brown-deep" />
                    <span className="mt-1 font-handwriting text-[11px] @[420px]/page:text-xs leading-tight text-ink">
                      {frame.frameLabel}
                    </span>
                  </>
                )}

                {frame.isHighlighted && (
                  <span className="absolute top-1 right-1 inline-flex items-center gap-0.5 rounded-full bg-rose-deep px-1.5 py-0.5 text-[8px] font-medium text-cream-light">
                    <Star className="h-2 w-2 fill-cream-light" />
                    Fav
                  </span>
                )}
              </div>

              <div className="pointer-events-none flex items-center justify-between bg-ink px-1.5 py-1 text-[9px] text-cream/90">
                <span className="truncate font-handwriting text-xs leading-none text-cream-light">
                  {frame.caption}
                </span>
                <span className="ml-1 shrink-0 font-mono text-[8px] text-blush">
                  {frame.frameCode}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom film perforations */}
      <div
        aria-hidden="true"
        className="mt-2 flex items-center justify-between px-1"
      >
        {Array.from({ length: SPROCKET_COUNT }).map((_, index) => (
          <span
            key={`bottom-sprocket-${index}`}
            className="h-1.5 w-2.5 rounded-[2px] bg-cream-aged/85"
          />
        ))}
      </div>
    </div>
  );
}
