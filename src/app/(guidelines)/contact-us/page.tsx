import type { Metadata } from "next";
import ContactUsShowcase from "@/features/brand-guidelines/components/ContactUsShowcase";

export const metadata: Metadata = {
  title: "Contact Us | CarbonEthics Brand Guidelines",
  description:
    "Contact CarbonEthics for guidance, consultation, quality review, and approval before using brand assets.",
};

export default function ContactUsPage() {
  return <ContactUsShowcase />;
}
