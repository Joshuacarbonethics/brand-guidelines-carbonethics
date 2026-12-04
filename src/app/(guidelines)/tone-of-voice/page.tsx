import React from "react";
import type { Metadata } from "next";
import SectionPlaceholderPage from "@/features/brand-guidelines/components/SectionPlaceholderPage";

export const metadata: Metadata = {
  title: "Tone of Voice | CarbonEthics Brand Hub",
  description: "CarbonEthics Tone of Voice: Brand voice, Tone per audience, and Tone at a glance.",
};

export default function ToneOfVoicePage() {
  return (
    <SectionPlaceholderPage
      title="Tone of Voice"
      subtitle="How CarbonEthics communicates with clarity, credibility, and empathy across audiences."
      sections={[
        {
          id: "brand-voice",
          title: "Brand Voice",
          description:
            "Core personality traits and writing principles that keep CarbonEthics' voice consistent across every channel.",
        },
        {
          id: "tone-per-audience",
          title: "Tone per Audience",
          description:
            "Tailored communication guidance for corporate partners, policymakers, coastal communities, and general audiences.",
        },
        {
          id: "tone-at-a-glance",
          title: "Tone at a Glance",
          description:
            "Quick-reference do's and don'ts for tone modulation across reports, social media, and digital products.",
        },
      ]}
    />
  );
}
