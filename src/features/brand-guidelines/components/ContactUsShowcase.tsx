"use client";

import React from "react";

interface ContactCardItem {
  id: "email" | "whatsapp";
  label: string;
  value: string;
  href: string;
  icon: React.ReactNode;
}

function EmailIcon() {
  return (
    <svg
      width="22"
      height="18"
      viewBox="0 0 22 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 1H19C20.1 1 21 1.9 21 3V15C21 16.1 20.1 17 19 17H3C1.9 17 1 16.1 1 15V3C1 1.9 1.9 1 3 1Z"
        stroke="#0A3E6D"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 3L11 10L1 3"
        stroke="#0A3E6D"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3 21L4.65 17.2C3.38 15.13 2.9 12.64 3.35 10.17C3.8 7.7 5.14 5.5 7.13 4.01C9.12 2.52 11.6 1.85 14.07 2.13C16.54 2.41 18.82 3.63 20.43 5.54C22.04 7.45 22.87 9.91 22.74 12.41C22.61 14.91 21.53 17.26 19.72 18.97C17.91 20.68 15.51 21.62 13.02 21.58C10.53 21.54 8.16 20.53 6.4 18.76L3 21Z"
        stroke="#0A3E6D"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 8.5C9.3 8.1 9.6 8 9.9 8.05L10.9 8.35C11.15 8.43 11.25 8.7 11.15 8.95L10.65 9.85C10.55 10.02 10.58 10.22 10.72 10.36C11.35 11.12 12.1 11.83 12.95 12.38C13.12 12.49 13.34 12.47 13.48 12.32L14.2 11.58C14.38 11.39 14.68 11.36 14.9 11.5L15.95 12.15C16.18 12.3 16.25 12.6 16.1 12.84C15.55 13.78 14.55 14.3 13.45 14.2C11.65 14.04 9.7 12.25 8.85 10.55C8.55 9.94 8.7 9.15 9.1 8.5Z"
        stroke="#0A3E6D"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CONTACT_CARDS: ContactCardItem[] = [
  {
    id: "email",
    label: "Email",
    value: "hello@carbonethics.co",
    href: "mailto:hello@carbonethics.co",
    icon: <EmailIcon />,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+62-812-2000-8806",
    href: "https://wa.me/6281220008806",
    icon: <WhatsAppIcon />,
  },
];

function resolveCardHref(href: string): string {
  if (href.startsWith("mailto:")) {
    const emailAddress = href.slice("mailto:".length);
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`;
  }
  return href;
}

export default function ContactUsShowcase() {
  return (
    <div className="w-full flex flex-col pb-8">
      <header className="mb-6 sm:mb-7">
        <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.028em] leading-[1.08] text-[#0A3E6D]">
          Contact Us
        </h1>
      </header>

      <section
        id="contact-us"
        className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-6 flex flex-col gap-6 sm:gap-7"
      >
        <p className="text-[16px] sm:text-[18px] leading-[1.68] text-[#2A2728]">
          We want to help you apply the CarbonEthics brand assets correctly and consistently. Contact us for guidance.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-[20px] mb-10 lg:mb-12 max-w-[672px] lg:h-[158px]">
          {CONTACT_CARDS.map((card) => (
            <a
              key={card.id}
              href={resolveCardHref(card.href)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-start p-5 lg:p-[24px] gap-2 lg:gap-[12px] rounded-[20px] border border-[#ADAAAA] bg-white hover:border-navy-900 transition-all duration-300 h-auto lg:h-[158px] justify-center cursor-pointer"
            >
              <div className="w-10 h-10 rounded-[10px] bg-[#D9F1F8] text-[#0A3E6D] flex items-center justify-center p-[8px] shrink-0">
                {card.icon}
              </div>

              <div className="flex flex-col gap-[2px]">
                <span className="text-[16px] text-[#2A2728] font-light leading-[24px]">
                  {card.label}
                </span>
                <span className="text-[16px] sm:text-[20px] font-semibold underline-fill-link leading-[32px] line-clamp-1">
                  {card.value}
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
