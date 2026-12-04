import React from "react";
import type { Metadata } from "next";
import SectionPlaceholderPage from "@/features/brand-guidelines/components/SectionPlaceholderPage";

export const metadata: Metadata = {
  title: "Brand Foundation | CarbonEthics Brand Hub",
  description: "CarbonEthics Brand Foundation: CarbonEthics is, Boiler plate table, and Glossary.",
};

export default function BrandFoundationPage() {
  return (
    <SectionPlaceholderPage
      title="Brand Foundation"
      subtitle="Core organizational identity, standardized boilerplate descriptions, and key terminology."
      sections={[
        {
          id: "carbonethics-is",
          title: "CarbonEthics is",
          description:
            "Core positioning statement and defining characteristics of CarbonEthics as a nature-based climate solutions organization.",
        },
        {
          id: "boiler-plate",
          title: "Boiler Plate Table",
          description:
            "Standardized short, medium, and long organizational descriptions for press releases, proposals, and partner communications.",
        },
        {
          id: "glossary",
          title: "Glossary",
          description:
            "Approved definitions and usage notes for climate, blue carbon, peatland, and DMRV terminology.",
        },
      ]}
    />
  );
}
