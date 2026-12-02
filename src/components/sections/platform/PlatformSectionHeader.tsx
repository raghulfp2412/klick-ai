import { MotionFade } from "@/components/ui";
import type { PlatformHeaderData } from "@/types/platform";

interface PlatformSectionHeaderProps {
  header: PlatformHeaderData;
}

/**
 * Centered header block for Section 02 (The Platform) matching Section 1 typography and badge.
 */
export function PlatformSectionHeader({ header }: PlatformSectionHeaderProps) {
  return (
    <MotionFade className="mx-auto flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#10151f] shadow-[0_1px_2px_rgba(16,21,31,0.04)]">
        <span
          className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]"
          aria-hidden="true"
        />
        <span>{header.badge}</span>
      </div>

      <h2
        id="platform-heading"
        className="mt-5 max-w-[780px] text-[clamp(1.625rem,3.1vw,2.875rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#10151f]"
      >
        {header.heading}
      </h2>

      <p className="mt-4 max-w-full text-[clamp(0.875rem,1.1vw,1rem)] leading-relaxed text-[#666666] lg:whitespace-nowrap">
        {header.description}
      </p>
    </MotionFade>
  );
}
