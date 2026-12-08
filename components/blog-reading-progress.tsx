"use client";

import { motion, useScroll } from "motion/react";

export default function BlogReadingProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }}
    className="fixed inset-x-0 top-0 z-40 h-0.5 origin-left bg-slate-950 dark:bg-[#efd395] pointer-events-none" />;
}
