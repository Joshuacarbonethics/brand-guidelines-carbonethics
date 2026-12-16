"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import BrandContextExportModal from "./BrandContextExportModal";

interface SubNavItem {
  id: string;
  label: string;
  href: string;
}

interface NavItem {
  id: string;
  label: string;
  href: string;
  subItems?: SubNavItem[];
}

const NAV_ITEMS: NavItem[] = [
  { id: "introduction", label: "Introduction", href: "/" },
  {
    id: "brand-foundation",
    label: "Brand Foundation",
    href: "/brand-foundation",
    subItems: [
      { id: "about-carbonethics", label: "About CarbonEthics", href: "/brand-foundation#about-carbonethics" },
      { id: "boiler-plate", label: "Boiler Plate", href: "/brand-foundation#boiler-plate" },
      { id: "glossary", label: "Glossary", href: "/brand-foundation#glossary" },
    ],
  },
  { id: "brand-voice", label: "Brand Voice", href: "/tone-of-voice" },
  {
    id: "key-narratives",
    label: "Key Narratives",
    href: "/key-narratives",
    subItems: [
      { id: "vision-mission-tagline", label: "Vision, mission, tagline", href: "/key-narratives#vision-mission-tagline" },
      { id: "founders", label: "Founders", href: "/key-narratives#founders" },
      { id: "message-pillar", label: "Message pillar", href: "/key-narratives#message-pillar" },
    ],
  },
  { id: "logo", label: "Logo", href: "/logo" },
  { id: "color", label: "Color", href: "/colors" },
  { id: "typography", label: "Typography", href: "/typography" },
  { id: "imageries", label: "Imageries", href: "/imageries" },
  {
    id: "brand-architecture",
    label: "Brand Architecture",
    href: "/brand-architecture",
    subItems: [
      { id: "organization-ecosystem-explanation", label: "Ecosystem Explanation", href: "/brand-architecture#organization-ecosystem-explanation" },
      { id: "vertical-horizontal-logo", label: "Vertical & Horizontal Logo", href: "/brand-architecture#vertical-horizontal-logo" },
      { id: "logo-grid", label: "Logo Grid", href: "/brand-architecture#logo-grid" },
      { id: "initiative-project", label: "Carbon Policy Lab", href: "/brand-architecture#initiative-project" },
      { id: "digital-product-falcon", label: "Falcon", href: "/brand-architecture#digital-product-falcon" },
      { id: "digital-monitoring-dashboard", label: "Digital Monitoring Dashboard", href: "/brand-architecture#digital-monitoring-dashboard" },
      { id: "internal-dashboard", label: "Internal Dashboard", href: "/brand-architecture#internal-dashboard" },
      { id: "petani-app", label: "Petani App", href: "/brand-architecture#petani-app" },
    ],
  },
  {
    id: "ui-elements",
    label: "UI Elements",
    href: "/ui-elements",
    subItems: [
      { id: "buttons", label: "Buttons", href: "/ui-elements#buttons" },
      { id: "cards", label: "Cards", href: "/ui-elements#cards" },
      { id: "modals", label: "Modals", href: "/ui-elements#modals" },
      { id: "spacing-radius", label: "Spacing & Radius", href: "/ui-elements#spacing-radius" },
    ],
  },
];

const ALL_SIDEBAR_ROUTES = Array.from(
  new Set(
    NAV_ITEMS.flatMap((item) => [
      item.href.split("#")[0],
      ...(item.subItems?.map((sub) => sub.href.split("#")[0]) ?? []),
    ])
  )
);

function getActiveSection(targetPath: string): { main: string; sub: string | null } {
  const [basePath, hash] = targetPath.split("#");
  if (
    basePath.includes("/ui-elements") ||
    basePath.includes("/buttons") ||
    basePath.includes("/cards") ||
    basePath.includes("/modals") ||
    basePath.includes("/spacing-radius")
  ) {
    return { main: "ui-elements", sub: hash || null };
  }
  if (basePath.includes("/brand-foundation")) return { main: "brand-foundation", sub: hash || null };
  if (basePath.includes("/tone-of-voice")) return { main: "brand-voice", sub: null };
  if (basePath.includes("/key-narratives")) return { main: "key-narratives", sub: hash || null };
  if (basePath.includes("/imageries") || basePath.includes("/photography")) {
    return { main: "imageries", sub: null };
  }
  if (basePath.includes("/brand-architecture")) return { main: "brand-architecture", sub: hash || null };
  if (basePath.includes("/typography")) return { main: "typography", sub: null };
  if (basePath.includes("/colors")) return { main: "color", sub: null };
  if (basePath.includes("/logo")) return { main: "logo", sub: null };
  return { main: "introduction", sub: null };
}

export default function BrandGuidelinesSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [navState, setNavState] = useState<{
    fromPath: string;
    pendingPath: string | null;
  }>({
    fromPath: pathname,
    pendingPath: null,
  });

  const isSameRoute = navState.fromPath === pathname;
  const effectivePath = isSameRoute && navState.pendingPath ? navState.pendingPath : pathname;
  const { main: activeMain, sub: activeSub } = getActiveSection(effectivePath);

  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [exportModalOpen, setExportModalOpen] = useState<boolean>(false);
  const [manualToggle, setManualToggle] = useState<{ main: string; open: boolean } | null>(null);
  const sidebarRef = useRef<HTMLElement>(null);

  const activeItemHasSubItems = Boolean(NAV_ITEMS.find((i) => i.id === activeMain)?.subItems?.length);
  const expandedItem =
    manualToggle && manualToggle.main === activeMain
      ? manualToggle.open
        ? activeMain
        : null
      : activeItemHasSubItems
        ? activeMain
        : null;

  useEffect(() => {
    const prefetchAll = () => {
      ALL_SIDEBAR_ROUTES.forEach((route) => {
        router.prefetch(route);
      });
    };

    if (typeof window !== "undefined" && typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(prefetchAll);
      return () => window.cancelIdleCallback(idleId);
    }

    const timerId = globalThis.setTimeout(prefetchAll, 150);
    return () => globalThis.clearTimeout(timerId);
  }, [router]);

  const handleMainLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    setMobileMenuOpen(false);
    const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);

    if (hasSubItems && activeMain === item.id) {
      e.preventDefault();
      const currentlyOpen = expandedItem === item.id;
      setManualToggle({ main: item.id, open: !currentlyOpen });
      return;
    }

    setManualToggle(hasSubItems ? { main: item.id, open: true } : null);
    setNavState({
      fromPath: pathname,
      pendingPath: item.href,
    });
  };

  const handleSubLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    parentId: string,
    sub: SubNavItem
  ) => {
    setMobileMenuOpen(false);
    setManualToggle({ main: parentId, open: true });
    setNavState({
      fromPath: pathname,
      pendingPath: sub.href,
    });

    if (sub.href.includes("#")) {
      const [basePath, hashId] = sub.href.split("#");
      if (pathname === basePath || activeMain === parentId) {
        const el = document.getElementById(hashId);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth" });
          window.history.replaceState(null, "", sub.href);
        }
      }
    }
  };

  const renderNavItems = (variant: "mobile" | "desktop") =>
    NAV_ITEMS.map((item) => {
      const isActive = activeMain === item.id;
      const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);
      const isOpen = hasSubItems && expandedItem === item.id;

      const mainLinkClasses =
        variant === "desktop"
          ? `w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-[12px] text-left text-[13.5px] transition-colors cursor-pointer ${
              isActive
                ? "bg-white text-[#0A3E6D] font-semibold shadow-xs"
                : "text-white/90 hover:text-white hover:bg-[#587185] font-medium"
            }`
          : `flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-[12px] text-left text-[13.5px] transition-colors cursor-pointer ${
              isActive
                ? "bg-white text-[#0A3E6D] font-semibold"
                : "text-white/90 hover:text-white hover:bg-[#587185] font-medium"
            }`;

      return (
        <div key={item.id} className="flex flex-col">
          <Link
            href={item.href}
            prefetch={true}
            onClick={(e) => handleMainLinkClick(e, item)}
            aria-expanded={hasSubItems ? isOpen : undefined}
            className={mainLinkClasses}
          >
            <span className="truncate">{item.label}</span>
          </Link>

          {hasSubItems && variant === "desktop" && (
            <div
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-150 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100 visible"
                  : "grid-rows-[0fr] opacity-0 invisible pointer-events-none"
              }`}
            >
              <div className="overflow-hidden">
                <div className="flex flex-col gap-0.5 pl-3 ml-3 mt-1 mb-1 border-l border-white/20">
                  {item.subItems!.map((sub) => {
                    const isSubActive = activeSub === sub.id;
                    return (
                      <Link
                        key={sub.id}
                        href={sub.href}
                        prefetch={true}
                        tabIndex={isOpen ? undefined : -1}
                        onClick={(e) => handleSubLinkClick(e, item.id, sub)}
                        className={`w-full text-left px-3 py-1.5 rounded-[8px] text-[12.5px] transition-colors cursor-pointer truncate ${
                          isSubActive
                            ? "bg-[#587185] text-white font-semibold"
                            : "text-white/80 hover:text-white hover:bg-[#587185]"
                        }`}
                      >
                        {sub.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {hasSubItems && variant === "mobile" && isOpen && (
            <div className="flex flex-col gap-1 pl-3 ml-3 mt-1 mb-1 border-l border-white/20">
              {item.subItems!.map((sub) => {
                const isSubActive = activeSub === sub.id;
                return (
                  <Link
                    key={sub.id}
                    href={sub.href}
                    prefetch={true}
                    onClick={(e) => handleSubLinkClick(e, item.id, sub)}
                    className={`text-left px-3 py-1.5 rounded-[8px] text-[12.5px] transition-colors cursor-pointer truncate ${
                      isSubActive
                        ? "bg-[#587185] text-white font-semibold"
                        : "text-white/80 hover:text-white hover:bg-[#587185]"
                    }`}
                  >
                    {sub.label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      );
    });

  return (
    <>
      {/* Mobile Sticky Header Bar */}
      <div className="lg:hidden sticky top-0 z-30 w-full bg-[#0A3E6D] text-white border-b border-white/15 px-4 sm:px-6 md:px-8 py-3 flex items-center justify-between gap-3">
        <Link
          href="/"
          prefetch={true}
          onClick={() => {
            setMobileMenuOpen(false);
            setManualToggle(null);
            setNavState({ fromPath: pathname, pendingPath: "/" });
          }}
          className="shrink-0 flex items-center"
          aria-label="CarbonEthics Brand Guidelines Home"
        >
          <Image
            src="/logo/LogoWNameWhite-cropped.png"
            alt="CarbonEthics"
            width={2700}
            height={531}
            className="w-[140px] h-auto object-contain"
            priority
          />
        </Link>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="inline-flex items-center px-3.5 py-1.5 rounded-[10px] bg-white/10 hover:bg-[#587185] border border-white/20 text-xs font-semibold text-white transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-4 top-[56px] z-40 bg-[#0A3E6D] text-white rounded-[20px] border border-white/15 shadow-xl p-3.5 flex flex-col gap-1 max-h-[78vh] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {renderNavItems("mobile")}

            <div className="mt-2 pt-2.5 border-t border-white/15 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setExportModalOpen(true);
                }}
                className="w-full flex flex-col items-start gap-0.5 px-3.5 py-2.5 rounded-[12px] bg-white/10 hover:bg-[#587185] border border-white/15 text-left transition-colors cursor-pointer"
              >
                <span className="text-[13.5px] font-semibold text-white">
                  Export Brand Guidelines
                </span>
                <span className="text-[11.5px] font-mono text-white/75">
                  .md · .txt · Copy
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar: Left-Docked Navy Navigation */}
      <aside
        ref={sidebarRef}
        className="hidden lg:flex flex-col fixed left-0 top-0 z-30 w-[260px] xl:w-[276px] h-screen overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden bg-[#0A3E6D] text-white px-4 pt-8 pb-8 border-r border-white/10 shadow-lg"
      >
        <Link
          href="/"
          prefetch={true}
          onClick={() => {
            setManualToggle(null);
            setNavState({ fromPath: pathname, pendingPath: "/" });
          }}
          className="px-3.5 pb-6 mb-4 border-b border-white/15 flex items-center"
          aria-label="CarbonEthics Brand Guidelines Home"
        >
          <Image
            src="/logo/LogoWNameWhite-cropped.png"
            alt="CarbonEthics"
            width={2700}
            height={531}
            className="w-[178px] h-auto object-contain"
            priority
          />
        </Link>

        <nav className="flex flex-col gap-1.5 w-full mb-5" aria-label="Brand Guidelines Navigation">
          {renderNavItems("desktop")}
        </nav>

        <div className="mt-auto pt-4 border-t border-white/15 shrink-0">
          <button
            type="button"
            onClick={() => setExportModalOpen(true)}
            className="w-full flex flex-col items-start gap-0.5 px-3.5 py-2.5 rounded-[12px] bg-white/10 hover:bg-[#587185] border border-white/15 text-left transition-colors cursor-pointer"
          >
            <span className="text-[13.5px] font-semibold text-white">
              Export Brand Guidelines
            </span>
            <span className="text-[11.5px] font-mono text-white/75">
              .md · .txt · Copy
            </span>
          </button>
        </div>
      </aside>

      <BrandContextExportModal
        open={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
      />
    </>
  );
}
