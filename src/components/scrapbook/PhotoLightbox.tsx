"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Camera, X } from "lucide-react";
import { SCRAPBOOK_MOTION } from "@/lib/tokens";
import { useScrapbookInteractive } from "./context/ScrapbookInteractiveContext";
import { WashiTape } from "./decorations";

/**
 * Full-size Polaroid photograph lightbox with outside-click & Escape closing.
 */
export function PhotoLightbox() {
  const { activeLightboxPhoto, closeLightbox } = useScrapbookInteractive();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!activeLightboxPhoto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () =>
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [activeLightboxPhoto, closeLightbox]);

  return (
    <AnimatePresence>
      {activeLightboxPhoto && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph preview: ${activeLightboxPhoto.caption}`}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.22 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-[2px]"
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.94, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            transition={SCRAPBOOK_MOTION.gentleSpring}
            className="relative w-full max-w-md rounded-sm border border-brown/25 bg-cream-light p-4 pb-6 sm:p-5 sm:pb-7 book-elevation"
          >
            <WashiTape
              tone={activeLightboxPhoto.tapeTone ?? "blush"}
              pattern="stripes"
              size="lg"
              rotation={-3}
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10"
            />

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photograph preview"
              className="absolute top-2.5 right-2.5 z-20 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-brown/25 bg-cream text-ink shadow-xs transition-colors hover:bg-blush/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative flex min-h-[260px] max-h-[60vh] w-full items-center justify-center overflow-hidden border border-brown/15 bg-cream-aged">
              {activeLightboxPhoto.imageSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeLightboxPhoto.imageSrc}
                  alt={activeLightboxPhoto.imageAlt}
                  className="max-h-[60vh] w-auto max-w-full object-contain"
                />
              ) : (
                <div className="relative flex aspect-[4/4.2] w-full flex-col items-center justify-center p-6 text-center">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 border border-dashed border-brown/30"
                  />
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-rose/45 bg-blush/60 text-brown-deep">
                    <Camera className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="font-handwriting text-2xl sm:text-3xl text-ink">
                    {activeLightboxPhoto.placeholderLabel}
                  </p>
                  <p className="mt-2 max-w-[26ch] font-body text-sm italic text-ink-soft">
                    {activeLightboxPhoto.placeholderHint}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 px-1">
              <p className="font-handwriting text-2xl sm:text-3xl text-ink">
                {activeLightboxPhoto.caption}
              </p>
              <p className="font-handwriting text-lg text-brown-deep">
                {activeLightboxPhoto.datePlaceholder}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
