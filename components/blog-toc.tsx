"use client";
import React, { useEffect, useState } from "react";
import type { BlogHeading } from "@/lib/blog";

export default function BlogToc({ headings }: { headings: BlogHeading[] }) {
  const [expanded, setExpanded] = useState(false);
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.target.getBoundingClientRect().top -
              b.target.getBoundingClientRect().top
          );
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 2) {
    return null;
  }

  return (
    <nav
      aria-label="On this page"
      className="rounded-xl border border-slate-200/90 dark:border-[#4b4a48]/60 bg-white/80 dark:bg-[#1b1b1a]/80 p-4 lg:border-0 lg:bg-transparent lg:dark:bg-transparent lg:p-0"
    >
      <button type="button" aria-expanded={expanded} aria-controls="blog-headings" onClick={() => setExpanded(!expanded)} className="lg:hidden font-mono text-xs">{expanded ? "Hide" : "Show"} table of contents</button>
      <p className="hidden lg:block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#efd395]">
        On this page
      </p>
      <ul id="blog-headings" className={`${expanded ? "block" : "hidden"} lg:block mt-3 space-y-2 border-l border-slate-200 dark:border-[#4b4a48]/60 pl-3`}>
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          return (
            <li
              key={heading.id}
              className={heading.level === 3 ? "pl-3" : undefined}
            >
              <a
                href={`#${heading.id}`}
                onClick={() => setActiveId(heading.id)}
                className={`block text-xs leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] rounded-sm ${
                  isActive
                    ? "font-medium text-slate-950 dark:text-[#efd395]"
                    : "text-slate-500 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#f2efe8]"
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
