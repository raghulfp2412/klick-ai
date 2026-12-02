"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TypingWordProps {
  word: string;
  delayMs?: number;
  stepMs?: number;
  eraseMs?: number;
  holdMs?: number;
  className?: string;
}

/**
 * Continuously loops a character-by-character typing and erasing animation for
 * a single word without a blinking cursor bar, reserving full width to avoid layout shift.
 * Pauses automatically when scrolled out of view.
 */
export function TypingWord({
  word,
  delayMs = 240,
  stepMs = 150,
  eraseMs = 95,
  holdMs = 1600,
  className,
}: TypingWordProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState<number>(
    prefersReducedMotion ? word.length : 0
  );

  useEffect(() => {
    if (prefersReducedMotion || !isInView || word.length === 0) return;

    let timerId: number | undefined;
    let count = 0;
    let direction: "typing" | "deleting" = "typing";

    const scheduleNext = (waitMs: number) => {
      timerId = window.setTimeout(() => {
        if (document.hidden) {
          scheduleNext(400);
          return;
        }
        if (direction === "typing") {
          count += 1;
          setVisibleCount(count);

          if (count >= word.length) {
            direction = "deleting";
            scheduleNext(holdMs);
          } else {
            scheduleNext(stepMs);
          }
          return;
        }

        count -= 1;
        setVisibleCount(count);

        if (count <= 0) {
          direction = "typing";
          scheduleNext(320);
        } else {
          scheduleNext(eraseMs);
        }
      }, waitMs);
    };

    scheduleNext(delayMs);

    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [delayMs, eraseMs, holdMs, isInView, prefersReducedMotion, stepMs, word]);

  const displayText = prefersReducedMotion
    ? word
    : word.slice(0, visibleCount);

  return (
    <span ref={ref} aria-label={word} className={cn("relative inline-block", className)}>
      <span className="invisible" aria-hidden="true">
        {word}
      </span>
      <span className="absolute top-0 left-0" aria-hidden="true">
        {displayText}
      </span>
    </span>
  );
}
