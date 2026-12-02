import type {
  AlarmResolutionData,
  MinnonAIChatData,
  NetworkPulseData,
  ShowcaseSlideMeta,
} from "@/types/showcase";

export const SHOWCASE_AUTOPLAY_MS = 3000;

export const SHOWCASE_SLIDES: ShowcaseSlideMeta[] = [
  {
    id: "network-pulse",
    title: "Network Pulse · Live",
    statusLabel: "Live",
    index: 0,
  },
  {
    id: "alarm-resolution",
    title: "Alarm to resolution",
    statusLabel: "Live",
    index: 1,
  },
  {
    id: "minnon-ai",
    title: "Minnon AI auto-reply",
    statusLabel: "Online",
    index: 2,
  },
];

/**
 * Coordinates designed for an SVG viewBox of 500 × 216
 * ensuring generous horizontal flow: Core -> OLT -> Splitter -> 4 ONUs.
 */
export const NETWORK_PULSE_DATA: NetworkPulseData = {
  nodes: [
    {
      id: "core",
      label: "Core",
      sublabel: "CORE-01",
      x: 56,
      y: 108,
      tier: "core",
      status: "active",
      telemetry: "10G",
    },
    {
      id: "olt",
      label: "OLT",
      sublabel: "PON 3",
      x: 176,
      y: 108,
      tier: "olt",
      status: "active",
      telemetry: "99.9%",
    },
    {
      id: "splitter",
      label: "Splitter",
      sublabel: "1:4",
      x: 298,
      y: 108,
      tier: "splitter",
      status: "active",
    },
    {
      id: "onu-1",
      label: "ONU-01",
      sublabel: "-19.1 dBm",
      x: 432,
      y: 34,
      tier: "onu",
      status: "active",
    },
    {
      id: "onu-2",
      label: "ONU-02",
      sublabel: "-19.6 dBm",
      x: 432,
      y: 83,
      tier: "onu",
      status: "active",
    },
    {
      id: "onu-3",
      label: "ONU-03",
      sublabel: "-28.4 dBm",
      x: 432,
      y: 133,
      tier: "onu",
      status: "warning",
    },
    {
      id: "onu-4",
      label: "ONU-04",
      sublabel: "-18.9 dBm",
      x: 432,
      y: 182,
      tier: "onu",
      status: "active",
    },
  ],
  edges: [
    { id: "core-olt", from: "core", to: "olt", status: "active" },
    { id: "olt-splitter", from: "olt", to: "splitter", status: "active" },
    { id: "splitter-onu-1", from: "splitter", to: "onu-1", status: "active" },
    { id: "splitter-onu-2", from: "splitter", to: "onu-2", status: "active" },
    { id: "splitter-onu-3", from: "splitter", to: "onu-3", status: "warning" },
    { id: "splitter-onu-4", from: "splitter", to: "onu-4", status: "active" },
  ],
  pills: [
    {
      id: "power-drift",
      label: "Power drift alert sent",
      tone: "orange",
    },
    {
      id: "tech-en-route",
      label: "Field tech en route",
      tone: "green",
    },
  ],
};

export const ALARM_RESOLUTION_DATA: AlarmResolutionData = {
  sourceLabel: "OLT · PON 3",
  statusLabel: "Link restored",
  incidentCode: "INC-4092",
  channels: [
    {
      id: "whatsapp",
      name: "WhatsApp",
      status: "Alert sent",
      timestamp: "09:14",
    },
    {
      id: "telegram",
      name: "Telegram",
      status: "Alert sent",
      timestamp: "09:14",
    },
    {
      id: "sms",
      name: "SMS",
      status: "Alert sent",
      timestamp: "09:14",
    },
    {
      id: "email",
      name: "Email",
      status: "Alert sent",
      timestamp: "09:15",
    },
  ],
  resolutionBanner: "Resolved · MTTR 30 min (was 3 hrs)",
};

export const MINNON_AI_CHAT_DATA: MinnonAIChatData = {
  assistantName: "Minnon AI",
  assistantStatus: "Online",
  messages: [
    {
      id: "msg-customer",
      sender: "customer",
      author: "Customer",
      text: "My internet is not working since morning.",
      timestamp: "09:16",
    },
    {
      id: "msg-ai",
      sender: "ai",
      author: "Minnon AI",
      text: "Sorry about that. I can see a fiber alert in your area and a technician is already assigned. I will update you here.",
      timestamp: "09:16",
    },
  ],
  ticketNotice: {
    title: "Ticket created automatically",
    subtitle: "Linked to the alarm · assigned to field team",
    ticketId: "#TK-8841",
  },
};
