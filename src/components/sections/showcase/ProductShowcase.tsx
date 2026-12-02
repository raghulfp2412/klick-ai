"use client";

import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { SHOWCASE_AUTOPLAY_MS, SHOWCASE_SLIDES } from "@/data/showcase";
import { cn } from "@/lib/utils";
import { AlarmResolutionSlide } from "./AlarmResolutionSlide";
import { CarouselIndicators } from "./CarouselIndicators";
import { MinnonAIChatSlide } from "./MinnonAIChatSlide";
import { NetworkPulseSlide } from "./NetworkPulseSlide";

interface ProductShowcaseProps {
  className?: string;
}

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 18 : -18,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -18 : 18,
  }),
};

/**
 * Browser-style animated SaaS product showcase carousel.
 * Cycles through Network Pulse, Alarm to Resolution, and Minnon AI slides
 * with hover-pause, indicator controls, and mobile touch swipe support.
 */
export function ProductShowcase({ className }: ProductShowcaseProps) {
  const showcaseRef = useRef<HTMLElement>(null);
  const isInView = useInView(showcaseRef, { amount: 0.1 });
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const totalSlides = SHOWCASE_SLIDES.length;
  const activeSlide = SHOWCASE_SLIDES[activeIndex];

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      if (normalized === activeIndex) return;
      setDirection(normalized > activeIndex ? 1 : -1);
      setActiveIndex(normalized);
    },
    [activeIndex, totalSlides]
  );

  const stepSlide = useCallback(
    (delta: number) => {
      setDirection(delta >= 0 ? 1 : -1);
      setActiveIndex((prev) => ((prev + delta) % totalSlides + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const activeDurationMs = activeIndex === 2 ? 4000 : SHOWCASE_AUTOPLAY_MS;
  const autoplayPaused = isPaused || !isInView || Boolean(prefersReducedMotion);

  useEffect(() => {
    if (autoplayPaused) return;

    const timer = window.setTimeout(() => {
      stepSlide(1);
    }, activeDurationMs);

    return () => window.clearTimeout(timer);
  }, [activeDurationMs, activeIndex, autoplayPaused, stepSlide]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    setIsPaused(true);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;
    setIsPaused(false);

    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      stepSlide(dx < 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepSlide(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepSlide(-1);
    }
  };

  return (
    <section
      ref={showcaseRef}
      aria-label="Product interface showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={cn(
        "flex min-h-[395px] w-full max-w-[575px] flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white shadow-[0_24px_60px_-15px_rgba(16,21,31,0.10),0_4px_16px_-4px_rgba(16,21,31,0.05)] focus:outline-none sm:h-[420px] lg:h-[405px] xl:h-[430px]",
        className
      )}
    >
      {/* Browser-Style Top Header */}
      <header className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-[#E5E7EB] bg-white px-3 sm:px-5">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
          {/* Three Window Indicator Dots */}
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
          </div>

          <span className="h-3.5 w-px shrink-0 bg-[#E5E7EB]" aria-hidden="true" />

          {/* Dynamic Slide Title */}
          <div className="relative h-5 min-w-0 flex-1 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <m.h2
                key={activeSlide.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="truncate text-xs font-semibold tracking-tight text-[#10151f] sm:text-[13px]"
              >
                {activeSlide.title}
              </m.h2>
            </AnimatePresence>
          </div>
        </div>

        {/* Green Live Status Indicator */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-2.5 py-1">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16A34A] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#16A34A]" />
          </span>
          <span className="text-[11px] font-semibold text-[#16A34A]">
            {activeSlide.statusLabel}
          </span>
        </div>
      </header>

      {/* Main Visual Content Area */}
      <div className="relative flex-1 overflow-hidden bg-[#FAFAFB] p-3.5 sm:p-4">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <m.div
            key={activeSlide.id}
            custom={direction}
            variants={SLIDE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            {activeIndex === 0 && (
              <NetworkPulseSlide isActiveInView={isInView} />
            )}
            {activeIndex === 1 && <AlarmResolutionSlide />}
            {activeIndex === 2 && <MinnonAIChatSlide />}
          </m.div>
        </AnimatePresence>
      </div>

      {/* Bottom Carousel Navigation Indicators */}
      <CarouselIndicators
        slides={SHOWCASE_SLIDES}
        activeIndex={activeIndex}
        durationMs={activeDurationMs}
        onSelect={goToSlide}
      />
    </section>
  );
}
