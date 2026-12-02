"use client";

import { m, useReducedMotion } from "framer-motion";

/**
 * Clean, high-legibility subscriber authentication & capacity bar for AAA / Radius.
 */
export function AAARadiusPreview() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex min-h-[84px] w-full min-w-0 flex-col justify-between gap-2.5 rounded-lg border border-[#E5E7EB] bg-white p-3 sm:h-[86px] xl:h-[90px]">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-xs font-semibold text-[#111111]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]" />
          <span className="truncate">12,480 Active</span>
        </span>
        <span className="shrink-0 font-mono text-[11px] font-semibold text-[#16A34A]">
          99.8% Auth
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
        <m.div
          initial={prefersReducedMotion ? { width: "74%" } : { width: "20%" }}
          whileInView={{ width: "74%" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-[#F45B0A]"
        />
      </div>
    </div>
  );
}
