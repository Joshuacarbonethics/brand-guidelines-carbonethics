import React from "react";
import type { Metadata } from "next";
import KeyNarrativesShowcase from "@/features/brand-guidelines/components/KeyNarrativesShowcase";

export const metadata: Metadata = {
  title: "Key Narratives | CarbonEthics Brand Guidelines",
  description:
    "CarbonEthics Key Narratives: Vision, mission, tagline, Founders, and Message pillar.",
};

export default function KeyNarrativesPage() {
  return <KeyNarrativesShowcase />;
}
