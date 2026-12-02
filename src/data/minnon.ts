import type { MinnonAiSectionData } from "@/types/minnon";

export const MINNON_AI_SECTION_DATA: MinnonAiSectionData = {
  badge: "Powered by Minnon AI",
  heading: "One Intelligence. Your Entire Network.",
  description:
    "Minnon AI monitors your network, analyzes signals, detects issues and coordinates intelligent resolution from one central platform.",
  stages: [
    { id: "monitor", label: "Monitor" },
    { id: "analyze", label: "Analyze" },
    { id: "resolve", label: "Resolve" },
  ],
  topologyNodes: [
    { id: "core-router", label: "Core Router", group: "topology" },
    { id: "olt", label: "OLT", group: "topology" },
    { id: "splitter", label: "Passive Splitter", group: "topology" },
    { id: "onu", label: "ONT / ONU", group: "topology" },
  ],
  systemNodes: [
    { id: "fiber-gis", label: "Fiber GIS", group: "system" },
    { id: "crm", label: "CRM", group: "system" },
    { id: "alerts", label: "Alerts", group: "system" },
    { id: "field-teams", label: "Field Teams", group: "system" },
  ],
};
