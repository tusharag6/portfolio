"use client";
import React, { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_FLUID } from "@/lib/motion";

export type LightboxScreen = {
  src: string;
  alt: string;
  caption?: string;
};

type ImageLightboxProps = {
  screens: LightboxScreen[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
};

export default function ImageLightbox({
  screens,
  activeIndex,
  onClose,
  onSelect,
}: ImageLightboxProps) {
  const isOpen = activeIndex !== null && screens[activeIndex] !== undefined;
  const hasMultiple = screens.length > 1;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (hasMultiple && event.key === "ArrowLeft") {
        onSelect((activeIndex - 1 + screens.length) % screens.length);
      } else if (hasMultiple && event.key === "ArrowRight") {
        onSelect((activeIndex + 1) % screens.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, hasMultiple, screens.length, onClose, onSelect]);

  const current =
    isOpen && activeIndex !== null ? screens[activeIndex] : undefined;

  return (
    <AnimatePresence>
      {isOpen && activeIndex !== null && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={
            current.caption ? `${current.caption} preview` : "Image preview"
          }
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0c0c0c]/90 backdrop-blur-sm p-4 sm:p-8"
        >
          {/* Top bar */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE_FLUID }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4"
          >
            <div className="flex items-center gap-2.5 font-mono text-xs text-[#f2efe8] min-w-0">
              {current.caption && (
                <span className="truncate font-medium">{current.caption}</span>
              )}
              {hasMultiple && (
                <span className="text-[#a4a4a4] shrink-0">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(screens.length).padStart(2, "0")}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#4b4a48] bg-[#262625] text-[#f2efe8] hover:border-[#efd395]/60 hover:text-[#efd395] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#efd395]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </motion.div>

          {/* Main image stage */}
          <div className="relative mx-auto flex w-full max-w-5xl flex-1 items-center justify-center py-4 min-h-0">
            {hasMultiple && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect((activeIndex - 1 + screens.length) % screens.length);
                }}
                aria-label="Previous screen"
                className="mr-2 sm:mr-4 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#4b4a48] bg-[#262625]/90 text-[#f2efe8] hover:border-[#efd395]/60 hover:text-[#efd395] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#efd395]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            )}

            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EASE_FLUID }}
              className="relative flex max-h-full max-w-full items-center justify-center overflow-hidden rounded-xl border border-[#4b4a48]/80 bg-white shadow-2xl"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="max-h-[78vh] w-auto max-w-full object-contain select-none"
                />
              </AnimatePresence>
            </motion.div>

            {hasMultiple && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect((activeIndex + 1) % screens.length);
                }}
                aria-label="Next screen"
                className="ml-2 sm:ml-4 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#4b4a48] bg-[#262625]/90 text-[#f2efe8] hover:border-[#efd395]/60 hover:text-[#efd395] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#efd395]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Bottom keyboard hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mx-auto flex w-full max-w-5xl justify-center font-mono text-[11px] text-[#a4a4a4]"
          >
            <span>
              {hasMultiple
                ? "Use ← / → to switch screens · Esc to close"
                : "Click outside or press Esc to close"}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
