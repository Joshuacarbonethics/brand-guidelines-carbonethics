"use client";

import React, { useState, useRef, useEffect } from "react";
import TokenBadge from "./TokenBadge";
import { ArrowButton } from "@/features/shared/components/ArrowButton";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

interface DropdownOption {
  value: string;
  label: string;
}

interface CustomDropdownFieldProps {
  label: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  state?: "default" | "active" | "disabled" | "success" | "error";
  errorText?: string;
  successText?: string;
  disabled?: boolean;
}

// Custom Premium Select Component (matching website ContactForm)
function CustomDropdownField({
  label,
  options,
  value,
  onChange,
  placeholder = "Select an option...",
  state = "default",
  errorText,
  successText,
  disabled = false,
}: CustomDropdownFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  let triggerClasses = "border-[#E0E0E0] bg-[#FDFDFD] text-[#2A2728] hover:border-navy-900/40";
  let labelClasses = "text-[#403B3C]";
  let chevronColor = "text-gray-500";

  if (state === "active") {
    triggerClasses = "border-2 border-[#0A3E6D] bg-[#FDFDFD] text-[#2A2728]";
    labelClasses = "text-[#0A3E6D] font-medium";
    chevronColor = "text-navy-900";
  } else if (state === "disabled" || disabled) {
    triggerClasses = "border-[#E0E0E0] bg-[#E0E0E0] text-[#706E6B] cursor-not-allowed";
    labelClasses = "text-[#403B3C]";
    chevronColor = "text-gray-400";
  } else if (state === "success") {
    triggerClasses = "border border-[#5EB7A9] bg-[#FDFDFD] text-[#5EB7A9]";
    labelClasses = "text-[#5EB7A9] font-medium";
    chevronColor = "text-[#5EB7A9]";
  } else if (state === "error") {
    triggerClasses = "border border-[#BC787A] bg-[#FDFDFD] text-[#BC787A]";
    labelClasses = "text-[#BC787A] font-medium";
    chevronColor = "text-[#BC787A]";
  }

  const handleSelect = (optValue: string) => {
    if (disabled || state === "disabled") return;
    onChange(optValue);
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col gap-1.5 relative" ref={containerRef}>
      <label className={`type-label-regular ${labelClasses} flex items-center justify-between`}>
        <span>{label}</span>
        {state === "success" && successText && (
          <span className="inline-flex items-center gap-1 text-[11px] text-turquoise-700">
            <CheckCircle2 className="w-3 h-3 text-[#5EB7A9]" />
            {successText}
          </span>
        )}
        {state === "error" && errorText && (
          <span className="inline-flex items-center gap-1 text-[11px] text-[#BC787A]">
            <AlertCircle className="w-3 h-3 text-[#BC787A]" />
            {errorText}
          </span>
        )}
      </label>

      <div className="relative">
        <button
          type="button"
          disabled={disabled || state === "disabled"}
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full h-[38px] px-4 py-2 rounded-[8px] border text-[14px] type-body3-medium outline-none flex items-center justify-between text-left transition-all ${triggerClasses}`}
        >
          <span className={`truncate ${!selectedOption ? "text-[#949494]" : "text-inherit"}`}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className={`shrink-0 ml-2 ${chevronColor}`}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute left-0 right-0 top-full mt-1.5 bg-white/95 backdrop-blur-md rounded-[8px] border border-gray-300 overflow-hidden z-[100] py-1 max-h-[220px] overflow-y-auto"
            >
              {options.map((opt) => {
                const isSelected = value === opt.value;
                return (
                  <div
                    key={opt.value}
                    onClick={() => handleSelect(opt.value)}
                    className={`px-4 py-2.5 text-[14px] cursor-pointer transition-all flex items-center justify-between hover:bg-navy-900/5 ${
                      isSelected ? "bg-navy-900/10 text-navy-900 font-semibold" : "text-gray-700"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {isSelected && (
                      <motion.svg
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-navy-900 shrink-0 ml-2"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </motion.svg>
                    )}
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const ORG_OPTIONS: DropdownOption[] = [
  { value: "enterprise", label: "Enterprise ESG Partner" },
  { value: "ngo", label: "NGO / Foundation" },
  { value: "public", label: "Government Agency" },
];

const DISABLED_OPTIONS: DropdownOption[] = [
  { value: "enterprise", label: "Immutable Account Tier" },
];

const PROJECT_OPTIONS: DropdownOption[] = [
  { value: "mangrove", label: "Mangrove Restoration (VCS-341)" },
  { value: "peatland", label: "Peatland Hydrology (VCS-280)" },
  { value: "agroforestry", label: "Community Agroforestry (VCS-112)" },
];

const COUNTRY_OPTIONS: DropdownOption[] = [
  { value: "id", label: "Indonesia (Primary Hub)" },
  { value: "sg", label: "Singapore (Regional Base)" },
  { value: "my", label: "Malaysia" },
];

const PLAYGROUND_OPTIONS: DropdownOption[] = [
  { value: "nature", label: "Nature-Based Carbon Project" },
  { value: "blue-carbon", label: "Blue Carbon Ecosystem" },
  { value: "tree-planting", label: "Tree Planting Program" },
];

export default function FormButtonsShowcase() {
  const [, setClickCount] = useState(0);
  const [interactiveInputVal, setInteractiveInputVal] = useState("contact@carbonethics.org");
  const [state1Dropdown, setState1Dropdown] = useState("");
  const [state2Dropdown, setState2Dropdown] = useState("enterprise");
  const [state3Dropdown, setState3Dropdown] = useState("enterprise");
  const [state4Dropdown, setState4Dropdown] = useState("mangrove");
  const [state5Dropdown, setState5Dropdown] = useState("");
  const [playgroundDropdown, setPlaygroundDropdown] = useState("nature");

  return (
    <section id="forms-buttons" className="flex flex-col gap-6 sm:gap-8">
      {/* Section Header */}
      <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-tight">
        Buttons
      </h2>

      {/* ================= BUTTONS SHOWCASE ================= */}
      <div className="bg-white rounded-[12px] border border-gray-300 p-4 sm:p-6 flex flex-col gap-5 sm:gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 border-b border-gray-200 gap-3">
          <div>
            <h2 className="text-[18px] sm:text-[20px] font-semibold text-navy-900">
              Button Variants
            </h2>
            <p className="type-label-regular text-gray-700 mt-0.5">
              Height: 52px • Padding: 16px 24px • Radius: 20px • Font: type.body1.medium
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <TokenBadge label="height" value="52px" type="spacing" />
            <TokenBadge label="radius" value="20px" type="radius" />
            <TokenBadge label="font" value="18px / 500" type="typography" />
          </div>
        </div>

        {/* 4 Button Archetypes Stack (roomy full-width cards so arrow circles never clip) */}
        <div className="flex flex-col gap-5">
          {/* Primary Button */}
          <div className="p-5 rounded-[12px] border border-[#D6DCE2] bg-white flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[16px] text-[#0A3E6D] font-bold">Primary Button</span>
                <span className="text-xs font-mono text-[#587185] shrink-0">With arrow</span>
              </div>
              <p className="text-[13.5px] text-[#2A2728] leading-[1.65]">
                The primary button uses a contrasting fill color to ensure visibility and establish visual priority. On hover, it transitions into an outlined style through a distinct UI animation: the fill color swipes to the right, while the text and arrow invert their colors. The text and arrow remain stationary, keeping the focus on the sweeping fill animation.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <TokenBadge label="bg" value="#0A3E6D / #FDFDFD" type="color" copyable />
                <TokenBadge label="text" value="#FDFDFD / #0A3E6D" type="color" copyable />
                <TokenBadge label="radius" value="20px" type="radius" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mt-auto pt-1">
              <div className="rounded-[10px] border border-[#D6DCE2] bg-white p-3.5 flex flex-col gap-2">
                <span className="text-[12px] font-medium text-[#587185]">
                  Navy fill
                </span>
                <ArrowButton
                  variant="navy"
                  animate
                  onClick={() => setClickCount((c) => c + 1)}
                  className="!w-full sm:!w-full !pl-5 !pr-3.5 !rounded-[16px] h-[46px] !text-[14px] whitespace-nowrap"
                >
                  <span>Explore Projects</span>
                </ArrowButton>
              </div>

              <div className="rounded-[10px] border border-[#0A3E6D] bg-[#0A3E6D] p-3.5 flex flex-col gap-2">
                <span className="text-[12px] font-medium text-white/85">
                  White fill
                </span>
                <ArrowButton
                  variant="secondary"
                  animate
                  onClick={() => setClickCount((c) => c + 1)}
                  className="!w-full sm:!w-full !border-white !pl-5 !pr-3.5 !rounded-[16px] h-[46px] !text-[14px] whitespace-nowrap"
                >
                  <span>Explore Projects</span>
                </ArrowButton>
              </div>
            </div>
          </div>

          {/* Secondary Button */}
          <div className="p-5 rounded-[12px] border border-[#D6DCE2] bg-white flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[16px] text-[#0A3E6D] font-bold">Secondary Button</span>
                <span className="text-xs font-mono text-[#587185] shrink-0">Outline first, with arrow</span>
              </div>
              <p className="text-[13.5px] text-[#2A2728] leading-[1.65]">
                The secondary button follows the opposite interaction pattern with similar style for hover animation. When multiple buttons appear on the same page, use only one primary button to establish a clear visual hierarchy. All remaining buttons should use the secondary style. Exceptions may apply in special cases where a concise visual hierarchy is less of a priority.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <TokenBadge label="border" value="1.5px #0A3E6D / #FDFDFD" type="color" copyable />
                <TokenBadge label="hover fill" value="#0A3E6D / #FDFDFD" type="color" copyable />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mt-auto pt-1">
              <div className="rounded-[10px] border border-[#D6DCE2] bg-white p-3.5 flex flex-col gap-2">
                <span className="text-[12px] font-medium text-[#587185]">
                  Navy outline
                </span>
                <ArrowButton
                  variant="secondary"
                  animate
                  onClick={() => setClickCount((c) => c + 1)}
                  className="!w-full sm:!w-full !border-[#0A3E6D] !pl-5 !pr-3.5 !rounded-[16px] h-[46px] !text-[14px] whitespace-nowrap"
                >
                  <span>Download Report</span>
                </ArrowButton>
              </div>

              <div className="rounded-[10px] border border-[#0A3E6D] bg-[#0A3E6D] p-3.5 flex flex-col gap-2">
                <span className="text-[12px] font-medium text-white/85">
                  White outline
                </span>
                <ArrowButton
                  variant="outline"
                  animate
                  onClick={() => setClickCount((c) => c + 1)}
                  className="!w-full sm:!w-full !pl-5 !pr-3.5 !rounded-[16px] h-[46px] !text-[14px] whitespace-nowrap"
                >
                  <span>Download Report</span>
                </ArrowButton>
              </div>
            </div>
          </div>

          {/* Centered Button */}
          <div className="p-5 rounded-[12px] border border-[#D6DCE2] bg-white flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[16px] text-[#0A3E6D] font-bold">Centered Button</span>
                <span className="text-xs font-mono text-[#587185] shrink-0">No arrow, centered</span>
              </div>
              <p className="text-[13.5px] text-[#2A2728] leading-[1.65]">
                Use this option for center-aligned layouts, this button variation has no arrow, with the text centered within the button.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <TokenBadge label="align" value="Center" />
                <TokenBadge label="arrow" value="None" />
                <TokenBadge label="radius" value="20px" type="radius" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mt-auto pt-1">
              <div className="rounded-[10px] border border-[#D6DCE2] bg-white p-3.5 flex flex-col gap-2">
                <span className="text-[12px] font-medium text-[#587185]">
                  Navy fill
                </span>
                <ArrowButton
                  variant="navy"
                  showArrow={false}
                  centerContent
                  animate
                  onClick={() => setClickCount((c) => c + 1)}
                  className="!w-full sm:!w-full !px-5 !rounded-[16px] h-[46px] !text-[14px] whitespace-nowrap"
                >
                  <span>Explore Projects</span>
                </ArrowButton>
              </div>

              <div className="rounded-[10px] border border-[#0A3E6D] bg-[#0A3E6D] p-3.5 flex flex-col gap-2">
                <span className="text-[12px] font-medium text-white/85">
                  White outline
                </span>
                <ArrowButton
                  variant="outline"
                  showArrow={false}
                  centerContent
                  animate
                  onClick={() => setClickCount((c) => c + 1)}
                  className="!w-full sm:!w-full !px-5 !rounded-[16px] h-[46px] !text-[14px] whitespace-nowrap"
                >
                  <span>Download Report</span>
                </ArrowButton>
              </div>
            </div>
          </div>

          {/* Text Button */}
          <div className="p-5 rounded-[12px] border border-[#D6DCE2] bg-white flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[16px] text-[#0A3E6D] font-bold">Text Button</span>
                <span className="text-xs font-mono text-[#587185] shrink-0">Underline &amp; no underline</span>
              </div>
              <p className="text-[13.5px] text-[#2A2728] leading-[1.65]">
                Inline link buttons with signature upward-fill or smooth sliding-in underline animations.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <TokenBadge label="text" value="#0A3E6D" type="color" copyable />
                <TokenBadge label="underline" value="Fill Up / Slide In" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mt-auto pt-1">
              {/* With Underline (underline-fill-link) */}
              <div className="rounded-[10px] border border-[#D6DCE2] bg-white p-3.5 flex flex-col gap-2">
                <span className="text-[12px] font-medium text-[#587185]">
                  Underline
                </span>
                <div className="h-[44px] px-2.5 bg-white rounded-[12px] border border-[#D6DCE2] flex items-center justify-center">
                  <a
                    href="#forms-buttons"
                    onClick={(e) => {
                      e.preventDefault();
                      setClickCount((c) => c + 1);
                    }}
                    className="underline-fill-link text-[13px] sm:text-[13.5px] font-medium inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 inline-block shrink-0" />
                  </a>
                </div>
              </div>

              {/* Without Underline at rest (underline-appear-link) */}
              <div className="rounded-[10px] border border-[#D6DCE2] bg-white p-3.5 flex flex-col gap-2">
                <span className="text-[12px] font-medium text-[#587185]">
                  No underline
                </span>
                <div className="h-[44px] px-2.5 bg-white rounded-[12px] border border-[#D6DCE2] flex items-center justify-center">
                  <a
                    href="#forms-buttons"
                    onClick={(e) => {
                      e.preventDefault();
                      setClickCount((c) => c + 1);
                    }}
                    className="underline-appear-link text-[#0A3E6D] text-[13px] sm:text-[13.5px] font-medium inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 inline-block shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= ARCHIVED / TAKEN OUT TEMPORARILY: TEXT FIELD & DROPDOWN SHOWCASE ================= */}
      {false && (
      <div className="bg-white rounded-[8px] border border-gray-300 p-6 sm:p-8 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-300 gap-4">
          <div>
            <h3 className="type-title-medium text-navy-900">Text Field &amp; Dropdown (5 States)</h3>
            <p className="type-label-regular text-gray-700 mt-0.5">
              Radius: 8px • Padding: 16px horiz, 8px vert • Label: type.label.regular • Input: type.body3.medium
            </p>
          </div>
          <div className="flex items-center gap-2">
            <TokenBadge label="radius" value="8px" type="radius" />
            <TokenBadge label="label" value="12px / 400" type="typography" />
            <TokenBadge label="input" value="14px / 500" type="typography" />
          </div>
        </div>

        {/* 5 States Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* State 1: Default */}
          <div className="p-5 rounded-[8px] border border-gray-300 bg-white flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="type-body3-medium text-navy-900 font-semibold">State 1: Default</span>
              <TokenBadge label="border" value="#E0E0E0" type="color" />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="type-label-regular text-[#403B3C]">
                Corporate Email Address
              </label>
              <input
                type="email"
                defaultValue=""
                placeholder="name@company.com"
                className="h-[38px] px-4 py-2 rounded-[8px] border border-[#E0E0E0] bg-[#FDFDFD] text-[#2A2728] placeholder-[#949494] type-body3-medium focus:outline-none focus:border-[#0A3E6D] transition-colors"
              />
            </div>

            <CustomDropdownField
              label="Organization Type"
              options={ORG_OPTIONS}
              value={state1Dropdown}
              onChange={setState1Dropdown}
              placeholder="Select organization..."
              state="default"
            />
          </div>

          {/* State 2: Active / Focused */}
          <div className="p-5 rounded-[8px] border border-navy-900 bg-frost-100 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="type-body3-medium text-navy-900 font-semibold">State 2: Active / Focused</span>
              <TokenBadge label="border" value="#0A3E6D" type="color" />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="type-label-regular text-[#0A3E6D] font-medium">
                Corporate Email Address
              </label>
              <input
                type="email"
                defaultValue="joshua@carbonethics.org"
                className="h-[38px] px-4 py-2 rounded-[8px] border-2 border-[#0A3E6D] bg-[#FDFDFD] text-[#2A2728] type-body3-medium focus:outline-none"
              />
            </div>

            <CustomDropdownField
              label="Organization Type"
              options={ORG_OPTIONS}
              value={state2Dropdown}
              onChange={setState2Dropdown}
              placeholder="Select organization..."
              state="active"
            />
          </div>

          {/* State 3: Disabled */}
          <div className="p-5 rounded-[8px] border border-gray-300 bg-gray-100 flex flex-col gap-4 opacity-80">
            <div className="flex items-center justify-between">
              <span className="type-body3-medium text-gray-500 font-semibold">State 3: Disabled</span>
              <TokenBadge label="bg" value="#E0E0E0" type="color" />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="type-label-regular text-[#403B3C]">
                Corporate Email Address
              </label>
              <input
                disabled
                defaultValue="locked-account@partner.org"
                className="h-[38px] px-4 py-2 rounded-[8px] border border-[#E0E0E0] bg-[#E0E0E0] text-[#403B3C] type-body3-medium cursor-not-allowed"
              />
            </div>

            <CustomDropdownField
              label="Organization Type"
              options={DISABLED_OPTIONS}
              value={state3Dropdown}
              onChange={setState3Dropdown}
              placeholder="Select organization..."
              state="disabled"
              disabled
            />
          </div>

          {/* State 4: Success */}
          <div className="p-5 rounded-[8px] border border-turquoise-500 bg-turquoise-100/40 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="type-body3-medium text-turquoise-700 font-semibold">State 4: Success</span>
              <TokenBadge label="border/text" value="#5EB7A9" type="color" />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="type-label-regular text-[#5EB7A9] font-medium flex items-center justify-between">
                <span>Corporate Email Address</span>
                <span className="inline-flex items-center gap-1 text-[11px] text-turquoise-700">
                  <CheckCircle2 className="w-3 h-3 text-[#5EB7A9]" />
                  Verified
                </span>
              </label>
              <input
                type="email"
                defaultValue="verified.client@esg.org"
                className="h-[38px] px-4 py-2 rounded-[8px] border border-[#5EB7A9] bg-[#FDFDFD] text-[#5EB7A9] type-body3-medium focus:outline-none"
              />
            </div>

            <CustomDropdownField
              label="Verified Project Category"
              options={PROJECT_OPTIONS}
              value={state4Dropdown}
              onChange={setState4Dropdown}
              placeholder="Select project..."
              state="success"
              successText="Verified"
            />
          </div>

          {/* State 5: Error */}
          <div className="p-5 rounded-[8px] border border-coral-500 bg-coral-100/40 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="type-body3-medium text-coral-700 font-semibold">State 5: Error</span>
              <TokenBadge label="border/text" value="#BC787A" type="color" />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="type-label-regular text-[#BC787A] font-medium flex items-center justify-between">
                <span>Corporate Email Address</span>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#BC787A]">
                  <AlertCircle className="w-3 h-3 text-[#BC787A]" />
                  Invalid Domain
                </span>
              </label>
              <input
                type="email"
                defaultValue="invalid-format-missing-at"
                className="h-[38px] px-4 py-2 rounded-[8px] border border-[#BC787A] bg-[#FDFDFD] text-[#BC787A] type-body3-medium focus:outline-none"
              />
            </div>

            <CustomDropdownField
              label="Country Selection Required"
              options={COUNTRY_OPTIONS}
              value={state5Dropdown}
              onChange={setState5Dropdown}
              placeholder="Please select a target country"
              state="error"
              errorText="Required"
            />
          </div>

          {/* Interactive Live Playground */}
          <div className="p-5 rounded-[8px] border border-frost-400 bg-frost-100 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="type-body3-medium text-navy-900 font-semibold">Live Input Playground</span>
                <span className="text-[10px] font-mono bg-white px-2 py-0.5 rounded border border-gray-300 text-navy-900">
                  Interactive
                </span>
              </div>
              <p className="text-xs text-gray-700">
                Type in real-time to preview dynamic focus ring transitions and responsive state formatting.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="type-label-regular text-navy-900 font-medium">
                  Test Live Field
                </label>
                <input
                  type="text"
                  value={interactiveInputVal}
                  onChange={(e) => setInteractiveInputVal(e.target.value)}
                  className="h-[38px] px-4 py-2 rounded-[8px] border border-[#0A3E6D] bg-white text-black type-body3-medium focus:ring-2 focus:ring-[#0A3E6D]/20 focus:outline-none"
                />
              </div>

              <CustomDropdownField
                label="Test Custom Dropdown"
                options={PLAYGROUND_OPTIONS}
                value={playgroundDropdown}
                onChange={setPlaygroundDropdown}
                placeholder="Choose program..."
                state="default"
              />
            </div>

            <div className="text-[11px] text-gray-500 font-mono flex flex-col gap-0.5">
              <span>Text: {interactiveInputVal || "(empty)"}</span>
              <span>Dropdown: {playgroundDropdown}</span>
            </div>
          </div>
        </div>
      </div>
      )}
    </section>
  );
}
