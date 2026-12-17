import React from "react";
import type { Metadata } from "next";
import ImageriesShowcase from "@/features/brand-guidelines/components/ImageriesShowcase";

export const metadata: Metadata = {
  title: "Imageries | CarbonEthics Brand Guidelines",
  description: "CarbonEthics Imageries: visual direction, field photography, and curated CarbonEthics Image Assets.",
};

export default function ImageriesPage() {
  return <ImageriesShowcase />;
}
