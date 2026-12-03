import { Heart, Sparkles, Star } from "lucide-react";

export interface StickerAccentProps {
  variant?: "heart" | "star" | "sparkle";
  tone?: "blush" | "rose" | "gold" | "cream";
  rotation?: number;
  className?: string;
}

const TONE_MAP: Record<
  NonNullable<StickerAccentProps["tone"]>,
  { bg: string; icon: string }
> = {
  blush: { bg: "bg-blush/85", icon: "text-rose-deep fill-rose/65" },
  rose: { bg: "bg-rose-deep/90", icon: "text-cream-light fill-cream-light/85" },
  gold: { bg: "bg-cream-aged", icon: "text-brown-deep fill-gold/80" },
  cream: { bg: "bg-cream-light", icon: "text-rose-deep fill-blush" },
};

/**
 * Die-cut paper sticker with cream border and soft drop shadow.
 */
export function StickerAccent({
  variant = "heart",
  tone = "blush",
  rotation = -8,
  className = "",
}: StickerAccentProps) {
  const palette = TONE_MAP[tone];
  const Icon =
    variant === "star" ? Star : variant === "sparkle" ? Sparkles : Heart;

  return (
    <span
      aria-hidden="true"
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`pointer-events-none inline-flex items-center justify-center rounded-full border-2 border-cream-light p-1.5 shadow-[0_3px_8px_rgba(81,64,57,0.18)] ${palette.bg} ${className}`}
    >
      <Icon className={`h-3.5 w-3.5 ${palette.icon}`} />
    </span>
  );
}
