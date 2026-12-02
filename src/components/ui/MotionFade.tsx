"use client";

import { m, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

interface MotionFadeProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

/**
 * Reusable Framer Motion fade-and-rise reveal wrapper for UI blocks.
 */
export function MotionFade({
  children,
  delay = 0,
  duration = 0.45,
  yOffset = 12,
  className,
  ...props
}: MotionFadeProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </m.div>
  );
}
