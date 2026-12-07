"use client";
import React, { useEffect, useState } from "react";

export default function BlogReadingProgress({
  targetId = "blog-article",
}: {
  targetId?: string;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const target = document.getElementById(targetId);
      if (!target) return;

      const rect = target.getBoundingClientRect();
      const total = Math.max(1, target.offsetHeight - window.innerHeight * 0.65);
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      setProgress(Math.round((scrolled / total) * 100));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [targetId]);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-40 h-[2px] pointer-events-none bg-transparent"
    >
      <div
        className="h-full bg-slate-950 dark:bg-[#efd395] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
