import type { PlatformCtaData, PlatformFeatureItem } from "@/types/platform";
import { FeatureCard } from "./FeatureCard";
import { PlatformCTA } from "./PlatformCTA";

interface FeatureGridProps {
  features: PlatformFeatureItem[];
  cta: PlatformCtaData;
}

/**
 * Responsive 4-column feature grid:
 * Desktop: 4 columns (2 full rows of 4 cards + Row 3 with 2 cards & 2-col CTA)
 * Tablet: 2 columns with 2-col spanning CTA
 * Mobile: 1 column
 */
export function FeatureGrid({ features, cta }: FeatureGridProps) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-[repeat(4,minmax(0,1fr))]">
      {features.map((feature, index) => (
        <FeatureCard key={feature.id} feature={feature} index={index} />
      ))}

      <PlatformCTA cta={cta} />
    </div>
  );
}
