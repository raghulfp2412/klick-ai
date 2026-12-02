"use client";

import { m, useReducedMotion } from "framer-motion";
import { WhatsAppIcon } from "@/components/ui";
import { FINAL_CTA_DATA } from "@/data/cta";

interface FloatingWhatsAppButtonProps {
  href?: string;
}

const WAVE_DELAYS = [0, 0.75, 1.5];

/**
 * Global floating WhatsApp contact button pinned at bottom-right (24px, 24px).
 * Features a 66px green circular surface, concentric ripple wave animations,
 * hover tooltip ("Chat with us"), and reduced-motion support.
 */
export function FloatingWhatsAppButton({
  href = FINAL_CTA_DATA.contact.whatsappHref,
}: FloatingWhatsAppButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 sm:right-6 sm:bottom-6">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative flex h-14 w-14 touch-manipulation items-center justify-center rounded-full bg-[#16A34A] text-white shadow-[0_12px_28px_-6px_rgba(22,163,74,0.45)] transition-all duration-200 hover:scale-105 hover:bg-[#15803D] hover:shadow-[0_16px_34px_-6px_rgba(22,163,74,0.55)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10151f] sm:h-[58px] sm:w-[58px] lg:h-16 lg:w-16"
      >
        {/* Concentric Expanding WhatsApp Wave Rings */}
        {!prefersReducedMotion &&
          WAVE_DELAYS.map((delay) => (
            <m.span
              key={delay}
              aria-hidden="true"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ scale: [1, 1.55], opacity: [0.5, 0] }}
              transition={{
                duration: 2.25,
                delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="pointer-events-none absolute inset-0 rounded-full border border-[#16A34A]/50 bg-[#16A34A]/20"
            />
          ))}

        <WhatsAppIcon className="relative h-6 w-6 text-white sm:h-[26px] sm:w-[26px] lg:h-7 lg:w-7" />

        {/* Hover / Focus Tooltip (Desktop & Tablet) */}
        <span
          role="tooltip"
          className="pointer-events-none absolute right-full mr-3.5 hidden whitespace-nowrap rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#111111] opacity-0 shadow-[0_8px_20px_-6px_rgba(16,21,31,0.14)] transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
        >
          Chat with us
        </span>
      </a>
    </div>
  );
}
