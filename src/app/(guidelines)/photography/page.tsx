import React from "react";
import type { Metadata } from "next";
import SectionPlaceholderPage from "@/features/brand-guidelines/components/SectionPlaceholderPage";

export const metadata: Metadata = {
  title: "Photography | CarbonEthics Brand Hub",
  description: "CarbonEthics Photography guidelines: visual direction, field documentation, and composition.",
};

export default function PhotographyPage() {
  return (
    <SectionPlaceholderPage
      title="Photography"
      subtitle="Art direction, framing, and authenticity standards for CarbonEthics field, community, and ecosystem photography."
      sections={[
        {
          id: "photography-direction",
          title: "Photography Direction & Standards",
          description:
            "Guidelines on natural lighting, authentic community representation, ecosystem storytelling, and image treatment.",
        },
      ]}
    />
  );
}
