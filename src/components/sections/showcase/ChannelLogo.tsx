import Image from "next/image";
import type { NotificationChannelItem } from "@/types/showcase";
import { cn } from "@/lib/utils";

interface ChannelLogoProps {
  channelId: NotificationChannelItem["id"];
  className?: string;
}

/**
 * Official WhatsApp brand mark (Simple Icons geometry on #25D366 circle).
 */
function WhatsAppLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-7 w-7 shrink-0", className)}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="12" fill="#25D366" />
      <g transform="translate(4.2, 4.2) scale(0.65)">
        <path
          fill="#FFFFFF"
          d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.81 14.08c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.35-5.14-4.55-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.61.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.07.13.07.73-.17 1.41z"
        />
      </g>
    </svg>
  );
}

/**
 * Official Telegram brand mark (#26A5E4 circle with white paper plane).
 */
function TelegramLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-7 w-7 shrink-0", className)}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="12" fill="#26A5E4" />
      <path
        fill="#FFFFFF"
        d="M17.47 7.16 5.45 11.8c-.82.33-.81.79-.15 1l3.08.96 7.14-4.5c.34-.21.65-.09.39.13l-5.78 5.22-.22 3.19c.32 0 .46-.14.64-.31l1.54-1.5 3.2 2.36c.59.33 1.01.16 1.16-.54l2.1-9.89c.21-.86-.33-1.25-1.08-.92Z"
      />
    </svg>
  );
}

/**
 * Official Google Messages brand mark from Google_Messages_logo.svg.
 */
function GoogleMessagesLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="1.313 0.263 509.637 509.636"
      className={cn("h-7 w-7 shrink-0", className)}
      aria-hidden="true"
    >
      <g fill="none">
        <circle cx="256.263" cy="254.95" fill="#1a73e8" r="254.687" />
        <path
          d="M348.948 364.964H175.393c-24.681 0-46.211-18.642-46.211-43.323v-.263 14.441c0 24.682 21.53 46.212 46.21 46.212h173.556c24.943 0 46.211-21.793 46.211-46.212v-14.44c0 24.68-21.53 43.585-46.211 43.585zM128.919 240.509v-19.693l-32.295-53.3c-1.838-2.888-2.626-5.514-2.363-8.14v22.58c0 2.101.787 4.202 2.1 6.565z"
          fill="#185abc"
        />
        <path
          d="M348.948 150.712H105.813c-9.715 0-15.228 8.402-8.664 17.329l31.77 55.138v98.462c0 25.206 18.38 46.211 43.323 46.211h176.443c24.944 0 46.211-21.267 46.211-46.211V197.186c.263-25.207-21.005-46.474-45.948-46.474z"
          fill="#fff"
        />
        <g fill="#8ab4f8">
          <path d="M346.06 220.291H178.28c-7.352 0-14.441-4.463-14.441-11.553 0-7.089 7.09-11.552 14.441-11.552h167.778c7.352 0 14.442 4.463 14.442 11.552 0 7.09-7.09 11.553-14.442 11.553zM346.06 266.503H178.28c-7.352 0-14.441-4.464-14.441-11.553 0-7.09 7.09-11.553 14.441-11.553h167.778c7.352 0 14.442 4.464 14.442 11.553s-7.09 11.553-14.442 11.553zM299.586 312.976H178.018c-7.351 0-14.44-4.463-14.44-11.552s7.089-11.553 14.44-11.553h121.568c7.351 0 14.44 4.463 14.44 11.553s-7.089 11.552-14.44 11.552z" />
        </g>
        <path
          d="M510.95 253.637c-.525 111.59-73.256 206.375-173.555 239.984-25.469 8.664-52.776 13.128-81.132 13.128-140.21 0-253.9-113.165-254.688-253.112v1.575c0 140.735 113.953 254.687 254.688 254.687 28.356 0 55.663-4.726 81.132-13.128C438.219 462.901 510.95 367.59 510.95 255.212z"
          fill="#185abc"
        />
        <path
          d="M337.132 13.39C311.664 4.727 284.357.264 256 .264 115.266.263 1.313 114.215 1.313 254.95v1.575C2.1 116.578 115.79 3.413 256 3.413c28.357 0 55.664 4.726 81.132 13.129 100.562 33.608 173.03 128.393 173.555 239.983v-1.575c.263-112.378-72.468-207.688-173.555-241.56z"
          fill="#8ab4f8"
        />
      </g>
    </svg>
  );
}

/**
 * Renders the circular channel logo for WhatsApp, Telegram, SMS (Google Messages), or Email (Gmail).
 */
export function ChannelLogo({ channelId, className }: ChannelLogoProps) {
  if (channelId === "whatsapp") {
    return (
      <span
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full",
          className
        )}
      >
        <WhatsAppLogo />
      </span>
    );
  }

  if (channelId === "telegram") {
    return (
      <span
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full",
          className
        )}
      >
        <TelegramLogo />
      </span>
    );
  }

  if (channelId === "sms") {
    return (
      <span
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full",
          className
        )}
      >
        <GoogleMessagesLogo />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#E5E7EB] bg-white p-1",
        className
      )}
    >
      <Image
        src="/icons/gmail-logo.webp"
        alt="Email notification channel"
        width={64}
        height={64}
        sizes="16px"
        className="h-4 w-4 object-contain"
      />
    </span>
  );
}
