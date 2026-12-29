"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { Check, X } from "lucide-react";
import { CopyIconButton } from "./CopyIconButton";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const ABOUT_IMAGE_SOURCES = [
  "https://lh3.googleusercontent.com/d/1JpIjZ7GcXT9ZxONfaPKahL0VU_6CAJQQ",
  "https://drive.google.com/thumbnail?id=1JpIjZ7GcXT9ZxONfaPKahL0VU_6CAJQQ&sz=w1600",
  "/images/guidelines/about-carbonethics.png",
] as const;

const ABOUT_COPY =
  "CarbonEthics is a tech-enabled Ecosystem Restoration Company specializing in carbon project development, with deep roots in the blue carbon ecosystem. We bring together ecosystem restoration, climate finance, and regulatory expertise to create high-integrity, scalable carbon solutions, developing high-quality nature-based projects that restore the climate balance while improving the livelihoods of local communities and supporting biodiversity.";

interface BoilerPlateItem {
  id: "short" | "mid" | "long";
  label: string;
  lengthNote: string;
  segments: 1 | 2 | 3;
  paragraphs: ReadonlyArray<string>;
}

const BOILER_PLATE_BY_LANG: Record<"en" | "id", BoilerPlateItem[]> = {
  en: [
    {
      id: "short",
      label: "Short",
      lengthNote: "One sentence",
      segments: 1,
      paragraphs: [
        "CarbonEthics is a tech-enabled Ecosystem Restoration Company specializing in carbon project development, pioneering in the blue carbon ecosystem",
      ],
    },
    {
      id: "mid",
      label: "Mid",
      lengthNote: "Two sentences",
      segments: 2,
      paragraphs: [
        "CarbonEthics is a tech-enabled Ecosystem Restoration Company specializing in carbon project development, pioneering in the blue carbon ecosystem. We bridge ecosystem restoration, climate finance, and regulatory expertise to create high-integrity, scalable carbon solutions that restore the climate balance while improving the livelihoods of local communities and supporting biodiversity.",
      ],
    },
    {
      id: "long",
      label: "Long",
      lengthNote: "Two paragraphs",
      segments: 3,
      paragraphs: [
        "CarbonEthics is a tech-enabled Ecosystem Restoration Company specializing in carbon project development, pioneering in the blue carbon ecosystem. We bridge ecosystem restoration, climate finance, and regulatory expertise to create high-integrity, scalable carbon solutions.",
        "CarbonEthics is developing high-quality nature-based projects to restore the climate balance while improving the livelihood of local communities and supporting biodiversity. Our mission is to provide Climate Solutions that catalyze nature-based economies, where thriving communities and ecosystems prove that environmental healing is the foundation of lasting wealth.",
      ],
    },
  ],
  id: [
    {
      id: "short",
      label: "Short",
      lengthNote: "Satu kalimat",
      segments: 1,
      paragraphs: [
        "CarbonEthics adalah perusahaan restorasi ekosistem berbasis teknologi yang memiliki spesialisasi dalam pengembangan proyek karbon dan menjadi pelopor dalam pengembangan ekosistem karbon biru.",
      ],
    },
    {
      id: "mid",
      label: "Mid",
      lengthNote: "Dua kalimat",
      segments: 2,
      paragraphs: [
        "CarbonEthics adalah perusahaan restorasi ekosistem berbasis teknologi yang memiliki spesialisasi dalam pengembangan proyek karbon dan menjadi pelopor dalam pengembangan ekosistem karbon biru. CarbonEthics menjembatani restorasi ekosistem, pembiayaan iklim, dan keahlian regulasi untuk menghadirkan solusi karbon yang berintegritas tinggi dan dapat dikembangkan dalam skala luas, sekaligus mendukung pemulihan keseimbangan iklim, meningkatkan kesejahteraan masyarakat lokal, dan melestarikan keanekaragaman hayati.",
      ],
    },
    {
      id: "long",
      label: "Long",
      lengthNote: "Dua paragraf",
      segments: 3,
      paragraphs: [
        "CarbonEthics adalah perusahaan restorasi ekosistem berbasis teknologi yang memiliki spesialisasi dalam pengembangan proyek karbon dan menjadi pelopor dalam pengembangan ekosistem karbon biru. CarbonEthics menjembatani restorasi ekosistem, pembiayaan iklim, dan keahlian regulasi untuk menghadirkan solusi karbon yang berintegritas tinggi dan dapat dikembangkan dalam skala luas.",
        "CarbonEthics mengembangkan proyek-proyek berbasis alam (*nature-based projects*) berkualitas tinggi untuk mendukung pemulihan keseimbangan iklim, meningkatkan kesejahteraan masyarakat lokal, dan melestarikan keanekaragaman hayati. Melalui misinya, CarbonEthics menghadirkan solusi iklim yang mendorong berkembangnya ekonomi berbasis alam, di mana masyarakat dan ekosistem yang sejahtera menjadi bukti bahwa pemulihan lingkungan merupakan fondasi kemakmuran jangka panjang.",
      ],
    },
  ],
};

function renderFormattedParagraph(text: string) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return parts.map((part, idx) =>
    part.startsWith("*") && part.endsWith("*") ? (
      <em key={idx} className="italic">
        {part.slice(1, -1)}
      </em>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

const PREFERRED_TERMS = [
  "Blue carbon",
  "nature-based solutions",
  "ecosystem restoration",
  "high-integrity carbon projects",
  "carbon credits",
  "carbon buyers",
  "local communities",
  "livelihoods",
  "biodiversity",
  "net zero",
  "MRV",
  "additionality",
  "permanence",
] as const;

const AVOID_ITEMS = [
  "Greenwashing language and unverifiable superlatives;",
  "buzzwords such as game-changer, unlock, leverage, robust, crucial, and powerful;",
  "fear or doom framing;",
  "saviour or charity-only framing of CE;",
  "casual phrasing in formal government or buyer contexts.",
] as const;

const INCORRECT_BRAND_NAMES = [
  "Carbon Ethics",
  "carbonethics",
  "Carbonethics",
  "CARBON ETHICS",
] as const;

export default function BrandFoundationShowcase() {
  const [imageIndex, setImageIndex] = useState(0);
  const [boilerLang, setBoilerLang] = useState<"en" | "id">("en");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleImageError = () => {
    setImageIndex((prev) =>
      prev < ABOUT_IMAGE_SOURCES.length - 1 ? prev + 1 : prev
    );
  };

  const handleCopyBoilerPlate = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopiedId(id);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setCopiedId(null);
    }, 1800);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full flex flex-col pb-10">
        {/* Page Header (enlarged title, no sub-headline) */}
        <header className="mb-6 sm:mb-7">
          <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.028em] leading-[1.08] text-[#0A3E6D]">
            Brand Foundation
          </h1>
        </header>

        <div className="flex flex-col gap-12 sm:gap-14">
          {/* 1. About CarbonEthics */}
          <section
            id="about-carbonethics"
            className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-5 flex flex-col gap-5"
          >
            <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-tight">
              About CarbonEthics
            </h2>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[12px]"
            >
              {/* Editorial Photograph */}
              <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[340px] lg:min-h-[410px] bg-[#EAF6FD] overflow-hidden group">
                <Image
                  src={ABOUT_IMAGE_SOURCES[imageIndex]}
                  alt="CarbonEthics ecosystem restoration and blue carbon impact"
                  fill
                  unoptimized
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  onError={handleImageError}
                  priority
                />
              </div>

              {/* High-Contrast Navy Statement Panel */}
              <div className="lg:col-span-5 bg-[#0A3E6D] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <p className="text-[15.5px] sm:text-[16.5px] lg:text-[17px] leading-[1.74] font-normal text-white">
                  {ABOUT_COPY}
                </p>
              </div>
            </motion.div>
          </section>

          {/* 2. Boiler Plate */}
          <section
            id="boiler-plate"
            className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-5 flex flex-col gap-5 sm:gap-6"
          >
            <div className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-tight">
                  Boiler Plate
                </h2>

                <div
                  className="inline-flex items-center gap-1.5 self-start"
                  role="tablist"
                  aria-label="Boiler Plate language"
                >
                  {(
                    [
                      { id: "en", label: "English" },
                      { id: "id", label: "Bahasa Indonesia" },
                    ] as const
                  ).map((lang) => {
                    const isActive = boilerLang === lang.id;
                    return (
                      <button
                        key={lang.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          setBoilerLang(lang.id);
                          setCopiedId(null);
                        }}
                        className={`px-3.5 py-1.5 rounded-[20px] text-xs font-medium shrink-0 border transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#0A3E6D] text-white border-[#0A3E6D]"
                            : "bg-white text-[#0A3E6D] border-[#D6DCE2] hover:border-[#0A3E6D]"
                        }`}
                      >
                        {lang.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="text-[17px] sm:text-[19px] leading-[1.56] font-medium tracking-[-0.012em] text-[#0A3E6D]">
                For consistency, use one of the three approved descriptions below rather than writing a new one each time. Pick the length that fits the space.
              </p>
            </div>

            {/* 3-Row Architectural Specimen Ledger with Click-to-Copy */}
            <div className="border-t border-[#E2E8F0] divide-y divide-[#E2E8F0]">
              {BOILER_PLATE_BY_LANG[boilerLang].map((item, idx) => {
                const copyKey = `${boilerLang}-${item.id}`;
                const plainCopy = item.paragraphs
                  .map((p) => p.replace(/\*([^*]+)\*/g, "$1"))
                  .join("\n\n");
                const isCopied = copiedId === copyKey;
                return (
                  <motion.div
                    key={copyKey}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE_OUT }}
                    onClick={() => handleCopyBoilerPlate(copyKey, plainCopy)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleCopyBoilerPlate(copyKey, plainCopy);
                      }
                    }}
                    aria-label={`Copy ${item.label} boilerplate text (${boilerLang === "en" ? "English" : "Bahasa Indonesia"})`}
                    className="group grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-8 py-5 sm:py-6 px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-[8px] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#BCDEED] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A3E6D]/30"
                  >
                    {/* Left Spec Rail */}
                    <div className="lg:col-span-3 flex flex-row lg:flex-col items-baseline lg:items-start justify-between lg:justify-start gap-2">
                      <div>
                        <h3 className="text-[18px] sm:text-[19px] font-bold text-[#0A3E6D] tracking-[-0.01em] leading-snug">
                          {item.label}
                        </h3>
                        <p className="text-[13px] font-medium text-[#587185] group-hover:text-[#0A3E6D] mt-0.5 transition-colors duration-300">
                          {item.lengthNote}
                        </p>
                      </div>

                      {/* Proportional Length Indicator */}
                      <div
                        className="flex items-center gap-1.5 lg:mt-3"
                        aria-hidden="true"
                      >
                        {[1, 2, 3].map((step) => (
                          <span
                            key={step}
                            className={`h-[3px] transition-all duration-300 ${
                              step <= item.segments
                                ? "w-6 group-hover:w-7 bg-[#0A3E6D]"
                                : "w-6 bg-[#D9E4EC] group-hover:bg-white"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Approved Verbatim Copy + Icon-Only Copy Indicator */}
                    <div className="lg:col-span-9 flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-3 text-[15px] sm:text-[15.5px] leading-[1.76] text-[#2A2728] group-hover:text-[#0A3E6D] font-normal transition-colors duration-300">
                        {item.paragraphs.map((paragraph, pIdx) => (
                          <p key={pIdx}>{renderFormattedParagraph(paragraph)}</p>
                        ))}
                      </div>
                      <CopyIconButton
                        copied={isCopied}
                        asIndicator
                        ariaLabel={`Copy ${item.label} boilerplate text`}
                        className="mt-0.5"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* 3. Glossary */}
          <section
            id="glossary"
            className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-5 flex flex-col gap-6"
          >
            <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-tight">
              Glossary
            </h2>

            <div className="divide-y divide-[#E2E8F0]">
              {/* Row 1: Brand name. */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 pb-6 sm:pb-7">
                <div className="lg:col-span-3">
                  <h3 className="text-[17px] sm:text-[18px] font-bold text-[#0A3E6D] tracking-[-0.01em]">
                    Brand name.
                  </h3>
                </div>

                <div className="lg:col-span-9 flex flex-col gap-5">
                  <p className="text-[15px] sm:text-[15.5px] leading-[1.72] text-[#2A2728]">
                    Always “CarbonEthics” (one word, capital C and E) or “CE.” Do not write “Carbon Ethics,” “carbonethics,” “Carbonethics,” or “CARBON ETHICS.” If you see the name written incorrectly, correct it.
                  </p>

                  {/* Typographic Specimen Comparison */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 rounded-[12px] overflow-hidden border border-[#D6DCE2]">
                    <div className="relative overflow-hidden bg-[#0A3E6D] text-white p-5 sm:p-6 flex flex-col justify-between gap-3">
                      <motion.span
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 0.09 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.4, ease: EASE_OUT }}
                        className="pointer-events-none select-none absolute -bottom-5 -right-3 text-white"
                        aria-hidden="true"
                      >
                        <Check className="w-32 h-32 sm:w-36 sm:h-36 stroke-[2.5]" />
                      </motion.span>
                      <span className="relative z-10 text-center text-[12px] font-semibold tracking-[0.02em] text-[#E6D29E]">
                        Approved
                      </span>
                      <div className="relative z-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
                        <span className="text-[25px] sm:text-[28px] font-bold tracking-[-0.015em] text-white">
                          CarbonEthics
                        </span>
                        <span className="text-[25px] sm:text-[28px] font-bold tracking-[-0.015em] text-white">
                          CE
                        </span>
                      </div>
                    </div>

                    <div className="relative overflow-hidden bg-[#FAF9F9] p-5 sm:p-6 flex flex-col justify-between gap-3 border-t sm:border-t-0 sm:border-l border-[#E2E8F0]">
                      <span
                        className="pointer-events-none select-none absolute -bottom-5 -right-3 text-[#BC787A] opacity-[0.14]"
                        aria-hidden="true"
                      >
                        <X className="w-32 h-32 sm:w-36 sm:h-36 stroke-[2.5]" />
                      </span>
                      <span className="relative z-10 text-center text-[12px] font-semibold tracking-[0.02em] text-[#825050]">
                        Do not write
                      </span>
                      <div className="relative z-10 grid grid-cols-2 gap-x-4 gap-y-2 justify-items-center text-center">
                        {INCORRECT_BRAND_NAMES.map((wrong) => (
                          <span
                            key={wrong}
                            className="text-[14.5px] font-medium text-[#403B3C] line-through decoration-[#BC787A] decoration-[1.5px]"
                          >
                            {wrong}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 2: Preferred terms. */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-6 sm:py-7">
                <div className="lg:col-span-3">
                  <h3 className="text-[17px] sm:text-[18px] font-bold text-[#0A3E6D] tracking-[-0.01em]">
                    Preferred terms.
                  </h3>
                </div>

                <div className="lg:col-span-9 flex flex-col gap-5">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3">
                    {PREFERRED_TERMS.map((term) => (
                      <li
                        key={term}
                        className="text-[14.5px] font-medium text-[#2A2728] flex items-center gap-2.5"
                      >
                        <span
                          className="w-1.5 h-1.5 bg-[#0A3E6D] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{term}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[14.5px] sm:text-[15px] leading-[1.72] text-[#403B3C]">
                    Keep terminology consistent across English and Bahasa Indonesia, and keep the brand name in its correct form in both languages.
                  </p>
                </div>
              </div>

              {/* Row 3 & 4: Use with care. & Avoid. */}
              <div className="pt-6 sm:pt-7">
                <div className="grid grid-cols-1 lg:grid-cols-2 rounded-[12px] overflow-hidden border border-[#D6DCE2]">
                  {/* Use with care */}
                  <div className="bg-white p-6 sm:p-8 flex flex-col gap-3.5">
                    <div className="pb-3 border-b border-[#BCDEED]">
                      <h3 className="text-[17px] sm:text-[18px] font-bold text-[#0A3E6D] tracking-[-0.01em]">
                        Use with care.
                      </h3>
                    </div>
                    <p className="text-[14.5px] sm:text-[15px] leading-[1.74] text-[#2A2728]">
                      “Offset” can read as a buy-your-way-out shortcut, so prefer “high-integrity carbon credits” or “carbon solutions,” and use “offset” only where technically accurate. Describe impact in verified, specific terms rather than vague superlatives.
                    </p>
                  </div>

                  {/* Avoid: Gray background, navy/black text, CarbonEthics brand line */}
                  <div className="bg-[#F3F4F8] p-6 sm:p-8 flex flex-col gap-3.5 border-t lg:border-t-0 lg:border-l border-[#D6DCE2]">
                    <div className="pb-3 border-b border-[#0A3E6D]">
                      <h3 className="text-[17px] sm:text-[18px] font-bold text-[#0A3E6D] tracking-[-0.01em]">
                        Avoid.
                      </h3>
                    </div>
                    <ul className="flex flex-col gap-2.5">
                      {AVOID_ITEMS.map((entry) => (
                        <li
                          key={entry}
                          className="flex items-start gap-2.5 text-[14.5px] sm:text-[15px] leading-[1.66] text-[#2A2728]"
                        >
                          <span
                            className="text-[#0A3E6D] font-semibold select-none shrink-0"
                            aria-hidden="true"
                          >
                            —
                          </span>
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </MotionConfig>
  );
}
