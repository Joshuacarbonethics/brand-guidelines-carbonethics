import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import {
  BookOpen,
  Camera,
  Download,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Layers,
  Mail,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import BrandGuidelinesHeader from "@/features/brand-guidelines/components/BrandGuidelinesHeader";

export const metadata: Metadata = {
  title: "Home | CarbonEthics Brand Hub",
  description:
    "Quick access to CarbonEthics ready-to-use brand materials, logos, curated photos, key visuals, and creative resources.",
};

interface FeaturedMaterialLink {
  label: string;
  subtitle: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface MaterialLink {
  label: string;
  type: "Folder" | "Video" | "PDF";
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PRIMARY_BRAND_KIT_LINKS: FeaturedMaterialLink[] = [
  {
    label: "Download Logo",
    subtitle: "Primary, vertical & symbol assets",
    href: "https://drive.google.com/drive/folders/18B23mJYCYEgZIF2ZMPpCvDKLJvk0NTdV?usp=drive_link",
    icon: Download,
  },
  {
    label: "Brand Guidelines",
    subtitle: "Official identity & usage handbook",
    href: "https://drive.google.com/file/d/1KoctqJaE8C84GWkzkAy-Ag3cxsDBU44p/view?usp=drive_link",
    icon: BookOpen,
  },
  {
    label: "Curated Photos",
    subtitle: "Approved field & impact photography",
    href: "https://drive.google.com/drive/folders/19a1uGHN8N3zUf3LkFTdBBxV9rLYoOc9S?usp=sharing",
    icon: Camera,
  },
];

const READY_TO_USE_MATERIALS: MaterialLink[] = [
  {
    label: "BCP Background Visual",
    type: "Folder",
    href: "https://drive.google.com/drive/folders/15WYykrNVMe1o_U0hYTSazH02vaIKEfZt?usp=drive_link",
    icon: ImageIcon,
  },
  {
    label: "Key Visual",
    type: "Folder",
    href: "https://drive.google.com/drive/folders/11Ovihjmnh0qtpW367NvKGc9wiOHp715l?usp=drive_link",
    icon: Sparkles,
  },
  {
    label: "Introduction Video",
    type: "Video",
    href: "https://drive.google.com/file/d/186nyVQCJSmRxEpQjt8Yw1qddE43zMop3/view?usp=sharing",
    icon: PlayCircle,
  },
  {
    label: "One-pager Brochure",
    type: "PDF",
    href: "https://drive.google.com/file/d/1mqHfPgSzgPVMzDDkDXhQ7koGBPPQO-W6/view?usp=sharing",
    icon: FileText,
  },
  {
    label: "Impact Report",
    type: "PDF",
    href: "https://drive.google.com/file/d/1jH5pIWpQpqMm7e9nyCB2dUDxv4yJEUbJ/view?usp=drive_link",
    icon: Layers,
  },
  {
    label: "Pulang Pisau PRESERVE Brand Kit",
    type: "Folder",
    href: "https://drive.google.com/drive/folders/1IGDUGIgSrwkXPit7WXiCc8NZ2Gfb0o5W?usp=drive_link",
    icon: FolderOpen,
  },
];

const HOME_BUTTON_BASE_CLASSES =
  "group relative bg-white border border-[#0A3E6D] text-[#0A3E6D] rounded-[16px] [background-image:linear-gradient(to_left,#FFFFFF_50%,#0A3E6D_50%)] bg-[length:250%_100%] bg-[position:92%_0] bg-no-repeat transition-[background-position,transform] duration-300 ease-in-out hover:bg-[position:8%_0] active:scale-[0.98] min-w-0";

function CircleRightArrow() {
  return (
    <span
      aria-hidden="true"
      className="w-7 h-7 flex items-center justify-center rounded-full shrink-0 bg-[#0A3E6D] group-hover:bg-white transition-colors duration-300"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-white group-hover:stroke-[#0A3E6D] transition-colors duration-300"
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </span>
  );
}

export default function BrandGuidelinesHomePage() {
  return (
    <div className="w-full flex flex-col justify-between min-h-[calc(100dvh-5rem)] lg:min-h-[calc(100dvh-5rem)]">
      <div className="w-full flex flex-col">
        <BrandGuidelinesHeader />

        {/* Compact Bento-style Brand Hub */}
        <div className="w-full flex flex-col gap-5 sm:gap-6">
          {/* 1. Core Brand Kit (3-column featured buttons) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5">
            {PRIMARY_BRAND_KIT_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${HOME_BUTTON_BASE_CLASSES} p-4 sm:p-5 flex items-center justify-between gap-3`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-5 h-5 shrink-0 text-[#0A3E6D] group-hover:text-white transition-colors duration-300 stroke-[2]" />
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="text-[15px] sm:text-[16px] font-semibold text-[#0A3E6D] group-hover:text-white truncate transition-colors duration-300">
                        {item.label}
                      </span>
                      <span className="text-[12px] sm:text-[12.5px] font-normal text-[#0A3E6D]/75 group-hover:text-white/80 leading-snug line-clamp-1 transition-colors duration-300">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>

                  <CircleRightArrow />
                </a>
              );
            })}
          </div>

          {/* 2. Ready to use materials (Responsive 1/2/3-column grid) */}
          <div className="flex flex-col gap-2.5 sm:gap-3">
            <div className="flex items-center justify-between px-0.5">
              <h2 className="text-[12px] sm:text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#403B3C]">
                Ready to use materials
              </h2>
              <span className="text-[11.5px] sm:text-[12px] text-[#727272] font-light">
                {READY_TO_USE_MATERIALS.length} resources
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
              {READY_TO_USE_MATERIALS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${HOME_BUTTON_BASE_CLASSES} px-4 py-3.5 flex items-center justify-between gap-3`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className="w-[18px] h-[18px] shrink-0 text-[#0A3E6D] group-hover:text-white transition-colors duration-300 stroke-[2]" />
                      <div className="flex flex-col min-w-0">
                        <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#0A3E6D] group-hover:text-white truncate transition-colors duration-300">
                          {item.label}
                        </span>
                        <span className="text-[11px] font-normal text-[#0A3E6D]/75 group-hover:text-white/80 transition-colors duration-300">
                          {item.type}
                        </span>
                      </div>
                    </div>

                    <CircleRightArrow />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full mt-8 lg:mt-6 pt-4 sm:pt-5 pb-2 border-t border-[#E0E0E0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-5">
        <div className="flex flex-col gap-2.5">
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
              | Brand Hub
            </span>
          </div>
          <p className="text-[12px] leading-4 font-light tracking-[0.03em] text-[#403B3C]">
            Copyright &copy; 2026 CarbonEthics. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-2.5">
          <a
            href="https://www.carbonethics.co"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-fill-link text-[16px] sm:text-[17px] leading-7 font-semibold text-[#0A3E6D]"
          >
            www.carbonethics.co
          </a>
          <div className="flex items-center gap-2.5">
            <a
              href="https://www.linkedin.com/company/carbonethics"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CarbonEthics LinkedIn"
              className="w-9 h-9 rounded-full border border-[#0A3E6D] flex items-center justify-center text-[#0A3E6D] hover:bg-[#0A3E6D] hover:text-white transition-all duration-200"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 448 512" aria-hidden="true">
                <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/carbonethics"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CarbonEthics Instagram"
              className="w-9 h-9 rounded-full border border-[#0A3E6D] flex items-center justify-center text-[#0A3E6D] hover:bg-[#0A3E6D] hover:text-white transition-all duration-200"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 448 512" aria-hidden="true">
                <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
              </svg>
            </a>
            <a
              href="mailto:hello@carbonethics.co"
              aria-label="Email CarbonEthics (hello@carbonethics.co)"
              title="hello@carbonethics.co"
              className="w-9 h-9 rounded-full border border-[#0A3E6D] flex items-center justify-center text-[#0A3E6D] hover:bg-[#0A3E6D] hover:text-white transition-all duration-200"
            >
              <Mail className="w-4 h-4 stroke-[2]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
