"use client";

import { useState, type MouseEvent, type TouchEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Mail, MailOpen } from "lucide-react";
import { SCRAPBOOK_MOTION } from "@/lib/tokens";
import { WaxSeal } from "./WaxSeal";

export interface PaperEnvelopeProps {
  mode?: "mini-decor" | "mini-birthday" | "interactive";
  toLabel?: string;
  sealInitial?: string;
  greeting?: string;
  letterBody?: string;
  paragraphs?: readonly string[];
  closing?: string;
  openPrompt?: string;
  closePrompt?: string;
  className?: string;
}

function MiniBirthdayCakeSvg() {
  return (
    <svg
      viewBox="0 0 88 86"
      fill="none"
      aria-hidden="true"
      className="h-16 w-16 @[420px]/page:h-18 @[420px]/page:w-18 drop-shadow-[0_6px_10px_rgba(81,64,57,0.22)]"
    >
      {/* Celebratory sparkles */}
      <circle cx="14" cy="24" r="2.2" fill="#C9828C" />
      <circle cx="74" cy="22" r="2.2" fill="#C69F68" />
      <path
        d="M19 11 L20.5 14.5 L24 16 L20.5 17.5 L19 21 L17.5 17.5 L14 16 L17.5 14.5 Z"
        fill="#EFCBD0"
        stroke="#9E535F"
        strokeWidth="0.7"
      />
      <path
        d="M69 9 L70.2 12 L73.2 13.2 L70.2 14.4 L69 17.4 L67.8 14.4 L64.8 13.2 L67.8 12 Z"
        fill="#FBF4EB"
        stroke="#C69F68"
        strokeWidth="0.7"
      />

      {/* Candle */}
      <rect
        x="41"
        y="17"
        width="6"
        height="15"
        rx="2"
        fill="#FBF4EB"
        stroke="#9B6B55"
        strokeWidth="1.2"
      />
      <path d="M41.5 22 L46.5 20 M41.5 27 L46.5 25" stroke="#C9828C" strokeWidth="1.2" />

      {/* Glowing flame */}
      <path
        d="M44 5 C47 9.5, 48 13, 44 16 C40 13, 41 9.5, 44 5 Z"
        fill="#F59E0B"
        stroke="#C69F68"
        strokeWidth="0.8"
      />
      <path d="M44 9 C45.4 11.4, 45.6 13.4, 44 14.8 C42.4 13.4, 42.6 11.4, 44 9 Z" fill="#FEF3C7" />

      {/* Top cake tier */}
      <rect
        x="24"
        y="32"
        width="40"
        height="18"
        rx="4"
        fill="#FBF4EB"
        stroke="#9B6B55"
        strokeWidth="1.4"
      />
      {/* Dusty-rose frosting drip */}
      <path
        d="M24 35 C24 32.8, 26 32, 28 32 L60 32 C62 32, 64 32.8, 64 35 L64 40 C61 42, 58 38, 55 41 C52 43, 49 38, 45 41 C41 43, 38 38, 34 41 C30 43, 27 38, 24 40 Z"
        fill="#EFCBD0"
        stroke="#C9828C"
        strokeWidth="1.1"
      />

      {/* Bottom cake tier */}
      <rect
        x="16"
        y="50"
        width="56"
        height="22"
        rx="5"
        fill="#F7EBDD"
        stroke="#9B6B55"
        strokeWidth="1.4"
      />
      <path
        d="M16 53 C16 51, 18 50, 20 50 L68 50 C70 50, 72 51, 72 53 L72 58 C68 61, 64 56, 60 59 C56 62, 52 57, 47 60 C42 62, 38 57, 33 60 C28 62, 24 57, 20 60 C18 60.5, 17 59.5, 16 58 Z"
        fill="#C9828C"
        fillOpacity="0.82"
        stroke="#9E535F"
        strokeWidth="1"
      />

      {/* Little frosting berries */}
      <circle cx="32" cy="31" r="2.3" fill="#9E535F" />
      <circle cx="56" cy="31" r="2.3" fill="#9E535F" />

      {/* Cake plate */}
      <rect
        x="11"
        y="71"
        width="66"
        height="5"
        rx="2.5"
        fill="#EDE0CF"
        stroke="#9B6B55"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/**
 * Vintage handmade envelope: serves as a small decorative accent, an interactive
 * birthday cake pop-out envelope on Page 2, or an interactive love letter on Page 7.
 */
export function PaperEnvelope({
  mode = "interactive",
  toLabel = "For Khushi",
  sealInitial = "K",
  greeting = "Dear Khushi,",
  letterBody,
  paragraphs,
  closing = "With love, Your Man",
  openPrompt = "Open Envelope",
  closePrompt = "Fold Letter Back",
  className = "",
}: PaperEnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const stopFlipPropagation = (
    event: MouseEvent<HTMLButtonElement> | TouchEvent<HTMLButtonElement>
  ) => {
    event.stopPropagation();
  };

  if (mode === "mini-decor") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none relative inline-flex h-16 w-24 items-end justify-center overflow-hidden rounded-md border border-brown/25 bg-blush-soft paper-elevation ${className}`}
      >
        <span className="absolute -top-8 left-1/2 h-14 w-14 -translate-x-1/2 rotate-45 border-r border-b border-brown/25 bg-blush" />
        <WaxSeal
          initial={sealInitial}
          className="relative z-10 mb-3 h-6 w-6 text-[11px]"
        />
        <span className="absolute bottom-1 font-handwriting text-[10px] text-brown-deep">
          {toLabel}
        </span>
      </div>
    );
  }

  if (mode === "mini-birthday") {
    return (
      <div className={`relative inline-flex flex-col items-center ${className}`}>
        {/* Open flap triangle sitting behind the emerging cake */}
        {isOpen && (
          <span
            aria-hidden="true"
            style={{ clipPath: "polygon(0 100%, 50% 0%, 100% 100%)" }}
            className="pointer-events-none absolute -top-7 left-1/2 z-0 h-7 w-24 -translate-x-1/2 border-b border-brown/20 bg-blush"
          />
        )}

        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="birthday-cake-pop"
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: -44 }
                  : { opacity: 0, y: 12, scale: 0.45 }
              }
              animate={{ opacity: 1, y: -44, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.5 }
              }
              transition={SCRAPBOOK_MOTION.gentleSpring}
              className="pointer-events-none absolute -top-2 z-10 flex flex-col items-center"
            >
              <MiniBirthdayCakeSvg />
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onMouseDown={stopFlipPropagation}
          onTouchStart={stopFlipPropagation}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={
            isOpen
              ? "Close birthday surprise envelope"
              : "Open birthday surprise envelope"
          }
          title="Click to open"
          className="group relative z-20 inline-flex h-16 w-24 cursor-pointer items-end justify-center overflow-hidden rounded-md border border-brown/30 bg-blush-soft paper-elevation transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep motion-reduce:transition-none"
        >
          {/* Closed envelope front flap */}
          {!isOpen && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 left-1/2 z-10 h-14 w-14 -translate-x-1/2 rotate-45 border-r border-b border-brown/25 bg-blush"
            />
          )}

          <WaxSeal
            initial={sealInitial}
            className={`pointer-events-none relative z-20 mb-3 h-6 w-6 text-[11px] transition-transform duration-300 ${
              isOpen ? "scale-90 opacity-85" : "group-hover:scale-105"
            }`}
          />
          <span className="pointer-events-none absolute bottom-1 z-20 font-handwriting text-[10px] text-brown-deep">
            {isOpen ? "12th Sep ♥" : toLabel}
          </span>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.span
              key="birthday-cake-caption"
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: -4, scale: 0.9 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -4, scale: 0.9 }
              }
              transition={SCRAPBOOK_MOTION.gentleSpring}
              className="pointer-events-none absolute -bottom-7 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-rose/40 bg-cream-light px-2.5 py-0.5 font-handwriting text-xs font-medium text-rose-deep shadow-xs"
            >
              Happy Birthday! 🎂
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    );
  }

  const lines =
    paragraphs && paragraphs.length > 0
      ? paragraphs
      : letterBody
        ? [letterBody]
        : [];

  return (
    <div className={`relative w-full ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        {!isOpen ? (
          <motion.button
            key="envelope-closed"
            type="button"
            aria-expanded={false}
            aria-label={`${openPrompt}: ${toLabel}`}
            onMouseDown={stopFlipPropagation}
            onTouchStart={stopFlipPropagation}
            onClick={() => setIsOpen(true)}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -10, scale: 0.97 }
            }
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            transition={SCRAPBOOK_MOTION.paperSettle}
            className="group relative mx-auto flex w-full max-w-sm cursor-pointer flex-col items-center justify-between overflow-hidden rounded-xl border border-brown/30 bg-blush-soft px-5 pt-14 pb-5 text-center paper-elevation focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-rose-deep focus-visible:ring-4 focus-visible:ring-blush/80"
          >
            {/* Animated envelope flap */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-40 w-40 -translate-x-1/2 rotate-45 border-r border-b border-brown/25 bg-blush shadow-xs transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none"
            />

            <WaxSeal
              initial={sealInitial}
              className="pointer-events-none relative z-10 -mt-3 h-11 w-11 text-base"
            />

            <div className="pointer-events-none relative z-10 mt-3">
              <p className="font-body text-[10px] uppercase tracking-[0.2em] text-brown-deep">
                Sealed Keepsake Letter
              </p>
              <p className="mt-1 font-handwriting text-2xl text-ink">
                {toLabel}
              </p>
            </div>

            <span className="pointer-events-none relative z-10 mt-4 inline-flex items-center gap-2 rounded-xl border border-rose-hover/45 bg-rose-deep px-4 py-2 font-display text-xs @[420px]/page:text-sm font-medium text-cream-light shadow-xs transition-colors group-hover:bg-rose-hover">
              <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{openPrompt}</span>
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="envelope-open"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 24, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.96 }
            }
            transition={SCRAPBOOK_MOTION.paperSettle}
            className="relative mx-auto w-full rounded-xl border border-brown/25 bg-cream-light ruled-paper p-3.5 @[420px]/page:p-5 paper-aged-edge paper-elevation"
          >
            <div className="paper-grain pointer-events-none absolute inset-0 rounded-xl" />

            <div className="relative z-10 flex flex-col gap-2">
              <motion.p
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, clipPath: "inset(0 100% 0 0)" }
                }
                animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-handwriting text-lg @[420px]/page:text-xl font-medium text-rose-deep"
              >
                {greeting}
              </motion.p>

              {lines.map((paragraph, idx) => (
                <motion.p
                  key={`${idx}-${paragraph.slice(0, 12)}`}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, clipPath: "inset(0 100% 0 0)" }
                  }
                  animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.65,
                    delay: shouldReduceMotion ? 0 : 0.18 + idx * 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-handwriting text-sm @[420px]/page:text-lg leading-[22px] @[420px]/page:leading-[26px] text-ink"
                >
                  {paragraph}
                </motion.p>
              ))}

              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.4,
                  delay: shouldReduceMotion ? 0 : 0.55,
                }}
                className="mt-1.5 flex flex-wrap items-center justify-between gap-2 border-t border-brown/15 pt-2"
              >
                <p className="font-handwriting text-base @[420px]/page:text-lg text-brown-deep">
                  {closing}
                </p>

                <button
                  type="button"
                  onMouseDown={stopFlipPropagation}
                  onTouchStart={stopFlipPropagation}
                  onClick={() => setIsOpen(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-brown/30 bg-cream px-3 py-1.5 font-body text-xs font-medium text-ink transition-colors hover:bg-blush/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
                >
                  <Mail
                    className="pointer-events-none h-3.5 w-3.5 text-brown-deep"
                    aria-hidden="true"
                  />
                  <span className="pointer-events-none">{closePrompt}</span>
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
