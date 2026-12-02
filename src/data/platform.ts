import type {
  AlsoBuiltInItem,
  PlatformCtaData,
  PlatformFeatureItem,
  PlatformHeaderData,
} from "@/types/platform";

export const PLATFORM_HEADER: PlatformHeaderData = {
  badge: "The platform",
  heading: "205 ISP management features across 10 pillars",
  description:
    "Everything an ISP runs on, connected: network, fiber, customers, partners, calls and conversations.",
};

export const PLATFORM_FEATURES: PlatformFeatureItem[] = [
  {
    id: "dashboard-noc",
    number: "01",
    title: "Dashboard & NOC",
    description:
      "One live view of the network, with an auto-rotating NOC wall.",
    icon: "layout-dashboard",
  },
  {
    id: "core-network",
    number: "02",
    title: "Core Network",
    description: "Routers, switches and servers with live health and topology.",
    icon: "network",
  },
  {
    id: "ftth-active",
    number: "03",
    title: "FTTH Active",
    description: "OLT, PON and ONU visibility down to optical power drift.",
    icon: "radio-tower",
  },
  {
    id: "ftth-passive",
    number: "04",
    title: "FTTH Passive",
    description: "Your fiber plant on a GIS map, from FMS racks to splitters.",
    icon: "map",
  },
  {
    id: "customers-360",
    number: "05",
    title: "Customers 360",
    description: "Plan, device, signal, tickets and history on one screen.",
    icon: "users",
  },
  {
    id: "partners-franchisees",
    number: "06",
    title: "Partners & Franchisees",
    description: "Scoped workspaces for partners and franchise operations.",
    icon: "handshake",
  },
  {
    id: "follow-up-campaigns",
    number: "07",
    title: "Follow-up Campaigns",
    description: "Structured call campaigns for renewals and retention.",
    icon: "phone-call",
  },
  {
    id: "voice-ops-call-centre",
    number: "08",
    title: "Voice Ops & Call Centre",
    description: "A built-in call centre with the Minnon AI voice agent.",
    icon: "headphones",
  },
  {
    id: "alarms-alerts",
    number: "09",
    title: "Alarms & Alerts",
    description: "Rules that alert on WhatsApp, Telegram, SMS and email.",
    icon: "bell-ring",
  },
  {
    id: "minnon-omnichannel-inbox",
    number: "10",
    title: "Minnon Omnichannel Inbox",
    description: "Every conversation in one inbox, with an auto-reply agent.",
    icon: "messages-square",
  },
];

export const PLATFORM_CTA: PlatformCtaData = {
  heading: "See all 10 pillars on your network",
  description: "A guided walkthrough on your own workflow.",
  buttonLabel: "Request a demo",
  href: "#request-demo",
};

export const ALSO_BUILT_IN_HEADING = "ALSO BUILT IN";

export const ALSO_BUILT_IN_ITEMS: AlsoBuiltInItem[] = [
  {
    id: "employee-live-tracking",
    title: "Employee live tracking",
    description: "Field teams on the map with attendance.",
    icon: "navigation",
  },
  {
    id: "tr069-ztp",
    title: "TR-069 & ZTP",
    description: "Remote CPE provisioning, zero-touch.",
    icon: "sliders-horizontal",
  },
  {
    id: "works-with-what-you-run",
    title: "Works with what you run",
    description: "Integrates with your AAA, OTT and IPTV.",
    icon: "plug",
  },
  {
    id: "mobile-app",
    title: "Mobile app",
    description: "Push notifications wherever the team is.",
    icon: "smartphone",
  },
];
