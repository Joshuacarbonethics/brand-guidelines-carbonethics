"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import {
  Home,
  Compass,
  MessageSquareQuote,
  BookOpenText,
  Image as ImageIcon,
  Palette,
  Type,
  Camera,
  Shapes,
  Layers,
  LayoutGrid,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

interface SubNavItem {
  id: string;
  label: string;
  href: string;
}

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  subItems?: SubNavItem[];
}

const NAV_ITEMS: NavItem[] = [
  { id: "introduction", label: "Introduction", href: "/", icon: Home },
  {
    id: "brand-foundation",
    label: "Brand Foundation",
    href: "/brand-foundation",
    icon: Compass,
    subItems: [
      { id: "about-carbonethics", label: "About CarbonEthics", href: "/brand-foundation#about-carbonethics" },
      { id: "boiler-plate", label: "Boiler Plate", href: "/brand-foundation#boiler-plate" },
      { id: "glossary", label: "Glossary", href: "/brand-foundation#glossary" },
    ],
  },
  {
    id: "tone-of-voice",
    label: "Tone of Voice",
    href: "/tone-of-voice",
    icon: MessageSquareQuote,
    subItems: [
      { id: "brand-personality", label: "Brand Personality", href: "/tone-of-voice#brand-personality" },
      { id: "tone-per-audience", label: "Tone per audience", href: "/tone-of-voice#tone-per-audience" },
      { id: "tone-at-a-glance", label: "Tone at a glance", href: "/tone-of-voice#tone-at-a-glance" },
    ],
  },
  {
    id: "key-narratives",
    label: "Key Narratives",
    href: "/key-narratives",
    icon: BookOpenText,
    subItems: [
      { id: "vision-mission-tagline", label: "Vision, mission, tagline", href: "/key-narratives#vision-mission-tagline" },
      { id: "our-story", label: "Our story", href: "/key-narratives#our-story" },
      { id: "message-pillar", label: "Message pillar", href: "/key-narratives#message-pillar" },
    ],
  },
  { id: "logo", label: "Logo", href: "/logo", icon: ImageIcon },
  { id: "color", label: "Color", href: "/colors", icon: Palette },
  { id: "typography", label: "Typography", href: "/typography", icon: Type },
  { id: "photography", label: "Photography", href: "/photography", icon: Camera },
  { id: "graphic-elements", label: "Graphic Guide Elements", href: "/graphic-elements", icon: Shapes },
  {
    id: "brand-architecture",
    label: "Brand Architecture",
    href: "/brand-architecture",
    icon: Layers,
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
    href: "/buttons",
    icon: LayoutGrid,
    subItems: [
      { id: "buttons", label: "Buttons", href: "/buttons" },
      { id: "cards", label: "Cards", href: "/cards" },
      { id: "modals", label: "Modals", href: "/modals" },
      { id: "spacing-radius", label: "Spacing & Radius", href: "/spacing-radius" },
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
  if (targetPath.includes("/buttons")) return { main: "ui-elements", sub: "buttons" };
  if (targetPath.includes("/cards")) return { main: "ui-elements", sub: "cards" };
  if (targetPath.includes("/modals")) return { main: "ui-elements", sub: "modals" };
  if (targetPath.includes("/spacing-radius")) return { main: "ui-elements", sub: "spacing-radius" };
  if (targetPath.includes("/brand-foundation")) return { main: "brand-foundation", sub: null };
  if (targetPath.includes("/tone-of-voice")) return { main: "tone-of-voice", sub: null };
  if (targetPath.includes("/key-narratives")) return { main: "key-narratives", sub: null };
  if (targetPath.includes("/photography")) return { main: "photography", sub: null };
  if (targetPath.includes("/graphic-elements")) return { main: "graphic-elements", sub: null };
  if (targetPath.includes("/brand-architecture")) return { main: "brand-architecture", sub: null };
  if (targetPath.includes("/typography")) return { main: "typography", sub: null };
  if (targetPath.includes("/colors")) return { main: "color", sub: null };
  if (targetPath.includes("/logo")) return { main: "logo", sub: null };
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
    if (sub.href.includes("#")) {
      const [basePath, hashId] = sub.href.split("#");
      if (pathname === basePath || activeMain === parentId) {
        const el = document.getElementById(hashId);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth" });
          window.history.replaceState(null, "", sub.href);
          return;
        }
      }
    }

    setManualToggle({ main: parentId, open: true });
    setNavState({
      fromPath: pathname,
      pendingPath: sub.href,
    });
  };

  const renderNavItems = (variant: "mobile" | "desktop") =>
    NAV_ITEMS.map((item) => {
      const Icon = item.icon;
      const isActive = activeMain === item.id;
      const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);
      const isOpen = hasSubItems && expandedItem === item.id;

      const mainLinkClasses =
        variant === "desktop"
          ? `w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-[12px] text-left text-[13.5px] transition-colors cursor-pointer ${
              isActive
                ? "bg-white text-[#0A3E6D] font-semibold shadow-xs"
                : "text-white/85 hover:text-white hover:bg-white/10 font-medium"
            }`
          : `flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-[12px] text-left text-[13.5px] transition-colors cursor-pointer ${
              isActive
                ? "bg-white text-[#0A3E6D] font-semibold"
                : "text-white/85 hover:text-white hover:bg-white/10 font-medium"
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
            <div className="flex items-center gap-2.5 min-w-0">
              <Icon className={variant === "desktop" ? "w-[18px] h-[18px] shrink-0" : "w-4 h-4 shrink-0"} />
              <span className="truncate">{item.label}</span>
            </div>
            {hasSubItems && (
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            )}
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
                <div className="flex flex-col gap-0.5 pl-3 ml-4 mt-1 mb-1 border-l border-white/20">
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
                            ? "bg-white/20 text-white font-semibold"
                            : "text-white/80 hover:text-white hover:bg-white/10"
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
            <div className="flex flex-col gap-1 pl-3 ml-4 mt-1 mb-1 border-l border-white/20">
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
                        ? "bg-white/20 text-white font-semibold"
                        : "text-white/80 hover:text-white hover:bg-white/10"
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
      <div className="lg:hidden sticky top-0 z-30 w-full bg-[#0A3E6D] text-white border-b border-white/15 px-4 sm:px-6 md:px-8 py-2.5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[10px] bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          <span>Brand Hub Menu</span>
        </button>

        <span className="text-xs font-medium text-white/85 truncate max-w-[50%]">
          {NAV_ITEMS.find((n) => n.id === activeMain)?.label}
        </span>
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar: Left-Docked Navy Navigation */}
      <aside
        ref={sidebarRef}
        className="hidden lg:flex flex-col fixed left-0 top-0 z-30 w-[260px] xl:w-[276px] h-screen overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden bg-[#0A3E6D] text-white px-4 pt-10 pb-8 border-r border-white/10 shadow-lg"
      >
        <nav className="flex flex-col gap-1.5 w-full" aria-label="Brand Hub Navigation">
          {renderNavItems("desktop")}
        </nav>
      </aside>
    </>
  );
}
