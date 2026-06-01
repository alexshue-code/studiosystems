"use client";

import { useState, useRef, useCallback } from "react";
import { ImagePlaceholder } from "./ImagePlaceholder";

interface BeforeAfterSliderProps {
  beforeSrc?: string;
  afterSrc?: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = "Before",
  afterLabel = "After",
  className = "",
}: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(44);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos(Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100)));
  }, []);

  return (
    <div
      ref={containerRef}
      className={`group relative cursor-col-resize select-none overflow-hidden rounded-2xl ${className}`}
      onMouseDown={() => (active.current = true)}
      onMouseMove={(e) => active.current && update(e.clientX)}
      onMouseUp={() => (active.current = false)}
      onMouseLeave={() => (active.current = false)}
      onTouchMove={(e) => update(e.touches[0].clientX)}
    >
      <div className="relative aspect-[16/10]">
        {/* After — full width base */}
        <div className="absolute inset-0">
          <ImagePlaceholder
            src={afterSrc}
            alt="After redesign"
            label="Amara After Screenshot"
            aspectRatio="aspect-[16/10]"
            className="h-full rounded-none"
          />
        </div>

        {/* Before — clipped */}
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
          <div className="h-full" style={{ width: `${(100 / pos) * 100}%` }}>
            <ImagePlaceholder
              src={beforeSrc}
              alt="Before redesign"
              label="Amara Before Screenshot"
              aspectRatio="aspect-[16/10]"
              className="h-full rounded-none"
              dark
            />
          </div>
        </div>

        {/* Divider */}
        <div
          className="absolute inset-y-0 z-20 flex items-center"
          style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
        >
          <div className="h-full w-[1px] bg-white/60 shadow-xl" />
          <div className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-2xl">
            <svg className="h-4 w-4 text-[#1e1e1e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-3 3 3 3m8-6l3 3-3 3" />
            </svg>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute bottom-4 left-4 z-10 rounded-full bg-black/55 px-4 py-1.5 backdrop-blur-sm">
          <span className="text-[10px] font-semibold tracking-widest uppercase text-white/80">{beforeLabel}</span>
        </div>
        <div className="absolute bottom-4 right-4 z-10 rounded-full bg-black/55 px-4 py-1.5 backdrop-blur-sm">
          <span className="text-[10px] font-semibold tracking-widest uppercase text-white/80">{afterLabel}</span>
        </div>
      </div>
    </div>
  );
}
