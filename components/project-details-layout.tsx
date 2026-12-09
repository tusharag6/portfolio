"use client";
import React, { useState } from "react";
import { Maximize2, PanelRight } from "lucide-react";
import { motion } from "motion/react";
import { PillButton } from "@/components/ui/pill-button";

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
        <PillButton asChild variant="subtle" size="sm">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => setIsFullWidth((prev) => !prev)}
            aria-pressed={isFullWidth}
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
        </PillButton>
      </div>

      <div className={isFullWidth ? "space-y-8" : "grid gap-8 md:grid-cols-3"}>
        <div className="min-w-0 space-y-8 md:col-span-2 [&_p]:max-w-prose [&_ul]:max-w-prose">
          {mainContent}
        </div>
        <aside className={isFullWidth ? "grid gap-8 md:grid-cols-2" : "space-y-8"}>
          {stackSection}
          {articleSection}
        </aside>
      </div>
    </div>
  );
}
