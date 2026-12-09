"use client";
import React, { useEffect, useRef } from "react";
import { FOCUS_RING_CARD } from "@/components/ui/styles";

export default function BlogArticleBody({
  html,
}: {
  html: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const cleanups: (() => void)[] = [];
    const pres = Array.from(root.querySelectorAll("pre"));

    for (const pre of pres) {
      const wrapper = pre.closest(".code-block");
      if (!wrapper) continue;

      pre.tabIndex = 0;
      const codeEl = pre.querySelector("code");
      const language =
        pre.getAttribute("data-language") ||
        codeEl?.getAttribute("data-language") ||
        "";

      const toolbar = document.createElement("div");
      toolbar.setAttribute("data-code-toolbar", "true");
      toolbar.className =
        "absolute top-2.5 right-3 left-4 flex items-center justify-between gap-2 pointer-events-none";

      const langSpan = document.createElement("span");
      langSpan.className =
        "font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-[#92908c]";
      langSpan.textContent = language;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Copy";
      btn.setAttribute("aria-live", "polite");
      btn.className = `pointer-events-auto ${FOCUS_RING_CARD} rounded-md border border-slate-200 dark:border-[#4b4a48]/80 bg-slate-50/90 dark:bg-[#262625] px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#efd395] hover:border-slate-300 dark:hover:border-[#efd395]/50 transition-colors cursor-pointer`;

      let timer: ReturnType<typeof setTimeout> | undefined;
      const onClick = async () => {
        const text = codeEl?.textContent ?? "";
        if (timer) clearTimeout(timer);
        try {
          if (!navigator?.clipboard?.writeText) {
            throw new Error("Clipboard API unavailable");
          }
          await navigator.clipboard.writeText(text);
          btn.textContent = "Copied";
          timer = setTimeout(() => {
            btn.textContent = "Copy";
          }, 1800);
        } catch {
          btn.textContent = "Copy failed";
          timer = setTimeout(() => {
            btn.textContent = "Copy";
          }, 2400);
        }
      };

      btn.addEventListener("click", onClick);
      toolbar.appendChild(langSpan);
      toolbar.appendChild(btn);
      wrapper.prepend(toolbar);

      cleanups.push(() => {
        btn.removeEventListener("click", onClick);
        if (timer) clearTimeout(timer);
        toolbar.remove();
      });
    }

    return () => {
      for (const cleanup of cleanups) {
        cleanup();
      }
    };
  }, [html]);

  return (
    <div
      ref={containerRef}
      className="prose-blog mt-8 pb-8"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
