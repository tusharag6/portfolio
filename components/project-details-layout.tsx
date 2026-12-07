"use client";
import React, { useState } from "react";
import { Maximize2, PanelRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_FLUID } from "@/lib/motion";

type ProjectDetailsLayoutProps = {
  mainContent: React.ReactNode;
  stackSection: React.ReactNode;
  articleSection?: React.ReactNode;
};

export default function ProjectDetailsLayout({
  mainContent,
  stackSection,
  articleSection,
}: ProjectDetailsLayoutProps) {
  const [isFullWidth, setIsFullWidth] = useState(false);

  return (
    <div className="mt-8 pb-4">
      <div className="hidden md:flex justify-end mb-4">
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => setIsFullWidth((prev) => !prev)}
          aria-pressed={isFullWidth}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-[#4b4a48]/70 bg-white dark:bg-[#1b1b1a] px-3 py-1.5 font-mono text-[11px] text-slate-600 dark:text-[#a4a4a4] hover:border-slate-300 dark:hover:border-[#efd395]/50 hover:text-slate-950 dark:hover:text-[#f2efe8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313]"
        >
          {isFullWidth ? (
            <>
              <PanelRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sidebar layout</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Full width</span>
            </>
          )}
        </motion.button>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {isFullWidth ? (
          <motion.div
            key="full"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_FLUID }}
            className="space-y-8"
          >
            <aside className="pb-6 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className={articleSection ? "md:col-span-2" : "md:col-span-3"}>
                {stackSection}
              </div>
              {articleSection && <div>{articleSection}</div>}
            </aside>
            <div className="space-y-8">{mainContent}</div>
          </motion.div>
        ) : (
          <motion.div
            key="sidebar"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_FLUID }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div className="md:col-span-2 space-y-8">{mainContent}</div>
            <aside className="space-y-8">
              {stackSection}
              {articleSection}
            </aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
