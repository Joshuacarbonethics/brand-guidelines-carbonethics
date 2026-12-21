"use client";

import React, { useState } from "react";
import { TYPOGRAPHY_TOKENS } from "@/config/designTokens";
import { ArrowButton } from "@/features/shared/components/ArrowButton";
import { CopyIconButton } from "./CopyIconButton";

export default function TypographyShowcase() {
  const [globalPreviewText, setGlobalPreviewText] = useState("");
  const [customTexts, setCustomTexts] = useState<Record<string, string>>({});
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const handleResetAll = () => {
    setGlobalPreviewText("");
    setCustomTexts({});
  };

  const hasAnyCustomText = Boolean(globalPreviewText) || Object.values(customTexts).some(Boolean);

  const handleCopy = (text: string, token: string) => {
    navigator.clipboard.writeText(text);
    setCopiedToken(token);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  const handleCustomTextChange = (token: string, value: string) => {
    setCustomTexts((prev) => ({
      ...prev,
      [token]: value,
    }));
  };

  const getStyleName = (token: string) => {
    const map: Record<string, string> = {
      "type.display": "Display",
      "type.h1": "Heading 1",
      "type.h2.bold": "Heading 2 (Bold)",
      "type.h2.regular": "Heading 2 (Regular)",
      "type.h3": "Heading 3",
      "type.h4": "Heading 4",
      "type.title.medium": "Title (Medium)",
      "type.title.regular": "Title (Regular)",
      "type.body1.medium": "Body 1 (Medium)",
      "type.body1.regular": "Body 1 (Regular)",
      "type.body2.medium": "Body 2 (Medium)",
      "type.body2.regular": "Body 2 (Regular)",
      "type.body3.medium": "Body 3 (Medium)",
      "type.body3.regular": "Body 3 (Regular)",
      "type.label.medium": "Label (Medium)",
      "type.label.regular": "Label (Regular)",
    };
    return map[token] || token;
  };

  const getResponsivePreviewSizing = (token: string, defaultSize: string, defaultLineHeight: string) => {
    switch (token) {
      case "type.display":
        return { fontSize: "clamp(40px, 6vw, 84px)", lineHeight: "1.06" };
      case "type.h1":
        return { fontSize: "clamp(30px, 4.2vw, 48px)", lineHeight: "1.15" };
      case "type.h2.bold":
        return { fontSize: "clamp(24px, 3.3vw, 38px)", lineHeight: "1.2" };
      case "type.h2.regular":
        return { fontSize: "clamp(22px, 3.1vw, 36px)", lineHeight: "1.2" };
      case "type.h3":
        return { fontSize: "clamp(20px, 2.5vw, 28px)", lineHeight: "1.3" };
      default:
        return { fontSize: defaultSize, lineHeight: defaultLineHeight };
    }
  };

  return (
    <section id="typography" className="scroll-mt-24">
      {/* Section Header */}
      <header className="mb-6 sm:mb-7">
        <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.028em] leading-[1.08] text-[#0A3E6D]">
          Typography
        </h1>
      </header>

      {/* Typeface Overview Card */}
      <div className="bg-white rounded-[12px] border border-gray-300 p-5 sm:p-6 mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="text-[52px] sm:text-[64px] font-medium leading-none tracking-tight text-navy-900 select-none">
              Aa
            </div>
            <div className="text-[20px] sm:text-[22px] text-black mt-1.5 font-semibold">
              Public Sans
            </div>
            <div className="text-[13px] text-gray-700 mt-1 mb-4 font-normal">
              Primary brand font • Designed for optimal digital clarity
            </div>

            {/* Download Font Button */}
            <ArrowButton
              variant="navy"
              href="https://drive.google.com/drive/folders/1o2Q10wz_EZnIFWhVMpoih7LRs46KElBf"
              target="_blank"
              rel="noopener noreferrer"
              className="!rounded-[16px] h-[44px] !text-[14px] whitespace-nowrap"
            >
              <span>Download Font</span>
            </ArrowButton>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="text-[13px] text-gray-700 font-semibold">
              Character set preview
            </div>
            <div className="text-[16px] sm:text-[18px] font-normal tracking-wide text-gray-700 leading-relaxed font-sans break-all">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
              <br />
              abcdefghijklmnopqrstuvwxyz
              <br />
              0123456789 • !@#$%^&amp;*()_+-=[]{`{}`}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-[8px] border border-gray-300">
                Regular 400
              </span>
              <span className="px-3 py-1 bg-frost-200 text-navy-900 text-xs rounded-[8px] border border-frost-400 font-medium">
                Medium 500
              </span>
              <span className="px-3 py-1 bg-sand-200 text-sand-900 text-xs rounded-[8px] border border-sand-400 font-bold">
                Bold 700
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Typography Usage Rules (Font fallback, Text alignment, Capitalisation) */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[#E2E8F0] divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0] mb-8">
        <div className="py-5 md:py-6 md:pr-6 flex flex-col gap-1.5">
          <h2 className="text-[15.5px] font-bold text-[#0A3E6D]">
            Font fallback
          </h2>
          <p className="text-[14px] sm:text-[14.5px] leading-[1.68] text-[#2A2728]">
            If the primary typeface is unavailable, use Arial as the alternative.
          </p>
        </div>

        <div className="py-5 md:py-6 md:px-6 flex flex-col gap-1.5">
          <h2 className="text-[15.5px] font-bold text-[#0A3E6D]">
            Text alignment
          </h2>
          <p className="text-[14px] sm:text-[14.5px] leading-[1.68] text-[#2A2728]">
            Left alignment as the default, avoid justified text. Centre and right alignment may be used occasionally, depending on the design intention.
          </p>
        </div>

        <div className="py-5 md:py-6 md:pl-6 flex flex-col gap-1.5">
          <h2 className="text-[15.5px] font-bold text-[#0A3E6D]">
            Capitalisation
          </h2>
          <p className="text-[14px] sm:text-[14.5px] leading-[1.68] text-[#2A2728]">
            Avoid using all caps. Use sentence case or title case to maintain readability and a consistent brand expression.
          </p>
        </div>
      </div>

      {/* Scale Hierarchy Heading */}
      <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-tight mb-4">
        Scale Hierarchy
      </h2>

      {/* Typography Tokens Table & Live Renderers */}
      <div className="bg-white rounded-[12px] border border-gray-300 overflow-hidden">
        {/* Header: Frost Blue background with Navy text */}
        <div className="px-4 py-3.5 sm:px-5 sm:py-4 bg-[#BCDEED] text-[#0A3E6D] flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#9DC1D5]">
          <div>
            <h3 className="text-[17px] sm:text-[19px] text-[#0A3E6D] font-semibold">
              16 Strict Typography Tokens
            </h3>
            <p className="type-label-regular text-[#0A3E6D]/80 mt-0.5">
              Exact sizes, line heights, letter spacings, and token aliases.
            </p>
          </div>
        </div>

        {/* Global Live Preview Bar (clean crisp white surface) */}
        <div className="px-4 py-3.5 sm:px-5 bg-white border-b border-[#D6DCE2]">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative flex-1 flex items-center">
              <input
                type="text"
                value={globalPreviewText}
                onChange={(e) => setGlobalPreviewText(e.target.value)}
                placeholder="Type here to preview all 16 sizes & styles at once..."
                className="w-full h-10 px-3.5 text-[13.5px] bg-white border border-[#9DC1D5] rounded-[10px] text-[#2A2728] focus:border-[#0A3E6D] focus:ring-2 focus:ring-[#0A3E6D]/10 focus:outline-none transition-all placeholder:text-[#587185]"
              />
            </div>

            {hasAnyCustomText && (
              <button
                type="button"
                onClick={handleResetAll}
                className="h-10 px-3.5 text-xs text-[#0A3E6D] hover:text-white bg-white hover:bg-[#0A3E6D] border border-[#0A3E6D]/30 hover:border-[#0A3E6D] rounded-[10px] transition-colors cursor-pointer flex items-center justify-center shrink-0 font-semibold"
              >
                <span>Reset All</span>
              </button>
            )}
          </div>
        </div>

        {/* Token Items: Tetap putih */}
        <div className="divide-y divide-gray-200 bg-white">
          {TYPOGRAPHY_TOKENS.map((item) => {
            const previewSizing = getResponsivePreviewSizing(
              item.token,
              item.size,
              item.lineHeight
            );

            return (
              <div
                key={item.token}
                className="p-4 sm:p-5 flex flex-col gap-2.5 bg-white"
              >
                {/* Token Specs Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[#0A3E6D] text-xs font-semibold">
                      .{item.className}
                    </span>
                    <CopyIconButton
                      copied={copiedToken === item.token}
                      onClick={() => handleCopy(`.${item.className}`, item.token)}
                      ariaLabel={`Copy .${item.className}`}
                      size="sm"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-gray-700 font-mono text-[11px] sm:text-xs">
                    <span>
                      Size: <strong className="text-black font-semibold">{item.size}</strong>
                    </span>
                    <span className="text-gray-400">•</span>
                    <span>
                      Weight: <strong className="text-black font-semibold">{item.weight} ({item.weightName})</strong>
                    </span>
                    <span className="text-gray-400">•</span>
                    <span>
                      LH: <strong className="text-black font-semibold">{item.lineHeight}</strong>
                    </span>
                    <span className="text-gray-400">•</span>
                    <span>
                      Spacing: <strong className="text-black font-semibold">{item.letterSpacing}</strong>
                    </span>
                  </div>
                </div>

                {/* Usage hint */}
                <div className="text-xs text-gray-700">
                  <span className="font-semibold text-navy-900">Usage: </span>
                  <span>{item.usage}</span>
                </div>

                {/* Live Rendered Preview */}
                <div className="px-0.5 py-1.5 overflow-hidden">
                  <div
                    className={`${item.className} text-black break-words select-text`}
                    style={{
                      fontSize: previewSizing.fontSize,
                      fontWeight: item.weight,
                      lineHeight: previewSizing.lineHeight,
                      letterSpacing:
                        item.letterSpacing === "-2%"
                          ? "-0.02em"
                          : item.letterSpacing === "-0.5%"
                          ? "-0.005em"
                          : "0",
                    }}
                  >
                    {customTexts[item.token] || globalPreviewText || getStyleName(item.token)}
                  </div>
                </div>

                {/* Interactive Custom Preview Input Per Scale */}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={customTexts[item.token] || ""}
                    onChange={(e) => handleCustomTextChange(item.token, e.target.value)}
                    placeholder={`Type custom text to preview ${getStyleName(item.token)} live...`}
                    className="flex-1 h-9 px-3 text-xs bg-white border border-[#CBD5E1] rounded-[8px] text-[#2A2728] focus:border-[#0A3E6D] focus:ring-2 focus:ring-[#0A3E6D]/10 focus:outline-none transition-all placeholder:text-[#587185]"
                  />
                  {customTexts[item.token] && (
                    <button
                      onClick={() => handleCustomTextChange(item.token, "")}
                      title="Reset to default text"
                      className="h-8.5 px-3 text-xs text-gray-700 hover:text-navy-900 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-[6px] transition-colors cursor-pointer flex items-center shrink-0 font-medium"
                    >
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ================= TYPOGRAPHY IN ACTION (ABOUT US HERO ANNOTATED) ================= */}
      <div className="mt-7 flex flex-col gap-3.5">
        <div className="flex flex-col gap-1">
          <h2 className="text-[18px] sm:text-[20px] text-[#0A3E6D] font-bold">
            Typography in Production: Website Hero Section
          </h2>
          <p className="text-[13.5px] sm:text-[14.5px] text-gray-700 max-w-3xl leading-relaxed">
            Live implementation breakdown illustrating headline hierarchy, contrast weight pairing, and responsive leading on production surfaces.
          </p>
        </div>

        {/* Visual Callout Container */}
        <div className="bg-white rounded-[14px] border border-gray-300 p-4 sm:p-6 flex flex-col gap-4 overflow-hidden">
          {/* Screenshot Display with Callout Overlay Pins (shown on xl+ where container is roomy) */}
          <div className="relative w-full rounded-[10px] border border-gray-200 overflow-hidden bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/guidelines/about-us-hero.png"
              alt="About Us Hero Typography In Action"
              className="w-full h-auto object-cover block select-none"
            />

            {/* Interactive SVG Callout Lines */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none hidden xl:block"
              viewBox="0 0 1440 430"
            >
              <polyline
                points="185,175 255,100 365,100"
                fill="none"
                stroke="#0A3E6D"
                strokeWidth="2.5"
                strokeDasharray="5 4"
              />
              <circle cx="185" cy="175" r="4.5" fill="#0A3E6D" />

              <polyline
                points="1020,126 960,205 890,205"
                fill="none"
                stroke="#0A3E6D"
                strokeWidth="2.5"
                strokeDasharray="5 4"
              />
              <circle cx="1020" cy="126" r="4.5" fill="#0A3E6D" />
            </svg>

            {/* Label 1 Pin: H1 Spec */}
            <div className="absolute hidden xl:flex flex-col gap-0.5 left-[25.5%] top-[13%] bg-navy-900 text-white px-2.5 py-1.5 rounded-[8px] border border-white/20 z-10">
              <span className="text-[11px] font-bold tracking-tight text-white">H1 Hero Headline</span>
              <span className="text-[10px] text-white/95 font-mono">
                Public Sans • Medium (500) • 44px
              </span>
              <span className="text-[10px] text-white/90">
                Leading: 1.1 • Token: <code className="text-[#E6D29E] font-semibold">hero.title</code>
              </span>
            </div>

            {/* Label 2 Pin: Subtitle Spec */}
            <div className="absolute hidden xl:flex flex-col gap-0.5 left-[48%] top-[42%] bg-navy-900 text-white px-2.5 py-1.5 rounded-[8px] border border-white/20 z-10">
              <span className="text-[11px] font-bold tracking-tight text-white">Lead Description Subtitle</span>
              <span className="text-[10px] text-white/95 font-mono">
                Public Sans • Regular / Light • 19px
              </span>
              <span className="text-[10px] text-white/90">
                Leading: 1.6 • Token: <code className="text-[#71CDBF] font-semibold">hero.description</code>
              </span>
            </div>
          </div>

          {/* Compact Spec Bar below screenshot */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-0">
            {/* Spec 1: Eyebrow Badge */}
            <div className="px-3 py-2 rounded-[8px] bg-gray-50 border border-gray-200 flex items-center justify-between gap-2">
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-semibold text-navy-900 truncate">
                  Badge: &ldquo;About CarbonEthics&rdquo;
                </span>
                <span className="text-[11px] text-gray-700 font-mono font-medium truncate">
                  Public Sans SemiBold
                </span>
              </div>
              <span className="text-[11px] font-mono font-bold text-gray-700 shrink-0">15px / 600</span>
            </div>

            {/* Spec 2: H1 Title */}
            <div className="px-3 py-2 rounded-[8px] bg-gray-50 border border-gray-200 flex items-center justify-between gap-2">
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-semibold text-navy-900 truncate">
                  H1: &ldquo;Welcome To CarbonEthics&rdquo;
                </span>
                <span className="text-[11px] text-gray-700 font-mono font-medium truncate">
                  Public Sans Medium
                </span>
              </div>
              <span className="text-[11px] font-mono font-bold text-gray-700 shrink-0">44px / 500</span>
            </div>

            {/* Spec 3: Subtitle Body */}
            <div className="px-3 py-2 rounded-[8px] bg-gray-50 border border-gray-200 flex items-center justify-between gap-2">
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-semibold text-navy-900 truncate">
                  Lead: &ldquo;Your Climate Solution...&rdquo;
                </span>
                <span className="text-[11px] text-gray-700 font-mono font-medium truncate">
                  Public Sans Regular
                </span>
              </div>
              <span className="text-[11px] font-mono font-bold text-gray-700 shrink-0">19px / 400</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
