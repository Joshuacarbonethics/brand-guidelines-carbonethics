"use client";

import React from "react";
import FormButtonsShowcase from "./FormButtonsShowcase";
import DesignSystemCardsShowcase from "./DesignSystemCardsShowcase";
import DesignSystemModalsShowcase from "./DesignSystemModalsShowcase";
import { SpacingShowcase, CornerRadiusShowcase } from "./SpacingRadiusVisualizer";

export default function UIElementsShowcase() {
  return (
    <div className="w-full flex flex-col pb-12">
      {/* Page Header (enlarged title, no sub-headline) */}
      <header className="mb-6 sm:mb-7">
        <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.028em] leading-[1.08] text-[#0A3E6D]">
          UI Elements
        </h1>
      </header>

      <div className="flex flex-col gap-16 sm:gap-20">
        <div id="buttons" className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-6">
          <FormButtonsShowcase />
        </div>

        <div id="cards" className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-6">
          <DesignSystemCardsShowcase />
        </div>

        <div id="modals" className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-6">
          <DesignSystemModalsShowcase />
        </div>

        <div id="spacing" className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-6">
          <SpacingShowcase />
        </div>

        <div id="corner-radius-scale" className="scroll-mt-24 border-t-2 border-[#0A3E6D] pt-6">
          <CornerRadiusShowcase />
        </div>
      </div>
    </div>
  );
}
