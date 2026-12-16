"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Download, X } from "lucide-react";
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

type ExportActionId = "md" | "txt" | "clipboard";

const EXPORT_ACTIONS: ReadonlyArray<{
  id: ExportActionId;
  label: string;
  icon: "download" | "copy";
}> = [
  {
    id: "md",
    label: "Download .md",
    icon: "download",
  },
  {
    id: "txt",
    label: "Download .txt",
    icon: "download",
  },
  {
    id: "clipboard",
    label: "Copy to Clipboard",
    icon: "copy",
  },
];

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

    const content = buildBrandMarkdown();
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCompletedAction("clipboard");
  };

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
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] bg-white rounded-[16px] border border-[#E0E0E0] shadow-[0px_16px_32px_-8px_rgba(16,24,40,0.18)] overflow-hidden text-[#2A2728]"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
              <h2
                id="export-brand-guidelines-title"
                className="text-[18px] font-bold tracking-[-0.015em] text-[#0A3E6D] leading-snug"
              >
                Skills
              </h2>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close skills modal"
                className="p-1 text-[#403B3C] hover:text-[#0A3E6D] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4 stroke-[2.1]" aria-hidden="true" />
              </button>
            </div>

            {/* 3 Option Buttons */}
            <div className="p-4 flex flex-col gap-2.5">
              {EXPORT_ACTIONS.map((action) => {
                const isDone = completedAction === action.id;
                return (
                  <button
                    key={action.id}
                    type="button"
                    onClick={() => void handleAction(action.id)}
                    data-completed={isDone ? "true" : "false"}
                    className="group w-full px-4 py-3 rounded-[12px] border border-[#D6DCE2] bg-white hover:bg-[#F4FBFC] hover:border-[#0A3E6D] text-left flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer"
                  >
                    <span className="text-[14.5px] font-semibold text-[#0A3E6D]">
                      {action.label}
                    </span>

                    <span aria-hidden="true" className="shrink-0 text-[#0A3E6D]">
                      {isDone ? (
                        <Check className="w-4 h-4 stroke-[2.4] text-[#0A3E6D]" />
                      ) : action.icon === "download" ? (
                        <Download className="w-4 h-4 stroke-[2.1] text-[#0A3E6D]/80 group-hover:text-[#0A3E6D]" />
                      ) : (
                        <Copy className="w-4 h-4 stroke-[2.1] text-[#0A3E6D]/80 group-hover:text-[#0A3E6D]" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
