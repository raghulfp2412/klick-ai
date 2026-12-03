import dynamic from "next/dynamic";
import {
  FinalCTASection,
  HeroSection,
  PlatformSection,
} from "@/components/sections";

const HowItWorksSection = dynamic(() =>
  import("@/components/sections/how-it-works/HowItWorksSection").then(
    (mod) => mod.HowItWorksSection
  )
);

const MinnonAISection = dynamic(() =>
  import("@/components/sections/minnon/MinnonAISection").then(
    (mod) => mod.MinnonAISection
  )
);

const OtherProductsSection = dynamic(() =>
  import("@/components/sections/products/OtherProductsSection").then(
    (mod) => mod.OtherProductsSection
  )
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PlatformSection />
      <MinnonAISection />
      <HowItWorksSection />
      <OtherProductsSection />
      <FinalCTASection />
    </>
  );
}
