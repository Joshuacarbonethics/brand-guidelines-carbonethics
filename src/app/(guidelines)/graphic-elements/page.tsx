import React from "react";
import type { Metadata } from "next";
import SectionPlaceholderPage from "@/features/brand-guidelines/components/SectionPlaceholderPage";

export const metadata: Metadata = {
  title: "Graphic Guide Elements | CarbonEthics Brand Hub",
  description: "CarbonEthics Graphic Guide Elements: shapes, leaf motifs, patterns, and visual accents.",
};

export default function GraphicElementsPage() {
  return (
    <SectionPlaceholderPage
      title="Graphic Guide Elements"
      subtitle="Signature shapes, asymmetrical leaf radii, patterns, and graphic accents that unify CarbonEthics visuals."
      sections={[
        {
          id: "graphic-elements-system",
          title: "Graphic Elements System",
          description:
            "Usage rules for signature leaf-corner framing, supporting graphic motifs, and layout accents across print and digital.",
        },
      ]}
    />
  );
}
