"use client";

import { useScrapbookInteractive } from "../context/ScrapbookInteractiveContext";
import type { ScrapbookInsidePageContent } from "@/types/scrapbook";
import {
  HiddenSurpriseButton,
  PaperEnvelope,
  PolaroidFrame,
  PostageStamp,
  PressedFlower,
  StickerAccent,
  TornPaperNote,
  WashiTape,
} from "../decorations";

export function WelcomePageBody({ page }: { page: ScrapbookInsidePageContent }) {
  const { openSurprise } = useScrapbookInteractive();

  return (
    <div className="relative flex flex-col gap-3 @[420px]/page:gap-4">
      <PressedFlower
        variant="rose-sprig"
        rotation={12}
        className="pointer-events-none absolute -top-5 -right-2 z-0 h-20 w-16 @[420px]/page:h-28 @[420px]/page:w-22 opacity-55"
      />
      <PressedFlower
        variant="dried-leaf"
        rotation={-18}
        className="pointer-events-none absolute -bottom-4 -left-3 z-0 h-20 w-16 @[420px]/page:h-24 @[420px]/page:w-20 opacity-45"
      />

      {/* Layered cream paper backing behind the torn welcome note */}
      <div className="relative z-10 rounded-lg border border-brown/15 bg-cream/85 p-2 @[420px]/page:p-3 paper-elevation">
        <TornPaperNote
          tone="blush"
          rotation={-1}
          tapeTone={page.tapeTone ?? "blush"}
          signature={page.noteSignature}
          className="[&>div]:px-3 [&>div]:py-2.5 @[420px]/page:[&>div]:px-5 @[420px]/page:[&>div]:py-4"
        >
          <span className="block font-handwriting text-base @[420px]/page:text-xl leading-snug text-ink">
            {page.noteBody}
          </span>
        </TornPaperNote>
      </div>

      {/* Bottom keepsake stamp, subtle hidden surprise & decorative envelope */}
      <div className="relative z-10 flex items-center justify-between gap-3 pt-4 @[420px]/page:pt-3">
        {page.items?.[0] && (
          <div className="relative flex items-center gap-2.5 rounded-lg border border-dashed border-brown/30 bg-cream px-3 py-2 paper-elevation">
            <PostageStamp
              label="KHUSHI"
              sublabel="VOL. I"
              rotation={-4}
              className="shrink-0"
            />
            <div>
              <p className="font-body text-[9px] @[420px]/page:text-[10px] uppercase tracking-[0.15em] text-brown-deep">
                {page.items[0].label}
              </p>
              <p className="font-handwriting text-sm @[420px]/page:text-base text-ink">
                {page.items[0].detail}
              </p>
            </div>

            {page.surprise && (
              <HiddenSurpriseButton
                variant="heart"
                tone="rose"
                rotation={12}
                label={page.surprise.label}
                onReveal={() => openSurprise(page.surprise!)}
                className="absolute -top-2.5 -right-2.5"
              />
            )}
          </div>
        )}

        <PaperEnvelope
          mode="mini-birthday"
          toLabel="Dear Khushi"
          sealInitial="K"
          className="shrink-0 rotate-3"
        />
      </div>
    </div>
  );
}

export function BeginningPageBody({
  page,
}: {
  page: ScrapbookInsidePageContent;
}) {
  const { openLightbox } = useScrapbookInteractive();
  const photo = page.polaroids?.[0];

  return (
    <div className="relative grid grid-cols-12 items-center gap-2.5 @[420px]/page:gap-4">
      {/* Left: Visual vertical timeline with date placeholders */}
      <div className="col-span-6 flex flex-col gap-2">
        <div className="rounded-lg border border-brown/15 bg-cream-light/82 p-2.5 @[420px]/page:p-3 backdrop-blur-[1.5px] paper-elevation">
          <ol className="relative ml-2 border-l-2 border-dashed border-brown/35 pl-3.5 space-y-2 @[420px]/page:space-y-3">
            {page.timeline?.map((node) => (
              <li key={node.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[20px] top-1 h-2.5 w-2.5 rounded-full border border-rose-deep bg-blush"
                />
                <p className="font-handwriting text-xs @[420px]/page:text-sm font-medium leading-none text-rose-deep">
                  {node.datePlaceholder}
                </p>
                <p className="mt-0.5 font-display text-[11px] @[420px]/page:text-xs font-semibold leading-snug text-ink">
                  {node.title}
                </p>
                <p className="font-body text-[10px] @[420px]/page:text-[11px] leading-tight text-ink-soft">
                  {node.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {page.noteBody && (
          <div className="rounded-md border border-brown/15 bg-cream/92 px-2.5 py-2 font-handwriting text-sm @[420px]/page:text-base leading-tight text-ink paper-elevation">
            {page.noteBody}
          </div>
        )}
      </div>

      {/* Right: Clickable first-memory Polaroid frame */}
      <div className="relative col-span-6 flex justify-center">
        {photo && (
          <div className="relative w-full max-w-[145px] @[380px]/page:max-w-[170px] @[450px]/page:max-w-[195px]">
            <PressedFlower
              variant="cosmos"
              rotation={-16}
              className="absolute -bottom-4 -right-3 z-0 h-20 w-16 opacity-75"
            />
            <PolaroidFrame
              imageSrc={photo.imageSrc}
              imageAlt={photo.imageAlt}
              placeholderLabel={photo.placeholderLabel}
              placeholderHint={photo.placeholderHint}
              caption={photo.caption}
              dateLabel={photo.datePlaceholder}
              rotation={photo.rotation}
              tapeTone={photo.tapeTone}
              onSelect={() => openLightbox(photo)}
              className="relative z-10 p-1.5 pb-2.5 @[420px]/page:p-2.5 @[420px]/page:pb-3.5"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export function LittleMemoriesPageBody({
  page,
}: {
  page: ScrapbookInsidePageContent;
}) {
  const { openLightbox } = useScrapbookInteractive();
  const topPhotos = page.polaroids?.slice(0, 2) ?? [];
  const bottomPhoto = page.polaroids?.[2];

  return (
    <div className="relative flex flex-col gap-2 @[420px]/page:gap-3.5">
      {/* Top 2 clickable rotated Polaroid frames */}
      <div className="grid grid-cols-2 items-center gap-2.5 @[420px]/page:gap-4 px-1">
        {topPhotos.map((photo) => (
          <PolaroidFrame
            key={photo.id}
            imageSrc={photo.imageSrc}
            imageAlt={photo.imageAlt}
            placeholderLabel={photo.placeholderLabel}
            placeholderHint={photo.placeholderHint}
            caption={photo.caption}
            dateLabel={photo.datePlaceholder}
            rotation={photo.rotation}
            tapeTone={photo.tapeTone}
            compact={true}
            onSelect={() => openLightbox(photo)}
          />
        ))}
      </div>

      {/* Bottom 3rd clickable Polaroid + collage caption slip */}
      <div className="grid grid-cols-12 items-center gap-2.5 @[420px]/page:gap-4 px-1">
        {bottomPhoto && (
          <div className="relative col-span-6">
            <PolaroidFrame
              imageSrc={bottomPhoto.imageSrc}
              imageAlt={bottomPhoto.imageAlt}
              placeholderLabel={bottomPhoto.placeholderLabel}
              placeholderHint={bottomPhoto.placeholderHint}
              caption={bottomPhoto.caption}
              dateLabel={bottomPhoto.datePlaceholder}
              rotation={bottomPhoto.rotation}
              tapeTone={bottomPhoto.tapeTone}
              compact={true}
              onSelect={() => openLightbox(bottomPhoto)}
            />
          </div>
        )}

        <div className="relative col-span-6">
          <StickerAccent
            variant="heart"
            tone="rose"
            rotation={10}
            className="absolute -top-2.5 right-2 z-20"
          />
          <div className="relative rounded-lg border border-dashed border-brown/30 bg-blush-soft/75 p-2 @[420px]/page:p-3.5 paper-elevation">
            <WashiTape
              tone="cream"
              pattern="dots"
              size="sm"
              rotation={-4}
              className="absolute -top-2 left-3 h-3 w-10"
            />
            <p className="font-handwriting text-xs @[420px]/page:text-base leading-snug text-ink">
              {page.noteBody}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
