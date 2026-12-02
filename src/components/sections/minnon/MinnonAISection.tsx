"use client";

import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  BellRing,
  Bot,
  CheckCircle2,
  GitFork,
  Map as MapIcon,
  RadioTower,
  Router,
  Server,
  UserCheck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout";
import { MotionFade } from "@/components/ui";
import { MINNON_AI_SECTION_DATA } from "@/data/minnon";
import { cn } from "@/lib/utils";
import type { MinnonAiSectionData, MinnonStageId } from "@/types/minnon";

interface MinnonAISectionProps {
  data?: MinnonAiSectionData;
}

type OrchestrationPhase = 0 | 1 | 2 | 3 | 4 | 5;

const PHASE_DURATIONS_MS: Record<OrchestrationPhase, number> = {
  0: 1500,
  1: 1250,
  2: 1450,
  3: 1500,
  4: 1500,
  5: 2100,
};

interface NodeMeta {
  id: string;
  label: string;
  sublabel: string;
  icon: LucideIcon;
}

const TOPOLOGY_META: NodeMeta[] = [
  { id: "core-router", label: "Core Router", sublabel: "100G · Nominal", icon: Server },
  { id: "olt", label: "OLT", sublabel: "PON-03 · Active", icon: RadioTower },
  { id: "splitter", label: "Passive Splitter", sublabel: "1:16 Optical", icon: GitFork },
  { id: "onu", label: "ONT / ONU", sublabel: "-19.2 dBm", icon: Router },
];

const SYSTEM_META: NodeMeta[] = [
  { id: "fiber-gis", label: "Fiber GIS", sublabel: "Route mapped", icon: MapIcon },
  { id: "crm", label: "CRM", sublabel: "Subscriber sync", icon: Users },
  { id: "alerts", label: "Alerts", sublabel: "Standby", icon: BellRing },
  { id: "field-teams", label: "Field Teams", sublabel: "Auto dispatch", icon: Wrench },
];

const TOP_HUB_CURVES = [
  { id: "core-hub", d: "M 125 74 C 125 104, 410 92, 410 122" },
  { id: "olt-hub", d: "M 375 74 C 375 102, 470 96, 470 122" },
  { id: "splitter-hub", d: "M 625 74 C 625 102, 530 96, 530 122" },
  { id: "onu-hub", d: "M 875 74 C 875 104, 590 92, 590 122" },
] as const;

const HUB_SYSTEM_CURVES = [
  { id: "hub-gis", d: "M 410 184 C 410 214, 125 204, 125 232" },
  { id: "hub-crm", d: "M 470 184 C 470 210, 375 208, 375 232" },
  { id: "hub-alerts", d: "M 530 184 C 530 210, 625 208, 625 232" },
  { id: "hub-field", d: "M 590 184 C 590 214, 875 204, 875 232" },
] as const;

function getPhaseState(phase: OrchestrationPhase): {
  activeStage: MinnonStageId;
  onuRed: boolean;
  signalToHub: boolean;
  dispatchSignals: boolean;
  onuTelemetry: string;
  alertsSub: string;
  fieldSub: string;
  hubSubtitle: string;
  noticeText: string;
  noticeTone: "healthy" | "alert" | "active" | "resolved";
} {
  switch (phase) {
    case 0:
      return {
        activeStage: "monitor",
        onuRed: false,
        signalToHub: false,
        dispatchSignals: false,
        onuTelemetry: "-19.2 dBm",
        alertsSub: "Standby",
        fieldSub: "On standby",
        hubSubtitle: "Monitoring all ISP tiers",
        noticeText: "All nodes healthy · Live scan",
        noticeTone: "healthy",
      };
    case 1:
      return {
        activeStage: "monitor",
        onuRed: true,
        signalToHub: true,
        dispatchSignals: false,
        onuTelemetry: "-29.4 dBm",
        alertsSub: "Trigger queued",
        fieldSub: "On standby",
        hubSubtitle: "Optical signal anomaly",
        noticeText: "Drift detected · ONT / ONU",
        noticeTone: "alert",
      };
    case 2:
      return {
        activeStage: "analyze",
        onuRed: true,
        signalToHub: false,
        dispatchSignals: false,
        onuTelemetry: "-29.4 dBm",
        alertsSub: "Correlating logs",
        fieldSub: "Locating zone",
        hubSubtitle: "Analyzing network issue...",
        noticeText: "Analyzing network issue...",
        noticeTone: "active",
      };
    case 3:
      return {
        activeStage: "analyze",
        onuRed: true,
        signalToHub: false,
        dispatchSignals: true,
        onuTelemetry: "-29.4 dBm",
        alertsSub: "INC-4092 raised",
        fieldSub: "Routing crew",
        hubSubtitle: "Correlating GIS & CRM",
        noticeText: "Incident detected · INC-4092",
        noticeTone: "alert",
      };
    case 4:
      return {
        activeStage: "resolve",
        onuRed: true,
        signalToHub: false,
        dispatchSignals: true,
        onuTelemetry: "Restoring...",
        alertsSub: "INC-4092 active",
        fieldSub: "Team assigned",
        hubSubtitle: "Coordinating resolution",
        noticeText: "Field team assigned",
        noticeTone: "active",
      };
    case 5:
      return {
        activeStage: "resolve",
        onuRed: false,
        signalToHub: false,
        dispatchSignals: false,
        onuTelemetry: "-19.2 dBm",
        alertsSub: "Cleared",
        fieldSub: "Ticket closed",
        hubSubtitle: "All links healthy",
        noticeText: "Issue resolved",
        noticeTone: "resolved",
      };
  }
}

/**
 * Compact Section 05 — Central Minnon AI Network Intelligence Orchestration.
 * Pairs understated left copy with crisp layered SaaS node cards + flowing SVG topology.
 */
export function MinnonAISection({
  data = MINNON_AI_SECTION_DATA,
}: MinnonAISectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();

  const [phase, setPhase] = useState<OrchestrationPhase>(
    prefersReducedMotion ? 5 : 0
  );

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    let timerId: number | undefined;
    let current: OrchestrationPhase = 0;

    const tick = () => {
      const duration = document.hidden ? 600 : PHASE_DURATIONS_MS[current];
      timerId = window.setTimeout(() => {
        if (!document.hidden) {
          current = ((current + 1) % 6) as OrchestrationPhase;
          setPhase(current);
        }
        tick();
      }, duration);
    };

    const startTimer = window.setTimeout(() => {
      current = 0;
      setPhase(0);
      tick();
    }, 150);

    return () => {
      window.clearTimeout(startTimer);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [isInView, prefersReducedMotion]);

  const effectivePhase: OrchestrationPhase = prefersReducedMotion ? 5 : phase;
  const state = getPhaseState(effectivePhase);
  const canAnimate = isInView && !prefersReducedMotion;

  const badgeTone =
    state.noticeTone === "alert"
      ? "border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]"
      : state.noticeTone === "active"
        ? "border-[#FED7AA] bg-[#FFF7ED] text-[#F45B0A]"
        : "border-[#BBF7D0] bg-[#F0FDF4] text-[#16A34A]";

  const NoticeIcon =
    state.noticeTone === "alert"
      ? AlertTriangle
      : state.noticeTone === "active"
        ? effectivePhase === 4
          ? UserCheck
          : Activity
        : CheckCircle2;

  return (
    <section
      ref={sectionRef}
      id="minnon-ai"
      aria-labelledby="minnon-ai-heading"
      className="scroll-mt-24 bg-white py-9 sm:py-11 lg:max-h-[500px] lg:py-8 xl:py-9"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-7 sm:gap-9 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] lg:gap-9 xl:gap-12">
          {/* LEFT COLUMN — 35% */}
          <MotionFade className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111] shadow-[0_1px_2px_rgba(16,21,31,0.04)]">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]"
                aria-hidden="true"
              />
              <span>{data.badge}</span>
            </div>

            <h2
              id="minnon-ai-heading"
              className="mt-4 text-[clamp(1.625rem,2.6vw,2.375rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#111111]"
            >
              {data.heading}
            </h2>

            <p className="mx-auto mt-3 max-w-[410px] text-[clamp(0.875rem,1.02vw,0.96875rem)] leading-relaxed text-[#666666] lg:mx-0">
              {data.description}
            </p>

            {/* Understated Three-Step Lifecycle Strip */}
            <div
              className="mt-5 flex w-full items-center justify-center gap-4 border-t border-[#E5E7EB] pt-4 text-xs font-semibold sm:gap-5 lg:justify-start"
              aria-label="Minnon AI capabilities"
            >
              {data.stages.map((stage, idx) => {
                const isActive = state.activeStage === stage.id;
                return (
                  <div key={stage.id} className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-colors duration-300",
                        isActive ? "bg-[#F45B0A]" : "bg-[#D1D5DB]"
                      )}
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        "transition-colors duration-300",
                        isActive ? "text-[#111111]" : "text-[#666666]"
                      )}
                    >
                      {stage.label}
                    </span>
                    {idx < data.stages.length - 1 && (
                      <span
                        className="ml-1.5 text-[#D1D5DB] sm:ml-2.5"
                        aria-hidden="true"
                      >
                        /
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </MotionFade>

          {/* RIGHT COLUMN — 65%: Single Sleek Orchestration Frame */}
          <div className="min-w-0 overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white shadow-[0_18px_46px_-18px_rgba(16,21,31,0.10),0_2px_10px_-2px_rgba(16,21,31,0.04)]">
            {/* Minimal Control Plane Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] bg-white px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
                <span className="text-xs font-semibold text-[#111111]">
                  Minnon AI
                </span>
                <span className="hidden text-xs text-[#666666] sm:inline">
                  · manages and monitors the entire ISP network
                </span>
              </div>

              <AnimatePresence mode="wait">
                <m.div
                  key={state.noticeText}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 3 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -3 }
                  }
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                    badgeTone
                  )}
                >
                  <NoticeIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{state.noticeText}</span>
                </m.div>
              </AnimatePresence>
            </div>

            {/* DESKTOP & TABLET ORCHESTRATION STAGE (sm:block) */}
            <div
              className="relative hidden h-[304px] bg-[#FAFAFB] sm:block"
              style={{
                backgroundImage:
                  "radial-gradient(#E5E7EB 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            >
              {/* Layer 1: Precision Vector Connectors & Flowing Signal Streams */}
              <svg
                viewBox="0 0 1000 304"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {/* Horizontal Physical Chain: Core Router -> OLT -> Splitter -> ONT / ONU */}
                {[
                  { x1: 230, x2: 266, isAlert: false },
                  { x1: 480, x2: 516, isAlert: false },
                  { x1: 730, x2: 766, isAlert: state.onuRed },
                ].map((seg, i) => (
                  <g key={i}>
                    <path
                      d={`M ${seg.x1} 45 L ${seg.x2} 45`}
                      fill="none"
                      stroke={seg.isAlert ? "#DC2626" : "#CBD5E1"}
                      strokeWidth={1.5}
                      vectorEffect="non-scaling-stroke"
                      strokeDasharray={seg.isAlert ? "4 4" : undefined}
                    />
                    <path
                      d={`M ${seg.x2 - 5} 40 L ${seg.x2} 45 L ${seg.x2 - 5} 50`}
                      fill="none"
                      stroke={seg.isAlert ? "#DC2626" : "#94A3B8"}
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </g>
                ))}

                {/* Physical Topology -> Minnon AI Hub */}
                {TOP_HUB_CURVES.map((curve) => {
                  const isOnuLink = curve.id === "onu-hub";
                  const alertPath = isOnuLink && state.onuRed;
                  const signalFlow = isOnuLink && state.signalToHub;

                  return (
                    <g key={curve.id}>
                      <path
                        d={curve.d}
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth={1.5}
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d={curve.d}
                        fill="none"
                        stroke={alertPath ? "#DC2626" : "#16A34A"}
                        strokeOpacity={alertPath ? 0.5 : 0.28}
                        strokeWidth={1.5}
                        vectorEffect="non-scaling-stroke"
                      />
                      {canAnimate && signalFlow && (
                        <m.path
                          d={curve.d}
                          fill="none"
                          stroke="#DC2626"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeDasharray="10 24"
                          vectorEffect="non-scaling-stroke"
                          animate={{ strokeDashoffset: [34, 0] }}
                          transition={{
                            duration: 0.9,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      )}
                      {canAnimate && !alertPath && (
                        <m.path
                          d={curve.d}
                          fill="none"
                          stroke="#16A34A"
                          strokeOpacity={0.55}
                          strokeWidth={1.75}
                          strokeLinecap="round"
                          strokeDasharray="5 22"
                          vectorEffect="non-scaling-stroke"
                          animate={{ strokeDashoffset: [27, 0] }}
                          transition={{
                            duration: 2.4,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      )}
                    </g>
                  );
                })}

                {/* Minnon AI Hub -> Connected Systems */}
                {HUB_SYSTEM_CURVES.map((curve) => {
                  const isDispatchTarget =
                    curve.id === "hub-alerts" || curve.id === "hub-field";
                  const activeDispatch = state.dispatchSignals && isDispatchTarget;

                  return (
                    <g key={curve.id}>
                      <path
                        d={curve.d}
                        fill="none"
                        stroke="#E2E8F0"
                        strokeWidth={1.5}
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d={curve.d}
                        fill="none"
                        stroke={activeDispatch ? "#F45B0A" : "#16A34A"}
                        strokeOpacity={activeDispatch ? 0.65 : 0.25}
                        strokeWidth={1.5}
                        vectorEffect="non-scaling-stroke"
                      />
                      {canAnimate && activeDispatch && (
                        <m.path
                          d={curve.d}
                          fill="none"
                          stroke="#F45B0A"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeDasharray="10 24"
                          vectorEffect="non-scaling-stroke"
                          animate={{ strokeDashoffset: [34, 0] }}
                          transition={{
                            duration: 0.95,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Layer 2: Real Crisp SaaS Node Cards */}
              <div className="relative z-10 flex h-full flex-col justify-between px-2 py-[18px]">
                {/* TOP ROW: Core Router -> OLT -> Passive Splitter -> ONT / ONU */}
                <div className="grid grid-cols-4">
                  {TOPOLOGY_META.map((node) => {
                    const Icon = node.icon;
                    const isError = node.id === "onu" && state.onuRed;
                    const sub = node.id === "onu" ? state.onuTelemetry : node.sublabel;

                    return (
                      <div key={node.id} className="px-2 md:px-3">
                        <div
                          className={cn(
                            "flex h-[56px] items-center gap-2 rounded-xl border bg-white px-2.5 shadow-[0_2px_8px_-4px_rgba(16,21,31,0.08)] transition-colors duration-300",
                            isError
                              ? "border-[#DC2626] bg-[#FEF2F2] shadow-[0_4px_14px_-4px_rgba(220,38,38,0.22)]"
                              : "border-[#E5E7EB]"
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors duration-300",
                              isError
                                ? "bg-[#FEE2E2] text-[#DC2626]"
                                : "bg-[#F0FDF4] text-[#16A34A]"
                            )}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="block truncate text-[11.5px] font-semibold leading-tight text-[#111111]">
                              {node.label}
                            </span>
                            <span
                              className={cn(
                                "mt-0.5 block truncate font-mono text-[10px] leading-tight transition-colors duration-300",
                                isError ? "font-semibold text-[#DC2626]" : "text-[#666666]"
                              )}
                            >
                              {sub}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* CENTER ROW: Highlighted Minnon AI Hub */}
                <div className="flex justify-center">
                  <div className="relative flex h-[62px] min-w-[270px] max-w-[320px] items-center gap-3 rounded-2xl border border-[#F45B0A]/80 bg-white px-4 shadow-[0_12px_32px_-8px_rgba(244,91,10,0.22),0_0_0_4px_rgba(244,91,10,0.07)]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#F45B0A]">
                      <Bot className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-bold tracking-tight text-[#111111]">
                          Minnon AI
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF7ED] px-2 py-0.5 text-[9.5px] font-semibold text-[#F45B0A]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#F45B0A]" />
                          Central Hub
                        </span>
                      </div>
                      <p
                        className={cn(
                          "mt-0.5 truncate text-[11px] font-medium transition-colors duration-300",
                          state.noticeTone === "alert"
                            ? "text-[#DC2626]"
                            : state.noticeTone === "active"
                              ? "text-[#F45B0A]"
                              : "text-[#16A34A]"
                        )}
                      >
                        {state.hubSubtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* BOTTOM ROW: Fiber GIS · CRM · Alerts · Field Teams */}
                <div className="grid grid-cols-4">
                  {SYSTEM_META.map((node) => {
                    const Icon = node.icon;
                    const isHighlighted =
                      state.dispatchSignals &&
                      (node.id === "alerts" || node.id === "field-teams");
                    const sub =
                      node.id === "alerts"
                        ? state.alertsSub
                        : node.id === "field-teams"
                          ? state.fieldSub
                          : node.sublabel;

                    return (
                      <div key={node.id} className="px-2 md:px-3">
                        <div
                          className={cn(
                            "flex h-[54px] items-center gap-2 rounded-xl border bg-white px-2.5 shadow-[0_2px_8px_-4px_rgba(16,21,31,0.08)] transition-colors duration-300",
                            isHighlighted
                              ? "border-[#F45B0A]/80 bg-[#FFFBF8] shadow-[0_4px_14px_-4px_rgba(244,91,10,0.18)]"
                              : "border-[#E5E7EB]"
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors duration-300",
                              isHighlighted
                                ? "bg-[#FFF3EB] text-[#F45B0A]"
                                : "bg-[#F4F4F5] text-[#111111]"
                            )}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="block truncate text-[11.5px] font-semibold leading-tight text-[#111111]">
                              {node.label}
                            </span>
                            <span
                              className={cn(
                                "mt-0.5 block truncate font-mono text-[10px] leading-tight transition-colors duration-300",
                                isHighlighted ? "font-semibold text-[#F45B0A]" : "text-[#666666]"
                              )}
                            >
                              {sub}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* MOBILE SIMPLIFIED VERTICAL ORCHESTRATION (< sm) */}
            <div className="flex flex-col gap-3 bg-[#FAFAFB] p-3 sm:hidden">
              {/* Central Minnon AI Hub */}
              <div className="flex items-center gap-3 rounded-xl border border-[#F45B0A]/80 bg-white px-3.5 py-3 shadow-[0_8px_24px_-8px_rgba(244,91,10,0.2)]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#F45B0A]">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-[#111111]">Minnon AI</div>
                  <div
                    className={cn(
                      "truncate text-xs font-medium",
                      state.noticeTone === "alert"
                        ? "text-[#DC2626]"
                        : state.noticeTone === "active"
                          ? "text-[#F45B0A]"
                          : "text-[#16A34A]"
                    )}
                  >
                    {state.hubSubtitle}
                  </div>
                </div>
              </div>

              {/* Simplified Connected Nodes */}
              <div className="grid grid-cols-2 gap-2">
                {TOPOLOGY_META.map((node) => {
                  const Icon = node.icon;
                  const isError = node.id === "onu" && state.onuRed;
                  return (
                    <div
                      key={node.id}
                      className={cn(
                        "flex items-center gap-2 rounded-xl border bg-white px-2.5 py-2",
                        isError ? "border-[#DC2626] bg-[#FEF2F2]" : "border-[#E5E7EB]"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-md",
                          isError
                            ? "bg-[#FEE2E2] text-[#DC2626]"
                            : "bg-[#F0FDF4] text-[#16A34A]"
                        )}
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block truncate text-[11px] font-semibold text-[#111111]">
                          {node.label}
                        </span>
                        <span
                          className={cn(
                            "block truncate font-mono text-[9.5px]",
                            isError ? "text-[#DC2626]" : "text-[#666666]"
                          )}
                        >
                          {node.id === "onu" ? state.onuTelemetry : node.sublabel}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {SYSTEM_META.map((node) => {
                  const Icon = node.icon;
                  const isHighlighted =
                    state.dispatchSignals &&
                    (node.id === "alerts" || node.id === "field-teams");
                  return (
                    <div
                      key={node.id}
                      className={cn(
                        "flex items-center gap-2 rounded-xl border bg-white px-2.5 py-2",
                        isHighlighted
                          ? "border-[#F45B0A]/80 bg-[#FFFBF8]"
                          : "border-[#E5E7EB]"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-md",
                          isHighlighted
                            ? "bg-[#FFF3EB] text-[#F45B0A]"
                            : "bg-[#F4F4F5] text-[#111111]"
                        )}
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block truncate text-[11px] font-semibold text-[#111111]">
                          {node.label}
                        </span>
                        <span className="block truncate font-mono text-[9.5px] text-[#666666]">
                          {node.id === "alerts"
                            ? state.alertsSub
                            : node.id === "field-teams"
                              ? state.fieldSub
                              : node.sublabel}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
