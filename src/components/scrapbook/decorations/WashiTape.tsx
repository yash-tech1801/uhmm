import type { CSSProperties } from "react";
import { WASHI_TONE_STYLES, type WashiTone } from "@/lib/tokens";

export interface WashiTapeProps {
  tone?: WashiTone;
  pattern?: "solid" | "stripes" | "dots";
  rotation?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<WashiTapeProps["size"]>, string> = {
  sm: "w-16 h-5",
  md: "w-24 h-6",
  lg: "w-32 h-7",
};

export function WashiTape({
  tone = "blush",
  pattern = "stripes",
  rotation = -6,
  size = "md",
  className = "",
}: WashiTapeProps) {
  const palette = WASHI_TONE_STYLES[tone];

  const patternStyle: CSSProperties =
    pattern === "stripes"
      ? {
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 6px,
            ${palette.stripe} 6px,
            ${palette.stripe} 10px
          )`,
        }
      : pattern === "dots"
        ? {
            backgroundImage: `radial-gradient(${palette.stripe} 1.4px, transparent 1.4px)`,
            backgroundSize: "9px 9px",
          }
        : {};

  return (
    <span
      aria-hidden="true"
      style={{
        backgroundColor: palette.bg,
        borderTop: `1px solid ${palette.border}`,
        borderBottom: `1px solid ${palette.border}`,
        transform: `rotate(${rotation}deg)`,
        ...patternStyle,
      }}
      className={`pointer-events-none inline-block washi-torn-ends shadow-[0_2px_6px_rgba(81,64,57,0.12),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-[1px] ${SIZE_CLASSES[size]} ${className}`}
    />
  );
}
