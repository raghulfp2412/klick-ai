export type ProcessStepId = "connect" | "detect" | "resolve";

export interface ProcessStepItem {
  id: ProcessStepId;
  stepNumber: string;
  title: string;
  statusLabel: string;
  description: string;
}

export interface HowItWorksHeaderData {
  badge: string;
  heading: string;
  description: string;
}

export interface HowItWorksMetricItem {
  id: string;
  value: string;
  label: string;
}
