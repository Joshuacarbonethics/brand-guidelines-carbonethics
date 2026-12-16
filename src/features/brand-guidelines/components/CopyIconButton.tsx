"use client";

import React from "react";
import { Check, Copy } from "lucide-react";

interface CopyIconButtonProps {
  copied: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  ariaLabel: string;
  variant?: "light" | "dark";
  size?: "sm" | "md";
  asIndicator?: boolean;
  className?: string;
}

export function CopyIconButton({
  copied,
  onClick,
  ariaLabel,
  variant = "light",
  size = "md",
  asIndicator = false,
  className = "",
}: CopyIconButtonProps) {
  const hitSize = size === "sm" ? "p-1" : "p-1.5";
  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";

  const colorClasses =
    variant === "dark"
      ? copied
        ? "text-white opacity-100"
        : "text-white/85 hover:text-white"
      : copied
        ? "text-[#0A3E6D] opacity-100"
        : "text-[#0A3E6D]/75 hover:text-[#0A3E6D] group-hover:text-[#0A3E6D]";

  const baseClasses = `inline-flex items-center justify-center shrink-0 bg-transparent border-0 transition-colors duration-200 ${hitSize} ${colorClasses} ${className}`;

  const icon = copied ? (
    <Check className={`${iconSize} stroke-[2.4]`} aria-hidden="true" />
  ) : (
    <Copy className={`${iconSize} stroke-[2]`} aria-hidden="true" />
  );

  if (asIndicator) {
    return (
      <span className={baseClasses} aria-hidden="true" title={copied ? "Copied" : ariaLabel}>
        {icon}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      title={copied ? "Copied" : ariaLabel}
      className={`${baseClasses} cursor-pointer active:scale-95`}
    >
      {icon}
    </button>
  );
}
