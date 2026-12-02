"use client";

import { m, useReducedMotion } from "framer-motion";
import type { ProductId, ProductPortfolioItem } from "@/types/products";
import { AAARadiusPreview } from "./AAARadiusPreview";
import { FTTHDesignerPreview } from "./FTTHDesignerPreview";
import { HotspotPreview } from "./HotspotPreview";
import { VBNGPreview } from "./VBNGPreview";

interface ProductShowcaseProps {
  product: ProductPortfolioItem;
  index: number;
}

function renderProductPreview(productId: ProductId) {
  switch (productId) {
    case "aaa-radius":
      return <AAARadiusPreview />;
    case "hotspot":
      return <HotspotPreview />;
    case "ftth-designer":
      return <FTTHDesignerPreview />;
    case "vbng":
      return <VBNGPreview />;
  }
}

/**
 * Compact showcase card for a single Klick AI product aligned in the 4-column row.
 */
export function ProductShowcase({ product, index }: ProductShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <m.article
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full min-w-0 touch-manipulation flex-col justify-between rounded-[14px] border border-[#E5E7EB] bg-white p-3.5 shadow-[0_4px_18px_-8px_rgba(16,21,31,0.06),0_1px_3px_rgba(16,21,31,0.04)] transition-all duration-200 hover:border-[#D1D5DB] hover:shadow-[0_10px_24px_-10px_rgba(16,21,31,0.10),0_2px_8px_-2px_rgba(16,21,31,0.05)] active:scale-[0.995] xl:p-4"
    >
      {/* Top Title & Copy */}
      <div>
        <h3 className="text-[15.5px] font-bold tracking-tight text-[#111111] xl:text-[16px]">
          {product.title}
        </h3>

        <p className="mt-1 text-[12.5px] leading-snug text-[#666666] xl:text-[13px]">
          {product.description}
        </p>
      </div>

      {/* Compact Minimal Visual Preview */}
      <div className="mt-3 overflow-hidden rounded-[10px] border border-[#E5E7EB] bg-[#FAFAFB] p-1 transition-transform duration-300 group-hover:scale-[1.01]">
        {renderProductPreview(product.id)}
      </div>
    </m.article>
  );
}
