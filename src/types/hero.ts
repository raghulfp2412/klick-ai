export interface HeroCtaLink {
  label: string;
  href: string;
}

export interface HeroContentData {
  badge: string;
  headingLineOne: string;
  headingLineTwo: string;
  headingHighlight?: string;
  headingTypedWord?: string;
  description: string;
  primaryCta: HeroCtaLink;
  secondaryCta: HeroCtaLink;
}

export interface HeroStatItem {
  id: string;
  value: string;
  label: string;
}
