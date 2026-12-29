"use client";

import React from "react";
import Image from "next/image";
import {
  Eye,
  Target,
  Zap,
  FileText,
} from "lucide-react";

function SectionNumber({ num }: { num: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none select-none absolute top-2 right-4 sm:right-6 text-[48px] sm:text-[64px] font-bold leading-none tracking-tight text-[#0A3E6D]/[0.07] rotate-6"
    >
      {num}
    </span>
  );
}

export default function BrandArchitectureShowcase() {
  return (
    <section id="brand-architecture" className="scroll-mt-24 flex flex-col gap-7 sm:gap-8">
      {/* Page Title */}
      <header className="pb-2 border-b border-gray-200">
        <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] font-bold text-[#0A3E6D] tracking-[-0.028em] leading-[1.08]">
          Brand Architecture
        </h1>
      </header>

      {/* 1. Organization Ecosystem Explanation */}
      <div
        id="organization-ecosystem-explanation"
        className="scroll-mt-24 relative overflow-hidden bg-[#F8FAFC] border border-gray-200 rounded-[16px] p-5 sm:p-7"
      >
        <SectionNumber num="01" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          <div className="lg:col-span-4 flex flex-col gap-1">
            <h2 className="text-[20px] sm:text-[22px] font-bold text-[#0A3E6D] leading-snug">
              Organization Ecosystem Explanation
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-3.5 text-[#0A3E6D] text-[14.5px] sm:text-[15.5px] leading-relaxed">
            <p>
              Beyond its core services, CarbonEthics develops ecosystems that advance our mission through collaborations. While each initiatives may have its own purpose, audience, and identity, they all operate under the CarbonEthics master brand. Thus these offerings are presented as{" "}
              <strong className="font-semibold text-[#806D48] bg-[#FDF8E5] px-1.5 py-0.5 rounded">
                extensions of the CarbonEthics brand
              </strong>{" "}
              rather than independent brands, maintaining a clear and cohesive identity.
            </p>
            <p className="text-[14px] sm:text-[15px] text-gray-600 leading-relaxed">
              Instead of creating standalone logos, each initiative and digital product is identified through a typographic lockup alongside the CarbonEthics logo,{" "}
              <strong className="font-semibold text-[#0A3E6D]">
                preserving the strength and recognition of the master brand
              </strong>{" "}
              while providing enough distinction for individual offerings. This approach strengthens brand equity, reduces visual fragmentation, and provides a flexible system that can scale with future growth.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Vertical & Horizontal Logo */}
      <div
        id="vertical-horizontal-logo"
        className="scroll-mt-24 relative overflow-hidden bg-[#FDFDFD] border border-gray-200 rounded-[16px] flex flex-col"
      >
        <SectionNumber num="02" />
        <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          <div className="lg:col-span-4 flex flex-col gap-1">
            <h2 className="text-[20px] sm:text-[22px] font-bold text-[#0A3E6D] leading-snug">
              Vertical &amp; Horizontal Logo
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-3.5 text-[#0A3E6D] text-[14.5px] sm:text-[15.5px] leading-relaxed">
            <p>
              The Organizational Ecosystem represents the part of the brand architecture that is perceived to directly owned and led by CarbonEthics, covering the Legal Entity and Initiatives. While individual initiatives may develop their own names, they remain closely anchored to the CarbonEthics master brand.
            </p>
            <p className="text-[14px] sm:text-[15px] text-gray-600 leading-relaxed">
              The visual hierarchy therefore emphasizes CarbonEthics as the primary identity, reinforcing consistency, recognition, and a clear sense of organizational ownership.
            </p>
          </div>
        </div>

        {/* Seamless 50/50 White & Navy Split Background Image Area */}
        <div className="w-full bg-[linear-gradient(to_right,#FFFFFF_50%,#0A3E6D_50%)] flex items-center justify-center">
          <Image
            src="/images/guidelines/brand-architecture-vertical-horizontal.png"
            alt="CarbonEthics Vertical and Horizontal Organization Ecosystem Logos"
            width={1920}
            height={1080}
            className="w-full max-h-[300px] sm:max-h-[360px] lg:max-h-[420px] h-auto object-contain block"
          />
        </div>
      </div>

      {/* 3. Logo Grid */}
      <div
        id="logo-grid"
        className="scroll-mt-24 relative overflow-hidden bg-[#FDFDFD] border border-gray-200 rounded-[16px] p-5 sm:p-7 flex flex-col gap-6"
      >
        <SectionNumber num="03" />
        <div className="flex flex-col gap-1">
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#0A3E6D] leading-snug">
            Logo Grid
          </h2>
        </div>

        {/* Highlighted Grid Diagram */}
        <div className="w-full flex items-center justify-center">
          <Image
            src="/images/guidelines/brand-architecture-logo-grid.png"
            alt="CarbonEthics Logo Grid - Vertical, Horizontal, and Stacked Lockup Construction"
            width={1920}
            height={740}
            className="w-full max-h-[260px] sm:max-h-[320px] lg:max-h-[360px] h-auto object-contain"
          />
        </div>

        {/* 3 Distinct Rule Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 3.1 Vertical Lockup */}
          <div className="bg-[#F8FAFC] border border-gray-200 rounded-[12px] p-4 flex flex-col gap-2.5">
            <h3 className="text-[15.5px] font-bold text-[#0A3E6D] pb-2 border-b border-gray-200">
              Vertical Lockup
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                "The divider line matches the width of the CarbonEthics logotype.",
                'The divider line uses the same stroke weight as the "Organization Ecosystem" logotype.',
                'The maximum width of the project name extends one "C" width beyond the CarbonEthics logotype on each side.',
                "The Organization Ecosystem name uses a letter spacing value of 50.",
                "The Organization Ecosystem name must always be presented in Title Case.",
              ].map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2 text-[13px] text-[#2A2728] leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0A3E6D] mt-1.5 shrink-0" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3.2 Horizontal Lockup */}
          <div className="bg-[#F8FAFC] border border-gray-200 rounded-[12px] p-4 flex flex-col gap-2.5">
            <h3 className="text-[15.5px] font-bold text-[#0A3E6D] pb-2 border-b border-gray-200">
              Horizontal Lockup
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                'The divider line matches the width of the "E" in the CarbonEthics logotype.',
                "The divider line uses the same stroke weight as the Organization Ecosystem name.",
                "The maximum width of the Organization Ecosystem name must not exceed the width of the CarbonEthics logo.",
                "The Organization Ecosystem name uses a letter spacing value of 50.",
                "The Organization Ecosystem name must always be presented in Title Case.",
              ].map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2 text-[13px] text-[#2A2728] leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0A3E6D] mt-1.5 shrink-0" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3.3 Stacked Lockup */}
          <div className="bg-[#F8FAFC] border border-gray-200 rounded-[12px] p-4 flex flex-col gap-2.5">
            <h3 className="text-[15.5px] font-bold text-[#0A3E6D] pb-2 border-b border-gray-200">
              Stacked Lockup
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                "The divider line matches the height of the Organization Ecosystem name.",
                "The divider line uses the same stroke weight as the Organization Ecosystem name.",
                "The leading between the two lines of the Organization Ecosystem name is ½ of the CarbonEthics logotype height.",
                "The Organization Ecosystem name uses a letter spacing value of 50.",
                "The Organization Ecosystem name must always be presented in Title Case.",
              ].map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2 text-[13px] text-[#2A2728] leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0A3E6D] mt-1.5 shrink-0" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 4. Initiative Project: Carbon Policy Lab */}
      <div
        id="initiative-project"
        className="scroll-mt-24 relative overflow-hidden bg-[#FDFDFD] border border-gray-200 rounded-[16px] px-5 sm:px-7 pt-5 sm:pt-7 pb-0 flex flex-col gap-5"
      >
        <SectionNumber num="04" />
        <div className="flex flex-col gap-1">
          <span className="text-[13px] italic text-[#0A3E6D] font-medium">
            Initiative Project
          </span>
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#0A3E6D] leading-snug">
            Carbon Policy Lab
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          {/* Highlighted Mockup Panel anchored to bottom border */}
          <div className="lg:col-span-5 flex items-end justify-center">
            <Image
              src="/images/guidelines/brand-architecture-falcon-book.png"
              alt="CarbonEthics Carbon Policy Lab publication preview"
              width={1023}
              height={538}
              className="w-full max-w-[380px] max-h-[240px] h-auto object-contain object-bottom block drop-shadow-sm"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-3.5 text-[#0A3E6D] text-[14.5px] sm:text-[15.5px] leading-relaxed pb-5 sm:pb-7">
            <p>
              Carbon Policy and Legal is a research and advisory unit that helps various stakeholders address climate-related issues and promote sustainability policy and regulations.
            </p>
            <p className="text-[14px] sm:text-[15px] text-gray-600 leading-relaxed">
              Whether you are a business, a policymaker, or an advocate, we can assist you through our consultancy services, legal compliance enhancement, and policy development and advocacy expertise in carbon and climate change policy development and regulatory studies.
            </p>
          </div>
        </div>
      </div>

      {/* 5. Digital Product: Falcon */}
      <div
        id="digital-product-falcon"
        className="scroll-mt-24 relative overflow-hidden bg-white border border-gray-200 rounded-[16px] p-5 sm:p-7 flex flex-col gap-6"
      >
        <SectionNumber num="05" />
        <div className="flex flex-col gap-1">
          <span className="text-[13px] italic text-[#0A3E6D] font-medium">
            Digital Product
          </span>
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#0A3E6D] leading-snug">
            Falcon
          </h2>
        </div>

        {/* Highlighted Falcon Mockup Showcase (top ~65% visible) */}
        <div className="w-full flex items-center justify-center">
          <div className="w-full max-w-[760px] overflow-hidden aspect-[1941/957]">
            <Image
              src="/images/guidelines/brand-architecture-falcon-dashboard.png"
              alt="CarbonEthics Falcon DMRV Hotspot Monitoring Map Dashboard"
              width={1941}
              height={1472}
              className="w-full h-auto block"
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-[#0A3E6D] text-[14.5px] sm:text-[15.5px] leading-relaxed">
            A falcon is known for its exceptional vision, precision, and ability to observe vast landscapes from above. The name FALCON reflects the capabilities at the core of CarbonEthics’ DMRV: sharp vision to detect environmental changes, precision to generate reliable measurements, and an aerial perspective that connects site-level data with landscape-scale insights.
          </p>

          <p className="text-[14px] font-semibold text-[#2A2728]">
            Falcon is built around four core capabilities:
          </p>

          {/* 4 Core Capabilities */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="bg-[#F8FAFC] border border-gray-200 rounded-[12px] p-4 flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-[#E9F6FE] text-[#0A3E6D] flex items-center justify-center shrink-0">
                  <Eye className="w-3.5 h-3.5 stroke-[2.2]" />
                </span>
                <h4 className="text-[15px] font-bold text-[#0A3E6D]">
                  Sharp vision
                </h4>
              </div>
              <p className="text-[13.5px] text-gray-600 leading-relaxed pl-8">
                Detecting and documenting changes across every part of the landscape with high-resolution aerial data.
              </p>
            </div>

            <div className="bg-[#F8FAFC] border border-gray-200 rounded-[12px] p-4 flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-[#E9F6FE] text-[#0A3E6D] flex items-center justify-center shrink-0">
                  <Target className="w-3.5 h-3.5 stroke-[2.2]" />
                </span>
                <h4 className="text-[15px] font-bold text-[#0A3E6D]">
                  Precision
                </h4>
              </div>
              <p className="text-[13.5px] text-gray-600 leading-relaxed pl-8">
                Generating consistent, measurable evidence to strengthen the accuracy and credibility of project monitoring.
              </p>
            </div>

            <div className="bg-[#F8FAFC] border border-gray-200 rounded-[12px] p-4 flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-[#E9F6FE] text-[#0A3E6D] flex items-center justify-center shrink-0">
                  <Zap className="w-3.5 h-3.5 stroke-[2.2]" />
                </span>
                <h4 className="text-[15px] font-bold text-[#0A3E6D]">
                  Speed
                </h4>
              </div>
              <p className="text-[13.5px] text-gray-600 leading-relaxed pl-8">
                Making monitoring more frequent and responsive, so project performance can be tracked closer to real time.
              </p>
            </div>

            <div className="bg-[#F8FAFC] border border-gray-200 rounded-[12px] p-4 flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-[#E9F6FE] text-[#0A3E6D] flex items-center justify-center shrink-0">
                  <FileText className="w-3.5 h-3.5 stroke-[2.2]" />
                </span>
                <h4 className="text-[15px] font-bold text-[#0A3E6D]">
                  Clarity
                </h4>
              </div>
              <p className="text-[13.5px] text-gray-600 leading-relaxed pl-8">
                Turning spatial and environmental data into clear evidence for reporting, verification, and decision-making.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 6. Digital Product: Digital Monitoring Dashboard */}
      <div
        id="digital-monitoring-dashboard"
        className="scroll-mt-24 relative overflow-hidden bg-white border border-gray-200 rounded-[16px] p-5 sm:p-7 flex flex-col gap-6"
      >
        <SectionNumber num="06" />
        <div className="flex flex-col gap-1">
          <span className="text-[13px] italic text-[#0A3E6D] font-medium">
            Digital Product
          </span>
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#0A3E6D] leading-snug">
            Digital Monitoring Dashboard
          </h2>
        </div>

        {/* Highlighted Digital Monitoring Dashboard Mockup Showcase (top ~65% visible) */}
        <div className="w-full flex items-center justify-center">
          <div className="w-full max-w-[760px] overflow-hidden aspect-[1941/957]">
            <Image
              src="/images/guidelines/brand-architecture-digimon-dashboard.png"
              alt="CarbonEthics Digital Monitoring Dashboard Project Overview preview"
              width={1941}
              height={1472}
              className="w-full h-auto block"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3.5 text-[#0A3E6D] text-[14.5px] sm:text-[15.5px] leading-relaxed">
          <p>
            The Digital Monitoring Dashboard provides a live view of planting and monitoring data from CarbonEthics’ CSR sites. It bridges field data collected from planting activities with clients, allowing them to follow project progress, access up-to-date information, and download relevant reports.
          </p>
          <p className="text-[14px] sm:text-[15px] text-gray-600 leading-relaxed">
            The dashboard translates field-level data into a clear and accessible digital experience that strengthens transparency and engagement with CSR partners.
          </p>
        </div>
      </div>

      {/* 7. Digital Product: Petani App */}
      <div
        id="petani-app"
        className="scroll-mt-24 relative overflow-hidden bg-[#FDFDFD] border border-gray-200 rounded-[16px] p-5 sm:p-7 flex flex-col gap-5"
      >
        <SectionNumber num="07" />
        <div className="flex flex-col gap-1">
          <span className="text-[13px] italic text-[#0A3E6D] font-medium">
            Digital Product
          </span>
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#0A3E6D] leading-snug">
            Petani App
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Highlighted Phone Mockup Panel */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <Image
              src="/images/guidelines/brand-architecture-petani-app.png"
              alt="CarbonEthics Petani App mobile UI mockup"
              width={826}
              height={1024}
              className="w-auto max-w-[200px] sm:max-w-[220px] max-h-[260px] h-auto object-contain drop-shadow-sm"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-3.5 text-[#0A3E6D] text-[14.5px] sm:text-[15.5px] leading-relaxed">
            <p>
              The Petani App supports CarbonEthics’ CSR mangrove farmers in collecting and submitting field data from planting sites. The information gathered through the app is processed by the CarbonEthics team and subsequently integrated into the Digital Monitoring Dashboard.
            </p>
            <p className="text-[14px] sm:text-[15px] text-gray-600 leading-relaxed">
              By connecting farmers, field activities, and clients through a shared data flow, the app helps create a more efficient and traceable monitoring process.
            </p>
          </div>
        </div>
      </div>

      {/* 8. Initiative Project: Rumah Karbon Biru (RKB) */}
      <div
        id="rkb"
        className="scroll-mt-24 relative overflow-hidden bg-[#FDFDFD] border border-gray-200 rounded-[16px] p-5 sm:p-7 flex flex-col gap-4"
      >
        <SectionNumber num="08" />
        <div className="flex flex-col gap-1">
          <span className="text-[13px] italic text-[#0A3E6D] font-medium">
            Initiative Project
          </span>
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#0A3E6D] leading-snug">
            Rumah Karbon Biru (RKB)
          </h2>
        </div>

        <div className="flex flex-col gap-3.5 text-[#0A3E6D] text-[14.5px] sm:text-[15.5px] leading-relaxed">
          <p>
            Rumah Karbon Biru (RKB) is CarbonEthics’ integrated coastal community hub and operational platform designed to strengthen local climate resilience. It brings together ecosystem restoration programs such as mangrove conservation, waste management, environmental education, and community livelihood initiatives under one accountable framework.
          </p>
          <p className="text-[14px] sm:text-[15px] text-gray-600 leading-relaxed">
            Operating as an extension of the CarbonEthics master brand, RKB connects field-level community stewardship with long-term environmental and socio-economic value.
          </p>
        </div>
      </div>
    </section>
  );
}
