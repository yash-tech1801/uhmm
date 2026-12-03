"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type {
  PageOrientationMode,
  ScrapbookCoverContent,
  ScrapbookInsidePageContent,
} from "@/types/scrapbook";
import { useScrapbookInteractive } from "./context/ScrapbookInteractiveContext";
import { ScrapbookCover } from "./ScrapbookCover";
import { ScrapbookInsidePage } from "./pages";

interface PageFlipInstance {
  flipNext: (corner?: "top" | "bottom") => void;
  flipPrev: (corner?: "top" | "bottom") => void;
  flip: (page: number, corner?: "top" | "bottom") => void;
  turnToNextPage: () => void;
  turnToPrevPage: () => void;
  turnToPage: (page: number) => void;
  getCurrentPageIndex: () => number;
  getPageCount: () => number;
  getOrientation?: () => PageOrientationMode;
}

interface PageFlipHandle {
  pageFlip: () => PageFlipInstance | undefined;
}

interface FlipNumericEvent {
  data: number;
}

interface FlipInitEvent {
  data: {
    page: number;
    mode: PageOrientationMode;
  };
}

interface FlipOrientationEvent {
  data: PageOrientationMode;
}

interface FlipStateEvent {
  data: "user_fold" | "fold_corner" | "flipping" | "read";
}

export interface ScrapbookBookEngineProps {
  coverContent: ScrapbookCoverContent;
  insidePages: readonly ScrapbookInsidePageContent[];
  totalPages: number;
}

const BASE_PAGE_WIDTH = 500;
const BASE_PAGE_HEIGHT = 660;

export function ScrapbookBookEngine({
  coverContent,
  insidePages,
  totalPages,
}: ScrapbookBookEngineProps) {
  const flipBookRef = useRef<PageFlipHandle | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { hasActiveOverlay, openLightbox } = useScrapbookInteractive();

  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [orientation, setOrientation] =
    useState<PageOrientationMode>("landscape");
  const [flipState, setFlipState] = useState<FlipStateEvent["data"]>("read");

  const isAtStart = currentPageIndex === 0;
  const isAtEnd = currentPageIndex >= totalPages - 1;
  const isBusyFlipping = flipState === "flipping";

  const goNext = useCallback(() => {
    const api = flipBookRef.current?.pageFlip();
    if (!api || isAtEnd) return;
    if (shouldReduceMotion) {
      api.turnToNextPage();
    } else {
      api.flipNext("top");
    }
  }, [isAtEnd, shouldReduceMotion]);

  const goPrev = useCallback(() => {
    const api = flipBookRef.current?.pageFlip();
    if (!api || isAtStart) return;
    if (shouldReduceMotion) {
      api.turnToPrevPage();
    } else {
      api.flipPrev("top");
    }
  }, [isAtStart, shouldReduceMotion]);

  const goToCover = useCallback(() => {
    const api = flipBookRef.current?.pageFlip();
    if (!api || isAtStart) return;
    if (shouldReduceMotion) {
      api.turnToPage(0);
    } else {
      api.flip(0, "top");
    }
  }, [isAtStart, shouldReduceMotion]);

  const handleOpenBook = useCallback(() => {
    const api = flipBookRef.current?.pageFlip();
    if (!api) return;
    if (shouldReduceMotion) {
      api.turnToPage(1);
    } else {
      api.flipNext("top");
    }
  }, [shouldReduceMotion]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (hasActiveOverlay) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "Home" || event.key === "Escape") {
        if (!isAtStart) {
          event.preventDefault();
          goToCover();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev, goToCover, isAtStart, hasActiveOverlay]);

  const handleInit = useCallback((event: FlipInitEvent) => {
    if (typeof event?.data?.page === "number") {
      setCurrentPageIndex(event.data.page);
    }
    if (event?.data?.mode) {
      setOrientation(event.data.mode);
    }
  }, []);

  const handleFlip = useCallback((event: FlipNumericEvent) => {
    if (typeof event?.data === "number") {
      setCurrentPageIndex(event.data);
    }
  }, []);

  const handleOrientationChange = useCallback((event: FlipOrientationEvent) => {
    if (event?.data) {
      setOrientation(event.data);
    }
  }, []);

  const handleStateChange = useCallback((event: FlipStateEvent) => {
    if (event?.data) {
      setFlipState(event.data);
    }
  }, []);

  const landscapeCenterShiftClass =
    orientation === "landscape"
      ? currentPageIndex === 0
        ? "-translate-x-1/4"
        : isAtEnd
          ? "translate-x-1/4"
          : "translate-x-0"
      : "translate-x-0";

  return (
    <div className="flex w-full flex-col items-center justify-center">
      {/* Viewport-fitted book stage */}
      <div
        style={{
          maxWidth:
            orientation === "landscape"
              ? "min(1020px, calc((100dvh - 140px) * 1.515))"
              : "min(430px, calc((100dvh - 175px) * 0.757))",
        }}
        className="w-full"
      >
        <div
          className={`relative mx-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${landscapeCenterShiftClass}`}
        >
          <HTMLFlipBook
            ref={flipBookRef}
            width={BASE_PAGE_WIDTH}
            height={BASE_PAGE_HEIGHT}
            size="stretch"
            minWidth={300}
            maxWidth={510}
            minHeight={396}
            maxHeight={673}
            startPage={0}
            drawShadow={!shouldReduceMotion}
            flippingTime={shouldReduceMotion ? 120 : 850}
            usePortrait={true}
            startZIndex={1}
            autoSize={true}
            maxShadowOpacity={0.42}
            showCover={true}
            mobileScrollSupport={true}
            clickEventForward={true}
            useMouseEvents={true}
            swipeDistance={30}
            showPageCorners={!shouldReduceMotion}
            disableFlipByClick={false}
            renderOnlyPageLengthChange={true}
            onInit={handleInit}
            onFlip={handleFlip}
            onChangeOrientation={handleOrientationChange}
            onChangeState={handleStateChange}
            className="mx-auto select-none"
            style={{}}
          >
            {/* Page 1: Existing Front Cover */}
            <ScrapbookCover
              key="page-1-cover"
              content={coverContent}
              onOpenBook={handleOpenBook}
              onInspectPhoto={openLightbox}
              isInteractive={currentPageIndex === 0}
              pageNumberLabel="01 / 10"
            />

            {/* Pages 2–10: Reusable Inside & Final Pages */}
            {insidePages.map((page) => (
              <ScrapbookInsidePage
                key={page.id}
                page={page}
                onReturnHome={page.kind === "final" ? goToCover : undefined}
              />
            ))}
          </HTMLFlipBook>
        </div>
      </div>

      {/* Lower-left backward button */}
      <button
        type="button"
        onClick={goPrev}
        disabled={isAtStart || isBusyFlipping}
        aria-label="Previous page"
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-30 inline-flex h-11 w-11 sm:h-12 sm:w-12 cursor-pointer items-center justify-center rounded-full border border-brown/30 bg-cream-light/95 text-ink paper-elevation transition-all hover:bg-blush/70 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 disabled:hover:bg-cream-light/95 motion-reduce:transition-none"
      >
        <ChevronLeft className="h-5 w-5 text-brown-deep" aria-hidden="true" />
      </button>

      {/* Lower-right forward button */}
      <button
        type="button"
        onClick={goNext}
        disabled={isAtEnd || isBusyFlipping}
        aria-label="Next page"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex h-11 w-11 sm:h-12 sm:w-12 cursor-pointer items-center justify-center rounded-full border border-brown/30 bg-cream-light/95 text-ink paper-elevation transition-all hover:bg-blush/70 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 disabled:hover:bg-cream-light/95 motion-reduce:transition-none"
      >
        <ChevronRight className="h-5 w-5 text-brown-deep" aria-hidden="true" />
      </button>
    </div>
  );
}
