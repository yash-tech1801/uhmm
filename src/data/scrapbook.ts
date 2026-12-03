import type {
  ScrapbookCoverContent,
  ScrapbookInsidePageContent,
  ScrapbookMetadata,
  SoundtrackTrackPlaceholder,
} from "@/types/scrapbook";

/**
 * Central scrapbook content configuration.
 * Personal photographs, dates, licensed audio URLs, and messages can be
 * updated here without touching component code.
 *
 * Total pages = 10:
 *   1. Existing Front Cover (SCRAPBOOK_COVER_CONTENT)
 *   2–10. Inside & Closing Pages (SCRAPBOOK_INSIDE_PAGES)
 */

export const SCRAPBOOK_PAGE_BACKGROUNDS = [
  "/images/pages/page-bg-1.jpg",
  "/images/pages/page-bg-2.jpg",
  "/images/pages/page-bg-3.jpg",
  "/images/pages/page-bg-4.jpg",
  "/images/pages/page-bg-5.jpg",
] as const;

export const SCRAPBOOK_META: ScrapbookMetadata = {
  title: "A Little Vintage Scrapbook for Khushi",
  dedicatedTo: "Khushi",
  totalPages: 10,
};

export const SCRAPBOOK_PLAYLIST_TRACKS: readonly SoundtrackTrackPlaceholder[] = [
  {
    id: "track-cinnamon-girl",
    trackNumber: "01",
    title: "Cinnamon Girl",
    artist: "Lana Del Rey",
    durationLabel: "Featured",
    note: "Khushi's favourite song — plays automatically on open",
    isFeatured: true,
    featuredBadge: "Khushi's Favourite",
    audioSrc: "/audio/cinnamon-girl.mp3",
    spotifyUrl: "https://open.spotify.com/track/2mdEsXpgyxhIGkhWDw9n5R",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/track/2mdEsXpgyxhIGkhWDw9n5R?utm_source=generator&theme=0",
    youtubeUrl: "https://www.youtube.com/watch?v=UMMZWMbdv2w",
    youtubeEmbedUrl: "https://www.youtube.com/embed/UMMZWMbdv2w",
  },
  {
    id: "track-until-i-found-you",
    trackNumber: "02",
    title: "Until I Found You",
    artist: "Stephen Sanchez",
    durationLabel: "Track 02",
    audioSrc: "/audio/until-i-found-you.mp3",
  },
  {
    id: "track-young-and-beautiful",
    trackNumber: "03",
    title: "Young and Beautiful",
    artist: "Lana Del Rey",
    durationLabel: "Track 03",
    audioSrc: "/audio/young-and-beautiful.mp3",
  },
  {
    id: "track-apocalypse",
    trackNumber: "04",
    title: "Apocalypse",
    artist: "Cigarettes After Sex",
    durationLabel: "Track 04",
    audioSrc: "/audio/apocalypse.mp3",
  },
];

export const SCRAPBOOK_COVER_CONTENT: ScrapbookCoverContent = {
  recipientName: "Khushi",
  editionStamp: "Handmade Keepsake • Vol. I",
  datePlaceholder: "Made softly, with all my heart",
  titlePrefix: "For",
  titleHighlight: "Khushi",
  subtitle:
    "A little book of our favorite moments, warm pages, and all the little reasons I adore you.",
  dedicationNote: {
    eyebrow: "A little note for you",
    body: "For the warmth you bring into my ordinary days, and how easily your smile makes everything feel okay.",
    signature: "— Your Man",
  },
  coverPolaroid: {
    id: "cover-polaroid",
    imageSrc: "/images/vyakhya.jpg",
    imageAlt: "Portrait of Khushi",
    placeholderLabel: "My Girl",
    placeholderHint: "My favorite smile",
    caption: "Simply Khushi",
    datePlaceholder: "Always",
    tapeTone: "blush",
    rotation: 2,
  },
  ctaLabel: "Open Your Little Book",
  ctaHelperText: "Turn the page softly to begin",
  backgroundImage: SCRAPBOOK_PAGE_BACKGROUNDS[0],
};

export const SCRAPBOOK_INSIDE_PAGES: readonly ScrapbookInsidePageContent[] = [
  {
    id: "page-2-dear-khushi",
    pageNumber: 2,
    backgroundImage: SCRAPBOOK_PAGE_BACKGROUNDS[1],
    kind: "welcome",
    eyebrow: "Page 02 • Opening",
    title: "Dear Khushi",
    subtitle: "A little welcome note tucked between paper layers and flowers.",
    noteBody:
      "Hey baby girl ❤️... You mean too much to me so this is the lil present for this kuchu pucchu.... Your own ScrapBook😁.",
    noteSignature: "— Your Man",
    tapeTone: "blush",
    items: [
      {
        id: "welcome-stamp-1",
        label: "Keepsake Note",
        detail: "12th Sep",
      },
    ],
    surprise: {
      id: "surprise-page-2",
      label: "Little Secret Note 💌",
      message:
        "Psst Khushi — no matter how busy the day gets, talking to you is still my favorite part of it ❤️",
      signature: "— Your Man",
    },
    footerTag: "Opening Note",
  },
  {
    id: "page-3-the-beginning",
    pageNumber: 3,
    backgroundImage: SCRAPBOOK_PAGE_BACKGROUNDS[2],
    kind: "beginning",
    eyebrow: "Page 03 • Chapter I",
    title: "The Beginning",
    subtitle: "How everything started and where we are right now.",
    noteBody:
      "From day one till right now, choosing you has been the easiest thing ever 💕",
    tapeTone: "sage",
    timeline: [
      {
        id: "tl-1",
        datePlaceholder: "February 2026",
        title: "Found Each Other",
        detail:
          "In this world of 8 billion people, we finished our toughest job — finding each other 🤍✨",
      },
      {
        id: "tl-2",
        datePlaceholder: "March 2026",
        title: "Fell Even Harder",
        detail:
          "When you fell for me, and I fell harder for you — more obsessed than ever, oh my Khushii 🥰💖",
      },
      {
        id: "tl-3",
        datePlaceholder: "Dec 2026",
        title: "Growing Together",
        detail:
          "Still together and still growing deeper with our love, my babyy 🫶🌹",
      },
    ],
    polaroids: [
      {
        id: "beginning-photo",
        imageSrc: "/images/vyakhya.jpg",
        imageAlt: "Portrait of Khushi",
        placeholderLabel: "Chanda 🌙",
        placeholderHint: "My prettiest view",
        caption: "Chanda 🌙",
        datePlaceholder: "Nov 2026",
        tapeTone: "cream",
        rotation: 2,
      },
    ],
    footerTag: "Chapter I",
  },
  {
    id: "page-4-our-little-memories",
    pageNumber: 4,
    backgroundImage: SCRAPBOOK_PAGE_BACKGROUNDS[3],
    kind: "favourite-memories",
    eyebrow: "Page 04 • Chapter II",
    title: "Our Little Memories",
    subtitle: "My favorite snapshots of the prettiest face I get to love.",
    noteBody:
      "No matter how many pictures of you I look at, one smile like this fixes my whole mood ❤️",
    tapeTone: "rose",
    polaroids: [
      {
        id: "fav-photo-1",
        imageSrc: "/images/vyakhya.jpg",
        imageAlt: "Portrait of Khushi",
        placeholderLabel: "Soft Smile",
        placeholderHint: "Always my favorite",
        caption: "My Peace",
        datePlaceholder: "Fav One",
        tapeTone: "blush",
        rotation: -3.2,
      },
      {
        id: "fav-photo-2",
        imageSrc: "/images/vyakhya.jpg",
        imageAlt: "Portrait of Khushi",
        placeholderLabel: "Kuchu Pucchu",
        placeholderHint: "Too cute to handle",
        caption: "Kuchu Pucchu",
        datePlaceholder: "Always Cute",
        tapeTone: "sage",
        rotation: 2.8,
      },
      {
        id: "fav-photo-3",
        imageSrc: "/images/vyakhya.jpg",
        imageAlt: "Portrait of Khushi",
        placeholderLabel: "My Girl",
        placeholderHint: "Forever favorite",
        caption: "My Babyy",
        datePlaceholder: "2026",
        tapeTone: "rose",
        rotation: -1.6,
      },
    ],
    footerTag: "Chapter II",
  },
  {
    id: "page-5-little-things",
    pageNumber: 5,
    backgroundImage: SCRAPBOOK_PAGE_BACKGROUNDS[4],
    kind: "little-things",
    eyebrow: "Page 05 • Chapter III",
    title: "Little Things I Love About You",
    subtitle: "Small things you do that make me fall for you all over again.",
    tapeTone: "blush",
    items: [
      {
        id: "little-1",
        label: "Your Smile",
        detail: "The way your eyes crinkle up when you're actually happy 😁❤️",
      },
      {
        id: "little-2",
        label: "Your Voice",
        detail: "Even when you're sleepy or rambling, hearing you calms everything down.",
      },
      {
        id: "little-3",
        label: "Your Lil Drama",
        detail: "Your cute tantrums and mood swings that I secretly adore every time.",
      },
      {
        id: "little-4",
        label: "Your Big Heart",
        detail: "How warmly and genuinely you care for the people close to you 🤍",
      },
    ],
    surprise: {
      id: "surprise-page-5",
      label: "Tiny Confession ✨",
      message:
        "Honestly Khushi, you don't even have to try — just being yourself is more than enough for me.",
      signature: "— Your Man",
    },
    footerTag: "Chapter III",
  },
  {
    id: "page-6-moments-relive",
    pageNumber: 6,
    backgroundImage: SCRAPBOOK_PAGE_BACKGROUNDS[0],
    kind: "moments-relive",
    eyebrow: "Page 06 • Chapter IV",
    title: "Moments I Wish I Could Relive",
    subtitle: "Three little frames I would hit replay on any day.",
    tapeTone: "brown",
    filmFrames: [
      {
        id: "frame-1",
        frameCode: "01A",
        imageSrc: "/images/vyakhya.jpg",
        imageAlt: "Portrait of Khushi",
        frameLabel: "First Talks",
        caption: "Late Nights",
        datePlaceholder: "Feb 2026",
        memorySummary:
          "Staying up way too late talking like we had already known each other forever 🌙",
      },
      {
        id: "frame-2",
        frameCode: "02A",
        imageSrc: "/images/vyakhya.jpg",
        imageAlt: "Portrait of Khushi",
        frameLabel: "Fell Hard",
        caption: "Obsessed",
        datePlaceholder: "Mar 2026",
        memorySummary:
          "The exact moment I stopped acting chill and realized I was completely yours, Khushi ❤️",
        isHighlighted: true,
      },
      {
        id: "frame-3",
        frameCode: "03A",
        imageSrc: "/images/vyakhya.jpg",
        imageAlt: "Portrait of Khushi",
        frameLabel: "Right Now",
        caption: "Still Us",
        datePlaceholder: "Dec 2026",
        memorySummary:
          "Every little call, random laugh, and normal evening that feels better with you ✨",
      },
    ],
    footerTag: "Chapter IV",
  },
  {
    id: "page-7-letter",
    pageNumber: 7,
    backgroundImage: SCRAPBOOK_PAGE_BACKGROUNDS[1],
    kind: "letter",
    eyebrow: "Page 07 • Keepsake Letter",
    title: "A Letter from My Heart",
    subtitle: "Tap the wax-sealed envelope whenever you want to read this again.",
    tapeTone: "cream",
    envelope: {
      toLabel: "For Khushi",
      greeting: "Dear Khushi,",
      paragraphs: [
        "I wanted to make something small you could open anytime, because regular texts never feel big enough for how much you mean to me. Having you in my life makes even the dullest days feel softer and brighter.",
        "Thank you for being my comfort, my favorite person to talk to, and the sweetest girl to love. No matter how much time flies, I'll always be right here cheering for you and loving you more.",
      ],
      closing: "With all my love, Your Man",
      openPrompt: "Open Envelope",
      closePrompt: "Fold Letter Back",
    },
    footerTag: "Personal Letter",
  },
  {
    id: "page-8-playlist",
    pageNumber: 8,
    backgroundImage: SCRAPBOOK_PAGE_BACKGROUNDS[2],
    kind: "playlist",
    eyebrow: "Page 08 • Soundtrack",
    title: "Our Little Soundtrack",
    subtitle: "Featuring Khushi's favourite song in a dreamy vintage playlist.",
    tapeTone: "rose",
    vinyl: {
      albumTitle: "Cinnamon Girl",
      albumSubtitle: "Lana Del Rey • Khushi's Favourite",
      coverImageSrc: "/images/vyakhya.jpg",
      coverPlaceholderLabel: "Khushi's Cover",
      recordLabel: "Cinnamon",
    },
    tracks: SCRAPBOOK_PLAYLIST_TRACKS,
    noteBody: "Tap any song to play it softly while you flip through.",
    footerTag: "Soundtrack",
  },
  {
    id: "page-9-future-memories",
    pageNumber: 9,
    backgroundImage: SCRAPBOOK_PAGE_BACKGROUNDS[3],
    kind: "future-memories",
    eyebrow: "Page 09 • Looking Ahead",
    title: "A Thousand More Memories",
    subtitle: "Little plans, promises, and everything still ahead of us.",
    noteBody:
      "Here's to every plan we haven't even made yet, baby — as long as it's with you 🤍",
    tapeTone: "sage",
    items: [
      {
        id: "future-1",
        label: "Long Drives & Playlists",
        detail: "Late rides with Cinnamon Girl on loop and nowhere to rush",
      },
      {
        id: "future-2",
        label: "More Silly Photos",
        detail: "Filling ten more books with random selfies and inside jokes 📸",
      },
      {
        id: "future-3",
        label: "Every Season Together",
        detail: "Staying right by your side on the best days and the tough ones too",
      },
    ],
    surprise: {
      id: "surprise-page-9",
      label: "One More Wish 🌟",
      message:
        "More birthdays together, more happy smiles from you, and us staying just this close forever.",
      signature: "— Your Man",
    },
    footerTag: "Future Dreams",
  },
  {
    id: "page-10-final",
    pageNumber: 10,
    backgroundImage: SCRAPBOOK_PAGE_BACKGROUNDS[4],
    kind: "final",
    eyebrow: "Page 10 • Closing Cover",
    title: "Until Our Next Chapter",
    subtitle: "The final page of Volume I — with plenty more ahead of us.",
    noteBody:
      "Whenever you feel like smiling or missing me a little, open this book again, Khushi. You're my girl, today and always ❤️",
    noteSignature: "— Your Man",
    tapeTone: "blush",
    footerTag: "Until Next Time",
  },
] as const;
