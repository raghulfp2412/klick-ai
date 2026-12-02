"use client";

import { m } from "framer-motion";
import { RequestDemoButton } from "@/components/ui";
import type { PlatformCtaData } from "@/types/platform";

interface PlatformCTAProps {
  cta: PlatformCtaData;
}

/**
 * Two-column-spanning final CTA card in Row 3 of the Platform feature grid.
 */
export function PlatformCTA({ cta }: PlatformCTAProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full min-w-0 flex-col items-center justify-between gap-4 rounded-[14px] border border-[#FED7AA] bg-[#FFFBF8] p-4 text-center shadow-[0_4px_16px_-6px_rgba(244,91,10,0.10),0_1px_3px_rgba(16,21,31,0.04)] transition-all duration-200 hover:border-[#F45B0A]/70 hover:shadow-[0_10px_24px_-8px_rgba(244,91,10,0.18),0_2px_8px_-2px_rgba(16,21,31,0.06)] sm:col-span-2 sm:flex-row sm:items-center sm:px-6 sm:py-5 sm:text-left lg:col-span-2"
    >
      <div className="min-w-0 max-w-[360px]">
        <h3 className="text-lg font-bold leading-snug tracking-tight text-[#10151f] sm:text-[19px]">
          {cta.heading}
        </h3>
        <p className="mt-1 text-[13.5px] leading-snug text-[#666666]">
          {cta.description}
        </p>
      </div>

      <div className="w-full shrink-0 sm:w-auto">
        <RequestDemoButton
          href={cta.href}
          label={cta.buttonLabel}
          className="w-full sm:w-auto"
        />
      </div>
    </m.div>
  );
}
