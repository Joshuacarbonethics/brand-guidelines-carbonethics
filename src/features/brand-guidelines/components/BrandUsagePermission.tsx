"use client";

import React, { useEffect, useRef, useState } from "react";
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
    }, 110);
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
              initial={{ opacity: 0, y: -8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{
                opacity: 0,
                y: -6,
                scale: 0.96,
                transition: { duration: 0.16, ease: [0.4, 0, 1, 1] },
              }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="origin-top-left sm:origin-top absolute left-0 sm:left-1/2 sm:-translate-x-1/2 top-full mt-3 z-40 w-[300px] sm:w-[360px]"
            >
              {/* Crisp Navy pointer caret fused seamlessly with top accent bar */}
              <div
                aria-hidden="true"
                className="w-2.5 h-2.5 bg-[#0A3E6D] rotate-45 absolute -top-[5px] left-6 sm:left-1/2 sm:-translate-x-1/2 z-10"
              />

              <div className="relative rounded-[12px] border border-[#0A3E6D]/20 bg-white p-4 sm:p-5 shadow-[0px_18px_36px_-10px_rgba(10,62,109,0.24)] text-left overflow-hidden">
                {/* Subtle Navy top accent bar sliding open */}
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  exit={{ scaleX: 0 }}
                  transition={{ duration: 0.28, ease: EASE_OUT }}
                  className="origin-left absolute top-0 inset-x-0 h-[3px] bg-[#0A3E6D]"
                />

                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: 0.05, ease: EASE_OUT }}
                >
                  <p className="text-[14px] font-bold text-[#0A3E6D] mb-1.5">
                    Authorised use only
                  </p>
                  <p className="text-[13px] sm:text-[13.5px] leading-[1.62] text-[#2A2728]">
                    We want to help you apply the CarbonEthics brand assets correctly and consistently. Their availability does not automatically grant permission for use in publications, marketing materials, or other communications. Please contact our team for consultation, quality review, and approval before publication.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
