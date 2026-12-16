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

export default function ToneOfVoiceShowcase() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full flex flex-col pb-10">
        {/* Page Header (enlarged title, no sub-headline, no redundant section title) */}
        <header className="mb-6 sm:mb-7">
          <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.028em] leading-[1.08] text-[#2A2728]">
            Brand Voice
          </h1>
        </header>

        <section
          id="brand-voice"
          className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-6 flex flex-col gap-6 sm:gap-7"
        >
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
                alt="CarbonEthics Brand Voice paired qualities: Expert & Reachable, Concise & Empathetic, Mindful & Positive"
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
                  <h2 className="text-[17px] sm:text-[18px] font-bold text-[#0A3E6D] tracking-[-0.01em] leading-snug">
                    {quality.title}
                  </h2>
                  <p className="text-[14.5px] sm:text-[15px] leading-[1.72] text-[#2A2728]">
                    {quality.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
