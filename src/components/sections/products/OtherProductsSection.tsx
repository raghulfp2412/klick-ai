import { Container } from "@/components/layout";
import { MotionFade } from "@/components/ui";
import { OTHER_PRODUCTS_HEADER, OTHER_PRODUCTS_ITEMS } from "@/data/products";
import type {
  OtherProductsHeaderData,
  ProductPortfolioItem,
} from "@/types/products";
import { ProductShowcase } from "./ProductShowcase";

interface OtherProductsSectionProps {
  header?: OtherProductsHeaderData;
  products?: ProductPortfolioItem[];
}

function renderProductsHeading(heading: string) {
  const breakPhrase = " and Internet Operators";
  if (!heading.includes(breakPhrase)) return heading;
  const prefix = heading.replace(breakPhrase, "");
  return (
    <>
      {prefix}
      <span className="block">and Internet Operators</span>
    </>
  );
}

/**
 * Section 04 — Interactive Product Showcase ("Our other products")
 * Asymmetric bento grid presenting AAA / Radius, Hotspot, FTTH Designer, and vBNG
 * with live interactive SaaS dashboard previews.
 */
export function OtherProductsSection({
  header = OTHER_PRODUCTS_HEADER,
  products = OTHER_PRODUCTS_ITEMS,
}: OtherProductsSectionProps) {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="scroll-mt-24 bg-white py-12 sm:py-16 lg:py-18 xl:py-20"
    >
      <Container>
        {/* Centered Header */}
        <MotionFade className="mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111] shadow-[0_1px_2px_rgba(16,21,31,0.04)]">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]"
              aria-hidden="true"
            />
            <span>{header.badge}</span>
          </div>

          <h2
            id="products-heading"
            className="mt-5 max-w-[760px] text-[clamp(1.625rem,3.1vw,2.875rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#111111]"
          >
            {renderProductsHeading(header.heading)}
          </h2>

          <p className="mt-4 max-w-full text-[clamp(0.875rem,1.1vw,1rem)] leading-relaxed text-[#666666] lg:whitespace-nowrap">
            {header.description}
          </p>
        </MotionFade>

        {/* Four Equal-Width Product Cards Aligned in One Desktop Row */}
        <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-9 lg:grid-cols-[repeat(4,minmax(0,1fr))] lg:gap-3.5 xl:gap-4">
          {products.map((product, index) => (
            <ProductShowcase
              key={product.id}
              product={product}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
