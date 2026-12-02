"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { Server } from "lucide-react";
import { useRef } from "react";

/**
 * Clean, legible vBNG architecture flow preview: PPPoE -> vBNG -> x86.
 * Pauses continuous SVG packet motion when scrolled offscreen.
 */
export function VBNGPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = isInView && !prefersReducedMotion;

  return (
    <div
      ref={containerRef}
      className="flex min-h-[84px] w-full min-w-0 flex-col justify-between gap-2 rounded-lg border border-[#E5E7EB] bg-white p-2.5 sm:h-[86px] xl:h-[90px] xl:p-3"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[11px] font-semibold text-[#111111]">
          18,920 Sessions
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#16A34A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
          Healthy
        </span>
      </div>

      {/* Simplified 3-Node Horizontal Flow */}
      <div className="flex min-w-0 items-center justify-between gap-1">
        <span className="rounded-md border border-[#E5E7EB] bg-[#FAFAFB] px-2 py-1 font-mono text-[10.5px] font-semibold text-[#111111]">
          PPPoE
        </span>

        <svg viewBox="0 0 24 14" className="h-3.5 w-4 shrink-0" aria-hidden="true">
          <path d="M 0 7 L 24 7" stroke="#F45B0A" strokeOpacity={0.6} strokeWidth={1.6} />
          {shouldAnimate && (
            <circle r="2.2" fill="#F45B0A">
              <animateMotion dur="1.4s" repeatCount="indefinite" path="M 0 7 L 24 7" />
            </circle>
          )}
        </svg>

        <span className="rounded-md border border-[#FED7AA] bg-[#FFF7ED] px-2.5 py-1 text-[11px] font-bold text-[#F45B0A]">
          vBNG
        </span>

        <svg viewBox="0 0 24 14" className="h-3.5 w-4 shrink-0" aria-hidden="true">
          <path d="M 0 7 L 24 7" stroke="#16A34A" strokeOpacity={0.6} strokeWidth={1.6} />
          {shouldAnimate && (
            <circle r="2.2" fill="#16A34A">
              <animateMotion dur="1.4s" repeatCount="indefinite" path="M 0 7 L 24 7" />
            </circle>
          )}
        </svg>

        <span className="inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-[#FAFAFB] px-2 py-1 font-mono text-[10.5px] font-semibold text-[#111111]">
          <Server className="h-3 w-3 shrink-0 text-[#16A34A]" aria-hidden="true" />
          x86
        </span>
      </div>
    </div>
  );
}
