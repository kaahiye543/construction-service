"use client";

import Image from "next/image";
import { useState } from "react";
import { VideoModal } from "@/components/video/VideoModal";
import type { VideoEntry } from "@/lib/videos";
import { isVideoReady } from "@/lib/videos";

type VideoThumbnailProps = {
  entry: VideoEntry;
  /** Large hero-style thumbnail for company intro */
  featured?: boolean;
};

export function VideoThumbnail({ entry, featured = false }: VideoThumbnailProps) {
  const [open, setOpen] = useState(false);
  const ready = isVideoReady(entry);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group relative w-full overflow-hidden rounded-2xl border border-line bg-brand-dark text-left shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-reduce:transition-none ${
          featured ? "aspect-video" : "aspect-video"
        }`}
        aria-label={`${ready ? "Play" : "Preview"} video: ${entry.title}`}
      >
        <Image
          src={entry.poster}
          alt=""
          fill
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 896px"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
        />
        <span
          className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-brand-dark/25 to-brand-dark/20"
          aria-hidden
        />
        {!ready ? (
          <span className="absolute left-4 top-4 rounded-md bg-white/95 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-brand-dark">
            Video coming soon
          </span>
        ) : null}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/95 text-white shadow-lg transition-transform duration-200 motion-safe:group-hover:scale-105 sm:h-[4.5rem] sm:w-[4.5rem]">
            <PlayIcon />
          </span>
        </span>
      </button>

      <VideoModal entry={entry} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function PlayIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className="ml-1"
    >
      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
    </svg>
  );
}