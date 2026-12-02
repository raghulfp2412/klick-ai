export type MinnonStageId = "monitor" | "analyze" | "resolve";

export interface MinnonNodeItem {
  id: string;
  label: string;
  group: "topology" | "system";
}

export interface MinnonAiSectionData {
  badge: string;
  heading: string;
  description: string;
  stages: { id: MinnonStageId; label: string }[];
  topologyNodes: MinnonNodeItem[];
  systemNodes: MinnonNodeItem[];
}
