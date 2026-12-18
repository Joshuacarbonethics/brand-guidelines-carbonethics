import React from "react";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CarbonEthics Brand Guidelines",
  description:
    "CarbonEthics Brand Guidelines and ready-to-use materials, logos, curated photos, key visuals, and creative resources.",
};

interface MaterialLink {
  label: string;
  href: string;
}

const DOWNLOAD_LOGO_LINK: MaterialLink = {
  label: "Download Logo",
  href: "https://drive.google.com/drive/folders/18B23mJYCYEgZIF2ZMPpCvDKLJvk0NTdV?usp=drive_link",
};

const READY_TO_USE_MATERIALS: MaterialLink[] = [
  {
    label: "BCP Background Visual",
    href: "https://drive.google.com/drive/folders/15WYykrNVMe1o_U0hYTSazH02vaIKEfZt?usp=drive_link",
  },
  {
    label: "Key Visuals",
    href: "https://drive.google.com/drive/folders/11Ovihjmnh0qtpW367NvKGc9wiOHp715l?usp=drive_link",
  },
  {
    label: "Curated Photos",
    href: "https://drive.google.com/drive/folders/19a1uGHN8N3zUf3LkFTdBBxV9rLYoOc9S?usp=sharing",
  },
  {
    label: "Introduction Video",
    href: "https://drive.google.com/file/d/186nyVQCJSmRxEpQjt8Yw1qddE43zMop3/view?usp=sharing",
  },
  {
    label: "One-pager Brochure",
    href: "https://drive.google.com/file/d/1mqHfPgSzgPVMzDDkDXhQ7koGBPPQO-W6/view?usp=sharing",
  },
  {
    label: "Impact Report",
    href: "https://drive.google.com/file/d/1jH5pIWpQpqMm7e9nyCB2dUDxv4yJEUbJ/view?usp=drive_link",
  },
  {
    label: "Pulang Pisau PRESERVE Brand Kit",
    href: "https://drive.google.com/drive/folders/1IGDUGIgSrwkXPit7WXiCc8NZ2Gfb0o5W?usp=drive_link",
  },
];

function CircleRightArrow({ inverted = false }: { inverted?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`w-8 h-8 flex items-center justify-center rounded-full shrink-0 transition-colors duration-300 ${
        inverted
          ? "bg-white group-hover:bg-[#0A3E6D]"
          : "bg-[#0A3E6D] group-hover:bg-white"
      }`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-colors duration-300 ${
          inverted
            ? "stroke-[#0A3E6D] group-hover:stroke-white"
            : "stroke-white group-hover:stroke-[#0A3E6D]"
        }`}
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </span>
  );
}

export default function BrandGuidelinesHomePage() {
  return (
    <div className="w-full flex flex-col pb-8">
      {/* Main Title (no sub-headline, no icon) */}
      <header className="mb-6 sm:mb-7">
        <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.028em] leading-[1.08] text-[#0A3E6D]">
          CarbonEthics Brand Guidelines
        </h1>
        <p className="text-[13.5px] sm:text-[14px] font-medium text-[#587185] mt-2">
          Last updated December 2026
        </p>
      </header>

      {/* Widescreen Hero Image (below main title, matching /key-narratives framing) */}
      <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-[12px] overflow-hidden bg-[#EAF6FD] mb-7 sm:mb-9 group">
        <Image
          src="/images/guidelines/overview-hero.webp"
          alt="Aerial view of coastal blue carbon mangrove ecosystem"
          fill
          unoptimized
          sizes="(max-width: 1024px) 100vw, 1080px"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          priority
        />
      </div>

      {/* Preface Copy: Paragraph 1 larger, Paragraphs 2 & 3 smaller */}
      <section className="flex flex-col gap-5 sm:gap-6 pb-10 sm:pb-12">
        <p className="text-[19px] sm:text-[21px] lg:text-[23px] leading-[1.58] font-medium tracking-[-0.012em] text-[#0A3E6D]">
          Our brand is more than how we look. It&apos;s how we communicate and express our purpose or values. Rooted in our commitment to nature, the environment, and the communities we work alongside, the CarbonEthics identity helps us tell a consistent story about our impact and our role in shaping a better future for people and planet.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 pt-1">
          <p className="text-[15px] sm:text-[15.5px] leading-[1.74] text-[#403B3C]">
            These guidelines are the shared foundation for everything we deliver under the CarbonEthics name: how we look, feel, and sound across different touchpoints. More than a collection of rules, they are a practical reference for anyone creating, communicating, or representing CarbonEthics.
          </p>

          <p className="text-[15px] sm:text-[15.5px] leading-[1.74] text-[#403B3C]">
            Consistency gives our brand recognition; integrity gives it meaning. But remember, this is not a limitation. Use these guidelines to make informed creative decisions, explore possibilities, and bring CarbonEthics to life with confidence!
          </p>
        </div>
      </section>

      {/* Ready-to-use materials: Asymmetric Editorial Split (Zero orphans, signature arrows) */}
      <section className="border-t-2 border-[#0A3E6D] pt-6 flex flex-col gap-5 sm:gap-6">
        <h2 className="text-[20px] sm:text-[24px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-tight">
          Ready-to-use materials
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Featured Primary Anchor: Download Logo (GPU-composited left-to-right slide) */}
          <a
            href={DOWNLOAD_LOGO_LINK.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group lg:col-span-4 relative isolate overflow-hidden flex flex-col justify-between gap-6 min-h-[210px] sm:min-h-[220px] lg:min-h-full p-6 sm:p-7 rounded-[14px] border border-[#0A3E6D] bg-[#0A3E6D] text-white transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#0A3E6D] active:scale-[0.99]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-white origin-left scale-x-0 invisible group-hover:scale-x-100 group-hover:visible [transition:scale_300ms_cubic-bezier(0.22,1,0.36,1),visibility_0s_linear_300ms] group-hover:[transition:scale_300ms_cubic-bezier(0.22,1,0.36,1),visibility_0s_linear_0ms]"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <span className="text-[24px] sm:text-[28px] font-bold tracking-[-0.022em] leading-[1.12]">
                {DOWNLOAD_LOGO_LINK.label}
              </span>
              <CircleRightArrow inverted />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none select-none relative z-10 self-start -ml-2 -mb-2 w-[112px] h-[115px] sm:w-[132px] sm:h-[136px]"
            >
              <Image
                src="/logo/LogoWhite-cropped.png"
                alt=""
                width={1041}
                height={1072}
                unoptimized
                className="w-full h-full object-contain opacity-[0.16] group-hover:opacity-0 transition-opacity duration-300"
              />
              <Image
                src="/logo/LogoBlue-cropped.png"
                alt=""
                width={1041}
                height={1072}
                unoptimized
                className="absolute inset-0 w-full h-full object-contain opacity-0 group-hover:opacity-[0.14] transition-opacity duration-300"
              />
            </div>
          </a>

          {/* Secondary Resource Index: 7 crisp interactive rows (GPU-composited left-to-right slide) */}
          <div className="lg:col-span-8 rounded-[14px] border border-[#0A3E6D] overflow-hidden divide-y divide-[#DCE6EE] bg-white flex flex-col">
            {READY_TO_USE_MATERIALS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative isolate overflow-hidden flex-1 px-5 sm:px-6 py-4 flex items-center justify-between gap-4 bg-white text-[#0A3E6D] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white min-w-0"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#0A3E6D] origin-left scale-x-0 invisible group-hover:scale-x-100 group-hover:visible [transition:scale_300ms_cubic-bezier(0.22,1,0.36,1),visibility_0s_linear_300ms] group-hover:[transition:scale_300ms_cubic-bezier(0.22,1,0.36,1),visibility_0s_linear_0ms]"
                />

                <span className="relative z-10 text-[14.5px] sm:text-[15.5px] font-semibold truncate min-w-0">
                  {item.label}
                </span>

                <div className="relative z-10 shrink-0">
                  <CircleRightArrow />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="w-full mt-12 pt-5 pb-2 border-t border-[#E0E0E0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-5">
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

        <div className="flex flex-col items-start sm:items-end gap-2">
          <a
            href="https://www.carbonethics.co"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-fill-link text-[15.5px] sm:text-[16.5px] leading-7 font-semibold text-[#0A3E6D]"
          >
            www.carbonethics.co
          </a>
          <div className="flex items-center gap-4 text-[13px] font-medium text-[#0A3E6D]">
            <a
              href="https://www.linkedin.com/company/carbonethics"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              LinkedIn
            </a>
            <span className="text-[#D6DCE2]" aria-hidden="true">
              /
            </span>
            <a
              href="https://www.instagram.com/carbonethics"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Instagram
            </a>
            <span className="text-[#D6DCE2]" aria-hidden="true">
              /
            </span>
            <a
              href="mailto:hello@carbonethics.co"
              className="hover:underline"
            >
              hello@carbonethics.co
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
