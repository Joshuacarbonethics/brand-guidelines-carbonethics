"use client";

import React from "react";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { ArrowButton } from "@/features/shared/components/ArrowButton";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const CURATED_PHOTOS_URL =
  "https://drive.google.com/drive/folders/19a1uGHN8N3zUf3LkFTdBBxV9rLYoOc9S";

const ICONOGRAPHY_URL =
  "https://drive.google.com/drive/folders/1Ua_F49iJzYtDSKla8Y-tX8wje3G3049X";

export default function ImageriesShowcase() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full flex flex-col pb-10">
        {/* Page Header (enlarged title, no sub-headline, no icon) */}
        <header className="mb-6 sm:mb-7">
          <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.028em] leading-[1.08] text-[#0A3E6D]">
            Imageries
          </h1>
        </header>

        {/* Hero Image Section (unobstructed collage photo, editorial copy below) */}
        <section
          id="imageries-hero"
          className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-6 flex flex-col gap-6 sm:gap-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="relative w-full aspect-[1920/895] rounded-[12px] overflow-hidden border border-[#D6DCE2] bg-[#EAF6FD] group"
          >
            <Image
              src="/images/guidelines/imageries-hero.webp"
              alt="CarbonEthics field imagery collage showing coastal communities, mangrove restoration, and monitoring teams across Indonesia"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 1080px"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              priority
            />
          </motion.div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 lg:gap-10 pt-1">
            <div className="flex-1 flex flex-col gap-2.5">
              <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-tight">
                CarbonEthics Image Assets
              </h2>
              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.74] text-[#2A2728]">
                Our imagery documents real people, restored ecosystems, and everyday climate action across Indonesia—from coastal mangrove nurseries and field monitoring to community livelihoods and biodiversity restoration. Access our curated library of approved photographs in CarbonEthics Image Assets for presentations, reports, and digital publications.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-2.5 w-full md:w-auto">
              <ArrowButton
                variant="navy"
                href={CURATED_PHOTOS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="!rounded-[16px] h-[44px] !text-[14px] whitespace-nowrap md:w-full"
              >
                <span>Curated Photos</span>
              </ArrowButton>

              <ArrowButton
                variant="secondary"
                href={ICONOGRAPHY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="!rounded-[16px] h-[44px] !text-[14px] !border-[#0A3E6D] whitespace-nowrap md:w-full"
              >
                <span>Iconography</span>
              </ArrowButton>
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
