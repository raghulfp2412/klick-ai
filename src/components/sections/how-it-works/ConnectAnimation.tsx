"use client";

import { m, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ConnectAnimationProps {
  isInView: boolean;
  isActive: boolean;
  replayTrigger: number;
}

interface ConnectNode {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minStage: number;
}

const NODES: ConnectNode[] = [
  { id: "core", label: "Core", x: 36, y: 76, w: 54, h: 30, minStage: 1 },
  { id: "olt", label: "OLT", x: 112, y: 76, w: 50, h: 30, minStage: 2 },
  { id: "splitter", label: "Splitter", x: 192, y: 76, w: 62, h: 30, minStage: 3 },
  { id: "onu-1", label: "ONU-1", x: 284, y: 28, w: 62, h: 26, minStage: 4 },
  { id: "onu-2", label: "ONU-2", x: 284, y: 76, w: 62, h: 26, minStage: 4 },
  { id: "onu-3", label: "ONU-3", x: 284, y: 124, w: 62, h: 26, minStage: 4 },
];

const EDGES = [
  { id: "e-core-olt", d: "M 63 76 L 87 76", minStage: 2, pulse: "#F45B0A" },
  { id: "e-olt-spl", d: "M 137 76 L 161 76", minStage: 3, pulse: "#F45B0A" },
  { id: "e-spl-1", d: "M 223 76 C 238 76, 238 28, 253 28", minStage: 4, pulse: "#16A34A" },
  { id: "e-spl-2", d: "M 223 76 L 253 76", minStage: 4, pulse: "#F45B0A" },
  { id: "e-spl-3", d: "M 223 76 C 238 76, 238 124, 253 124", minStage: 4, pulse: "#16A34A" },
];

/**
 * Minimalist animated SVG network topology for Stage 01 (CONNECT).
 */
export function ConnectAnimation({
  isInView,
  isActive,
  replayTrigger,
}: ConnectAnimationProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<number>(prefersReducedMotion ? 5 : 1);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    let timerId: number | undefined;
    let current = 1;

    const advance = () => {
      timerId = window.setTimeout(
        () => {
          current = current >= 5 ? 1 : current + 1;
          setStage(current);
          advance();
        },
        current === 5 ? 2400 : 650
      );
    };

    const resetTimer = window.setTimeout(() => {
      current = 1;
      setStage(1);
      advance();
    }, 0);

    return () => {
      window.clearTimeout(resetTimer);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [isInView, prefersReducedMotion, replayTrigger]);

  const effectiveStage = prefersReducedMotion ? 5 : stage;

  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center overflow-hidden rounded-xl border bg-white p-2 transition-colors duration-200",
        isActive ? "border-[#FED7AA]" : "border-[#E5E7EB]"
      )}
      style={{
        backgroundImage: "radial-gradient(#E5E7EB 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      <svg
        viewBox="0 0 326 152"
        className="h-full w-full select-none"
        role="img"
        aria-label="Animated network connection diagram from Core to OLT, Splitter, and ONU devices"
      >
        {/* Connection Lines */}
        {EDGES.map((edge, idx) => {
          const visible = effectiveStage >= edge.minStage;
          const isPending = edge.id === "e-spl-3" && effectiveStage === 3;

          return (
            <g key={edge.id}>
              <path
                d={edge.d}
                fill="none"
                stroke="#E5E7EB"
                strokeWidth={1.75}
              />
              {isPending && (
                <path
                  d={edge.d}
                  fill="none"
                  stroke="#DC2626"
                  strokeOpacity={0.55}
                  strokeWidth={1.5}
                  strokeDasharray="3 3"
                />
              )}
              {visible && (
                <m.path
                  d={edge.d}
                  fill="none"
                  stroke="#16A34A"
                  strokeOpacity={0.65}
                  strokeWidth={1.75}
                  initial={
                    prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }
                  }
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              {visible && effectiveStage >= 5 && !prefersReducedMotion && (
                <circle r={2.6} fill={edge.pulse}>
                  <animateMotion
                    dur={`${1.6 + (idx % 3) * 0.25}s`}
                    repeatCount="indefinite"
                    path={edge.d}
                  />
                </circle>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {NODES.map((node) => {
          const active = effectiveStage >= node.minStage;
          const isOnline = effectiveStage >= 5;
          const x = node.x - node.w / 2;
          const y = node.y - node.h / 2;
          const isDisconnected = node.id === "onu-3" && effectiveStage < 4;

          return (
            <m.g
              key={node.id}
              initial={false}
              animate={{ opacity: active ? 1 : 0.35 }}
              transition={{ duration: 0.25 }}
            >
              <rect
                x={x}
                y={y}
                width={node.w}
                height={node.h}
                rx={8}
                fill="#FFFFFF"
                stroke={isOnline && active ? "#BBF7D0" : "#E5E7EB"}
                strokeWidth={1.25}
              />
              <circle
                cx={x + 11}
                cy={node.y}
                r={2.8}
                fill={
                  isDisconnected ? "#DC2626" : active ? "#16A34A" : "#D1D5DB"
                }
              />
              <text
                x={x + 19}
                y={node.y + 3.2}
                fill="#111111"
                fontSize={9.5}
                fontWeight={600}
                fontFamily="var(--font-sans)"
              >
                {node.label}
              </text>
            </m.g>
          );
        })}
      </svg>
    </div>
  );
}
