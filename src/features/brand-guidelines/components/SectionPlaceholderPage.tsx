import React from "react";

export interface SectionBlock {
  id: string;
  title: string;
  description?: string;
}

interface SectionPlaceholderPageProps {
  title?: string;
  subtitle?: string;
  sections?: SectionBlock[];
}

export default function SectionPlaceholderPage({}: SectionPlaceholderPageProps) {
  return (
    <p className="text-[15px] text-[#403B3C]">Content Kosong</p>
  );
}
