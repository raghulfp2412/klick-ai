export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterColumnData {
  id: string;
  heading: string;
  links: FooterLinkItem[];
}

export interface FooterData {
  brandDescription: string;
  columns: FooterColumnData[];
  contactHeading: string;
  copyright: string;
  credit: string;
}
