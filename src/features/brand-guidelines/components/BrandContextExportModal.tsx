"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Download, X } from "lucide-react";
import { ArrowButton } from "@/features/shared/components/ArrowButton";
import {
  BRAND_EXPORT_FILENAMES,
  buildBrandMarkdown,
  buildBrandPlainText,
  downloadTextFile,
} from "../utils/brandContextExporter";

interface BrandContextExportModalProps {
  open: boolean;
  onClose: () => void;
}

const SKILL_INSTALL_COMMAND =
  "npx skills add Joshuacarbonethics/brand-guidelines-carbonethics";

type ExportActionId = "txt" | "md" | "clipboard" | "cli";

const EXPORT_ACTIONS: ReadonlyArray<{
  id: Exclude<ExportActionId, "cli">;
  label: string;
  icon: "download" | "copy";
}> = [
  {
    id: "txt",
    label: "Download .txt",
    icon: "download",
  },
  {
    id: "md",
    label: "Download .md",
    icon: "download",
  },
  {
    id: "clipboard",
    label: "Copy to Clipboard",
    icon: "copy",
  },
];

async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }
}

export default function BrandContextExportModal({
  open,
  onClose,
}: BrandContextExportModalProps) {
  const [completedAction, setCompletedAction] = useState<ExportActionId | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!completedAction) return;

    const timeoutId = window.setTimeout(() => {
      setCompletedAction(null);
    }, 2000);

    return () => window.clearTimeout(timeoutId);
  }, [completedAction]);

  const handleAction = async (id: ExportActionId) => {
    if (id === "md") {
      const content = buildBrandMarkdown();
      downloadTextFile(
        BRAND_EXPORT_FILENAMES.markdown,
        content,
        "text/markdown;charset=utf-8"
      );
      setCompletedAction("md");
      return;
    }

    if (id === "txt") {
      const content = buildBrandPlainText();
      downloadTextFile(
        BRAND_EXPORT_FILENAMES.plainText,
        content,
        "text/plain;charset=utf-8"
      );
      setCompletedAction("txt");
      return;
    }

    if (id === "cli") {
      await copyText(SKILL_INSTALL_COMMAND);
      setCompletedAction("cli");
      return;
    }

    const content = buildBrandMarkdown();
    await copyText(content);
    setCompletedAction("clipboard");
  };

  const isCliDone = completedAction === "cli";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(64,59,60,0.6)] backdrop-blur-[6px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="export-brand-guidelines-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[580px] bg-[#0A3E6D] rounded-[20px] border border-[#0A3E6D] shadow-[0px_20px_40px_-12px_rgba(10,62,109,0.28)] overflow-hidden"
          >
            {/* CarbonEthics Navy Header Band (clean, no CE logo overlay) */}
            <div className="px-6 sm:px-7 pt-6 sm:pt-7 pb-5 sm:pb-6 text-white">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h2
                    id="export-brand-guidelines-title"
                    className="text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-white leading-tight"
                  >
                    Skills
                  </h2>
                  <p className="text-[14px] leading-[1.55] text-white/85">
                    Export CarbonEthics brand guidelines for your team or AI agent.
                  </p>
                </div>

                {/* Exit button: white circle, navy X */}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close skills modal"
                  className="w-8 h-8 rounded-full bg-white hover:bg-[#BCDEED] text-[#0A3E6D] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4 stroke-[2.4]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* White Rounded-Top Body (Install first, then .txt, .md, and Clipboard) */}
            <div className="bg-[#FDFDFD] rounded-t-[18px] p-6 sm:p-7 flex flex-col gap-5 text-[#2A2728]">
              {/* Primary On-Brand Action: Install to Agent */}
              <div className="flex flex-col items-start">
                <ArrowButton
                  type="button"
                  variant="navy"
                  animate
                  onClick={() => void handleAction("cli")}
                  data-completed={isCliDone ? "true" : "false"}
                  className="!rounded-[16px] h-[44px] !text-[14px] whitespace-nowrap cursor-pointer"
                >
                  <span>{isCliDone ? "Command Copied" : "Install to Agent"}</span>
                </ArrowButton>
              </div>

              {/* Secondary Export Options: .txt, .md, Clipboard */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {EXPORT_ACTIONS.map((action) => {
                  const isDone = completedAction === action.id;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => void handleAction(action.id)}
                      data-completed={isDone ? "true" : "false"}
                      className="group w-full px-4 py-4 rounded-[12px] border border-[#D6DCE2] bg-white hover:bg-[#BCDEED] hover:border-[#0A3E6D] text-left flex sm:flex-col items-center sm:items-start justify-between gap-3 sm:gap-5 transition-colors duration-200 cursor-pointer"
                    >
                      <span aria-hidden="true" className="shrink-0 order-2 sm:order-1 text-[#0A3E6D]">
                        {isDone ? (
                          <Check className="w-[18px] h-[18px] stroke-[2.4]" />
                        ) : action.icon === "download" ? (
                          <Download className="w-[18px] h-[18px] stroke-[2.1]" />
                        ) : (
                          <Copy className="w-[18px] h-[18px] stroke-[2.1]" />
                        )}
                      </span>

                      <span className="order-1 sm:order-2 text-[14px] font-semibold text-[#0A3E6D] leading-snug">
                        {action.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
