"use client";

import { forwardRef } from "react";
import type { ScrapbookInsidePageContent } from "@/types/scrapbook";
import { ScrapbookPageShell } from "./ScrapbookPageShell";
import {
  BeginningPageBody,
  LittleMemoriesPageBody,
  WelcomePageBody,
} from "./OpeningAndTimelinePages";
import {
  LetterPageBody,
  LittleThingsPageBody,
  MomentsRelivePageBody,
} from "./MemoryAndHeartPages";
import {
  FinalPageBody,
  FutureMemoriesPageBody,
  PlaylistPageBody,
} from "./SoundtrackAndClosingPages";

export interface ScrapbookInsidePageProps {
  page: ScrapbookInsidePageContent;
  onReturnHome?: () => void;
}

export const ScrapbookInsidePage = forwardRef<
  HTMLDivElement,
  ScrapbookInsidePageProps
>(function ScrapbookInsidePage({ page, onReturnHome }, ref) {
  const renderPageBody = () => {
    switch (page.kind) {
      case "welcome":
        return <WelcomePageBody page={page} />;
      case "beginning":
        return <BeginningPageBody page={page} />;
      case "favourite-memories":
        return <LittleMemoriesPageBody page={page} />;
      case "little-things":
        return <LittleThingsPageBody page={page} />;
      case "moments-relive":
        return <MomentsRelivePageBody page={page} />;
      case "letter":
        return <LetterPageBody page={page} />;
      case "playlist":
        return <PlaylistPageBody page={page} />;
      case "future-memories":
        return <FutureMemoriesPageBody page={page} />;
      case "final":
        return <FinalPageBody page={page} onReturnHome={onReturnHome} />;
    }
  };

  return (
    <ScrapbookPageShell
      ref={ref}
      pageNumber={page.pageNumber}
      eyebrow={page.eyebrow}
      title={page.title}
      subtitle={page.subtitle}
      footerTag={page.footerTag}
      isBackCover={page.kind === "final"}
      tone={page.pageNumber % 2 === 0 ? "cream-light" : "cream"}
      backgroundImage={page.backgroundImage}
    >
      {renderPageBody()}
    </ScrapbookPageShell>
  );
});
