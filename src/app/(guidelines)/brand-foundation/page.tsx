import React from "react";
import type { Metadata } from "next";
import BrandFoundationShowcase from "@/features/brand-guidelines/components/BrandFoundationShowcase";

export const metadata: Metadata = {
  title: "Brand Foundation | CarbonEthics Brand Hub",
  description:
    "CarbonEthics Brand Foundation: About CarbonEthics, Boiler Plate, and Glossary.",
};

export default function BrandFoundationPage() {
  return <BrandFoundationShowcase />;
}
