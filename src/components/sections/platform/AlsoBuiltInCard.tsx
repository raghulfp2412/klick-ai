"use client";

import { m } from "framer-motion";
import {
  Navigation,
  Plug,
  SlidersHorizontal,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import type { AlsoBuiltInIconKey, AlsoBuiltInItem } from "@/types/platform";

interface AlsoBuiltInCardProps {
  item: AlsoBuiltInItem;
  index: number;
}

const ALSO_BUILT_IN_ICONS: Record<AlsoBuiltInIconKey, LucideIcon> = {
  navigation: Navigation,
  "sliders-horizontal": SlidersHorizontal,
  plug: Plug,
  smartphone: Smartphone,
};

/**
 * Horizontal feature card for the "ALSO BUILT IN" row:
 * 48px rounded orange-tinted icon square on the left, title + description on the right.
 */
export function AlsoBuiltInCard({ item, index }: AlsoBuiltInCardProps) {
  const Icon = ALSO_BUILT_IN_ICONS[item.icon];

  return (
    <m.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.35,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full min-w-0 items-center gap-3.5 rounded-[16px] border border-[#E5E7EB] bg-white p-4 shadow-[0_4px_16px_-6px_rgba(16,21,31,0.06),0_1px_3px_rgba(16,21,31,0.04)] transition-all duration-200 hover:border-[#D1D5DB] hover:shadow-[0_8px_20px_-8px_rgba(16,21,31,0.09),0_2px_8px_-2px_rgba(16,21,31,0.05)] sm:p-5 lg:gap-3 lg:p-4 xl:gap-4 xl:p-5"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#FFF3EB] text-[#F45B0A] xl:h-12 xl:w-12 xl:rounded-[13px]">
        <Icon className="h-[20px] w-[20px] xl:h-[22px] xl:w-[22px]" aria-hidden="true" />
      </span>

      <div className="min-w-0">
        <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-[#111111] xl:text-[16px]">
          {item.title}
        </h3>
        <p className="mt-1 text-[13.5px] font-normal leading-[1.55] text-[#666666] xl:text-[14px]">
          {item.description}
        </p>
      </div>
    </m.article>
  );
}
