export type ProductId =
  | "aaa-radius"
  | "hotspot"
  | "ftth-designer"
  | "vbng";

export interface OtherProductsHeaderData {
  badge: string;
  heading: string;
  description: string;
}

export interface ProductPortfolioItem {
  id: ProductId;
  title: string;
  description: string;
  layoutSpan: "large" | "medium";
}
