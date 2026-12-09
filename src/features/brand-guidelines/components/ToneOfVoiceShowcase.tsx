"use client";

import React from "react";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const PERSONALITY_INTRO =
  "CarbonEthics communicates through three paired qualities. They describe as the brand voice rather than serving as slogans. Together, these qualities give CarbonEthics the personality of a trusted, optimistic expert: someone who understands the science, cares about people and nature, and believes meaningful action is within reach.";

interface PersonalityQuality {
  id: string;
  title: string;
  description: string;
}

const PERSONALITY_QUALITIES: PersonalityQuality[] = [
  {
    id: "expert-reachable",
    title: "Expert and reachable.",
    description:
      "We hold deep climate and ecosystem knowledge, and we make it understandable. We explain rather than impress, and we keep jargon to a minimum.",
  },
  {
    id: "concise-empathetic",
    title: "Concise and empathetic.",
    description:
      "We get to the point while keeping sight of the human and emotional weight of climate issues. We respect people's time and their feelings.",
  },
  {
    id: "mindful-positive",
    title: "Mindful and positive.",
    description:
      "We acknowledge the urgency and complexity of the climate crisis while leaning toward what is constructive and possible. We motivate through hope rather than fear.",
  },
];

interface AudienceGuidance {
  id: string;
  index: string;
  audience: string;
  qualifier?: string;
  isPrimary?: boolean;
  guidance: string;
}

const AUDIENCE_GUIDANCE: AudienceGuidance[] = [
  {
    id: "carbon-buyers",
    index: "01",
    audience: "Carbon buyers",
    qualifier: "Our main focus",
    isPrimary: true,
    guidance:
      "Lead with credibility and assurance. These readers need confidence that what they buy is real, measurable, high-integrity, and reputationally safe. Be precise about quality, standards, and verification, and be clear about outcomes. Keep the tone professional and confident, and stay warm and human rather than corporate. Back claims with evidence (Section 5) and avoid overpromising.",
  },
  {
    id: "partners-funders",
    index: "02",
    audience: "Partners and funders",
    qualifier: "NGOs, academia, investors",
    guidance:
      "Be rigorous, collaborative, and evidence-led. Show shared goals and scientific depth, cite sources and methods where relevant, and write as a reliable peer. Precision and integrity matter more than persuasion here.",
  },
  {
    id: "government-regulators",
    index: "03",
    audience: "Government and regulators",
    guidance:
      "Be formal, precise, and aware of policy and compliance. Respect process and protocol, use correct terminology, and be careful and exact with any claim or commitment. Avoid casual phrasing, and do not state commitments that have not been approved internally.",
  },
  {
    id: "communities",
    index: "04",
    audience: "Communities",
    guidance:
      "Be respectful, plain, and human, and write as a partner rather than an authority. Avoid jargon and technical or financial framing that does not serve the reader. Communicate in Bahasa Indonesia and in locally appropriate language where that serves the audience (Section 1.3), and focus on shared benefit, livelihoods, and genuine collaboration. Never sound paternalistic or extractive.",
  },
  {
    id: "wider-public",
    index: "05",
    audience: "Wider public",
    qualifier: "Individuals",
    guidance:
      "Be the most accessible and inviting. Keep jargon to a minimum, explain terms simply, stay optimistic and action-oriented, and make it easy to engage or learn more. This is where warmth and hope do the most work.",
  },
];

interface ToneGlanceRow {
  id: string;
  audience: string;
  formality: string;
  techDepth: string;
  techLevel: 1 | 2 | 3;
  register: string;
  soundsLike: string;
}

const TONE_AT_A_GLANCE: ToneGlanceRow[] = [
  {
    id: "carbon-buyers",
    audience: "Carbon buyers",
    formality: "High, professional",
    techDepth: "High",
    techLevel: 3,
    register: "Confident, reassuring",
    soundsLike: "A trusted expert advisor who can prove the quality",
  },
  {
    id: "partners-funders",
    audience: "Partners & funders",
    formality: "High",
    techDepth: "High",
    techLevel: 3,
    register: "Rigorous, collegial",
    soundsLike: "A reliable scientific peer",
  },
  {
    id: "government-regulators",
    audience: "Government & regulators",
    formality: "Highest, formal",
    techDepth: "Medium to high",
    techLevel: 2,
    register: "Measured, precise",
    soundsLike: "A careful, compliant professional",
  },
  {
    id: "communities",
    audience: "Communities",
    formality: "Warm, low formality",
    techDepth: "Low",
    techLevel: 1,
    register: "Respectful, human",
    soundsLike: "A genuine local partner",
  },
  {
    id: "wider-public",
    audience: "Wider public",
    formality: "Relaxed but credible",
    techDepth: "Low",
    techLevel: 1,
    register: "Optimistic, inviting",
    soundsLike: "A knowledgeable friend who makes it easy to act",
  },
];

function TechDepthBars({ level }: { level: 1 | 2 | 3 }) {
  return (
    <div className="flex items-center gap-1 mt-1.5" aria-hidden="true">
      {[1, 2, 3].map((step) => (
        <span
          key={step}
          className={`h-[3px] w-4 transition-colors ${
            step <= level ? "bg-[#0A3E6D]" : "bg-[#C7DBE8]"
          }`}
        />
      ))}
    </div>
  );
}

export default function ToneOfVoiceShowcase() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full flex flex-col pb-10">
        {/* Page Header */}
        <header className="flex flex-col gap-1.5 mb-5 sm:mb-6">
          <h1 className="text-[28px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.025em] leading-[1.1] text-[#2A2728]">
            Tone of Voice
          </h1>
          <p className="text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#403B3C]">
            How CarbonEthics sounds across every channel: our paired personality qualities, tailored audience guidance, and quick-reference tone calibration.
          </p>
        </header>

        <div className="flex flex-col gap-12 sm:gap-14">
          {/* 1. Brand Personality */}
          <section
            id="brand-personality"
            className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-5 flex flex-col gap-6 sm:gap-7"
          >
            <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-tight">
              Brand Personality
            </h2>

            {/* Editorial Opening: Field Photograph (before paragraph) + Navy Statement */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[12px]"
            >
              <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[340px] lg:min-h-[400px] bg-[#EAF6FD] overflow-hidden group">
                <Image
                  src="/images/guidelines/tone-personality-field.webp"
                  alt="CarbonEthics field specialist measuring mangrove growth during restoration monitoring"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  priority
                />
              </div>

              <div className="lg:col-span-5 bg-[#0A3E6D] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <p className="text-[15.5px] sm:text-[16.5px] lg:text-[17px] leading-[1.74] font-normal text-white">
                  {PERSONALITY_INTRO}
                </p>
              </div>
            </motion.div>

            {/* Official 3-Quality Mark Diagram (after paragraph) + Aligned Editorial Columns */}
            <div className="flex flex-col">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="w-full py-5 sm:py-7 px-2 sm:px-6 border-b border-[#E2E8F0] flex justify-center"
              >
                <Image
                  src="/images/guidelines/tone-personality-diagram.webp"
                  alt="CarbonEthics Brand Personality paired qualities: Expert & Reachable, Concise & Empathetic, Mindful & Positive"
                  width={1475}
                  height={584}
                  unoptimized
                  className="w-full max-w-[880px] h-auto object-contain mix-blend-multiply"
                />
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0] pt-1">
                {PERSONALITY_QUALITIES.map((quality, idx) => (
                  <motion.div
                    key={quality.id}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE_OUT }}
                    className="py-5 md:py-6 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col gap-2"
                  >
                    <h3 className="text-[17px] sm:text-[18px] font-bold text-[#0A3E6D] tracking-[-0.01em] leading-snug">
                      {quality.title}
                    </h3>
                    <p className="text-[14.5px] sm:text-[15px] leading-[1.72] text-[#2A2728]">
                      {quality.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 2. Tone per audience */}
          <section
            id="tone-per-audience"
            className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-5 flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start">
              <h2 className="lg:col-span-4 text-[22px] sm:text-[26px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-tight">
                Tone per audience
              </h2>
              <p className="lg:col-span-8 text-[15px] sm:text-[15.5px] leading-[1.68] text-[#403B3C]">
                Our core voice remains consistent, while tone adjusts to meet each audience&apos;s priorities, technical expectations, and relationship to our work.
              </p>
            </div>

            <div className="border-t border-[#E2E8F0] divide-y divide-[#E2E8F0]">
              {AUDIENCE_GUIDANCE.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE_OUT }}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 py-6 sm:py-7 px-4 sm:px-5 transition-colors duration-200 ${
                    item.isPrimary
                      ? "bg-[#F4FBFC] hover:bg-[#EAF6FD]/80"
                      : "hover:bg-[#F4FBFC]/55"
                  }`}
                >
                  <div className="lg:col-span-4 flex flex-col gap-1">
                    <div
                      className={
                        item.isPrimary
                          ? "border-l-[3px] border-[#0A3E6D] pl-3.5 flex flex-col gap-0.5"
                          : "flex flex-col gap-0.5"
                      }
                    >
                      <span className="tabular-nums text-[12px] font-semibold tracking-[0.06em] text-[#6E8FA6]">
                        {item.index}
                      </span>
                      <h3 className="text-[18px] sm:text-[19px] font-bold text-[#0A3E6D] tracking-[-0.01em] leading-snug">
                        {item.audience}
                        <span className="text-[#0A3E6D]">.</span>
                      </h3>
                      {item.qualifier && (
                        <p
                          className={`text-[13.5px] leading-snug mt-0.5 ${
                            item.isPrimary
                              ? "font-semibold text-[#0A3E6D]/80"
                              : "font-medium text-[#587185]"
                          }`}
                        >
                          {item.qualifier}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <p className="text-[15px] sm:text-[15.5px] leading-[1.76] text-[#2A2728]">
                      {item.guidance}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* 3. Tone at a glance */}
          <section
            id="tone-at-a-glance"
            className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-5 flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start">
              <h2 className="lg:col-span-4 text-[22px] sm:text-[26px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-tight">
                Tone at a glance
              </h2>
              <p className="lg:col-span-8 text-[15px] sm:text-[15.5px] leading-[1.68] text-[#403B3C]">
                Quick-reference calibration across formality, technical depth, register, and how CarbonEthics should sound for each audience.
              </p>
            </div>

            {/* Desktop & Tablet Matrix */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="hidden md:block rounded-[12px] overflow-hidden border border-[#D6DCE2]"
            >
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-[#0A3E6D] text-white">
                    <th
                      scope="col"
                      className="w-[19%] px-5 py-4 text-[13px] font-bold tracking-[0.01em]"
                    >
                      Audience
                    </th>
                    <th
                      scope="col"
                      className="w-[17%] px-5 py-4 text-[13px] font-bold tracking-[0.01em]"
                    >
                      Formality
                    </th>
                    <th
                      scope="col"
                      className="w-[16%] px-5 py-4 text-[13px] font-bold tracking-[0.01em]"
                    >
                      Tech depth
                    </th>
                    <th
                      scope="col"
                      className="w-[19%] px-5 py-4 text-[13px] font-bold tracking-[0.01em]"
                    >
                      Register
                    </th>
                    <th
                      scope="col"
                      className="w-[29%] px-5 py-4 text-[13px] font-bold tracking-[0.01em]"
                    >
                      Sounds like
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE8F0]">
                  {TONE_AT_A_GLANCE.map((row, idx) => (
                    <tr
                      key={row.id}
                      className={`transition-colors duration-150 ${
                        idx % 2 === 1 ? "bg-[#EAF6FD]/75" : "bg-white"
                      } hover:bg-[#D9F1F8]/55`}
                    >
                      <td className="px-5 py-4 align-top text-[14.5px] font-semibold text-[#0A3E6D]">
                        {row.audience}
                      </td>
                      <td className="px-5 py-4 align-top text-[14px] leading-relaxed text-[#2A2728]">
                        {row.formality}
                      </td>
                      <td className="px-5 py-4 align-top text-[14px] leading-relaxed text-[#2A2728]">
                        <span>{row.techDepth}</span>
                        <TechDepthBars level={row.techLevel} />
                      </td>
                      <td className="px-5 py-4 align-top text-[14px] leading-relaxed text-[#2A2728]">
                        {row.register}
                      </td>
                      <td className="px-5 py-4 align-top text-[14px] leading-relaxed text-[#2A2728]">
                        {row.soundsLike}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

            {/* Mobile Stacked Calibration List */}
            <div className="md:hidden rounded-[12px] overflow-hidden border border-[#D6DCE2] divide-y divide-[#DCE8F0]">
              {TONE_AT_A_GLANCE.map((row, idx) => (
                <div
                  key={row.id}
                  className={`p-5 flex flex-col gap-3.5 ${
                    idx % 2 === 1 ? "bg-[#EAF6FD]/75" : "bg-white"
                  }`}
                >
                  <h3 className="text-[16px] font-bold text-[#0A3E6D] tracking-[-0.01em]">
                    {row.audience}
                  </h3>

                  <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
                    <div>
                      <dt className="text-[11.5px] font-semibold text-[#587185]">
                        Formality
                      </dt>
                      <dd className="text-[14px] text-[#2A2728] mt-0.5">
                        {row.formality}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11.5px] font-semibold text-[#587185]">
                        Tech depth
                      </dt>
                      <dd className="text-[14px] text-[#2A2728] mt-0.5">
                        <span>{row.techDepth}</span>
                        <TechDepthBars level={row.techLevel} />
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-[11.5px] font-semibold text-[#587185]">
                        Register
                      </dt>
                      <dd className="text-[14px] text-[#2A2728] mt-0.5">
                        {row.register}
                      </dd>
                    </div>
                    <div className="col-span-2 pt-2.5 border-t border-[#DCE8F0]">
                      <dt className="text-[11.5px] font-semibold text-[#587185]">
                        Sounds like
                      </dt>
                      <dd className="text-[14.5px] font-medium text-[#2A2728] mt-0.5 leading-relaxed">
                        {row.soundsLike}
                      </dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </MotionConfig>
  );
}
