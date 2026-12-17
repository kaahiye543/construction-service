"use client";

import Image from "next/image";
import {
  useCallback,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { BeforeAfterPair } from "@/lib/beforeAfter";

type BeforeAfterSliderProps = {
  pair: BeforeAfterPair;
};

export function BeforeAfterSlider({ pair }: BeforeAfterSliderProps) {
  const [percent, setPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const labelId = useId();

  const updateFromClientX = useCallback((clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const { left, width } = track.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - left) / width, 0), 1);
    setPercent(Math.round(ratio * 100));
  }, []);

  function onPointerDown(event: PointerEvent<HTMLButtonElement>) {
    event.preventDefault();
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  }

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  }

  function onPointerUp(event: PointerEvent<HTMLButtonElement>) {
    setIsDragging(false);
    event.currentTarget.releasePointerCapture(event.pointerId);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const step = event.shiftKey ? 10 : 2;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPercent((v) => Math.max(0, v - step));
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setPercent((v) => Math.min(100, v + step));
    }
    if (event.key === "Home") {
      event.preventDefault();
      setPercent(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      setPercent(100);
    }
  }

  return (
    <div className="w-full">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 id={labelId} className="text-lg font-semibold text-brand-dark">
          {pair.title}
        </h3>
        {pair.isDemonstration ? (
          <span className="rounded-md bg-paper px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-muted">
            Demonstration only
          </span>
        ) : null}
      </div>
      {pair.description ? (
        <p className="mb-4 text-sm leading-7 text-muted">{pair.description}</p>
      ) : null}

      <div
        ref={trackRef}
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-brand-dark shadow-sm ${
          isDragging ? "touch-none" : ""
        }`}
      >
        <Image
          src={pair.afterSrc}
          alt={pair.afterAlt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 896px"
          priority={false}
        />

        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
          aria-hidden={false}
        >
          <Image
            src={pair.beforeSrc}
            alt={pair.beforeAlt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 896px"
          />
        </div>

        <span className="pointer-events-none absolute left-4 top-4 rounded-md bg-brand-dark/85 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white">
          Before
        </span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-md bg-brand/90 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white">
          After
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]"
          style={{ left: `${percent}%`, transform: "translateX(-50%)" }}
          aria-hidden
        />

        <button
          type="button"
          role="slider"
          aria-labelledby={labelId}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-orientation="horizontal"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
          className="absolute top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-lg transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 motion-safe:active:scale-95"
          style={{ left: `${percent}%`, touchAction: "none" }}
        >
          <span className="sr-only">
            Comparison divider. Use arrow keys to adjust.
          </span>
          <span aria-hidden className="text-lg leading-none">
            ↔
          </span>
        </button>
      </div>
    </div>
  );
}