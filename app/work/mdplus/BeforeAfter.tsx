"use client";

import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { useState } from "react";

/**
 * Drag-to-compare for the MD+ rebuild. Left of the handle is the old
 * Squarespace site, right of it is what replaced it. A range input sits
 * invisibly over the whole frame so the handle works with a pointer, a
 * touch, or the arrow keys.
 */

const NAVY = "#0F1B2D";

export default function BeforeAfter() {
  const [position, setPosition] = useState(50);

  return (
    <div>
      <div className="relative w-full overflow-hidden rounded-lg ring-1 ring-black/[0.06] bg-[#f3f2f1] aspect-[1557/1100] select-none">
        {/* After — the full frame */}
        <Image
          src="/case-studies/mdplus/compare-after.jpg"
          alt="MD+ website after the redesign"
          fill
          className="object-cover object-top"
          sizes="(max-width: 640px) 100vw, 1100px"
          priority
        />

        {/* Before — clipped to the left of the handle */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src="/case-studies/mdplus/compare-before.jpg"
            alt="MD+ website before the redesign"
            fill
            className="object-cover object-top"
            sizes="(max-width: 640px) 100vw, 1100px"
          />
        </div>

        {/* Handle */}
        <div
          className="absolute top-0 bottom-0 w-px bg-white/90 shadow-[0_0_0_1px_rgba(17,17,16,0.06)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <span
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full bg-white shadow-[0_2px_10px_rgba(17,17,16,0.25)]"
            style={{ color: NAVY }}
          >
            <ChevronsLeftRight className="w-4 h-4" />
          </span>
        </div>

        {/* Labels */}
        <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.14em] text-white bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-full pointer-events-none">
          Before
        </span>
        <span className="absolute bottom-3 right-3 text-[10px] uppercase tracking-[0.14em] text-white bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-full pointer-events-none">
          After
        </span>

        {/* Invisible control covering the frame */}
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Reveal the redesign — drag to compare before and after"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      <div className="flex items-center justify-between mt-3">
        <p className="text-[11px] text-[#9ca3af] tracking-wide">
          Before — Squarespace site built at founding
        </p>
        <p className="text-[11px] text-[#9ca3af] tracking-wide">
          After — rebuilt in two weeks
        </p>
      </div>
      <p className="text-[11px] text-[#c7cdd6] mt-2 text-center">
        Drag the handle
      </p>
    </div>
  );
}
