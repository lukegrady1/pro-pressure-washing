"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { asset } from "@/lib/asset";

// Draggable before/after image-comparison slider. Uses pointer events with
// pointer capture so a single press-and-drag works uniformly for mouse, touch
// and pen — and the images set draggable={false} so the browser's native
// image-drag never hijacks the gesture (the old "it won't slide" bug).
// touch-action: pan-y lets a vertical swipe that starts on a slider still
// scroll the page on phones (the browser then fires pointercancel); a
// horizontal swipe drags the divider.
export default function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const [pos, setPos] = useState(50);
  const [width, setWidth] = useState(0);
  const [dragging, setDragging] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  // Unique id so multiple sliders on one page don't collide on the range input.
  const rangeId = useId();

  // Measure the container so the clipped "before" image keeps its true width
  // (otherwise it would squash to the reveal width and distort the comparison).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setWidth(el.offsetWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const setFromClientX = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  }, []);

  return (
    <div
      ref={ref}
      className="relative aspect-[16/9] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl shadow-card ring-1 ring-black/5"
      onPointerDown={(e) => {
        setDragging(true);
        // Touch: wait for a move, so a scroll that starts here doesn't jump
        // the divider. Mouse/pen: jump straight to the click point.
        if (e.pointerType !== "touch") {
          e.currentTarget.setPointerCapture(e.pointerId);
          setFromClientX(e.clientX);
        }
      }}
      onPointerMove={(e) => {
        if (dragging) setFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        setDragging(false);
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      onPointerCancel={() => setDragging(false)}
    >
      {/* After (full) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(after)}
        alt={afterAlt}
        loading="lazy"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      {/* Before (clipped to reveal width, image itself kept at full width) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ width: `${pos}%` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(before)}
          alt={beforeAlt}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 h-full object-cover"
          style={{ width: width || "100%", maxWidth: "none" }}
        />
      </div>

      {/* Persistent corner labels */}
      <span className="pointer-events-none absolute left-2 top-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white sm:left-3 sm:top-3 sm:px-2 sm:py-1 sm:text-xs">
        Before
      </span>
      <span className="pointer-events-none absolute right-2 top-2 rounded bg-brand-red px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white sm:right-3 sm:top-3 sm:px-2 sm:py-1 sm:text-xs">
        After
      </span>

      {/* Handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)]"
        style={{ left: `calc(${pos}% - 1px)` }}
      >
        <div
          className={`ba-knob absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-red shadow-lg ring-1 ring-black/10 sm:h-11 sm:w-11 ${
            dragging ? "scale-105" : ""
          }`}
        >
          <span aria-hidden className="text-sm leading-none sm:text-lg">⇆</span>
        </div>
      </div>

      <label className="sr-only" htmlFor={rangeId}>
        Before/after slider position
      </label>
      <input
        id={rangeId}
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-x-0 bottom-0 w-full cursor-ew-resize opacity-0"
        aria-label="Reveal more of the before or after photo"
      />
    </div>
  );
}
