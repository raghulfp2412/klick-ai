import type {
  OtherProductsHeaderData,
  ProductPortfolioItem,
} from "@/types/products";

export const OTHER_PRODUCTS_HEADER: OtherProductsHeaderData = {
  badge: "Our other products",
  heading: "More products for ISPs and Internet Operators",
  description:
    "Products that work alongside Klick AI across the subscriber, access and design layers.",
};

export const OTHER_PRODUCTS_ITEMS: ProductPortfolioItem[] = [
  {
    id: "aaa-radius",
    title: "AAA / Radius",
    description:
      "Subscriber authentication, authorisation and accounting for broadband plans, sessions and usage.",
    layoutSpan: "large",
  },
  {
    id: "hotspot",
    title: "Hotspot",
    description:
      "Managed Wi-Fi hotspots with captive-portal login and access control for public and venue networks.",
    layoutSpan: "medium",
  },
  {
    id: "ftth-designer",
    title: "FTTH Designer",
    description:
      "Plan and design fiber networks on the map before you build, from routes to splitters and drops.",
    layoutSpan: "large",
  },
  {
    id: "vbng",
    title: "vBNG",
    description:
      "A virtual broadband network gateway that terminates subscriber sessions on standard servers.",
    layoutSpan: "medium",
  },
];
