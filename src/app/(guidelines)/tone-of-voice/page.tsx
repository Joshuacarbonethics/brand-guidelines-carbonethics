import React from "react";
import type { Metadata } from "next";
import ToneOfVoiceShowcase from "@/features/brand-guidelines/components/ToneOfVoiceShowcase";

export const metadata: Metadata = {
  title: "Tone of Voice | CarbonEthics Brand Hub",
  description:
    "CarbonEthics Tone of Voice: Brand Personality, Tone per audience, and Tone at a glance.",
};

export default function ToneOfVoicePage() {
  return <ToneOfVoiceShowcase />;
}
