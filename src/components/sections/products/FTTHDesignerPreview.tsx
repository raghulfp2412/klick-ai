"use client";

import { m, useReducedMotion } from "framer-motion";

/**
 * High-legibility GIS fiber planning preview (OLT -> Splitter -> Drops).
 */
export function FTTHDesignerPreview() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="flex min-h-[84px] w-full min-w-0 flex-col justify-between overflow-hidden rounded-lg border border-[#E5E7EB] bg-white p-2 sm:h-[86px] xl:h-[90px]"
      style={{
        backgroundImage: "radial-gradient(#E5E7EB 1px, transparent 1px)",
        backgroundSize: "14px 14px",
      }}
    >
      <div className="flex items-center justify-between px-1 text-[10.5px] font-medium">
        <span className="inline-flex items-center gap-1 text-[#16A34A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
          Built
        </span>
        <span className="inline-flex items-center gap-1 text-[#F45B0A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F45B0A]" />
          Planned
        </span>
      </div>

      <svg
        viewBox="0 0 240 58"
        className="h-[52px] w-full select-none xl:h-[56px]"
        role="img"
        aria-label="Fiber route planning from OLT to Splitter and drops"
      >
        <m.path
          d="M 48 29 L 88 29"
          fill="none"
          stroke="#16A34A"
          strokeWidth={2}
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        />
        <m.path
          d="M 148 29 C 168 29, 170 15, 190 15"
          fill="none"
          stroke="#16A34A"
          strokeWidth={2}
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1 }}
        />
        <m.path
          d="M 148 29 C 168 29, 170 43, 190 43"
          fill="none"
          stroke="#F45B0A"
          strokeWidth={2}
          strokeDasharray="4 3"
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.2 }}
        />

        {/* OLT */}
        <rect x="4" y="16" width="44" height="26" rx="6" fill="#FFFFFF" stroke="#BBF7D0" />
        <text x="26" y="33" textAnchor="middle" fill="#111111" fontSize="10.5" fontWeight="600">
          OLT
        </text>

        {/* Splitter */}
        <rect x="88" y="16" width="60" height="26" rx="6" fill="#FFFFFF" stroke="#E5E7EB" />
        <text x="118" y="33" textAnchor="middle" fill="#111111" fontSize="10.5" fontWeight="600">
          Splitter
        </text>

        {/* Built Drop */}
        <rect x="190" y="4" width="46" height="22" rx="6" fill="#FFFFFF" stroke="#BBF7D0" />
        <text x="213" y="19" textAnchor="middle" fill="#16A34A" fontSize="10" fontWeight="600">
          Live
        </text>

        {/* Planned Drop */}
        <rect x="190" y="32" width="46" height="22" rx="6" fill="#FFF7ED" stroke="#FED7AA" />
        <text x="213" y="47" textAnchor="middle" fill="#F45B0A" fontSize="10" fontWeight="600">
          Plan
        </text>
      </svg>
    </div>
  );
}
