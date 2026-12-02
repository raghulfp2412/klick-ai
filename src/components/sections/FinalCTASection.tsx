import { Globe, LogIn, Phone } from "lucide-react";
import { Container } from "@/components/layout";
import { MotionFade, RequestDemoButton, WhatsAppIcon } from "@/components/ui";
import { FINAL_CTA_DATA } from "@/data/cta";
import type { FinalCtaData } from "@/types/cta";

interface FinalCTASectionProps {
  data?: FinalCtaData;
}

function renderHeadingWithHighlight(text: string, highlight: string) {
  const index = text.indexOf(highlight);
  if (index === -1) return text;

  return (
    <>
      {text.slice(0, index)}
      <span className="text-[#F45B0A]">{highlight}</span>
      {text.slice(index + highlight.length)}
    </>
  );
}

/**
 * Final CTA conversion section at the bottom of the landing page.
 * Adapts the wide two-column CTA layout to the white-primary light theme.
 */
export function FinalCTASection({
  data = FINAL_CTA_DATA,
}: FinalCTASectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="final-cta-heading"
      className="scroll-mt-24 bg-white pt-8 pb-14 sm:pt-12 sm:pb-18 lg:pt-14 lg:pb-20 xl:pb-24"
    >
      <Container>
        <MotionFade>
          <div
            id="request-demo"
            className="scroll-mt-28 rounded-[22px] border border-[#E5E7EB] bg-[#FCFCFD] px-5 py-7 shadow-[0_16px_44px_-16px_rgba(16,21,31,0.08),0_2px_10px_-2px_rgba(16,21,31,0.04)] sm:rounded-[26px] sm:px-9 sm:py-10 lg:rounded-[28px] lg:px-10 lg:py-11 xl:px-12 xl:py-12"
          >
            <div className="flex flex-col gap-7 sm:gap-8 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
              {/* Left Side: Badge, Headline & Clickable Contact Details */}
              <div className="mx-auto flex min-w-0 max-w-[540px] flex-col items-center text-center xl:mx-0 xl:items-start xl:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111] shadow-[0_1px_2px_rgba(16,21,31,0.04)]">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]"
                    aria-hidden="true"
                  />
                  <span>{data.badge}</span>
                </div>

                <h2
                  id="final-cta-heading"
                  className="mt-5 text-[clamp(1.625rem,3.1vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#111111]"
                >
                  {renderHeadingWithHighlight(
                    data.headingLineOne,
                    data.headingHighlight
                  )}
                  <span className="block">{data.headingLineTwo}</span>
                </h2>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-sm font-medium text-[#111111] sm:gap-x-6 xl:justify-start">
                  <a
                    href={data.contact.websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-[#F45B0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10151f]"
                  >
                    <Globe
                      className="h-4 w-4 shrink-0 text-[#F45B0A]"
                      aria-hidden="true"
                    />
                    <span>{data.contact.websiteLabel}</span>
                  </a>

                  <a
                    href={data.contact.phoneHref}
                    className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-[#F45B0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10151f]"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#F45B0A]"
                      aria-hidden="true"
                    />
                    <span>{data.contact.phoneLabel}</span>
                  </a>
                </div>
              </div>

              {/* Right Side: Three Horizontally Aligned CTA Buttons */}
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center xl:shrink-0 xl:flex-nowrap xl:justify-end">
                <RequestDemoButton
                  href={data.buttons.requestDemoHref}
                  label={data.buttons.requestDemoLabel}
                  className="w-full hover:-translate-y-0.5 sm:w-auto"
                />

                <a
                  href={data.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[14px] bg-[#16A34A] px-4 text-[14px] font-semibold text-white shadow-[0_4px_14px_-2px_rgba(22,163,74,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] hover:shadow-[0_6px_18px_-2px_rgba(22,163,74,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10151f] sm:w-auto"
                >
                  <WhatsAppIcon className="text-white" />
                  <span>{data.buttons.whatsappLabel}</span>
                </a>

                <a
                  href={data.buttons.loginHref}
                  className="inline-flex h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[14px] border-[1.5px] border-[#C7CDD4] bg-white px-4 text-[14px] font-semibold text-[#111111] shadow-[0_1px_2px_rgba(16,21,31,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9CA3AF] hover:bg-[#F3F4F6] hover:shadow-[0_4px_12px_-2px_rgba(16,21,31,0.08)] active:bg-[#E5E7EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10151f] sm:w-auto"
                >
                  <LogIn
                    className="h-4 w-4 shrink-0 text-[#111111]"
                    aria-hidden="true"
                  />
                  <span>{data.buttons.loginLabel}</span>
                </a>
              </div>
            </div>
          </div>
        </MotionFade>
      </Container>
    </section>
  );
}
