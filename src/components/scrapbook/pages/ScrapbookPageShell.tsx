import { forwardRef, type ReactNode } from "react";
import { SpiralBinding } from "../decorations";

export interface ScrapbookPageShellProps {
  pageNumber: number;
  eyebrow: string;
  title: string;
  subtitle?: string;
  footerTag?: string;
  isBackCover?: boolean;
  tone?: "cream" | "cream-light";
  backgroundImage?: string;
  children: ReactNode;
}

/**
 * Shared vintage page wrapper for Pages 2-10 inside HTMLFlipBook.
 * Keeps root div clean for react-pageflip's inline CSS positioning while
 * rendering realistic center-fold shadows, paper grain, and page numbering inside.
 */
export const ScrapbookPageShell = forwardRef<
  HTMLDivElement,
  ScrapbookPageShellProps
>(function ScrapbookPageShell(
  {
    pageNumber,
    eyebrow,
    title,
    subtitle,
    footerTag,
    isBackCover = false,
    tone = "cream-light",
    backgroundImage,
    children,
  },
  ref
) {
  const isEvenLeftPage = pageNumber % 2 === 0;
  const pageBg = tone === "cream" ? "bg-cream" : "bg-cream-light";

  // Center-fold depth shadow toward the spine
  const foldShadowClass = isEvenLeftPage
    ? "shadow-[inset_-18px_0_28px_rgba(81,64,57,0.09)]"
    : "shadow-[inset_18px_0_28px_rgba(81,64,57,0.09)]";

  const formattedPage = String(pageNumber).padStart(2, "0");

  return (
    <div
      ref={ref}
      data-density={isBackCover ? "hard" : "soft"}
      className="h-full w-full"
    >
      <article
        aria-label={`Page ${pageNumber}: ${title}`}
        style={
          backgroundImage
            ? { backgroundImage: `url(${backgroundImage})` }
            : undefined
        }
        className={`@container/page relative flex h-full w-full overflow-hidden border border-brown/20 ${pageBg} ${
          backgroundImage
            ? "bg-cover bg-center"
            : isBackCover
              ? "linen-cover-weave"
              : ""
        } ${
          isBackCover
            ? "rounded-l-2xl rounded-r-md"
            : isEvenLeftPage
              ? "rounded-l-xl rounded-r-sm"
              : "rounded-l-sm rounded-r-xl"
        } paper-aged-edge ${foldShadowClass}`}
      >
        {backgroundImage && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-cream-light/25"
          />
        )}
        <div className="paper-grain pointer-events-none absolute inset-0 z-0" />

        {/* Subtle spine crease line along the center fold */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 z-20 w-px bg-brown/15 ${
            isEvenLeftPage ? "right-0" : "left-0"
          }`}
        />

        {/* Back cover carries a matching left/outer spine binding accent */}
        {isBackCover && (
          <SpiralBinding
            variant="inside"
            coilCount={9}
            className="w-6 @[420px]/page:w-8"
          />
        )}

        <div className="relative z-10 flex min-w-0 flex-1 flex-col justify-between p-3 @[380px]/page:p-4 @[450px]/page:p-6">
          {/* Header */}
          <header
            className={`border-b border-brown/15 pb-2 @[420px]/page:pb-2.5 ${
              backgroundImage
                ? "rounded-lg bg-cream-light/74 px-2.5 py-1.5 backdrop-blur-[1.5px]"
                : ""
            }`}
          >
            <p className="font-body text-[9px] @[420px]/page:text-[11px] font-medium uppercase tracking-[0.18em] text-brown-deep">
              {eyebrow}
            </p>
            <h2 className="mt-0.5 font-display text-lg @[380px]/page:text-2xl @[450px]/page:text-[1.7rem] leading-tight text-ink">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 font-body text-[10px] @[420px]/page:text-[13px] leading-snug text-ink-soft">
                {subtitle}
              </p>
            )}
          </header>

          {/* Main page canvas */}
          <div className="relative my-1.5 @[420px]/page:my-2.5 flex flex-1 flex-col justify-center">
            {children}
          </div>

          {/* Vintage page number footer */}
          <footer
            className={`flex items-center justify-between border-t border-brown/12 pt-1.5 @[420px]/page:pt-2 font-handwriting text-xs @[420px]/page:text-base text-brown-deep ${
              backgroundImage
                ? "rounded-md bg-cream-light/74 px-2.5 py-1 backdrop-blur-[1px]"
                : ""
            }`}
          >
            <span>{footerTag ?? "Khushi's Keepsake"}</span>
            <span className="tabular-nums">{formattedPage} / 10</span>
          </footer>
        </div>
      </article>
    </div>
  );
});
