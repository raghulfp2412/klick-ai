export type PlatformIconKey =
  | "layout-dashboard"
  | "network"
  | "radio-tower"
  | "map"
  | "users"
  | "handshake"
  | "phone-call"
  | "headphones"
  | "bell-ring"
  | "messages-square";

export interface PlatformFeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: PlatformIconKey;
}

export interface PlatformHeaderData {
  badge: string;
  heading: string;
  description: string;
}

export interface PlatformCtaData {
  heading: string;
  description: string;
  buttonLabel: string;
  href: string;
}

export type AlsoBuiltInIconKey =
  | "navigation"
  | "sliders-horizontal"
  | "plug"
  | "smartphone";

export interface AlsoBuiltInItem {
  id: string;
  title: string;
  description: string;
  icon: AlsoBuiltInIconKey;
}
