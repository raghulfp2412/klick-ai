"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout";
import { MotionFade } from "@/components/ui";
import {
  HOW_IT_WORKS_HEADER,
  HOW_IT_WORKS_METRICS,
  HOW_IT_WORKS_STEPS,
} from "@/data/howItWorks";
import type {
  HowItWorksHeaderData,
  HowItWorksMetricItem,
  ProcessStepId,
  ProcessStepItem,
} from "@/types/howItWorks";
import { cn } from "@/lib/utils";
import { ConnectAnimation } from "./ConnectAnimation";
import { DetectAnimation } from "./DetectAnimation";
import { HowItWorksMetrics } from "./HowItWorksMetrics";
import { ProcessCard } from "./ProcessCard";
import { ResolveAnimation } from "./ResolveAnimation";

interface HowItWorksSectionProps {
  header?: HowItWorksHeaderData;
  steps?: ProcessStepItem[];
  metrics?: HowItWorksMetricItem[];
}

/**
 * Section 03 — Connect. Detect. Resolve.
 * Interactive animated network workflow showcase demonstrating how ISP infrastructure
 * connects, detects live telemetry drift, and resolves incidents end-to-end.
 */
export function HowItWorksSection({
  header = HOW_IT_WORKS_HEADER,
  steps = HOW_IT_WORKS_STEPS,
  metrics = HOW_IT_WORKS_METRICS,
}: HowItWorksSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();

  const [activeStage, setActiveStage] = useState<ProcessStepId>("connect");
  const [replayCounters, setReplayCounters] = useState<
    Record<ProcessStepId, number>
  >({
    connect: 0,
    detect: 0,
    resolve: 0,
  });

  useEffect(() => {
    if (prefersReducedMotion || !isInView || steps.length <= 1) return;

    const timer = window.setTimeout(() => {
      if (document.hidden) return;
      const currentIdx = steps.findIndex((s) => s.id === activeStage);
      const nextStep = steps[(currentIdx + 1) % steps.length];
      if (!nextStep) return;

      setActiveStage(nextStep.id);
      setReplayCounters((prev) => ({
        ...prev,
        [nextStep.id]: prev[nextStep.id] + 1,
      }));
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [activeStage, isInView, prefersReducedMotion, steps]);

  const handleSelectStage = (stageId: ProcessStepId) => {
    setActiveStage(stageId);
    setReplayCounters((prev) => ({
      ...prev,
      [stageId]: prev[stageId] + 1,
    }));
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-24 bg-white py-12 sm:py-16 lg:py-18 xl:py-20"
    >
      <Container>
        {/* Centered Header */}
        <MotionFade className="mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111] shadow-[0_1px_2px_rgba(16,21,31,0.04)]">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]"
              aria-hidden="true"
            />
            <span>{header.badge}</span>
          </div>

          <h2
            id="how-it-works-heading"
            className="mt-5 text-[clamp(1.625rem,3.1vw,2.875rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#111111]"
          >
            {header.heading}
          </h2>

          <p className="mt-4 max-w-[540px] text-[clamp(0.875rem,1.1vw,1rem)] leading-relaxed text-[#666666]">
            {header.description}
          </p>

          {/* Interactive Stage Selector Pills */}
          <div
            className="mt-6 inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFB] p-1 sm:gap-1.5 sm:rounded-full"
            role="group"
            aria-label="Highlight workflow stage"
          >
            {steps.map((step) => {
              const selected = activeStage === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleSelectStage(step.id)}
                  className={cn(
                    "cursor-pointer touch-manipulation whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F45B0A]/60 focus-visible:ring-offset-2 sm:px-3.5 sm:text-xs",
                    selected
                      ? "bg-[#F45B0A] text-white shadow-[0_2px_8px_-2px_rgba(244,91,10,0.4)]"
                      : "text-[#666666] hover:text-[#111111]"
                  )}
                >
                  {step.stepNumber} · {step.title}
                </button>
              );
            })}
          </div>
        </MotionFade>

        {/* Three Equal-Width Process Showcase Cards */}
        <div className="mx-auto mt-8 grid max-w-[1140px] grid-cols-1 gap-4 md:grid-cols-2 lg:mt-10 lg:grid-cols-[repeat(3,minmax(0,1fr))] lg:gap-4 xl:gap-5">
          {steps.map((step, index) => {
            const isActive = activeStage === step.id;
            const spanTabletThird =
              index === 2 ? "md:col-span-2 lg:col-span-1" : undefined;

            return (
              <ProcessCard
                key={step.id}
                step={step}
                isActive={isActive}
                onSelect={() => handleSelectStage(step.id)}
                className={spanTabletThird}
              >
                {step.id === "connect" && (
                  <ConnectAnimation
                    isInView={isInView}
                    isActive={isActive}
                    replayTrigger={replayCounters.connect}
                  />
                )}
                {step.id === "detect" && (
                  <DetectAnimation
                    isInView={isInView}
                    isActive={isActive}
                    replayTrigger={replayCounters.detect}
                  />
                )}
                {step.id === "resolve" && (
                  <ResolveAnimation
                    isInView={isInView}
                    isActive={isActive}
                    replayTrigger={replayCounters.resolve}
                  />
                )}
              </ProcessCard>
            );
          })}
        </div>

        {/* Bottom 2-Column Metrics */}
        <HowItWorksMetrics metrics={metrics} />
      </Container>
    </section>
  );
}
