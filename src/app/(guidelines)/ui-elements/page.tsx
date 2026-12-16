import React from "react";
import type { Metadata } from "next";
import UIElementsShowcase from "@/features/brand-guidelines/components/UIElementsShowcase";

export const metadata: Metadata = {
  title: "UI Elements | CarbonEthics Brand Guidelines",
  description:
    "CarbonEthics UI Elements: Buttons, Cards, Modals, and Spacing & Radius in a single continuous guide.",
};

export default function UIElementsPage() {
  return <UIElementsShowcase />;
}
