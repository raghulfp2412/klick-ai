"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import type { ShowcaseSlideMeta } from "@/types/showcase";
import { cn } from "@/lib/utils";

interface CarouselIndicatorsProps {
  slides: ShowcaseSlideMeta[];
  activeIndex: number;
  durationMs?: number;
  onSelect: (index: number) => void;
  className?: string;
}

/**
 * Bottom navigation bar for the ProductShowcase carousel.
 * Smoothly expands the active pill and animates an orange progress fill
 * synchronized with the current slide's autoplay duration.
 */
export function CarouselIndicators({
  slides,
  activeIndex,
  durationMs = 3000,
  onSelect,
  className,
}: CarouselIndicatorsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "flex items-center justify-between border-t border-[#E5E7EB] bg-white px-5 py-3",
        className
      )}
    >
      <div
        className="flex items-center gap-2"
        role="tablist"
        aria-label="Product showcase slides"
      >
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;

          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View ${slide.title}`}
              onClick={() => onSelect(idx)}
              className="group relative flex h-5 cursor-pointer touch-manipulation items-center rounded-full px-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F45B0A]/60 focus-visible:ring-offset-2"
            >
              <m.span
                initial={false}
                animate={{
                  width: isActive ? 32 : 10,
                }}
                transition={{
                  type: "spring",
                  stiffness: 360,
                  damping: 30,
                }}
                className={cn(
                  "relative block h-1.5 overflow-hidden rounded-full transition-colors duration-200",
                  isActive
                    ? "bg-[#FED7AA]"
                    : "bg-[#E5E7EB] group-hover:bg-[#D1D5DB]"
                )}
              >
                {isActive && (
                  <m.span
                    key={`progress-${activeIndex}`}
                    initial={
                      prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }
                    }
                    animate={{ scaleX: 1 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.2 }
                        : {
                            duration: durationMs / 1000,
                            ease: "linear",
                          }
                    }
                    className="absolute inset-0 origin-left rounded-full bg-[#F45B0A]"
                  />
                )}
              </m.span>
            </button>
          );
        })}
      </div>

      <div className="relative h-4 w-12 overflow-hidden text-right font-mono text-[11px] font-medium tracking-wider text-[#666666]">
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={activeIndex}
            initial={
              prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
            }
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="block"
          >
            0{activeIndex + 1} / 0{slides.length}
          </m.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
