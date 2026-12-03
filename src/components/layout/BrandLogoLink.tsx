"use client";

import { useLenis } from "lenis/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface BrandLogoLinkProps {
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  onClick?: () => void;
}

/**
 * Shared clickable Klick AI logo linking to the top Hero section from anywhere
 * on the landing page with smooth Lenis scroll-to-top.
 */
export function BrandLogoLink({
  imageClassName = "h-auto w-[116px] sm:w-[124px]",
  sizes = "(max-width: 640px) 116px, 124px",
  priority = false,
  onClick,
}: BrandLogoLinkProps) {
  const pathname = usePathname();
  const lenis = useLenis();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.();

    if (pathname === "/") {
      event.preventDefault();
      if (lenis) {
        lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
    }
  };

  return (
    <Link
      href="/#hero"
      onClick={handleClick}
      className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10151f]"
      aria-label="Klick AI — Back to top"
    >
      <Image
        src="/images/logo/klick-logo.webp"
        alt="Klick AI"
        width={375}
        height={126}
        sizes={sizes}
        priority={priority}
        className={imageClassName}
      />
    </Link>
  );
}
