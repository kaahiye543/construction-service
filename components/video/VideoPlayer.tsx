"use client";

import { useState } from "react";
import type { VideoSource } from "@/lib/videos";

type VideoPlayerProps = {
  source: VideoSource;
  title: string;
  poster: string;
};

export function VideoPlayer({ source, title, poster }: VideoPlayerProps) {
  const [loadError, setLoadError] = useState(false);

  if (loadError) {
    return (
      <p className="rounded-lg border border-line bg-paper px-4 py-6 text-sm leading-7 text-muted">
        This video could not be loaded. Check the file path or embed id in{" "}
        <code className="text-foreground">lib/videos.ts</code>.
      </p>
    );
  }

  if (source.type === "local") {
    return (
      <video
        className="aspect-video w-full rounded-lg bg-black"
        controls
        playsInline
        preload="none"
        poster={poster}
        onError={() => setLoadError(true)}
      >
        <source src={source.src} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
    );
  }

  if (source.type === "youtube") {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${source.videoId}`}
          title={title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
      <iframe
        className="h-full w-full"
        src={`https://player.vimeo.com/video/${source.videoId}?dnt=1`}
        title={title}
        loading="lazy"
        allow="fullscreen; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}