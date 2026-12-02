import type { HeroContentData, HeroStatItem } from "@/types/hero";

export const HERO_CONTENT: HeroContentData = {
  badge: "FTTH & OLT monitoring for ISPs and Internet Operators",
  headingLineOne: "A Complete Network",
  headingLineTwo: "Intelligence Tool",
  headingHighlight: "Intelligence",
  headingTypedWord: "Tool",
  description:
    "Network monitoring for the core and the fiber plant, with OLT, PON and ONU visibility. See every subscriber, raise the right alarm and resolve issues with field teams and Minnon AI, all in one place.",
  primaryCta: {
    label: "Request a demo",
    href: "#request-demo",
  },
  secondaryCta: {
    label: "Log in",
    href: "#login",
  },
};

export const HERO_STATS: HeroStatItem[] = [
  {
    id: "features",
    value: "205",
    label: "features",
  },
  {
    id: "pillars",
    value: "10",
    label: "pillars",
  },
  {
    id: "mttr",
    value: "3 hrs → 30 min",
    label: "mean time to repair",
  },
  {
    id: "cost",
    value: "30–40%",
    label: "lower operations cost",
  },
];
