"use client";

import { useEffect, useId, useRef } from "react";
import { VideoPlayer } from "@/components/video/VideoPlayer";
import type { VideoEntry } from "@/lib/videos";
import { isVideoReady, videoPlaceholderMessage } from "@/lib/videos";

type VideoModalProps = {
  entry: VideoEntry;
  open: boolean;
  onClose: () => void;
};

export function VideoModal({ entry, open, onClose }: VideoModalProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const ready = isVideoReady(entry);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center sm:p-6"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
        aria-label="Close video"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 w-full max-w-4xl rounded-2xl border border-line bg-white p-4 shadow-xl sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="text-lg font-semibold text-brand-dark">
              {entry.title}
            </h2>
            {entry.description ? (
              <p className="mt-1 text-sm leading-6 text-muted">
                {entry.description}
              </p>
            ) : null}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-foreground hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <span className="sr-only">Close</span>
            <span aria-hidden>✕</span>
          </button>
        </div>

        {ready && entry.source ? (
          <VideoPlayer
            source={entry.source}
            title={entry.title}
            poster={entry.poster}
          />
        ) : (
          <div className="rounded-lg border border-dashed border-brand/40 bg-paper px-4 py-6 text-sm leading-7 text-muted">
            <p>{videoPlaceholderMessage}</p>
            <p className="mt-3 text-foreground">
              Suggested path:{" "}
              <code className="text-brand-dark">
                public/videos/company-introduction.mp4
              </code>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}