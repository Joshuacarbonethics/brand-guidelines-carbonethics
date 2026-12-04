import React from "react";
import type { Metadata } from "next";
import SectionPlaceholderPage from "@/features/brand-guidelines/components/SectionPlaceholderPage";

export const metadata: Metadata = {
  title: "Key Narratives | CarbonEthics Brand Hub",
  description: "CarbonEthics Key Narratives: Vision, mission, tagline, Our story, and Master + Message pillar.",
};

export default function KeyNarrativesPage() {
  return (
    <SectionPlaceholderPage
      title="Key Narratives"
      subtitle="Foundational narratives, strategic pillars, and storytelling frameworks for CarbonEthics."
      sections={[
        {
          id: "vision-mission-tagline",
          title: "Vision, Mission, Tagline",
          description:
            "Official vision, mission statements, and brand tagline anchoring all external and internal communications.",
        },
        {
          id: "our-story",
          title: "Our Story",
          description:
            "The origin, evolution, and impact narrative of CarbonEthics' nature-based climate action.",
        },
        {
          id: "message-pillar",
          title: "Master + Message Pillar",
          description:
            "Core messaging pillars and supporting proof points for campaigns, decks, and stakeholder outreach.",
        },
      ]}
    />
  );
}
