"use client";
import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { FOCUS_RING_BASE } from "@/components/ui/styles";
import type { BlogHeading } from "@/lib/blog";
import { cn } from "@/lib/utils";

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
    <Card
      asChild
      variant="subtle"
      radius="xl"
      className="p-4 lg:border-0 lg:bg-transparent lg:dark:bg-transparent lg:shadow-none lg:p-0"
    >
      <nav aria-label="On this page">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="blog-headings"
          onClick={() => setExpanded(!expanded)}
          className={cn(
            "lg:hidden inline-flex items-center font-mono text-xs text-slate-700 dark:text-[color:var(--ax-ink)] hover:text-slate-950 dark:hover:text-[color:var(--ax-accent)] transition-colors cursor-pointer rounded-sm",
            FOCUS_RING_BASE
          )}
        >
          {expanded ? "Hide" : "Show"} table of contents
        </button>
        <p className="hidden lg:block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[color:var(--ax-accent)]">
          On this page
        </p>
        <ul
          id="blog-headings"
          className={`${expanded ? "block" : "hidden"} lg:block mt-3 space-y-2 border-l border-slate-200 dark:border-[var(--ax-line)]/60 pl-3`}
        >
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
                  className={cn(
                    "block text-xs leading-snug transition-colors rounded-sm",
                    FOCUS_RING_BASE,
                    isActive
                      ? "font-medium text-slate-950 dark:text-[color:var(--ax-accent)]"
                      : "text-slate-500 dark:text-[color:var(--ax-muted)] hover:text-slate-950 dark:hover:text-[color:var(--ax-ink)]"
                  )}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </Card>
  );
}
