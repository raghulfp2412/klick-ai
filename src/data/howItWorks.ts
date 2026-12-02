import type {
  HowItWorksHeaderData,
  HowItWorksMetricItem,
  ProcessStepItem,
} from "@/types/howItWorks";

export const HOW_IT_WORKS_HEADER: HowItWorksHeaderData = {
  badge: "How it works",
  heading: "Connect. Detect. Resolve.",
  description: "One loop from the first signal to a closed ticket.",
};

export const HOW_IT_WORKS_STEPS: ProcessStepItem[] = [
  {
    id: "connect",
    stepNumber: "01",
    title: "CONNECT",
    statusLabel: "Topology sync",
    description:
      "Bring in your OLTs, routers, fiber maps, customers and channels.",
  },
  {
    id: "detect",
    stepNumber: "02",
    title: "DETECT",
    statusLabel: "Live scan",
    description:
      "Live monitoring spots drift, outages and new devices as they happen.",
  },
  {
    id: "resolve",
    stepNumber: "03",
    title: "RESOLVE",
    statusLabel: "Auto loop",
    description:
      "Alerts, tickets, field teams and Minnon AI close the loop fast.",
  },
];

export const HOW_IT_WORKS_METRICS: HowItWorksMetricItem[] = [
  {
    id: "mttr",
    value: "3 hrs → 30 mins",
    label: "Mean time to repair",
  },
  {
    id: "cost",
    value: "30–40%",
    label: "Lower operations cost",
  },
];
