"use client";
import React from "react";
import { motion } from "motion/react";
import {
  SECTION_REVEAL,
  STAGGER_ITEM,
  VIEWPORT_ONCE,
  makeStaggerContainer,
} from "@/lib/motion";

const backgroundItems = [
  {
    id: 1,
    period: "Aug 2025 — Present",
    title: "Capgemini Technology Services India",
    detail: "Software Engineer · Bangalore",
    category: "Experience",
  },
  {
    id: 2,
    period: "Dec 2021 — Jun 2025",
    title: "Silicon University, Odisha",
    detail: "B.Tech in Computer Engineering",
    category: "Education",
  },
];

const listVariants = makeStaggerContainer(0.06, 0.05);

const Education = () => {
  return (
    <section id="background" className="pb-14 mb-14 scroll-mt-10">
      <motion.div
        {...SECTION_REVEAL}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10"
      >
        <div>
          <h2 className="font-semibold text-2xl tracking-tight text-slate-950 dark:text-[#f2efe8]">
            Background
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-[#a4a4a4] leading-relaxed max-w-xs">
            Software Engineer at Capgemini in Bangalore; computer engineering
            graduate building full-stack web and mobile apps.
          </p>
        </div>

        <motion.ul
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="md:col-span-2 divide-y divide-slate-200/80 dark:divide-[#4b4a48]/55"
        >
          {backgroundItems.map((item, index) => (
            <motion.li
              key={item.id}
              variants={STAGGER_ITEM}
              className={
                index === 0
                  ? "pb-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6"
                  : "pt-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6"
              }
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 dark:text-[#777674]">
                  {item.category}
                </p>
                <h3 className="text-base font-medium text-slate-950 dark:text-[#f2efe8] mt-0.5">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-[#a4a4a4]">
                  {item.detail}
                </p>
              </div>
              <time className="font-mono text-xs text-slate-500 dark:text-[#777674] shrink-0">
                {item.period}
              </time>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
};

export default Education;
