"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface DetectAnimationProps {
  isInView: boolean;
  isActive: boolean;
  replayTrigger: number;
}

const DETECT_STAGES = [
  { power: "-19.4 dBm", isDrift: false },
  { power: "-23.8 dBm", isDrift: true },
  { power: "-28.4 dBm", isDrift: true },
];

/**
 * Minimalist live telemetry waveform & drift alert visualization for Stage 02 (DETECT).
 */
export function DetectAnimation({
  isInView,
  isActive,
  replayTrigger,
}: DetectAnimationProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stageIdx, setStageIdx] = useState<number>(
    prefersReducedMotion ? 2 : 0
  );

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    let timerId: number | undefined;
    let idx = 0;

    const tick = () => {
      timerId = window.setTimeout(
        () => {
          idx = (idx + 1) % DETECT_STAGES.length;
          setStageIdx(idx);
          tick();
        },
        idx === 2 ? 2500 : 1200
      );
    };

    const startTimer = window.setTimeout(() => {
      idx = 0;
      setStageIdx(0);
      tick();
    }, 0);

    return () => {
      window.clearTimeout(startTimer);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [isInView, prefersReducedMotion, replayTrigger]);

  const current = prefersReducedMotion
    ? DETECT_STAGES[2]
    : DETECT_STAGES[stageIdx];

  return (
    <div
      className={cn(
        "flex h-full flex-col justify-between rounded-xl border bg-white p-2.5 transition-colors duration-200",
        isActive ? "border-[#FED7AA]" : "border-[#E5E7EB]"
      )}
    >
      {/* Top Minimal Header */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-[#111111]">
          ONU · PON 3
        </span>
        <span
          className={cn(
            "font-mono text-[11px] font-semibold transition-colors duration-200",
            current.isDrift ? "text-[#DC2626]" : "text-[#16A34A]"
          )}
        >
          {current.power}
        </span>
      </div>

      {/* Clean Optical Signal Waveform */}
      <div className="relative h-14 w-full overflow-hidden rounded-lg bg-[#FAFAFB]">
        {!prefersReducedMotion && isInView && (
          <m.div
            aria-hidden="true"
            animate={{ x: ["-30%", "380%"] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#F45B0A]/15 to-transparent"
          />
        )}

        <svg
          viewBox="0 0 300 64"
          className="h-full w-full"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="32"
            x2="300"
            y2="32"
            stroke="#E5E7EB"
            strokeDasharray="3 3"
            strokeWidth={1}
          />
          <m.path
            d={
              current.isDrift
                ? "M 0 32 Q 25 20, 50 32 T 100 32 T 150 32 Q 175 32, 195 52 Q 215 10, 235 48 T 300 32"
                : "M 0 32 Q 25 20, 50 32 T 100 32 T 150 32 T 200 32 T 250 32 T 300 32"
            }
            fill="none"
            stroke={current.isDrift ? "#DC2626" : "#16A34A"}
            strokeWidth={2}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      </div>

      {/* Single Clean Status / Alert Bar */}
      <div className="h-[30px]">
        <AnimatePresence mode="wait">
          {current.isDrift ? (
            <m.div
              key="drift-alert"
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.2 }}
              className="flex h-full items-center justify-between rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-2.5"
            >
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#DC2626]">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Optical power drift detected
              </span>
              <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
            </m.div>
          ) : (
            <m.div
              key="healthy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex h-full items-center justify-between rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-2.5 text-[11px] font-medium text-[#16A34A]"
            >
              <span>All optical levels healthy</span>
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
