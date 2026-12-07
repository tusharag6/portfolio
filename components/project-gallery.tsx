"use client";
import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectScreen } from "@/lib/projects";

type ProjectGalleryProps = {
  screens: ProjectScreen[];
  orientation: "portrait" | "landscape";
};

export default function ProjectGallery({
  screens,
  orientation,
}: ProjectGalleryProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(screens.length > 1);

  const updateScrollButtons = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step =
      orientation === "portrait"
        ? 256
        : Math.max(320, Math.round(el.clientWidth * 0.78));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className="mt-8 rounded-2xl border border-slate-200/90 dark:border-[#4b4a48]/60 bg-slate-100/75 dark:bg-[#1b1b1a] p-4 sm:p-6">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-[#a4a4a4]">
          <span>{screens.length} screens</span>
          <span aria-hidden="true">·</span>
          <span>Scroll horizontally</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            disabled={!canScrollLeft}
            aria-label="Scroll screens left"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 dark:border-[#4b4a48]/80 bg-white dark:bg-[#262625] text-slate-700 dark:text-[#f2efe8] hover:bg-slate-50 dark:hover:bg-[#4b4a48]/50 hover:text-slate-950 dark:hover:text-[#efd395] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1b1b1a]"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            disabled={!canScrollRight}
            aria-label="Scroll screens right"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 dark:border-[#4b4a48]/80 bg-white dark:bg-[#262625] text-slate-700 dark:text-[#f2efe8] hover:bg-slate-50 dark:hover:bg-[#4b4a48]/50 hover:text-slate-950 dark:hover:text-[#efd395] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1b1b1a]"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onScroll={updateScrollButtons}
        tabIndex={0}
        aria-label="Project screens gallery"
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1b1b1a] rounded-xl"
      >
        {screens.map((screen, index) => (
          <figure
            key={screen.src}
            className={
              orientation === "portrait"
                ? "snap-start shrink-0 w-[205px] sm:w-[230px]"
                : "snap-start shrink-0 w-[86%] sm:w-[540px]"
            }
          >
            <div
              className={
                orientation === "portrait"
                  ? "relative aspect-[9/19] w-full overflow-hidden rounded-xl border border-slate-200/90 dark:border-[#4b4a48]/70 bg-white shadow-xs"
                  : "relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200/90 dark:border-[#4b4a48]/70 bg-white shadow-xs"
              }
            >
              <Image
                src={screen.src}
                alt={screen.alt}
                fill
                priority={index < 2}
                sizes={
                  orientation === "portrait"
                    ? "(max-width: 640px) 205px, 230px"
                    : "(max-width: 640px) 86vw, 540px"
                }
                className="object-cover object-top"
              />
            </div>
            <figcaption className="mt-2 flex items-center justify-between gap-2 font-mono text-[11px] text-slate-600 dark:text-[#a4a4a4] px-0.5">
              <span className="truncate">{screen.caption}</span>
              <span className="text-slate-400 dark:text-[#777674] shrink-0">
                {String(index + 1).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
