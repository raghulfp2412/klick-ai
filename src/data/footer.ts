import type { FooterData } from "@/types/footer";

export const FOOTER_DATA: FooterData = {
  brandDescription:
    "A complete Network Intelligence Tool for ISPs and Internet Operators.",
  columns: [
    {
      id: "platform",
      heading: "PLATFORM",
      links: [
        { label: "10 pillars", href: "#platform" },
        { label: "Other products", href: "#products" },
        { label: "Minnon AI", href: "#how-it-works" },
      ],
    },
    {
      id: "company",
      heading: "COMPANY",
      links: [
        { label: "Privacy Policy", href: "#privacy" },
        { label: "Terms & Conditions", href: "#terms" },
        { label: "Support", href: "#contact" },
      ],
    },
  ],
  contactHeading: "CONTACT",
  copyright: "© 2026 KLICK AI",
  credit: "Engineered by NACH INNOVATIVES",
};
