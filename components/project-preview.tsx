"use client";
import Image from "next/image";
import React, { useState } from "react";
import { ZoomIn } from "lucide-react";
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
      <div className="mt-8 rounded-2xl border border-slate-200/90 dark:border-[#4b4a48]/60 bg-slate-100/75 dark:bg-[#1b1b1a] p-4 sm:p-8">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Zoom ${title} screenshot`}
          className="group relative block aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200/90 dark:border-[#4b4a48]/70 bg-white shadow-sm cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1b1b1a]"
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 832px"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
          />
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 dark:border-[#4b4a48] bg-white/95 dark:bg-[#262625]/95 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:text-[#f2efe8] shadow-xs opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity">
            <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Zoom</span>
          </span>
        </button>
      </div>

      <ImageLightbox
        screens={[{ src, alt, caption: title }]}
        activeIndex={isOpen ? 0 : null}
        onClose={() => setIsOpen(false)}
        onSelect={() => {}}
      />
    </>
  );
}
