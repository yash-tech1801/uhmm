import type { ReactNode } from "react";
import type { WashiTone } from "@/lib/tokens";
import { WashiTape } from "./WashiTape";

export interface TornPaperNoteProps {
  eyebrow?: string;
  children: ReactNode;
  signature?: string;
  tone?: "cream" | "blush";
  ruled?: boolean;
  rotation?: number;
  tapeTone?: WashiTone;
  showTape?: boolean;
  className?: string;
}

export function TornPaperNote({
  eyebrow,
  children,
  signature,
  tone = "cream",
  ruled = true,
  rotation = -1.5,
  tapeTone = "cream",
  showTape = true,
  className = "",
}: TornPaperNoteProps) {
  const bgClass = tone === "blush" ? "bg-blush-soft" : "bg-cream-light";

  return (
    <div
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`relative paper-elevation ${className}`}
    >
      {showTape && (
        <WashiTape
          tone={tapeTone}
          pattern="dots"
          size="sm"
          rotation={3}
          className="absolute -top-2.5 right-6 z-10"
        />
      )}

      <div
        className={`relative torn-paper-slip ${bgClass} ${ruled ? "ruled-paper" : ""} px-4 py-4 sm:px-6 sm:py-5 border border-brown/15 paper-aged-edge`}
      >
        <div className="paper-grain pointer-events-none absolute inset-0" />
        <div className="relative z-10">
          {eyebrow && (
            <p className="font-handwriting text-base sm:text-lg font-medium text-rose-deep tracking-wide">
              {eyebrow}
            </p>
          )}
          <div className="mt-0.5 font-handwriting text-xl sm:text-2xl leading-[28px] text-ink">
            {children}
          </div>
          {signature && (
            <p className="mt-2 text-right font-handwriting text-lg sm:text-xl text-brown-deep">
              {signature}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
