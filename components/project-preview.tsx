"use client";
import Image from "next/image";
import React, { useState } from "react";
import { ZoomIn } from "lucide-react";
import { Card } from "@/components/ui/card";
import { FOCUS_RING_WELL } from "@/components/ui/styles";
import { cn } from "@/lib/utils";
import ImageLightbox from "@/components/image-lightbox";

type ProjectPreviewProps = {
  src: string;
  alt: string;
  title: string;
};

export default function ProjectPreview({
  src,
  alt,
  title,
}: ProjectPreviewProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Card variant="well" radius="2xl" className="mt-8 p-4 sm:p-8">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Zoom ${title} screenshot`}
          className={cn(
            "group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200/90 dark:border-[#4b4a48]/70 bg-white dark:bg-[#1b1b1a] shadow-sm cursor-zoom-in",
            FOCUS_RING_WELL
          )}
        >
          <Image
            src={src}
            alt={alt}
            fill
            preload
            sizes="(max-width: 768px) 100vw, 832px"
            className="object-contain"
          />
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 dark:border-[#4b4a48] bg-white/95 dark:bg-[#262625]/95 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:text-[#f2efe8] shadow-xs opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity">
            <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Zoom</span>
          </span>
        </button>
      </Card>

      <ImageLightbox
        screens={[{ src, alt, caption: title }]}
        activeIndex={isOpen ? 0 : null}
        onClose={() => setIsOpen(false)}
        onSelect={() => {}}
      />
    </>
  );
}
