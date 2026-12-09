import React from "react";
import type { Metadata } from "next";
import KeyNarrativesShowcase from "@/features/brand-guidelines/components/KeyNarrativesShowcase";

export const metadata: Metadata = {
  title: "Key Narratives | CarbonEthics Brand Hub",
  description:
    "CarbonEthics Key Narratives: Vision, mission, tagline, Our story, and Message pillar.",
};

export default function KeyNarrativesPage() {
  return <KeyNarrativesShowcase />;
}
