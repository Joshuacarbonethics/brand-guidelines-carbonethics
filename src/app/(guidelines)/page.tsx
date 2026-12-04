import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowUpRight,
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
  badge: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  accentBg: string;
  accentText: string;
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
    badge: "Drive Folder",
    href: "https://drive.google.com/drive/folders/18B23mJYCYEgZIF2ZMPpCvDKLJvk0NTdV?usp=drive_link",
    icon: Download,
    accentBg: "bg-[#EAF6FD] group-hover:bg-[#0A3E6D]",
    accentText: "text-[#0A3E6D] group-hover:text-white",
  },
  {
    label: "Brand Guidelines",
    subtitle: "Official identity & usage handbook",
    badge: "PDF Guide",
    href: "https://drive.google.com/file/d/1KoctqJaE8C84GWkzkAy-Ag3cxsDBU44p/view?usp=drive_link",
    icon: BookOpen,
    accentBg: "bg-[#E5FCFA] group-hover:bg-[#51AFA1]",
    accentText: "text-[#0A3E6D] group-hover:text-white",
  },
  {
    label: "Curated Photos",
    subtitle: "Approved field & impact photography",
    badge: "Photo Library",
    href: "https://drive.google.com/drive/folders/19a1uGHN8N3zUf3LkFTdBBxV9rLYoOc9S?usp=sharing",
    icon: Camera,
    accentBg: "bg-[#FDF8E5] group-hover:bg-[#A18858]",
    accentText: "text-[#806D48] group-hover:text-white",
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

export default function BrandGuidelinesHomePage() {
  return (
    <div className="w-full flex flex-col justify-between min-h-[calc(100dvh-5rem)] lg:min-h-[calc(100dvh-5rem)]">
      <div className="w-full flex flex-col">
        <BrandGuidelinesHeader />

        {/* Compact Bento-style Brand Hub */}
        <div className="w-full flex flex-col gap-5 sm:gap-6">
          {/* 1. Core Brand Kit (3-column featured cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5">
            {PRIMARY_BRAND_KIT_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative bg-[#FDFDFD] border border-[#E0E0E0] hover:border-[#0A3E6D] rounded-tl-[16px] rounded-br-[16px] rounded-tr-[4px] rounded-bl-[4px] p-3.5 sm:p-4 flex flex-col justify-between gap-3 sm:gap-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm min-w-0"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-[11px] flex items-center justify-center shrink-0 transition-colors duration-200 ${item.accentBg} ${item.accentText}`}
                    >
                      <Icon className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] stroke-[2]" />
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F5F5F5] text-[10.5px] sm:text-[11px] font-medium text-[#403B3C] shrink-0">
                      <span>{item.badge}</span>
                      <ArrowUpRight className="w-3 h-3 text-[#0A3E6D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>

                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-[14.5px] sm:text-[15.5px] font-semibold text-[#2A2728] group-hover:text-[#0A3E6D] truncate transition-colors">
                      {item.label}
                    </span>
                    <span className="text-[12px] sm:text-[12.5px] font-light text-[#564E50] leading-snug line-clamp-1">
                      {item.subtitle}
                    </span>
                  </div>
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
                    className="group bg-[#FDFDFD] border border-[#E0E0E0] hover:border-[#0A3E6D] hover:bg-[#F4FBFC] rounded-[13px] p-3 sm:p-3.5 flex items-center justify-between gap-2.5 transition-all duration-200 hover:-translate-y-0.5 min-w-0"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-[10px] bg-[#EAF6FD] text-[#0A3E6D] group-hover:bg-[#0A3E6D] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                        <Icon className="w-4 h-4 stroke-[2]" />
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span className="text-[13.5px] sm:text-[14px] font-medium text-[#2A2728] group-hover:text-[#0A3E6D] truncate transition-colors">
                          {item.label}
                        </span>
                        <span className="text-[11px] font-light text-[#727272]">
                          {item.type}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight className="w-4 h-4 text-[#949494] group-hover:text-[#0A3E6D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all duration-200" />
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
