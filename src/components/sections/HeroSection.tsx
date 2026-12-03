import { LogIn } from "lucide-react";
import { Container } from "@/components/layout";
import {
  AnimatedStatValue,
  RequestDemoButton,
  TypingWord,
} from "@/components/ui";
import { HERO_CONTENT, HERO_STATS } from "@/data/hero";
import type { HeroContentData, HeroStatItem } from "@/types/hero";
import { ProductShowcase } from "./showcase";

interface HeroSectionProps {
  content?: HeroContentData;
  stats?: HeroStatItem[];
}

function renderHeadingLineTwo(
  text: string,
  highlight?: string,
  typedWord?: string
) {
  const renderSegment = (segment: string, keyPrefix: string) => {
    if (!typedWord) return segment;
    const idx = segment.indexOf(typedWord);
    if (idx === -1) return segment;

    return (
      <>
        {segment.slice(0, idx)}
        <TypingWord key={`${keyPrefix}-typed`} word={typedWord} />
        {segment.slice(idx + typedWord.length)}
      </>
    );
  };

  if (!highlight) return renderSegment(text, "line");
  const index = text.indexOf(highlight);
  if (index === -1) return renderSegment(text, "line");

  const before = text.slice(0, index);
  const after = text.slice(index + highlight.length);

  return (
    <>
      {renderSegment(before, "before")}
      <span className="text-[#F45B0A]">{highlight}</span>
      {renderSegment(after, "after")}
    </>
  );
}

/**
 * Primary landing hero section pairing the left value proposition, CTAs, and
 * 4-column metric bar with the existing right-side ProductShowcase carousel.
 */
export function HeroSection({
  content = HERO_CONTENT,
  stats = HERO_STATS,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="scroll-mt-24 bg-white pt-7 pb-10 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-14 xl:pt-14 xl:pb-16"
    >
      <Container>
        {/* Two-column hero grid: ~52% left content, ~48% right showcase */}
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] lg:gap-9 xl:grid-cols-[minmax(0,1fr)_560px] xl:gap-14 2xl:grid-cols-[minmax(0,1fr)_575px]">
          {/* Left Hero Column (immediate SSR visibility for fast LCP) */}
          <div className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
            {/* Badge */}
            <div className="inline-flex max-w-full items-center justify-center gap-2 rounded-2xl border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[11.5px] font-medium leading-snug text-[#10151f] shadow-[0_1px_2px_rgba(16,21,31,0.04)] sm:rounded-full sm:text-xs">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]"
                aria-hidden="true"
              />
              <span>{content.badge}</span>
            </div>

            {/* Two-line Heading */}
            <h1
              id="hero-heading"
              className="mt-5 text-[clamp(1.85rem,4.1vw,3.375rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#10151f] sm:mt-6"
            >
              {content.headingLineOne}
              <span className="block">
                {renderHeadingLineTwo(
                  content.headingLineTwo,
                  content.headingHighlight,
                  content.headingTypedWord
                )}
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-4 max-w-[560px] text-[clamp(0.9375rem,1.1vw,1.0625rem)] leading-relaxed text-[#666666] sm:mt-5 lg:mx-0">
              {content.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex w-full flex-wrap items-center justify-center gap-3 sm:mt-8 sm:w-auto lg:justify-start">
              <RequestDemoButton
                href={content.primaryCta.href}
                label={content.primaryCta.label}
                className="flex-1 min-[380px]:flex-initial"
              />

              <a
                href={content.secondaryCta.href}
                className="inline-flex h-[44px] flex-1 min-w-[104px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[14px] border-[1.5px] border-[#C7CDD4] bg-white px-5 text-[14px] font-semibold text-[#111111] shadow-[0_1px_2px_rgba(16,21,31,0.04)] transition-colors duration-200 hover:border-[#9CA3AF] hover:bg-[#F3F4F6] active:bg-[#E5E7EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10151f] min-[380px]:flex-initial sm:h-[46px]"
              >
                <LogIn
                  className="h-[17px] w-[17px] shrink-0 text-[#111111]"
                  aria-hidden="true"
                />
                <span>{content.secondaryCta.label}</span>
              </a>
            </div>
          </div>

          {/* Right Hero Column: Preserved 3-Slide Product Showcase */}
          <div className="flex min-w-0 justify-center lg:justify-end">
            <ProductShowcase />
          </div>
        </div>

        {/* Bottom 4-Column Boxed Statistics */}
        <div className="mt-8 w-full sm:mt-10 xl:mt-12">
          <div className="w-full overflow-hidden rounded-[18px] border border-[#E5E7EB] bg-[#E5E7EB] shadow-[0_12px_32px_-12px_rgba(16,21,31,0.08),0_2px_8px_-2px_rgba(16,21,31,0.04)]">
            <dl className="grid w-full grid-cols-2 gap-px lg:min-h-[114px] lg:grid-cols-[repeat(4,minmax(0,1fr))] xl:min-h-[124px]">
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  className="flex h-full min-w-0 flex-col items-center justify-center gap-1 bg-white px-2.5 py-4 text-center sm:gap-1.5 sm:px-5 sm:py-5 lg:px-3 xl:px-4"
                >
                  <dt className="order-2 text-[12px] font-normal leading-snug text-[#666666] sm:text-[14px] xl:text-[15px]">
                    {stat.label}
                  </dt>
                  <dd className="order-1 whitespace-nowrap text-[clamp(1.0625rem,3.6vw,1.625rem)] font-bold leading-[1.15] tracking-tight sm:text-[26px] lg:text-[25px] xl:text-[32px] 2xl:text-[36px]">
                    <AnimatedStatValue value={stat.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
