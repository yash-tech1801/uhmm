"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { SCRAPBOOK_MOTION } from "@/lib/tokens";
import { useScrapbookInteractive } from "./context/ScrapbookInteractiveContext";
import { TornPaperNote } from "./decorations";

/**
 * Small torn-paper note popup revealed when clicking hidden scrapbook stickers.
 */
export function SurprisePopup() {
  const { activeSurprise, closeSurprise } = useScrapbookInteractive();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!activeSurprise) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeSurprise();
      }
    };

    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () =>
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [activeSurprise, closeSurprise]);

  return (
    <AnimatePresence>
      {activeSurprise && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeSurprise.label}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeSurprise();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[1px]"
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.92, rotate: -2 }
            }
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95 }
            }
            transition={SCRAPBOOK_MOTION.gentleSpring}
            className="relative w-full max-w-sm"
          >
            <button
              type="button"
              onClick={closeSurprise}
              aria-label="Close hidden note"
              className="absolute -top-3 -right-3 z-20 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-brown/25 bg-cream-light text-ink shadow-md transition-colors hover:bg-blush/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <TornPaperNote
              tone="blush"
              rotation={-1}
              tapeTone="cream"
              eyebrow={activeSurprise.label}
              signature={activeSurprise.signature}
            >
              <span className="flex items-start gap-2 font-handwriting text-xl leading-snug text-ink">
                <Sparkles
                  className="mt-1 h-4 w-4 shrink-0 text-rose-deep"
                  aria-hidden="true"
                />
                <span>{activeSurprise.message}</span>
              </span>
            </TornPaperNote>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
