"use client";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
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
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;
    dialog.showModal();
    return () => dialog.close();
  }, [isOpen]);
  const hasMultiple = screens.length > 1;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (hasMultiple && event.key === "ArrowLeft") {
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
        <motion.dialog
          ref={dialogRef}
          onCancel={(event) => { event.preventDefault(); onClose(); }}
          aria-modal="true"
          aria-label={
            current.caption ? `${current.caption} preview` : "Image preview"
          }
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed inset-0 m-0 w-full h-full max-w-none max-h-none z-50 flex flex-col justify-between bg-[#0c0c0c]/90 backdrop-blur-sm p-4 sm:p-8"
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
            <div className="flex items-center gap-2.5 font-mono text-xs text-[color:var(--ax-ink)] min-w-0">
              {current.caption && (
                <span className="truncate font-medium">{current.caption}</span>
              )}
              {hasMultiple && (
                <span className="text-[color:var(--ax-muted)] shrink-0">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(screens.length).padStart(2, "0")}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--ax-line)] bg-[var(--ax-panel)] text-[color:var(--ax-ink)] hover:border-[var(--ax-accent)]/60 hover:text-[color:var(--ax-accent)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ax-accent)]"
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
                className="absolute left-2 z-10 sm:static sm:mr-4 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--ax-line)] bg-[var(--ax-panel)]/90 text-[color:var(--ax-ink)] hover:border-[var(--ax-accent)]/60 hover:text-[color:var(--ax-accent)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ax-accent)]"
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
              className="relative h-full min-w-0 flex-1 items-center justify-center overflow-hidden rounded-xl border border-[var(--ax-line)]/80 bg-white dark:bg-[var(--ax-surface)] shadow-2xl"
            >
              <Image src={current.src} alt={current.alt} fill
                sizes="(max-width: 1024px) 92vw, 1024px"
                className="object-contain select-none" />
            </motion.div>

            {hasMultiple && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect((activeIndex + 1) % screens.length);
                }}
                aria-label="Next screen"
                className="absolute right-2 z-10 sm:static sm:ml-4 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--ax-line)] bg-[var(--ax-panel)]/90 text-[color:var(--ax-ink)] hover:border-[var(--ax-accent)]/60 hover:text-[color:var(--ax-accent)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ax-accent)]"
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
            className="mx-auto flex w-full max-w-5xl justify-center font-mono text-[11px] text-[color:var(--ax-muted)]"
          >
            <span>
              {hasMultiple
                ? "Use ← / → to switch screens · Esc to close"
                : "Click outside or press Esc to close"}
            </span>
          </motion.div>
        </motion.dialog>
      )}
    </AnimatePresence>
  );
}
