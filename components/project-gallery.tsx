"use client";
import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { Card } from "@/components/ui/card";
import { FOCUS_RING_BASE, FOCUS_RING_WELL } from "@/components/ui/styles";
import type { ProjectScreen } from "@/lib/projects";
import { cn } from "@/lib/utils";
import ImageLightbox from "@/components/image-lightbox";

type ProjectGalleryProps = {
  screens: ProjectScreen[];
  orientation: "portrait" | "landscape";
};

export default function ProjectGallery({
  screens,
  orientation,
}: ProjectGalleryProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [firstVisible, setFirstVisible] = useState(1);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(screens.length > 1);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const updateScrollButtons = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const left = el.getBoundingClientRect().left;
    const first = Array.from(el.children).findIndex(card => card.getBoundingClientRect().right > left + 4);
    setFirstVisible(first + 1);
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
    el.scrollBy({ left: direction * step });
  };

  return (
    <>
      <Card variant="well" radius="2xl" className="mt-8 p-4 sm:p-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-600 dark:text-[color:var(--ax-muted)]">
            <span aria-live="polite">Screen {firstVisible} of {screens.length}</span>
            <span aria-hidden="true">·</span>
            <span>Scroll or click to zoom</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canScrollLeft}
              aria-label="Scroll screens left"
              className={cn(
                "inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 dark:border-[var(--ax-line)]/80 bg-white dark:bg-[var(--ax-panel)] text-slate-700 dark:text-[color:var(--ax-ink)] hover:bg-slate-50 dark:hover:bg-[var(--ax-line)]/50 hover:text-slate-950 dark:hover:text-[color:var(--ax-accent)] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer",
                FOCUS_RING_WELL
              )}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canScrollRight}
              aria-label="Scroll screens right"
              className={cn(
                "inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 dark:border-[var(--ax-line)]/80 bg-white dark:bg-[var(--ax-panel)] text-slate-700 dark:text-[color:var(--ax-ink)] hover:bg-slate-50 dark:hover:bg-[var(--ax-line)]/50 hover:text-slate-950 dark:hover:text-[color:var(--ax-accent)] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer",
                FOCUS_RING_WELL
              )}
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          onScroll={updateScrollButtons}
          role="region"
          tabIndex={0}
          aria-label="Project screens gallery"
          className={cn(
            "flex gap-4 overflow-x-auto px-3 pt-1 scroll-px-3 snap-x snap-mandatory motion-safe:scroll-smooth pb-2 rounded-xl",
            FOCUS_RING_WELL
          )}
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
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Zoom ${screen.caption} screen`}
                className={cn(
                  "group relative block w-full overflow-hidden rounded-xl border border-slate-200/90 dark:border-[var(--ax-line)]/70 bg-white dark:bg-[var(--ax-surface)] shadow-xs cursor-zoom-in",
                  FOCUS_RING_BASE,
                  orientation === "portrait" ? "aspect-[9/19]" : "aspect-[16/9]"
                )}
              >
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  fill
                  preload={index < 2}
                  sizes={
                    orientation === "portrait"
                      ? "(max-width: 640px) 205px, 230px"
                      : "(max-width: 640px) 86vw, 540px"
                  }
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200/90 dark:border-[var(--ax-line)] bg-white/95 dark:bg-[var(--ax-panel)]/95 text-slate-700 dark:text-[color:var(--ax-ink)] shadow-xs opacity-85 sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
              <figcaption className="mt-2 flex items-center justify-between gap-2 font-mono text-[11px] text-slate-600 dark:text-[color:var(--ax-muted)] px-0.5">
                <span className="truncate">{screen.caption}</span>
                <span className="text-slate-600 dark:text-[color:var(--ax-subtle)] shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Card>

      <ImageLightbox
        screens={screens}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelect={setActiveIndex}
      />
    </>
  );
}
