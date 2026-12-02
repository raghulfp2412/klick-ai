import type { NavItem } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Platform", href: "#platform" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Minnon AI", href: "#minnon-ai" },
  { label: "Products", href: "#products" },
  { label: "Contact", href: "#contact" },
];

export const NAV_ACTIONS = {
  signIn: {
    label: "Sign in",
    href: "#login",
  },
  requestDemo: {
    label: "Request demo",
    href: "#request-demo",
  },
} as const;
