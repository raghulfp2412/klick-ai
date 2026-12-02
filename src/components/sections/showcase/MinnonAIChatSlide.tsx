"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Bot, CheckCircle2, Ticket } from "lucide-react";
import { useEffect, useState } from "react";
import { MINNON_AI_CHAT_DATA } from "@/data/showcase";
import type { MinnonAIChatData } from "@/types/showcase";

interface MinnonAIChatSlideProps {
  data?: MinnonAIChatData;
}

type ChatSequenceStage = "idle" | "customer" | "typing" | "reply" | "ticket";

function TypingIndicatorBubble() {
  return (
    <m.div
      key="ai-typing"
      initial={{ opacity: 0, x: -16, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="mr-auto"
      aria-label="Minnon AI is typing"
    >
      <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#E5E7EB] bg-[#F4F4F5] px-4 py-3">
        {[0, 1, 2].map((dotIdx) => (
          <m.span
            key={dotIdx}
            animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              delay: dotIdx * 0.18,
              ease: "easeInOut",
            }}
            className="h-1.5 w-1.5 rounded-full bg-[#666666]"
          />
        ))}
      </div>
    </m.div>
  );
}

/**
 * Slide 03 — Minnon AI auto-reply
 * Sequentially plays a realistic support chat:
 * Customer message -> AI typing indicator -> AI reply -> Automatic ticket creation.
 */
export function MinnonAIChatSlide({
  data = MINNON_AI_CHAT_DATA,
}: MinnonAIChatSlideProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<ChatSequenceStage>(
    prefersReducedMotion ? "ticket" : "idle"
  );

  const customerMessage = data.messages.find((m) => m.sender === "customer");
  const aiMessage = data.messages.find((m) => m.sender === "ai");

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timers: number[] = [];

    // Step 1: Customer message appears
    timers.push(window.setTimeout(() => setStage("customer"), 120));
    // Step 2: AI typing dots
    timers.push(window.setTimeout(() => setStage("typing"), 750));
    // Step 3: Minnon AI reply appears
    timers.push(window.setTimeout(() => setStage("reply"), 1750));
    // Step 4: Automatic ticket appears comfortably within the 4s slide window
    timers.push(window.setTimeout(() => setStage("ticket"), 2550));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReducedMotion]);

  const effectiveStage = prefersReducedMotion ? "ticket" : stage;
  const showCustomer =
    effectiveStage === "customer" ||
    effectiveStage === "typing" ||
    effectiveStage === "reply" ||
    effectiveStage === "ticket";
  const showTyping = effectiveStage === "typing";
  const showReply = effectiveStage === "reply" || effectiveStage === "ticket";
  const showTicket = effectiveStage === "ticket";

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      {/* White Conversation Workspace */}
      <div className="flex flex-1 flex-col rounded-xl border border-[#E5E7EB] bg-white p-3.5 shadow-[0_1px_2px_rgba(16,21,31,0.04)]">
        {/* AI Identity Header */}
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F4F4F5] text-[#10151f]">
              <Bot className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-[#10151f]">
                  {data.assistantName}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#BBF7D0] bg-[#F0FDF4] px-1.5 py-0.5 text-[10px] font-medium text-[#16A34A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                  {data.assistantStatus}
                </span>
              </div>
              <p className="text-[10px] text-[#666666]">
                Automated NOC-linked support agent
              </p>
            </div>
          </div>

          <span className="font-mono text-[10px] text-[#666666]">
            Auto-reply
          </span>
        </div>

        {/* Sequential Conversation Thread */}
        <div className="flex flex-1 flex-col justify-center gap-2.5 py-2">
          <AnimatePresence>
            {showCustomer && customerMessage && (
              <m.div
                key={customerMessage.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, x: 0, scale: 1 }
                    : { opacity: 0, x: 24, scale: 0.96 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="ml-auto max-w-[84%]"
              >
                <div className="rounded-2xl rounded-br-sm border border-[#FED7AA] bg-[#FFF7ED] px-3.5 py-2.5 text-xs leading-relaxed text-[#10151f]">
                  {customerMessage.text}
                </div>
                <div className="mt-1 flex items-center justify-end gap-1.5 px-1 text-[10px] text-[#666666]">
                  <span>{customerMessage.author}</span>
                  <span>·</span>
                  <span className="font-mono">{customerMessage.timestamp}</span>
                </div>
              </m.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {showTyping && <TypingIndicatorBubble />}

            {showReply && aiMessage && (
              <m.div
                key={aiMessage.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, x: 0, scale: 1 }
                    : { opacity: 0, x: -24, scale: 0.98 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="mr-auto max-w-[90%]"
              >
                <div className="rounded-2xl rounded-bl-sm border border-[#E5E7EB] bg-[#F4F4F5] px-3.5 py-2.5 text-xs leading-relaxed text-[#10151f]">
                  {aiMessage.text}
                </div>
                <div className="mt-1 flex items-center gap-1.5 px-1 text-[10px] text-[#666666]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                  <span className="font-medium text-[#10151f]">
                    {aiMessage.author}
                  </span>
                  <span>·</span>
                  <span className="font-mono">{aiMessage.timestamp}</span>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Automatic Ticket Notification Slot (Reserved Minimum Height to Avoid Layout Shift) */}
      <div className="min-h-[58px]">
        <AnimatePresence>
          {showTicket && (
            <m.div
              key="auto-ticket"
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 14 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex h-full items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 shadow-[0_1px_2px_rgba(16,21,31,0.04)]"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#FED7AA] bg-[#FFF7ED] text-[#F45B0A]">
                  <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-[#10151f]">
                      {data.ticketNotice.title}
                    </span>
                    <m.span
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.4 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.28,
                        delay: prefersReducedMotion ? 0 : 0.26,
                        ease: "easeOut",
                      }}
                      className="inline-flex items-center"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[#16A34A]"
                        aria-hidden="true"
                      />
                    </m.span>
                  </div>
                  <p className="text-[11px] text-[#666666]">
                    {data.ticketNotice.subtitle}
                  </p>
                </div>
              </div>

              <m.span
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.9 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.28,
                  delay: prefersReducedMotion ? 0 : 0.42,
                  ease: "easeOut",
                }}
                className="hidden rounded-md border border-[#E5E7EB] bg-[#F8F9FB] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#10151f] sm:inline-block"
              >
                {data.ticketNotice.ticketId}
              </m.span>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
