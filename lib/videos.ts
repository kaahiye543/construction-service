/**
 * Central video configuration for REDO.
 *
 * Add files under `public/videos/` then set `source` on an entry.
 * Sections and service pages only render players when `source` is set.
 */

export type VideoSource =
  | { type: "local"; src: string }
  | { type: "youtube"; videoId: string }
  | { type: "vimeo"; videoId: string };

export type VideoCategory =
  | "construction"
  | "building-design"
  | "renovation"
  | "painting"
  | "interior-decoration"
  | "landscaping";

export type VideoEntry = {
  id: string;
  title: string;
  description?: string;
  category?: VideoCategory;
  /** Poster/thumbnail image (existing site photography). */
  poster: string;
  /** Set when a real video file or embed id is available. */
  source: VideoSource | null;
};

export const companyIntroSection = {
  heading: "Building Trust Through Quality and Excellence",
  description:
    "Discover REDO Construction & Real Estate Company and our commitment to construction, renovation, design and real estate services.",
} as const;

/** Replace `source: null` when `public/videos/company-introduction.mp4` is added. */
export const companyIntroductionVideo: VideoEntry = {
  id: "company-introduction",
  title: "REDO Company Introduction",
  description: companyIntroSection.description,
  poster: "/images/construction.jpg",
  source: null,
  // source: { type: "local", src: "/videos/company-introduction.mp4" },
};

/**
 * Gallery items for “Our Work in Action”.
 * Only entries with a non-null `source` appear on the site.
 */
export const showcaseVideos: VideoEntry[] = [
  // Example (keep commented until you have real REDO footage):
  // {
  //   id: "showcase-construction",
  //   title: "Construction progress",
  //   description: "REDO construction delivery on site.",
  //   category: "construction",
  //   poster: "/images/construction.jpg",
  //   source: { type: "local", src: "/videos/construction/example.mp4" },
  // },
];

/** Optional per-service videos (slug keys match `lib/site.ts`). */
export const serviceVideos: Partial<Record<string, VideoEntry>> = {
  // "painting-services": {
  //   id: "painting-services",
  //   title: "Painting Services",
  //   poster: "/images/painting.jpg",
  //   source: { type: "local", src: "/videos/painting/example.mp4" },
  // },
};

export function isVideoReady(entry: VideoEntry): boolean {
  return entry.source !== null;
}

export function getPublishedShowcaseVideos(): VideoEntry[] {
  return showcaseVideos.filter(isVideoReady);
}

export function getServiceVideo(slug: string): VideoEntry | null {
  const entry = serviceVideos[slug];
  if (!entry || !isVideoReady(entry)) return null;
  return entry;
}

export const videoPlaceholderMessage =
  "The video for this section is not uploaded yet. Add your file under public/videos/ and set the source in lib/videos.ts.";