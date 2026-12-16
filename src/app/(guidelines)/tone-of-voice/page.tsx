import React from "react";
import type { Metadata } from "next";
import ToneOfVoiceShowcase from "@/features/brand-guidelines/components/ToneOfVoiceShowcase";

export const metadata: Metadata = {
  title: "Brand Voice | CarbonEthics Brand Guidelines",
  description:
    "CarbonEthics Brand Voice: Expert and reachable, Concise and empathetic, and Mindful and positive.",
};

export default function ToneOfVoicePage() {
  return <ToneOfVoiceShowcase />;
}
