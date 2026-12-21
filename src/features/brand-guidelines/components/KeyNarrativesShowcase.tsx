"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { Download } from "lucide-react";
import { CopyIconButton } from "./CopyIconButton";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const VISION_STATEMENT = "To provide Climate Solutions that regenerate lives.";

const MISSION_STATEMENT =
  "Catalyze nature-based economies by 2030, where thriving communities and ecosystems prove that environmental healing is the foundation of lasting wealth.";

const TAGLINE_STATEMENT = "Your climate solution in blue carbon and beyond.";

const VISION_MISSION_GUIDANCE =
  "Everything we communicate traces back to these statements. The vision sets our purpose, the mission sets the 2030 goal we are working toward, and the tagline captures our distinct space: a partner rooted in blue carbon, with expertise that reaches beyond it. When you write or speak for CarbonEthics, you are helping make this vision and mission legible to the people we want to reach. Use the tagline in its exact form, “Your climate solution in blue carbon and beyond,” without rewording.";

const STORY_PARAGRAPHS = [
  "CarbonEthics was founded in May 2019 by Bimo Soewadji, Jessica Novia, and Innandya Kusumawardhani. The three first met at the One Young World Summit 2018 in the Netherlands, where they represented their respective organizations and connected over a shared commitment to addressing one of the world's most pressing challenges: climate change. That shared purpose became the foundation of CarbonEthics.",
  "Since then, CarbonEthics has grown into a leading ecosystem restoration company, partnering with businesses, institutions, and communities to develop high-quality nature-based climate projects across Indonesia. Through science-based restoration and long-term stewardship, we restore ecosystems, empower local communities, and support biodiversity, creating lasting value for people, nature, and the climate.",
] as const;

interface FounderProfile {
  name: string;
  role: string;
  image: string;
  downloadHref: string;
  downloadFilename: string;
}

const FOUNDERS: FounderProfile[] = [
  {
    name: "Bimo Soewadji",
    role: "Co-founder and Chief Executive Officer",
    image: "/images/guidelines/founder-bimo.webp",
    downloadHref: "/images/guidelines/downloads/Bimo-Soewadji-CEO-CarbonEthics.jpg",
    downloadFilename: "Bimo-Soewadji-CEO-CarbonEthics.jpg",
  },
  {
    name: "Jessica Novia",
    role: "Co-founder and Chief Product Officer",
    image: "/images/guidelines/founder-jessica.webp",
    downloadHref: "/images/guidelines/downloads/Jessica-Novia-CPO-CarbonEthics.jpg",
    downloadFilename: "Jessica-Novia-CPO-CarbonEthics.jpg",
  },
  {
    name: "Innandya Kusumawardhani",
    role: "Co-founder and Chief Operation Officer",
    image: "/images/guidelines/founder-innandya.webp",
    downloadHref: "/images/guidelines/downloads/Innandya-Kusumawardhani-COO-CarbonEthics.jpg",
    downloadFilename: "Innandya-Kusumawardhani-COO-CarbonEthics.jpg",
  },
];

const MASTER_NARRATIVE =
  "CarbonEthics exists to provide climate solutions that regenerate lives. The climate challenge is urgent, and one of the most effective and overlooked responses lies in nature itself, especially in blue carbon ecosystems like mangroves and seagrass that store carbon, protect coastlines, and sustain communities. CarbonEthics is a tech-enabled ecosystem restoration company that develops high-integrity, nature-based carbon projects, with deep roots in blue carbon and a community-first approach. We bring together restoration science, climate finance, and regulatory expertise so that organizations can act on climate with confidence, communities can build lasting livelihoods, and ecosystems can recover. This is our story in one line: your climate solution in blue carbon and beyond, working toward nature-based economies by 2030 where environmental healing is the foundation of lasting wealth.";

const PILLAR_RULE =
  "Every message we publish should ladder up to this narrative. If a piece of content does not connect to it, question whether we should be saying it. Four pillars carry the narrative, most communication should reinforce at least one of them.";

interface MessagePillar {
  number: string;
  label: string;
  title: string;
  description: string;
}

const MESSAGE_PILLARS: MessagePillar[] = [
  {
    number: "01",
    label: "Pillar 1",
    title: "High-integrity blue carbon.",
    description:
      "We are specialists in blue carbon, and our projects are built to high standards of quality, verification, and transparency. This is what sets us apart from generalist or low-quality offerings.",
  },
  {
    number: "02",
    label: "Pillar 2",
    title: "Community at the core.",
    description:
      "Restoration works when the people who steward the land and sea are genuine partners. Our projects regenerate livelihoods alongside ecosystems, and communities are central to both the work and the impact.",
  },
  {
    number: "03",
    label: "Pillar 3",
    title: "Science, technology, and credibility.",
    description:
      "We combine restoration science, technology, MRV, and regulatory expertise to make our impact measurable and trustworthy. We can show our work.",
  },
  {
    number: "04",
    label: "Pillar 4",
    title: "Climate action that builds lasting value.",
    description:
      "Acting on climate through nature is not a cost with nothing in return. It restores ecosystems, strengthens communities, and supports a nature-based economy, the foundation of lasting wealth in our mission.",
  },
];

export default function KeyNarrativesShowcase() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (key: string, text: string) => {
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

    setCopiedKey(key);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setCopiedKey(null);
    }, 1800);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full flex flex-col pb-10">
        {/* Page Header (enlarged title, no sub-headline) */}
        <header className="mb-6 sm:mb-7">
          <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.028em] leading-[1.08] text-[#0A3E6D]">
            Key Narratives
          </h1>
        </header>

        <div className="flex flex-col gap-12 sm:gap-14">
          {/* 1. Vision, mission, tagline (no redundant section heading) */}
          <section
            id="vision-mission-tagline"
            className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-6 flex flex-col gap-6"
          >
            {/* Widescreen Mangrove Photograph */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-[12px] overflow-hidden bg-[#EAF6FD] group"
            >
              <Image
                src="/images/guidelines/key-narratives-vision.webp"
                alt="Restored blue carbon mangrove estuary with coastal wildlife"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 1080px"
                className="object-cover object-[50%_58%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                priority
              />
            </motion.div>

            {/* Asymmetric Vision & Mission Architectural Manifesto (both copyable, no all caps) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border-y border-[#E2E8F0]">
              <div className="lg:col-span-5 py-6 sm:py-7 lg:pr-8 lg:border-r border-[#E2E8F0] flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[13px] font-semibold text-[#587185]">
                      Our vision
                    </span>
                    <CopyIconButton
                      copied={copiedKey === "vision"}
                      onClick={() => handleCopy("vision", VISION_STATEMENT)}
                      ariaLabel="Copy CarbonEthics vision statement"
                    />
                  </div>
                  <p className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] leading-[1.24] text-[#0A3E6D]">
                    {VISION_STATEMENT}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 py-6 sm:py-7 lg:pl-8 border-t lg:border-t-0 border-[#E2E8F0] flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[13px] font-semibold text-[#587185]">
                      Our mission
                    </span>
                    <CopyIconButton
                      copied={copiedKey === "mission"}
                      onClick={() => handleCopy("mission", MISSION_STATEMENT)}
                      ariaLabel="Copy CarbonEthics mission statement"
                    />
                  </div>
                  <p className="text-[16.5px] sm:text-[18px] font-medium leading-[1.64] text-[#2A2728]">
                    {MISSION_STATEMENT}
                  </p>
                </div>
              </div>
            </div>

            {/* Official Tagline Lockup Band with Icon-Only Copy Button */}
            <div className="rounded-[12px] bg-[#0A3E6D] text-white px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1 min-w-0">
                <span className="text-[13px] font-semibold text-[#E6D29E]">
                  Our tagline
                </span>
                <p className="text-[19px] sm:text-[22px] font-bold tracking-[-0.015em] leading-snug text-white">
                  {TAGLINE_STATEMENT}
                </p>
              </div>

              <CopyIconButton
                copied={copiedKey === "tagline"}
                onClick={() => handleCopy("tagline", TAGLINE_STATEMENT)}
                ariaLabel="Copy CarbonEthics tagline"
                variant="dark"
              />
            </div>

            {/* Guidance Paragraph */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-8 pt-1">
              <div className="lg:col-span-3">
                <h3 className="text-[14.5px] font-bold text-[#0A3E6D]">
                  How to apply
                </h3>
              </div>
              <div className="lg:col-span-9">
                <p className="text-[15px] sm:text-[15.5px] leading-[1.74] text-[#403B3C]">
                  {VISION_MISSION_GUIDANCE}
                </p>
              </div>
            </div>
          </section>

          {/* 2. Founders (photos first with direct download, then story paragraphs; no timeline) */}
          <section
            id="founders"
            className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-5 flex flex-col gap-7 sm:gap-8"
          >
            <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-tight">
              Founders
            </h2>

            {/* Founders Editorial Portrait Triptych (Photos first, downloadable) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {FOUNDERS.map((founder, idx) => (
                <motion.figure
                  key={founder.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE_OUT }}
                  className="flex flex-col group"
                >
                  <div className="relative aspect-[6/5] w-full rounded-[10px] overflow-hidden bg-[#EAF6FD]">
                    <Image
                      src={founder.image}
                      alt={`${founder.name}, ${founder.role} of CarbonEthics`}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <a
                      href={founder.downloadHref}
                      download={founder.downloadFilename}
                      aria-label={`Download ${founder.name} photo`}
                      title={`Download ${founder.name} photo`}
                      className="absolute bottom-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-[#0A3E6D] text-[#0A3E6D] hover:text-white shadow-sm border border-[#0A3E6D]/15 flex items-center justify-center transition-colors duration-200"
                    >
                      <Download className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
                    </a>
                  </div>
                  <figcaption className="pt-3 flex flex-col gap-0.5">
                    <span className="text-[15.5px] font-bold text-[#2A2728] tracking-[-0.01em] leading-snug">
                      {founder.name}
                    </span>
                    <span className="text-[13.5px] font-medium text-[#587185]">
                      {founder.role}
                    </span>
                  </figcaption>
                </motion.figure>
              ))}
            </div>

            {/* Verbatim Story Paragraphs (preserved below photos) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 pt-1">
              {STORY_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15.5px] sm:text-[16px] leading-[1.78] text-[#2A2728]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          {/* 3. Message pillar */}
          <section
            id="message-pillar"
            className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-5 flex flex-col gap-6 sm:gap-7"
          >
            <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-tight">
              Message pillar
            </h2>

            {/* Master Narrative + Frost Blue #BCDEED Editorial Governance Strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="rounded-[12px] border border-[#D6DCE2] overflow-hidden"
            >
              <div className="bg-white p-6 sm:p-8 flex flex-col gap-3">
                <h3 className="text-[13.5px] font-bold text-[#0A3E6D]">
                  Master narrative
                </h3>
                <p className="text-[15.5px] sm:text-[16px] leading-[1.78] text-[#2A2728]">
                  {MASTER_NARRATIVE}
                </p>
              </div>

              <div className="bg-[#BCDEED] border-t border-[#9DC1D5] px-6 sm:px-8 py-4 sm:py-5">
                <p className="text-[14.5px] sm:text-[15px] leading-[1.68] font-medium text-[#0A3E6D]">
                  {PILLAR_RULE}
                </p>
              </div>
            </motion.div>

            {/* Hairline-Divided 2x2 Architectural Pillar Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 rounded-[12px] overflow-hidden border border-[#D6DCE2] bg-[#D6DCE2] gap-px">
              {MESSAGE_PILLARS.map((pillar, idx) => (
                <motion.article
                  key={pillar.number}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_OUT }}
                  className="group relative overflow-hidden bg-white hover:bg-[#0A3E6D] p-6 sm:p-7 lg:p-8 flex flex-col gap-2.5 transition-colors duration-200"
                >
                  <span
                    className="pointer-events-none select-none absolute top-3 sm:top-4 right-5 text-[88px] sm:text-[104px] font-bold leading-none tracking-[-0.04em] tabular-nums text-[#0A3E6D]/[0.07] group-hover:text-white/[0.11] transition-colors duration-200"
                    aria-hidden="true"
                  >
                    {pillar.number}
                  </span>

                  <span className="relative z-10 text-[13px] font-semibold text-[#587185] group-hover:text-white/80 transition-colors duration-200">
                    {pillar.label}
                  </span>

                  <h3 className="relative z-10 text-[18px] sm:text-[20px] font-bold tracking-[-0.015em] text-[#0A3E6D] group-hover:text-white leading-snug transition-colors duration-200">
                    {pillar.title}
                  </h3>

                  <p className="relative z-10 text-[14.5px] sm:text-[15px] leading-[1.72] text-[#2A2728] group-hover:text-white/95 transition-colors duration-200">
                    {pillar.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </MotionConfig>
  );
}
