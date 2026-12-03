"use client";

import { useReducedMotion } from "framer-motion";
import { Disc3 } from "lucide-react";
import { WashiTape } from "./WashiTape";

export interface VinylRecordProps {
  coverImageSrc?: string;
  coverImageAlt?: string;
  coverPlaceholderLabel?: string;
  recordLabel?: string;
  isSpinning?: boolean;
}

/**
 * Compact vintage vinyl record & album sleeve visual; spins gently while audio plays.
 */
export function VinylRecord({
  coverImageSrc,
  coverImageAlt = "Album cover art",
  coverPlaceholderLabel = "Album Art",
  recordLabel = "Vol. I",
  isSpinning = false,
}: VinylRecordProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative flex w-[112px] @[420px]/page:w-[138px] shrink-0 items-center justify-start py-0.5">
      {/* Vinyl disc peeking out to the right */}
      <div
        aria-hidden="true"
        className={`absolute right-0 flex h-[74px] w-[74px] @[420px]/page:h-[94px] @[420px]/page:w-[94px] items-center justify-center rounded-full border border-ink bg-ink shadow-[0_8px_16px_rgba(81,64,57,0.26)] ${
          isSpinning && !shouldReduceMotion
            ? "animate-[spin_8s_linear_infinite]"
            : ""
        }`}
      >
        <span className="absolute inset-1.5 rounded-full border border-cream/10" />
        <span className="absolute inset-3 @[420px]/page:inset-3.5 rounded-full border border-cream/12" />
        <span className="absolute inset-4.5 @[420px]/page:inset-5.5 rounded-full border border-cream/10" />

        <div className="relative flex h-7 w-7 @[420px]/page:h-9 @[420px]/page:w-9 flex-col items-center justify-center rounded-full border border-cream/40 bg-rose-deep text-center">
          <span className="font-handwriting text-[8px] @[420px]/page:text-[9px] leading-none text-cream-light">
            {recordLabel}
          </span>
          <span className="mt-0.5 h-1.5 w-1.5 rounded-full border border-brown-deep bg-cream-light" />
        </div>
      </div>

      {/* Square vintage album sleeve */}
      <div className="relative z-10 w-[76px] @[420px]/page:w-[96px] rounded-md border border-brown/25 bg-cream-light p-1.5 @[420px]/page:p-2 paper-elevation">
        <WashiTape
          tone="blush"
          pattern="stripes"
          size="sm"
          rotation={-5}
          className="absolute -top-2 left-1/2 -translate-x-1/2 h-3 w-10"
        />

        <div className="relative flex aspect-square flex-col items-center justify-center overflow-hidden border border-dashed border-brown/30 bg-blush/35 text-center">
          {coverImageSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={coverImageSrc}
              alt={coverImageAlt}
              className="h-full w-full object-cover object-[50%_28%]"
            />
          ) : (
            <div className="p-1">
              <Disc3
                className="mx-auto h-3.5 w-3.5 @[420px]/page:h-4.5 @[420px]/page:w-4.5 text-rose-deep"
                aria-hidden="true"
              />
              <p className="mt-0.5 font-handwriting text-[10px] @[420px]/page:text-xs leading-tight text-ink">
                {coverPlaceholderLabel}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
