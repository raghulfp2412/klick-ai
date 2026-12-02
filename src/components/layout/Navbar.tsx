"use client";

import { AnimatePresence, m } from "framer-motion";
import { LogIn, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { RequestDemoButton } from "@/components/ui";
import { FINAL_CTA_DATA } from "@/data/cta";
import { NAV_ACTIONS, NAV_ITEMS } from "@/data/navigation";
import { cn } from "@/lib/utils";

/**
 * Floating curved top navigation bar:
 * 3-column desktop/tablet layout (Logo | Centered Links | Actions) inside a
 * 1440px max-width rounded white container, plus a responsive mobile drawer.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="pointer-events-none sticky top-0 z-50 w-full px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="pointer-events-auto mx-auto w-full max-w-[1288px]">
        <nav
          aria-label="Primary navigation"
          className="flex h-[60px] items-center justify-between gap-2 rounded-[20px] border border-[#E5E7EB] bg-white px-3.5 shadow-[0_10px_30px_-10px_rgba(16,21,31,0.08),0_2px_8px_-2px_rgba(16,21,31,0.04)] sm:h-[68px] sm:rounded-[22px] sm:px-5 lg:grid lg:h-[74px] lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:rounded-[24px] lg:px-7"
        >
          {/* Left Column: Original Uploaded Logo */}
          <div className="flex shrink-0 items-center justify-self-start">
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
                sizes="(max-width: 640px) 100px, (max-width: 1024px) 116px, 125px"
                priority
                className="h-auto w-[100px] sm:w-[116px] lg:w-[125px]"
              />
            </Link>
          </div>

          {/* Center Column: Navigation Links (iPad Pro 1024px+ / Desktop) */}
          <ul className="hidden items-center justify-self-center lg:flex lg:gap-5 xl:gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="whitespace-nowrap text-[13.5px] font-medium text-[#000000] transition-colors duration-200 hover:text-[#F45B0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10151f] xl:text-[14px]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Column: Actions (Desktop & Tablet quick access) */}
          <div className="hidden items-center justify-self-end lg:flex lg:gap-4 xl:gap-5">
            <a
              href={NAV_ACTIONS.signIn.href}
              className="inline-flex items-center gap-1.5 whitespace-nowrap bg-transparent text-[13.5px] font-medium text-[#10151f] transition-colors duration-200 hover:text-[#F45B0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#10151f] xl:text-[14px]"
            >
              <LogIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{NAV_ACTIONS.signIn.label}</span>
            </a>

            <RequestDemoButton
              href={NAV_ACTIONS.requestDemo.href}
              label={NAV_ACTIONS.requestDemo.label}
            />
          </div>

          {/* Tablet (640px–1023px) & Mobile (<640px) Right Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <div className="hidden sm:block">
              <RequestDemoButton
                href={NAV_ACTIONS.requestDemo.href}
                label={NAV_ACTIONS.requestDemo.label}
                className="h-10 px-3.5 text-[13.5px]"
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={cn(
                "inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border bg-white text-[#10151f] transition-colors duration-200 hover:bg-[#F8F9FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10151f]",
                mobileOpen
                  ? "border-[#F45B0A] ring-2 ring-[#F45B0A]/25"
                  : "border-[#E5E7EB]"
              )}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Navigation Dropdown (Desktop/Laptop untouched) */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <m.div
              id="mobile-navigation-menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 max-h-[calc(100dvh-88px)] overflow-y-auto rounded-[20px] border border-[#E5E7EB] bg-white px-5 py-1.5 shadow-[0_14px_32px_-8px_rgba(16,21,31,0.12)] lg:hidden"
            >
              <ul className="divide-y divide-[#E5E7EB]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[48px] items-center text-[15px] font-medium text-[#111111] transition-colors duration-200 hover:text-[#F45B0A]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}

                <li>
                  <a
                    href={NAV_ACTIONS.signIn.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center text-[15px] font-medium text-[#111111] transition-colors duration-200 hover:text-[#F45B0A]"
                  >
                    {NAV_ACTIONS.signIn.label}
                  </a>
                </li>

                <li>
                  <a
                    href={FINAL_CTA_DATA.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center text-[15px] font-medium text-[#111111] transition-colors duration-200 hover:text-[#16A34A]"
                  >
                    WhatsApp {FINAL_CTA_DATA.contact.phoneLabel}
                  </a>
                </li>

                <li>
                  <a
                    href={NAV_ACTIONS.requestDemo.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center text-[15px] font-semibold text-[#F45B0A] transition-colors duration-200 hover:text-[#E94F00]"
                  >
                    {NAV_ACTIONS.requestDemo.label}
                  </a>
                </li>
              </ul>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
