import type { MouseEvent, TouchEvent } from "react";
import { Camera, Expand } from "lucide-react";
import type { WashiTone } from "@/lib/tokens";
import { WashiTape } from "./WashiTape";

export interface PolaroidFrameProps {
  imageSrc?: string;
  imageAlt: string;
  placeholderLabel?: string;
  placeholderHint?: string;
  caption: string;
  dateLabel?: string;
  rotation?: number;
  tapeTone?: WashiTone;
  showTape?: boolean;
  compact?: boolean;
  onSelect?: () => void;
  className?: string;
}

export function PolaroidFrame({
  imageSrc,
  imageAlt,
  placeholderLabel = "Photo Placeholder",
  placeholderHint,
  caption,
  dateLabel,
  rotation = -2,
  tapeTone = "blush",
  showTape = true,
  compact = false,
  onSelect,
  className = "",
}: PolaroidFrameProps) {
  const stopFlipPropagation = (
    event: MouseEvent<HTMLButtonElement> | TouchEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
  };

  const frameBody = (
    <>
      {showTape && (
        <WashiTape
          tone={tapeTone}
          pattern="stripes"
          size={compact ? "sm" : "md"}
          rotation={-4}
          className={`absolute left-1/2 -translate-x-1/2 z-10 ${
            compact
              ? "-top-2 h-3.5 w-11 @[420px]/page:h-4 @[420px]/page:w-14"
              : "-top-3"
          }`}
        />
      )}

      {/* Photo aperture */}
      <div
        className={`pointer-events-none relative w-full overflow-hidden bg-cream-aged border border-brown/15 flex flex-col items-center justify-center text-center shadow-[inset_0_1px_6px_rgba(81,64,57,0.08)] ${
          compact
            ? "aspect-[4/3.1] @[420px]/page:aspect-[4/3.8] px-2"
            : "aspect-[4/4.2] px-3"
        }`}
      >
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-cover object-[50%_28%]"
          />
        ) : (
          <>
            {/* Inner dashed placeholder frame & vintage corner photo mounts */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 border border-dashed border-brown/25"
            />
            <span
              aria-hidden="true"
              className="absolute top-2 left-2 h-2.5 w-2.5 border-t-2 border-l-2 border-brown/40"
            />
            <span
              aria-hidden="true"
              className="absolute top-2 right-2 h-2.5 w-2.5 border-t-2 border-r-2 border-brown/40"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-2 h-2.5 w-2.5 border-b-2 border-l-2 border-brown/40"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2 right-2 h-2.5 w-2.5 border-b-2 border-r-2 border-brown/40"
            />

            <div
              className={`flex items-center justify-center rounded-full border border-rose/45 bg-blush/55 text-brown-deep ${
                compact
                  ? "mb-1 h-6 w-6 @[420px]/page:h-8 @[420px]/page:w-8"
                  : "mb-1.5 h-7 w-7 @[420px]/cover:h-9 @[420px]/cover:w-9"
              }`}
            >
              <Camera
                className={
                  compact
                    ? "h-3 w-3 @[420px]/page:h-3.5 @[420px]/page:w-3.5"
                    : "h-3.5 w-3.5 @[420px]/cover:h-4 @[420px]/cover:w-4"
                }
                aria-hidden="true"
              />
            </div>
            <p
              className={`font-handwriting leading-tight text-ink ${
                compact
                  ? "text-xs @[420px]/page:text-sm"
                  : "text-sm @[420px]/cover:text-lg"
              }`}
            >
              {placeholderLabel}
            </p>
            {placeholderHint && !compact && (
              <p className="mt-1 hidden @[420px]/cover:block @[420px]/page:block max-w-[18ch] font-body text-[10px] italic leading-tight text-ink-soft">
                {placeholderHint}
              </p>
            )}
          </>
        )}

        {onSelect && (
          <span
            aria-hidden="true"
            className="absolute bottom-1.5 right-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-cream-light/85 text-brown-deep opacity-0 shadow-xs transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <Expand className="h-2.5 w-2.5" />
          </span>
        )}
      </div>

      {/* Handwritten Polaroid margin */}
      <figcaption
        className={`pointer-events-none flex flex-wrap items-baseline justify-between gap-x-1.5 gap-y-0.5 px-0.5 text-left ${
          compact ? "mt-1.5" : "mt-2.5"
        }`}
      >
        <span
          className={`font-handwriting leading-none text-ink ${
            compact
              ? "text-xs @[420px]/page:text-sm"
              : "text-sm @[420px]/cover:text-base"
          }`}
        >
          {caption}
        </span>
        {dateLabel && (
          <span
            className={`font-handwriting text-brown-deep shrink-0 ${
              compact
                ? "text-[11px] @[420px]/page:text-xs"
                : "text-xs @[420px]/cover:text-sm"
            }`}
          >
            {dateLabel}
          </span>
        )}
      </figcaption>
    </>
  );

  if (onSelect) {
    return (
      <figure
        style={{ transform: `rotate(${rotation}deg)` }}
        className={`relative bg-cream-light border border-brown/20 paper-elevation transition-transform duration-300 motion-reduce:transition-none ${
          compact
            ? "p-1.5 pb-2 @[420px]/page:p-2 @[420px]/page:pb-3"
            : "p-3 pb-4 sm:p-3.5 sm:pb-5"
        } ${className}`}
      >
        <button
          type="button"
          onMouseDown={stopFlipPropagation}
          onTouchStart={stopFlipPropagation}
          onClick={onSelect}
          aria-label={`View larger photograph: ${caption}`}
          className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-deep"
        >
          {frameBody}
        </button>
      </figure>
    );
  }

  return (
    <figure
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`relative bg-cream-light border border-brown/20 paper-elevation transition-transform duration-300 motion-reduce:transition-none ${
        compact
          ? "p-1.5 pb-2 @[420px]/page:p-2 @[420px]/page:pb-3"
          : "p-3 pb-4 sm:p-3.5 sm:pb-5"
      } ${className}`}
    >
      {frameBody}
    </figure>
  );
}
