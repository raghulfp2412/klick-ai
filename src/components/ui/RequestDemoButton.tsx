import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface RequestDemoButtonProps {
  href: string;
  label: string;
  onClick?: () => void;
  className?: string;
}

/**
 * Shared primary Request Demo CTA button used in both the Navbar and HeroSection
 * with identical dimensions, padding, typography, orange palette, and hover motion.
 */
export function RequestDemoButton({
  href,
  label,
  onClick,
  className,
}: RequestDemoButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex h-[44px] cursor-pointer touch-manipulation items-center justify-center gap-1.5 whitespace-nowrap rounded-[14px] bg-[#F45B0A] px-4 text-[14px] font-semibold text-white shadow-[0_4px_14px_-2px_rgba(244,91,10,0.38)] transition-all duration-200 hover:bg-[#E94F00] hover:shadow-[0_6px_18px_-2px_rgba(233,79,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10151f]",
        className
      )}
    >
      <span>{label}</span>
      <ArrowRight
        className="h-3.5 w-3.5 shrink-0 text-white transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
