"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AnimatedStatValueProps {
  value: string;
  duration?: number;
  replayOnView?: boolean;
  className?: string;
}

function interpolateNumericTokens(value: string, progress: number): string {
  return value
    .split(/(\d+)/)
    .map((segment) => {
      if (!/^\d+$/.test(segment)) return segment;
      const target = Number.parseInt(segment, 10);
      return String(Math.round(target * progress));
    })
    .join("");
}

/**
 * Animates every numeric token inside a metric string from 0 to its target
 * when entering the viewport (with optional replay on re-entry).
 */
export function AnimatedStatValue({
  value,
  duration = 1.35,
  replayOnView = false,
  className,
}: AnimatedStatValueProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: !replayOnView,
    amount: 0.35,
  });
  const prefersReducedMotion = useReducedMotion();

  const [progress, setProgress] = useState<number>(1);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    if (!isInView) {
      if (replayOnView) {
        const resetFrame = window.requestAnimationFrame(() => {
          setProgress(0);
        });
        return () => window.cancelAnimationFrame(resetFrame);
      }
      return;
    }

    if (!replayOnView && hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const controls = animate(0, 1, {
      duration,
      ease: replayOnView ? "easeOut" : [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setProgress(latest);
      },
      onComplete: () => {
        setProgress(1);
      },
    });

    return () => controls.stop();
  }, [duration, isInView, prefersReducedMotion, replayOnView]);

  const renderedValue = useMemo(
    () =>
      prefersReducedMotion
        ? value
        : interpolateNumericTokens(value, progress),
    [prefersReducedMotion, progress, value]
  );

  return (
    <span
      ref={ref}
      aria-label={value}
      className={cn("inline-block tabular-nums text-[#10151f]", className)}
    >
      {renderedValue}
    </span>
  );
}
