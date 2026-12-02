import { ALSO_BUILT_IN_HEADING, ALSO_BUILT_IN_ITEMS } from "@/data/platform";
import type { AlsoBuiltInItem } from "@/types/platform";
import { AlsoBuiltInCard } from "./AlsoBuiltInCard";

interface AlsoBuiltInSectionProps {
  heading?: string;
  items?: AlsoBuiltInItem[];
}

/**
 * Additional 4-card horizontal capability strip positioned immediately below
 * the 10 platform pillar cards and final CTA card.
 */
export function AlsoBuiltInSection({
  heading = ALSO_BUILT_IN_HEADING,
  items = ALSO_BUILT_IN_ITEMS,
}: AlsoBuiltInSectionProps) {
  return (
    <div className="mt-12 sm:mt-14" aria-labelledby="also-built-in-heading">
      {/* Horizontal Divider Heading */}
      <div className="mb-6 flex items-center gap-4 sm:mb-7 sm:gap-6">
        <span className="h-px flex-1 bg-[#E5E7EB]" aria-hidden="true" />
        <h3
          id="also-built-in-heading"
          className="shrink-0 text-[15px] font-bold tracking-[1.5px] text-[#111111]"
        >
          {heading}
        </h3>
        <span className="h-px flex-1 bg-[#E5E7EB]" aria-hidden="true" />
      </div>

      {/* Four Equal-Width Horizontal Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-[repeat(4,minmax(0,1fr))] lg:gap-4 xl:gap-6">
        {items.map((item, index) => (
          <AlsoBuiltInCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}
