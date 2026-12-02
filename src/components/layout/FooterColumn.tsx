import type { FooterColumnData } from "@/types/footer";

interface FooterColumnProps {
  column: FooterColumnData;
}

/**
 * Reusable footer navigation link column with uppercase tracking heading.
 */
export function FooterColumn({ column }: FooterColumnProps) {
  return (
    <div>
      <h3 className="text-xs font-bold tracking-[1.4px] text-[#111111]">
        {column.heading}
      </h3>
      <ul className="mt-4 flex flex-col gap-3">
        {column.links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-[14px] font-normal text-[#666666] transition-colors duration-200 hover:text-[#F45B0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10151f]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
