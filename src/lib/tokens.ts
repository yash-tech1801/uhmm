/**
 * Foundational design tokens for Vyakhya's Vintage Digital Scrapbook.
 * Mirrors the CSS custom properties defined in `src/app/globals.css` so
 * Framer Motion animations and TypeScript components share one source of truth.
 */

export const SCRAPBOOK_COLORS = {
  paperCream: "#F7EBDD",
  paperCreamLight: "#FBF4EB",
  paperCreamAged: "#EDE0CF",
  blushPink: "#EFCBD0",
  blushPinkSoft: "#F5DFE2",
  dustyRose: "#C9828C",
  dustyRoseDeep: "#9E535F",
  dustyRoseHover: "#86414C",
  warmBrown: "#9B6B55",
  warmBrownDeep: "#7A513E",
  warmBrownLight: "#BA8E7A",
  darkInk: "#514039",
  inkSoft: "#68554D",
  sageDried: "#9BA38F",
  goldFoil: "#C69F68",
} as const;

export const SCRAPBOOK_TYPOGRAPHY = {
  display: "var(--font-playfair), Georgia, serif",
  handwriting: "var(--font-caveat), cursive",
  body: "var(--font-lora), Georgia, serif",
} as const;

export const SCRAPBOOK_ELEVATIONS = {
  book: "0 28px 54px -16px rgba(81, 64, 57, 0.24), 0 10px 22px -8px rgba(81, 64, 57, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.6)",
  paper: "0 3px 6px rgba(81, 64, 57, 0.08), 0 12px 24px -8px rgba(81, 64, 57, 0.14)",
  cta: "0 6px 18px -4px rgba(134, 65, 76, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.28)",
} as const;

export const SCRAPBOOK_MOTION = {
  gentleSpring: {
    type: "spring" as const,
    stiffness: 230,
    damping: 26,
    mass: 0.9,
  },
  paperSettle: {
    duration: 0.65,
    ease: [0.22, 1, 0.36, 1] as const,
  },
  coverLift: {
    duration: 0.92,
    ease: [0.32, 0.72, 0, 1] as const,
  },
} as const;

export type WashiTone = "blush" | "rose" | "cream" | "brown" | "sage";

export const WASHI_TONE_STYLES: Record<
  WashiTone,
  { bg: string; stripe: string; border: string }
> = {
  blush: {
    bg: "rgba(239, 203, 208, 0.8)",
    stripe: "rgba(201, 130, 140, 0.24)",
    border: "rgba(201, 130, 140, 0.32)",
  },
  rose: {
    bg: "rgba(201, 130, 140, 0.7)",
    stripe: "rgba(247, 235, 221, 0.26)",
    border: "rgba(155, 107, 85, 0.26)",
  },
  cream: {
    bg: "rgba(247, 235, 221, 0.86)",
    stripe: "rgba(155, 107, 85, 0.15)",
    border: "rgba(155, 107, 85, 0.24)",
  },
  brown: {
    bg: "rgba(155, 107, 85, 0.54)",
    stripe: "rgba(247, 235, 221, 0.24)",
    border: "rgba(81, 64, 57, 0.22)",
  },
  sage: {
    bg: "rgba(155, 163, 143, 0.58)",
    stripe: "rgba(247, 235, 221, 0.26)",
    border: "rgba(81, 64, 57, 0.18)",
  },
};
