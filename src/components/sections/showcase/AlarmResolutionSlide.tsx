"use client";

import { m, useReducedMotion, type Variants } from "framer-motion";
import { Check, CheckCircle2 } from "lucide-react";
import { ALARM_RESOLUTION_DATA } from "@/data/showcase";
import type { AlarmResolutionData } from "@/types/showcase";
import { ChannelLogo } from "./ChannelLogo";

interface AlarmResolutionSlideProps {
  data?: AlarmResolutionData;
}

const INITIAL_DELAY_S = 0.12;
const STAGGER_DELAY_S = 0.22;
const BANNER_REVEAL_DELAY_S = 1.4;

const GRID_VARIANTS: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: INITIAL_DELAY_S,
      staggerChildren: STAGGER_DELAY_S,
    },
  },
};

const CARD_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    x: -24,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.38,
      ease: "easeOut",
    },
  },
};

/**
 * Slide 02 — Alarm to resolution
 * Displays OLT · PON 3 link restoration card, sequential 2×2 multi-channel alert
 * dispatch cards (WhatsApp, Telegram, SMS, Email), followed by the green MTTR resolution banner.
 */
export function AlarmResolutionSlide({
  data = ALARM_RESOLUTION_DATA,
}: AlarmResolutionSlideProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      {/* Top Status Card */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 shadow-[0_1px_2px_rgba(16,21,31,0.04)] sm:px-4 sm:py-3">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FED7AA] bg-[#FFF7ED]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F45B0A]" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="text-xs font-semibold text-[#10151f] sm:text-sm">
                {data.sourceLabel}
              </span>
              <span className="rounded bg-[#F4F4F5] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#666666]">
                {data.incidentCode}
              </span>
            </div>
            <p className="truncate text-[10.5px] text-[#666666] sm:text-[11px]">
              Optical signal &amp; subscriber traffic verified
            </p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-2.5 py-1 text-[11px] font-semibold text-[#16A34A] sm:text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
          {data.statusLabel}
        </span>
      </div>

      {/* 2 × 2 Notification Channels Grid — Sequential Left-to-Right Reveal */}
      <m.div
        variants={GRID_VARIANTS}
        initial={prefersReducedMotion ? "visible" : "hidden"}
        animate="visible"
        className="grid flex-1 grid-cols-1 gap-2 min-[360px]:grid-cols-2 sm:gap-2.5"
      >
        {data.channels.map((channel, index) => {
          const cardStartDelay = INITIAL_DELAY_S + index * STAGGER_DELAY_S;

          return (
            <m.div
              key={channel.id}
              variants={CARD_VARIANTS}
              className="flex min-w-0 flex-col justify-between rounded-[16px] border border-[#E5E7EB] bg-white px-3 py-2 shadow-[0_1px_2px_rgba(16,21,31,0.04)] sm:rounded-[20px] sm:px-3.5 sm:py-2.5"
            >
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                  <ChannelLogo channelId={channel.id} />
                  <span className="truncate text-[11.5px] font-semibold text-[#10151f] sm:text-xs">
                    {channel.name}
                  </span>
                </div>
                <m.span
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }
                  }
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: 0.22,
                    delay: prefersReducedMotion ? 0 : cardStartDelay + 0.12,
                    ease: "easeOut",
                  }}
                  className="font-mono text-[10px] text-[#666666]"
                >
                  {channel.timestamp}
                </m.span>
              </div>

              <div className="mt-2 flex items-center justify-between border-t border-[#F3F4F6] pt-2">
                <m.span
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -6 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.24,
                    delay: prefersReducedMotion ? 0 : cardStartDelay + 0.15,
                    ease: "easeOut",
                  }}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#10151f]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F45B0A]" />
                  {channel.status}
                </m.span>

                <m.span
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.5 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.22,
                    delay: prefersReducedMotion ? 0 : cardStartDelay + 0.22,
                    ease: "easeOut",
                  }}
                  className="inline-flex items-center justify-center"
                >
                  <Check
                    className="h-3.5 w-3.5 text-[#16A34A]"
                    aria-hidden="true"
                  />
                </m.span>
              </div>
            </m.div>
          );
        })}
      </m.div>

      {/* Bottom Green Success Banner — Appears After All 4 Channel Cards */}
      <m.div
        initial={
          prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.4,
          delay: prefersReducedMotion ? 0 : BANNER_REVEAL_DELAY_S,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex items-center justify-between rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-3.5 py-2.5"
      >
        <div className="flex items-center gap-2">
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-[#16A34A]"
            aria-hidden="true"
          />
          <span className="text-xs font-semibold text-[#10151f]">
            {data.resolutionBanner}
          </span>
        </div>
        <span className="hidden font-mono text-[10px] font-semibold uppercase tracking-wider text-[#16A34A] sm:inline">
          SLA Met
        </span>
      </m.div>
    </div>
  );
}
