"use client";

import type { ReactNode } from "react";
import type { ProcessStepItem } from "@/types/howItWorks";
import { cn } from "@/lib/utils";

interface ProcessCardProps {
  step: ProcessStepItem;
  isActive: boolean;
  onSelect: () => void;
  children: ReactNode;
  className?: string;
}

/**
 * Interactive workflow showcase card with step header, generously sized middle
 * visualization stage, and bottom explanation.
 */
export function ProcessCard({
  step,
  isActive,
  onSelect,
  children,
  className,
}: ProcessCardProps) {
  return (
    <div
      role="button"
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      tabIndex={0}
      aria-pressed={isActive}
      className={cn(
        "flex h-full min-w-0 cursor-pointer touch-manipulation flex-col justify-between rounded-[16px] border bg-white p-4 transition-all duration-200 active:scale-[0.995] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F45B0A]/50 focus-visible:ring-offset-2",
        isActive
          ? "border-[#F45B0A]/70 shadow-[0_14px_32px_-12px_rgba(244,91,10,0.16),0_4px_12px_-4px_rgba(16,21,31,0.06)]"
          : "border-[#E5E7EB] shadow-[0_4px_16px_-6px_rgba(16,21,31,0.06),0_1px_3px_rgba(16,21,31,0.04)] hover:border-[#F45B0A]/55",
        className
      )}
    >
      {/* Top Row: Step Number, Process Title & Status Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold transition-colors duration-200",
              isActive
                ? "bg-[#F45B0A] text-white"
                : "bg-[#FFF3EB] text-[#F45B0A]"
            )}
          >
            {step.stepNumber}
          </span>
          <h3 className="text-[13.5px] font-bold tracking-[0.06em] text-[#111111] sm:text-[14px]">
            {step.title}
          </h3>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E5E7EB] bg-[#FAFAFB] px-2 py-0.5 text-[10.5px] font-medium text-[#111111]">
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isActive ? "bg-[#F45B0A]" : "bg-[#16A34A]"
            )}
          />
          {step.statusLabel}
        </span>
      </div>

      {/* Middle: Main Animated Visualization Stage */}
      <div className="my-2.5 min-h-[164px] w-full overflow-hidden rounded-[13px] border border-[#E5E7EB] bg-[#FAFAFB] p-2 sm:h-[172px]">
        {children}
      </div>

      {/* Bottom: Concise Process Explanation */}
      <p className="text-[13px] leading-snug text-[#666666]">
        {step.description}
      </p>
    </div>
  );
}
