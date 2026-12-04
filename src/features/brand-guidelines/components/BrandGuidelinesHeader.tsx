"use client";

import React from "react";
import Image from "next/image";

export default function BrandGuidelinesHeader() {
  return (
    <div className="w-full bg-[#0A3E6D] text-white py-5 sm:py-6 lg:py-7 px-5 sm:px-7 lg:px-8 rounded-[16px] mb-5 sm:mb-6 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]">
      <div className="w-full flex flex-row items-center justify-between gap-4 sm:gap-6 lg:gap-8">
        <div className="flex-1 flex flex-col gap-1.5 sm:gap-2 min-w-0">
          <h1 className="font-medium tracking-tight text-white text-[20px] sm:text-[25px] md:text-[28px] xl:text-[32px] leading-tight">
            <span className="text-[#E6D29E]">CarbonEthics</span>{" "}
            <span>Brand Hub</span>
          </h1>
          <p className="type-body1-regular text-white/80 leading-relaxed max-w-2xl text-[12.5px] sm:text-[13.5px] lg:text-[14.5px]">
            Ready-to-use brand materials, visual assets, and official creative resources.
          </p>
        </div>

        <div className="shrink-0 flex items-center justify-end">
          <Image
            src="/logo/LogoWhite.png"
            alt="CarbonEthics Logo"
            width={160}
            height={160}
            className="h-auto object-contain w-12 sm:w-16 md:w-20 lg:w-24"
            style={{ height: "auto" }}
            priority
          />
        </div>
      </div>
    </div>
  );
}
