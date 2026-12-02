import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FloatingWhatsAppButton } from "./FloatingWhatsAppButton";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { SmoothScrollProvider } from "./SmoothScrollProvider";

interface AppShellProps {
  children: ReactNode;
  className?: string;
}

/**
 * Base application shell providing top navigation, Lenis smooth scroll,
 * full-height flex structure, footer, and global floating WhatsApp button.
 */
export function AppShell({ children, className }: AppShellProps) {
  return (
    <SmoothScrollProvider>
      <div
        className={cn(
          "flex min-h-dvh flex-col overflow-x-clip bg-background text-foreground",
          className
        )}
      >
        <Navbar />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </SmoothScrollProvider>
  );
}
