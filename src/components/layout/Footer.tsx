import Image from "next/image";
import Link from "next/link";
import { FINAL_CTA_DATA } from "@/data/cta";
import { FOOTER_DATA } from "@/data/footer";
import type { FinalCtaContactData } from "@/types/cta";
import type { FooterData } from "@/types/footer";
import { Container } from "./Container";
import { FooterColumn } from "./FooterColumn";
import { FooterContact } from "./FooterContact";

interface FooterProps {
  data?: FooterData;
  contact?: FinalCtaContactData;
}

/**
 * Light-theme four-column website footer reusing the original Klick logo,
 * shared 1288px inner container width, and bottom legal/credit row.
 */
export function Footer({
  data = FOOTER_DATA,
  contact = FINAL_CTA_DATA.contact,
}: FooterProps) {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white">
      <Container>
        {/* Top Footer — Four Columns (1-col Mobile, 2x2 Tablet, 4-col Laptop/Desktop) */}
        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10 sm:py-12 lg:grid-cols-[1.45fr_1fr_1fr_1fr] lg:gap-10 lg:py-14 xl:gap-12">
          {/* Column 1 — Brand */}
          <div className="min-w-0">
            <Link
              href="/"
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10151f]"
              aria-label="Klick home"
            >
              <Image
                src="/images/logo/klick-logo.webp"
                alt="Klick AI"
                width={375}
                height={126}
                sizes="(max-width: 640px) 116px, 124px"
                className="h-auto w-[116px] sm:w-[124px]"
              />
            </Link>

            <p className="mt-4 max-w-[290px] text-[14px] leading-relaxed text-[#666666]">
              {data.brandDescription}
            </p>
          </div>

          {/* Columns 2 & 3 — Platform & Company */}
          {data.columns.map((column) => (
            <FooterColumn key={column.id} column={column} />
          ))}

          {/* Column 4 — Contact */}
          <FooterContact heading={data.contactHeading} contact={contact} />
        </div>

        {/* Bottom Footer Divider & Credits */}
        <div className="flex flex-col gap-2 border-t border-[#E5E7EB] pt-6 pb-24 text-xs font-medium tracking-wide text-[#666666] sm:flex-row sm:items-center sm:justify-between sm:pb-10 sm:pr-20 lg:pr-24 2xl:pr-0">
          <span>{data.copyright}</span>
          <span>{data.credit}</span>
        </div>
      </Container>
    </footer>
  );
}
