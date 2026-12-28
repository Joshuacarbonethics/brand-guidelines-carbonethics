import React from "react";
import Image from "next/image";
import { Mail } from "lucide-react";

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-[18px] h-[18px]"
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.08 8.22C14.27 8.22 13.38 9.21 12.92 9.93V8.5H9.55C9.6 9.48 9.55 19.5 9.55 19.5H12.92V13.36C12.92 13.02 12.95 12.69 13.05 12.45C13.32 11.78 13.93 11.09 14.96 11.09C16.3 11.09 17.07 12.11 17.07 13.61V19.5H20.44V13.02Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-[18px] h-[18px]"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    label: "CarbonEthics on LinkedIn",
    href: "https://www.linkedin.com/company/carbonethics",
    external: true,
    icon: <LinkedInIcon />,
  },
  {
    label: "CarbonEthics on Instagram",
    href: "https://www.instagram.com/carbonethics",
    external: true,
    icon: <InstagramIcon />,
  },
  {
    label: "Email CarbonEthics",
    href: "mailto:hello@carbonethics.co",
    external: false,
    icon: <Mail className="w-[18px] h-[18px] stroke-[2]" aria-hidden="true" />,
  },
] as const;

export default function BrandGuidelinesFooter() {
  return (
    <footer className="w-full mt-12 pt-6 pb-2 border-t border-[#E0E0E0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <Image
            src="/logo/LogoWNameBlue.png"
            alt="CarbonEthics Logo"
            width={166}
            height={28}
            className="h-6 sm:h-7 w-auto object-contain"
            style={{ width: "auto" }}
          />
          <span className="text-[#0A3E6D] text-[13.5px] leading-5 font-light tracking-[0.01em]">
            | Brand Guidelines
          </span>
        </div>
        <p className="text-[12px] leading-4 font-light tracking-[0.03em] text-[#403B3C]">
          Copyright &copy; 2026 CarbonEthics. All rights reserved.
        </p>
      </div>

      <div className="flex flex-col items-start sm:items-end gap-3">
        <a
          href="https://www.carbonethics.co"
          target="_blank"
          rel="noopener noreferrer"
          className="underline-fill-link text-[15.5px] sm:text-[16.5px] leading-7 font-semibold text-[#0A3E6D]"
        >
          www.carbonethics.co
        </a>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-label={item.label}
              title={item.label}
              className="w-10 h-10 rounded-full border border-[#0A3E6D] bg-[#0A3E6D] text-white hover:bg-white hover:text-[#0A3E6D] flex items-center justify-center transition-colors duration-200"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
