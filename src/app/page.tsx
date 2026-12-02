import {
  FinalCTASection,
  HeroSection,
  HowItWorksSection,
  MinnonAISection,
  OtherProductsSection,
  PlatformSection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PlatformSection />
      <HowItWorksSection />
      <MinnonAISection />
      <OtherProductsSection />
      <FinalCTASection />
    </>
  );
}
