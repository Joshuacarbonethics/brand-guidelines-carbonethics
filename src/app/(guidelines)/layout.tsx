import BrandGuidelinesFooter from "@/features/brand-guidelines/components/BrandGuidelinesFooter";
import BrandGuidelinesSidebar from "@/features/brand-guidelines/components/BrandGuidelinesSidebar";
import { SidebarProvider } from "@/features/brand-guidelines/context/SidebarContext";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CarbonEthics Design Style Guide",
  description:
    "Interactive brand guidelines and living design system documentation for CarbonEthics: typography hierarchy, color tokens, spacing scale, interactive form controls, and card archetypes.",
  openGraph: {
    title: "CarbonEthics Design Style Guide",
    description:
      "Interactive living design system documentation encoding CarbonEthics' visual identity, token architecture, and UI component patterns.",
    url: "https://www.carbonethics.org",
  },
};

export default function BrandGuidelinesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="w-full bg-[#FFFFFF] min-h-screen text-[#2A2728] lg:pl-[260px] xl:pl-[276px]">
        <BrandGuidelinesSidebar />
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pt-4 lg:pt-10 pb-10 lg:pb-10">
          <main className="w-full min-w-0 pt-2 lg:pt-0">
            {children}
          </main>
          <BrandGuidelinesFooter />
        </div>
      </div>
    </SidebarProvider>
  );
}
