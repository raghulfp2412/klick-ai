import { Globe, Phone } from "lucide-react";
import type { FinalCtaContactData } from "@/types/cta";

interface FooterContactProps {
  heading: string;
  contact: FinalCtaContactData;
}

/**
 * Footer Contact column displaying clickable website and phone links with icons.
 */
export function FooterContact({ heading, contact }: FooterContactProps) {
  return (
    <div>
      <h3 className="text-xs font-bold tracking-[1.4px] text-[#111111]">
        {heading}
      </h3>
      <ul className="mt-4 flex flex-col gap-3">
        <li>
          <a
            href={contact.websiteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] text-[#666666] transition-colors duration-200 hover:text-[#F45B0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10151f]"
          >
            <Globe
              className="h-4 w-4 shrink-0 text-[#F45B0A]"
              aria-hidden="true"
            />
            <span>{contact.websiteLabel}</span>
          </a>
        </li>

        <li>
          <a
            href={contact.phoneHref}
            className="inline-flex items-center gap-2 text-[14px] text-[#666666] transition-colors duration-200 hover:text-[#F45B0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10151f]"
          >
            <Phone
              className="h-4 w-4 shrink-0 text-[#16A34A]"
              aria-hidden="true"
            />
            <span>{contact.phoneLabel}</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
