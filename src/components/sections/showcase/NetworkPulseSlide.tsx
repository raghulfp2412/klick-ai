"use client";

import { m, useReducedMotion } from "framer-motion";
import { AlertTriangle, Truck } from "lucide-react";
import { NETWORK_PULSE_DATA } from "@/data/showcase";
import type { NetworkPulseData, TopologyNodeData } from "@/types/showcase";
import { cn } from "@/lib/utils";

interface NetworkPulseSlideProps {
  data?: NetworkPulseData;
  isActiveInView?: boolean;
}

function buildCurvedPath(from: TopologyNodeData, to: TopologyNodeData): string {
  const startX = from.x + (from.tier === "splitter" ? 30 : 34);
  const endX = to.x - (to.tier === "onu" ? 38 : 34);
  const midX = (startX + endX) / 2;
  return `M ${startX} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${endX} ${to.y}`;
}

/**
 * Slide 01 — Network Pulse · Live
 * SVG fiber topology (Core -> OLT -> Splitter -> 4 ONUs) with live animated pulses
 * and lower operational notification pills.
 */
export function NetworkPulseSlide({
  data = NETWORK_PULSE_DATA,
  isActiveInView = true,
}: NetworkPulseSlideProps) {
  const prefersReducedMotion = useReducedMotion();
  const animateLive = isActiveInView && !prefersReducedMotion;
  const nodeMap = new Map(data.nodes.map((node) => [node.id, node]));

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      {/* Topology Monitor Canvas */}
      <div
        className="relative flex flex-1 flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white p-2 sm:p-2.5"
        style={{
          backgroundImage:
            "radial-gradient(#E5E7EB 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      >
        {/* Top subtle telemetry metadata */}
        <div className="mb-1 flex flex-wrap items-center justify-between gap-1.5 px-1 sm:px-1.5">
          <span className="font-mono text-[9.5px] font-medium uppercase tracking-wider text-[#666666] sm:text-[10px]">
            FTTH Topology · Segment PON-03
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-2 py-0.5 text-[9.5px] font-medium text-[#10151f] sm:text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
            3/4 Optimal · 1 Drift
          </span>
        </div>

        <svg
          viewBox="0 0 500 216"
          className="aspect-[500/216] w-full flex-1 select-none"
          role="img"
          aria-label="Network topology from Core to OLT to Splitter to four ONU devices"
        >
          {/* Curved Connection Lines */}
          {data.edges.map((edge, idx) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;

            const pathD = buildCurvedPath(fromNode, toNode);
            const isWarning = edge.status === "warning";

            return (
              <g key={edge.id}>
                <path
                  d={pathD}
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth={2}
                />
                <path
                  d={pathD}
                  fill="none"
                  stroke={isWarning ? "#EAB308" : "#16A34A"}
                  strokeOpacity={isWarning ? 0.75 : 0.45}
                  strokeWidth={1.75}
                  strokeDasharray={isWarning ? "4 3" : undefined}
                />
                {animateLive && (
                  <circle
                    r={2.8}
                    fill={isWarning ? "#EAB308" : "#16A34A"}
                  >
                    <animateMotion
                      dur={isWarning ? "2.6s" : `${1.9 + (idx % 3) * 0.25}s`}
                      repeatCount="indefinite"
                      path={pathD}
                    />
                  </circle>
                )}
              </g>
            );
          })}

          {/* Topology Nodes */}
          {data.nodes.map((node) => {
            const isWarning = node.status === "warning";
            const boxWidth = node.tier === "onu" ? 76 : 68;
            const boxHeight = node.tier === "onu" ? 36 : 44;
            const x = node.x - boxWidth / 2;
            const y = node.y - boxHeight / 2;

            return (
              <g key={node.id}>
                {/* Subtle warning highlight halo for ONU drift */}
                {isWarning && (
                  <m.rect
                    x={x - 3}
                    y={y - 3}
                    width={boxWidth + 6}
                    height={boxHeight + 6}
                    rx={10}
                    fill="none"
                    stroke="#EAB308"
                    strokeWidth={1.25}
                    animate={
                      animateLive ? { opacity: [0.25, 0.85, 0.25] } : { opacity: 0.6 }
                    }
                    transition={{
                      duration: 2,
                      repeat: animateLive ? Infinity : 0,
                      ease: "easeInOut",
                    }}
                  />
                )}

                <rect
                  x={x}
                  y={y}
                  width={boxWidth}
                  height={boxHeight}
                  rx={8}
                  fill={isWarning ? "#FEFCE8" : "#FFFFFF"}
                  stroke={isWarning ? "#EAB308" : "#E5E7EB"}
                  strokeWidth={1.25}
                />

                {/* Status Indicator Dot */}
                <circle
                  cx={x + 11}
                  cy={y + (node.tier === "onu" ? 13 : 15)}
                  r={3.2}
                  fill={isWarning ? "#EAB308" : "#16A34A"}
                />

                {/* Node Title */}
                <text
                  x={x + 19}
                  y={y + (node.tier === "onu" ? 16 : 18)}
                  fill="#10151f"
                  fontSize={node.tier === "onu" ? 10.5 : 11}
                  fontWeight={600}
                  fontFamily="var(--font-sans)"
                >
                  {node.label}
                </text>

                {/* Node Sublabel */}
                <text
                  x={x + 10}
                  y={y + (node.tier === "onu" ? 28 : 33)}
                  fill={isWarning ? "#A16207" : "#666666"}
                  fontSize={9}
                  fontWeight={500}
                  fontFamily="var(--font-mono)"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Notification Pills */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {data.pills.map((pill) => {
          const isOrange = pill.tone === "orange";
          const Icon = isOrange ? AlertTriangle : Truck;

          return (
            <m.div
              key={pill.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "flex items-center justify-between rounded-xl border bg-white px-3 py-2 shadow-[0_1px_2px_rgba(16,21,31,0.04)]",
                isOrange ? "border-[#FED7AA]" : "border-[#E5E7EB]"
              )}
            >
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-md",
                    isOrange
                      ? "bg-[#FFF7ED] text-[#F45B0A]"
                      : "bg-[#F0FDF4] text-[#16A34A]"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium text-[#10151f]">
                  {pill.label}
                </span>
              </div>
              <span
                className={cn(
                  "h-2 w-2 shrink-0 rounded-full",
                  isOrange ? "bg-[#F45B0A]" : "bg-[#16A34A]"
                )}
              />
            </m.div>
          );
        })}
      </div>
    </div>
  );
}
