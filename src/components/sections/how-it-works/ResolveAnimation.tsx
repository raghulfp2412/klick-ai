"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { UserCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ResolveAnimationProps {
  isInView: boolean;
  isActive: boolean;
  replayTrigger: number;
}

/**
 * Minimalist automated incident resolution workflow for Stage 03 (RESOLVE).
 */
export function ResolveAnimation({
  isInView,
  isActive,
  replayTrigger,
}: ResolveAnimationProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<number>(prefersReducedMotion ? 4 : 1);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    let timerId: number | undefined;
    let current = 1;

    const advance = () => {
      timerId = window.setTimeout(
        () => {
          current = current >= 4 ? 1 : current + 1;
          setStage(current);
          advance();
        },
        current === 4 ? 2500 : 950
      );
    };

    const startTimer = window.setTimeout(() => {
      current = 1;
      setStage(1);
      advance();
    }, 0);

    return () => {
      window.clearTimeout(startTimer);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [isInView, prefersReducedMotion, replayTrigger]);

  const s = prefersReducedMotion ? 4 : stage;
  const progressPercent = (s / 4) * 100;

  const badge =
    s === 1
      ? { label: "Alert", cls: "border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]" }
      : s === 2
        ? { label: "Assigned", cls: "border-[#FED7AA] bg-[#FFF3EB] text-[#F45B0A]" }
        : s === 3
          ? { label: "Notified", cls: "border-[#FED7AA] bg-[#FFF3EB] text-[#F45B0A]" }
          : { label: "Resolved", cls: "border-[#BBF7D0] bg-[#F0FDF4] text-[#16A34A]" };

  return (
    <div
      className={cn(
        "flex h-full flex-col justify-between rounded-xl border bg-white p-2.5 transition-colors duration-200",
        isActive ? "border-[#FED7AA]" : "border-[#E5E7EB]"
      )}
    >
      {/* Slim Animated Progress Bar */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
        <m.div
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "h-full rounded-full transition-colors duration-300",
            s === 4 ? "bg-[#16A34A]" : "bg-[#F45B0A]"
          )}
        />
      </div>

      {/* Minimal Ticket Summary */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="font-mono text-xs font-bold text-[#111111]">
              INC-4092
            </span>
            <p className="mt-0.5 text-xs text-[#666666]">
              ONU optical power drift
            </p>
          </div>

          <AnimatePresence mode="wait">
            <m.span
              key={badge.label}
              initial={{ opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -2 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                badge.cls
              )}
            >
              {badge.label}
            </m.span>
          </AnimatePresence>
        </div>

        <m.div
          animate={{ opacity: s >= 2 ? 1 : 0.35 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-2 text-[11px] font-medium text-[#111111]"
        >
          <UserCheck
            className={cn(
              "h-3.5 w-3.5 shrink-0",
              s >= 2 ? "text-[#F45B0A]" : "text-[#666666]"
            )}
            aria-hidden="true"
          />
          <span>Field technician assigned</span>
        </m.div>
      </div>

      {/* Single Clean Outcome Bar */}
      <div className="h-[30px]">
        <AnimatePresence mode="wait">
          {s === 4 ? (
            <m.div
              key="resolved"
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.2 }}
              className="flex h-full items-center justify-between rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-2.5"
            >
              <span className="flex items-center gap-2 text-[11px] font-semibold text-[#111111]">
                <svg
                  viewBox="0 0 20 20"
                  className="h-4 w-4 shrink-0 text-[#16A34A]"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.6" />
                  <m.path
                    d="M6.5 10.2 L8.9 12.6 L13.8 7.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.35 }}
                  />
                </svg>
                Resolved successfully
              </span>
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
            </m.div>
          ) : (
            <m.div
              key="active"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex h-full items-center justify-between rounded-lg border border-[#E5E7EB] bg-[#FAFAFB] px-2.5 text-[11px] text-[#666666]"
            >
              <span>
                {s === 3
                  ? "Notifying team via channels..."
                  : "Closing incident loop..."}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#F45B0A]" />
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
