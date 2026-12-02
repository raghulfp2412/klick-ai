"use client";

import { m, useInView, useReducedMotion } from "framer-motion";
import { Wifi } from "lucide-react";
import { useRef } from "react";

/**
 * Clean, readable Wi-Fi hotspot & OTP status preview.
 * Pauses continuous pulse rings when scrolled offscreen.
 */
export function HotspotPreview() {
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
        <div className="flex min-w-0 items-center gap-2">
          <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#FFF3EB] text-[#F45B0A]">
            {shouldAnimate && (
              <m.span
                aria-hidden="true"
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 rounded-md border border-[#F45B0A]/40"
              />
            )}
            <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="truncate text-xs font-semibold text-[#111111]">
            342 Connected
          </span>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-2 py-0.5 text-[11px] font-semibold text-[#16A34A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
          Online
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 rounded-md border border-[#E5E7EB] bg-[#FAFAFB] px-2.5 py-1">
        <span className="truncate text-[11px] font-medium text-[#111111]">
          OTP Portal
        </span>
        <span className="shrink-0 rounded bg-[#F45B0A] px-2 py-0.5 text-[10.5px] font-semibold text-white">
          Access OK
        </span>
      </div>
    </div>
  );
}
