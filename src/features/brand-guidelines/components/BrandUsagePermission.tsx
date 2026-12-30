"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Info } from "lucide-react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function BrandUsagePermission() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpen = () => {
    clearCloseTimer();
    setOpen(true);
  };

  const handleScheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
    }, 120);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearCloseTimer();
        setOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        clearCloseTimer();
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={containerRef}
        className="relative inline-flex items-center"
        onMouseEnter={handleOpen}
        onMouseLeave={handleScheduleClose}
      >
        <button
          type="button"
          onClick={() => {
            clearCloseTimer();
            setOpen((prev) => !prev);
          }}
          onFocus={handleOpen}
          onBlur={(e) => {
            if (!containerRef.current?.contains(e.relatedTarget as Node)) {
              clearCloseTimer();
              setOpen(false);
            }
          }}
          aria-expanded={open}
          aria-controls="brand-usage-permission-tooltip"
          className={`group inline-flex items-center gap-1.5 text-[13.5px] sm:text-[14px] font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:underline ${
            open ? "text-[#587185]" : "text-[#0A3E6D] hover:text-[#587185]"
          }`}
        >
          <span>Brand Usage Permission</span>
          <motion.span
            animate={{ scale: open ? 1.12 : 1, rotate: open ? 12 : 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="inline-flex items-center justify-center shrink-0"
          >
            <Info className="w-4 h-4 stroke-[2]" aria-hidden="true" />
          </motion.span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              id="brand-usage-permission-tooltip"
              role="tooltip"
              initial={{ opacity: 0, y: -6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{
                opacity: 0,
                y: -4,
                scale: 0.97,
                transition: { duration: 0.14, ease: [0.4, 0, 1, 1] },
              }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="origin-top absolute right-[8px] translate-x-1/2 top-full pt-2.5 z-40 w-[min(300px,calc(100vw-32px))] sm:w-[340px]"
            >
              <div className="relative rounded-[10px] bg-[#0A3E6D] px-4 py-3 sm:px-4.5 sm:py-3.5 text-white shadow-[0_12px_28px_-6px_rgba(10,62,109,0.3)] text-left">
                {/* Crisp matching Navy caret pointing directly at the info icon */}
                <div
                  aria-hidden="true"
                  className="w-2.5 h-2.5 bg-[#0A3E6D] rotate-45 absolute -top-[5px] left-1/2 -translate-x-1/2"
                />

                <p className="text-[13.5px] font-semibold leading-[1.4] text-white mb-1">
                  Authorised use only
                </p>
                <p className="text-[12.5px] sm:text-[13px] leading-[1.55] text-white/95 font-normal">
                  We want to help you apply the CarbonEthics brand assets correctly and consistently. Their availability does not automatically grant permission for use in publications, marketing materials, or other communications. Please{" "}
                  <Link
                    href="/contact-us"
                    onClick={() => setOpen(false)}
                    className="font-medium text-white underline underline-offset-2 hover:text-[#BCDEED] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-[2px]"
                  >
                    contact us
                  </Link>{" "}
                  for consultation, quality review, and approval before publication.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
