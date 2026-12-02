export type ShowcaseSlideId =
  | "network-pulse"
  | "alarm-resolution"
  | "minnon-ai";

export interface ShowcaseSlideMeta {
  id: ShowcaseSlideId;
  title: string;
  statusLabel: string;
  index: number;
}

export type TopologyNodeStatus = "active" | "warning";

export interface TopologyNodeData {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  tier: "core" | "olt" | "splitter" | "onu";
  status: TopologyNodeStatus;
  telemetry?: string;
}

export interface TopologyEdgeData {
  id: string;
  from: string;
  to: string;
  status: TopologyNodeStatus;
}

export interface TopologyPillData {
  id: string;
  label: string;
  tone: "orange" | "green";
}

export interface NetworkPulseData {
  nodes: TopologyNodeData[];
  edges: TopologyEdgeData[];
  pills: TopologyPillData[];
}

export interface NotificationChannelItem {
  id: "whatsapp" | "telegram" | "sms" | "email";
  name: string;
  status: string;
  timestamp: string;
}

export interface AlarmResolutionData {
  sourceLabel: string;
  statusLabel: string;
  incidentCode: string;
  channels: NotificationChannelItem[];
  resolutionBanner: string;
}

export interface ChatMessageData {
  id: string;
  sender: "customer" | "ai";
  author: string;
  text: string;
  timestamp: string;
}

export interface TicketNoticeData {
  title: string;
  subtitle: string;
  ticketId: string;
}

export interface MinnonAIChatData {
  assistantName: string;
  assistantStatus: string;
  messages: ChatMessageData[];
  ticketNotice: TicketNoticeData;
}
