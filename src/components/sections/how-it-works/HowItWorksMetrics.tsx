import { AnimatedStatValue } from "@/components/ui";
import type { HowItWorksMetricItem } from "@/types/howItWorks";

interface HowItWorksMetricsProps {
  metrics: HowItWorksMetricItem[];
}

/**
 * Two-column equal-width metrics container below the Connect/Detect/Resolve cards.
 */
export function HowItWorksMetrics({ metrics }: HowItWorksMetricsProps) {
  return (
    <div className="mt-8 w-full overflow-hidden rounded-[18px] border border-[#E5E7EB] bg-[#E5E7EB] shadow-[0_12px_32px_-12px_rgba(16,21,31,0.08),0_2px_8px_-2px_rgba(16,21,31,0.04)] sm:mt-10">
      <dl className="grid w-full grid-cols-1 gap-px sm:grid-cols-2">
        {metrics.map((metric) => (
          <div
            key={metric.id}
            className="flex min-w-0 flex-col items-center justify-center gap-1.5 bg-white px-4 py-5 text-center sm:px-6 sm:py-7"
          >
            <dt className="order-2 text-xs font-normal text-[#666666] sm:text-[15px]">
              {metric.label}
            </dt>
            <dd className="order-1 whitespace-nowrap text-[clamp(1.375rem,3.6vw,2.25rem)] font-bold leading-[1.15] tracking-tight text-[#111111]">
              <AnimatedStatValue
                value={metric.value}
                duration={1.6}
                replayOnView
              />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
