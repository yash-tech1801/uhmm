import type { WashiTone } from "@/lib/tokens";

export type PageOrientationMode = "portrait" | "landscape";

export interface PolaroidPlaceholderData {
  id: string;
  imageSrc?: string;
  imageAlt: string;
  placeholderLabel: string;
  placeholderHint: string;
  caption: string;
  datePlaceholder: string;
  tapeTone?: WashiTone;
  rotation?: number;
}

export interface HandwrittenNoteData {
  eyebrow?: string;
  body: string;
  signature: string;
}

export interface ScrapbookCoverContent {
  recipientName: string;
  editionStamp: string;
  datePlaceholder: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  dedicationNote: HandwrittenNoteData;
  coverPolaroid: PolaroidPlaceholderData;
  ctaLabel: string;
  ctaHelperText: string;
  backgroundImage?: string;
}

export interface TimelineMilestone {
  id: string;
  datePlaceholder: string;
  title: string;
  detail: string;
}

export interface FilmFramePlaceholder {
  id: string;
  frameCode: string;
  imageSrc?: string;
  imageAlt: string;
  frameLabel: string;
  caption: string;
  datePlaceholder: string;
  memorySummary: string;
  isHighlighted?: boolean;
}

export interface InteractiveLetterData {
  toLabel: string;
  greeting: string;
  paragraphs: readonly string[];
  closing: string;
  openPrompt: string;
  closePrompt: string;
}

export interface SoundtrackTrackPlaceholder {
  id: string;
  trackNumber: string;
  title: string;
  artist: string;
  durationLabel: string;
  note?: string;
  isFeatured?: boolean;
  featuredBadge?: string;
  /** Optional local or licensed audio URL (e.g. /audio/track.mp3) */
  audioSrc?: string;
  /** Authorized Spotify track URL */
  spotifyUrl?: string;
  /** Authorized Spotify embed URL */
  spotifyEmbedUrl?: string;
  /** Authorized YouTube watch URL */
  youtubeUrl?: string;
  /** Authorized YouTube embed URL */
  youtubeEmbedUrl?: string;
}

export interface VinylShowcaseData {
  albumTitle: string;
  albumSubtitle: string;
  coverImageSrc?: string;
  coverPlaceholderLabel: string;
  recordLabel: string;
}

export interface HiddenSurpriseData {
  id: string;
  label: string;
  message: string;
  signature: string;
}

export type ScrapbookPageKind =
  | "welcome"
  | "beginning"
  | "favourite-memories"
  | "little-things"
  | "moments-relive"
  | "letter"
  | "playlist"
  | "future-memories"
  | "final";

export interface ScrapbookInsidePageContent {
  id: string;
  pageNumber: 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  kind: ScrapbookPageKind;
  eyebrow: string;
  title: string;
  subtitle: string;
  noteBody?: string;
  noteSignature?: string;
  tapeTone?: WashiTone;
  polaroids?: PolaroidPlaceholderData[];
  timeline?: TimelineMilestone[];
  filmFrames?: FilmFramePlaceholder[];
  envelope?: InteractiveLetterData;
  vinyl?: VinylShowcaseData;
  tracks?: readonly SoundtrackTrackPlaceholder[];
  surprise?: HiddenSurpriseData;
  items?: {
    id: string;
    label: string;
    detail: string;
  }[];
  footerTag?: string;
  backgroundImage?: string;
}

export interface ScrapbookMetadata {
  title: string;
  dedicatedTo: string;
  totalPages: 10;
}
