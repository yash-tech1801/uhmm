"use client";

import type { MouseEvent, TouchEvent } from "react";
import { Heart, Sparkles, Star } from "lucide-react";

export interface HiddenSurpriseButtonProps {
  variant?: "heart" | "star" | "sparkle";
  tone?: "blush" | "rose" | "gold" | "cream";
  rotation?: number;
  label: string;
  onReveal: () => void;
  className?: string;
}

const TONE_MAP: Record<
  NonNullable<HiddenSurpriseButtonProps["tone"]>,
  { bg: string; icon: string }
> = {
  blush: { bg: "bg-blush/90", icon: "text-rose-deep fill-rose/65" },
  rose: { bg: "bg-rose-deep", icon: "text-cream-light fill-cream-light/85" },
  gold: { bg: "bg-cream-aged", icon: "text-brown-deep fill-gold/80" },
  cream: { bg: "bg-cream-light", icon: "text-rose-deep fill-blush" },
};

/**
 * Subtle clickable scrapbook sticker revealing a hidden placeholder paper note.
 * Stops mousedown/touchstart propagation so it never triggers a page flip.
 */
export function HiddenSurpriseButton({
  variant = "heart",
  tone = "blush",
  rotation = -6,
  label,
  onReveal,
  className = "",
}: HiddenSurpriseButtonProps) {
  const palette = TONE_MAP[tone];
  const Icon =
    variant === "star" ? Star : variant === "sparkle" ? Sparkles : Heart;

  const stopFlipPropagation = (
    event: MouseEvent<HTMLButtonElement> | TouchEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
  };

  return (
    <button
      type="button"
      onMouseDown={stopFlipPropagation}
      onTouchStart={stopFlipPropagation}
      onClick={onReveal}
      aria-label={`Open ${label}`}
      title="Tap for a little hidden note"
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`group inline-flex cursor-pointer items-center justify-center rounded-full border-2 border-cream-light p-1.5 shadow-[0_3px_8px_rgba(81,64,57,0.2)] transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep motion-reduce:transition-none ${palette.bg} ${className}`}
    >
      <Icon
        className={`pointer-events-none h-3.5 w-3.5 ${palette.icon}`}
        aria-hidden="true"
      />
    </button>
  );
}
