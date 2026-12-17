"use client";

import React from "react";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { ArrowButton } from "@/features/shared/components/ArrowButton";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const CURATED_PHOTOS_URL =
  "https://drive.google.com/drive/folders/19a1uGHN8N3zUf3LkFTdBBxV9rLYoOc9S";

export default function ImageriesShowcase() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full flex flex-col pb-10">
        {/* Page Header (enlarged title, no sub-headline, no icon) */}
        <header className="mb-6 sm:mb-7">
          <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.028em] leading-[1.08] text-[#2A2728]">
            Imageries
          </h1>
        </header>

        {/* Hero Section with imageries.png Background */}
        <section
          id="imageries-hero"
          className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="relative w-full min-h-[380px] sm:min-h-[430px] lg:min-h-[490px] rounded-[14px] overflow-hidden border border-[#D6DCE2] bg-[#0A3E6D] pt-36 sm:pt-20 p-4 sm:p-7 lg:p-8 flex items-end"
          >
            <Image
              src="/images/guidelines/imageries-hero.webp"
              alt="CarbonEthics field imagery collage showing coastal communities, mangrove restoration, and monitoring teams across Indonesia"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 1080px"
              className="object-cover object-[72%_25%] sm:object-center"
              priority
            />

            {/* Subtle Navy atmospheric veil for unified foreground contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#0A3E6D]/20"
            />

            {/* Editorial Foreground Panel */}
            <div className="relative z-10 w-full max-w-[540px] bg-[#FDFDFD] border border-[#E0E0E0] rounded-[12px] p-5 sm:p-7 flex flex-col items-start gap-4 sm:gap-5">
              <div className="flex flex-col gap-2">
                <h2 className="text-[19px] sm:text-[22px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-snug">
                  CarbonEthics Image Assets
                </h2>
                <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#2A2728]">
                  Our imagery documents real people, restored ecosystems, and everyday climate action across Indonesia—from coastal mangrove nurseries and field monitoring to community livelihoods and biodiversity restoration. Access our curated library of approved photographs in CarbonEthics Image Assets for presentations, reports, and digital publications.
                </p>
              </div>

              <ArrowButton
                variant="navy"
                href={CURATED_PHOTOS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="!rounded-[16px] h-[44px] !text-[14px] whitespace-nowrap"
              >
                <span>Curated Photos</span>
              </ArrowButton>
            </div>
          </motion.div>
        </section>
      </div>
    </MotionConfig>
  );
}
