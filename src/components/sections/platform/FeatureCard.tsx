"use client";

import { m } from "framer-motion";
import {
  BellRing,
  Handshake,
  Headphones,
  LayoutDashboard,
  Map,
  MessagesSquare,
  Network,
  PhoneCall,
  RadioTower,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { PlatformFeatureItem, PlatformIconKey } from "@/types/platform";

interface FeatureCardProps {
  feature: PlatformFeatureItem;
  index: number;
}

const FEATURE_ICONS: Record<PlatformIconKey, LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  network: Network,
  "radio-tower": RadioTower,
  map: Map,
  users: Users,
  handshake: Handshake,
  "phone-call": PhoneCall,
  headphones: Headphones,
  "bell-ring": BellRing,
  "messages-square": MessagesSquare,
};

/**
 * Individual ISP platform pillar card with rounded orange icon container,
 * top-right index number, bold title, and supporting description.
 */
export function FeatureCard({ feature, index }: FeatureCardProps) {
  const Icon = FEATURE_ICONS[feature.icon];

  return (
    <m.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.03, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full min-w-0 flex-col justify-between rounded-[14px] border border-[#E5E7EB] bg-white p-4 shadow-[0_4px_16px_-6px_rgba(16,21,31,0.06),0_1px_3px_rgba(16,21,31,0.04)] transition-all duration-200 hover:border-[#F45B0A]/70 hover:shadow-[0_10px_24px_-8px_rgba(244,91,10,0.16),0_2px_8px_-2px_rgba(16,21,31,0.06)] xl:p-5"
    >
      <div>
        {/* Top Row: Rounded Icon Container & Feature Number */}
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF3EB] text-[#F45B0A] transition-colors duration-200 group-hover:bg-[#FFE6D4]">
            <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
          </span>

          <span className="font-mono text-xs font-medium text-[#666666]">
            {feature.number}
          </span>
        </div>

        {/* Middle: Feature Title */}
        <h3 className="mt-3.5 text-[15.5px] font-semibold leading-snug tracking-tight text-[#10151f]">
          {feature.title}
        </h3>
      </div>

      {/* Bottom: Feature Description */}
      <p className="mt-1.5 text-[13.5px] leading-snug text-[#666666]">
        {feature.description}
      </p>
    </m.article>
  );
}
