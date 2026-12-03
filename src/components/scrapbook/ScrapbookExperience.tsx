"use client";

import dynamic from "next/dynamic";
import {
  SCRAPBOOK_COVER_CONTENT,
  SCRAPBOOK_PLAYLIST_TRACKS,
} from "@/data/scrapbook";
import type {
  ScrapbookCoverContent,
  ScrapbookInsidePageContent,
} from "@/types/scrapbook";
import { ScrapbookInteractiveProvider } from "./context/ScrapbookInteractiveContext";
import { PersistentMusicPlayer } from "./PersistentMusicPlayer";
import { PhotoLightbox } from "./PhotoLightbox";
import { ScrapbookCover } from "./ScrapbookCover";
import { SurprisePopup } from "./SurprisePopup";

const ScrapbookBookEngine = dynamic(
  () =>
    import("./ScrapbookBookEngine").then((mod) => mod.ScrapbookBookEngine),
  {
    ssr: false,
    loading: () => (
      <div className="flex w-full flex-col items-center justify-center">
        <div className="w-full max-w-[460px] aspect-[500/660]">
          <ScrapbookCover
            content={SCRAPBOOK_COVER_CONTENT}
            isInteractive={false}
          />
        </div>
      </div>
    ),
  }
);

export interface ScrapbookExperienceProps {
  coverContent: ScrapbookCoverContent;
  insidePages: readonly ScrapbookInsidePageContent[];
  totalPages: number;
}

export function ScrapbookExperience({
  coverContent,
  insidePages,
  totalPages,
}: ScrapbookExperienceProps) {
  return (
    <ScrapbookInteractiveProvider tracks={SCRAPBOOK_PLAYLIST_TRACKS}>
      <main className="relative flex min-h-screen w-full flex-1 flex-col items-center justify-center gap-3 sm:gap-4 overflow-x-hidden scrapbook-desk px-3 py-3 sm:px-6 sm:py-5">
        {/* Main vintage scrapbook background image */}
        <div
          aria-hidden="true"
          className="scrapbook-bg-photo pointer-events-none fixed inset-0 z-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-cream/20"
        />

        {/* Persistent global music player mounted outside react-pageflip */}
        <PersistentMusicPlayer />

        {/* Book engine */}
        <div className="relative z-10 w-full max-w-6xl">
          <ScrapbookBookEngine
            coverContent={coverContent}
            insidePages={insidePages}
            totalPages={totalPages}
          />
        </div>

        {/* Lightbox & hidden surprise paper-note popups */}
        <PhotoLightbox />
        <SurprisePopup />
      </main>
    </ScrapbookInteractiveProvider>
  );
}
