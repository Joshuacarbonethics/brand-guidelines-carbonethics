import React from "react";
import type { Metadata } from "next";
import SectionPlaceholderPage from "@/features/brand-guidelines/components/SectionPlaceholderPage";

export const metadata: Metadata = {
  title: "Imageries | CarbonEthics Brand Guidelines",
  description: "CarbonEthics Imageries: visual direction, field photography, and curated photo assets.",
};

export default function ImageriesPage() {
  return (
    <SectionPlaceholderPage
      title="Imageries"
      subtitle=""
      sections={[]}
    />
  );
}
