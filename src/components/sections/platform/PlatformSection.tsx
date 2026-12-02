import { Container } from "@/components/layout";
import {
  PLATFORM_CTA,
  PLATFORM_FEATURES,
  PLATFORM_HEADER,
} from "@/data/platform";
import type {
  PlatformCtaData,
  PlatformFeatureItem,
  PlatformHeaderData,
} from "@/types/platform";
import { AlsoBuiltInSection } from "./AlsoBuiltInSection";
import { FeatureGrid } from "./FeatureGrid";
import { PlatformSectionHeader } from "./PlatformSectionHeader";

interface PlatformSectionProps {
  header?: PlatformHeaderData;
  features?: PlatformFeatureItem[];
  cta?: PlatformCtaData;
}

/**
 * Section 02 — The Platform
 * Full-width light-theme ISP platform features section matching Section 1's
 * 1288px inner container, typography, and brand tokens.
 */
export function PlatformSection({
  header = PLATFORM_HEADER,
  features = PLATFORM_FEATURES,
  cta = PLATFORM_CTA,
}: PlatformSectionProps) {
  return (
    <section
      id="platform"
      aria-labelledby="platform-heading"
      className="scroll-mt-24 bg-white py-12 sm:py-16 lg:py-18 xl:py-20"
    >
      <Container>
        <PlatformSectionHeader header={header} />
        <FeatureGrid features={features} cta={cta} />
        <AlsoBuiltInSection />
      </Container>
    </section>
  );
}
