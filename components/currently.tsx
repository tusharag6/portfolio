"use client";
import React from "react";
import { BookOpen, Headphones } from "lucide-react";
import { motion } from "motion/react";
import { books, tracks } from "@/lib/currently";
import {
  SECTION_REVEAL,
  STAGGER_ITEM,
  VIEWPORT_ONCE,
  makeStaggerContainer,
} from "@/lib/motion";

const bookListVariants = makeStaggerContainer(0.04, 0.05);
const trackListVariants = makeStaggerContainer(0.05, 0.08);

/** Home section showcasing current books and tracks in a balanced 2-column layout. */
export default function Currently() {
  return (
    <section id="currently" className="pb-6 scroll-mt-10">
      <motion.div {...SECTION_REVEAL}>
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-8">
          <div>
            <h2 className="font-semibold text-2xl tracking-tight text-slate-950 dark:text-[#f2efe8]">
              Currently
            </h2>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-[#a4a4a4] leading-relaxed">
              Books on my nightstand and tracks currently on rotation.
            </p>
          </div>
          <p className="font-mono text-[11px] text-slate-400 dark:text-[#777674] shrink-0">
            Updated Dec 2026
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start">
          <div>
            <h3 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#efd395] mb-4">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reading</span>
            </h3>

            <motion.ul
              variants={bookListVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="divide-y divide-slate-200/80 dark:divide-[#4b4a48]/55"
            >
              {books.map((book) => (
                <motion.li
                  key={book.title}
                  variants={STAGGER_ITEM}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                >
                  <div className="min-w-0">
                    <h4 className="text-base font-medium text-slate-950 dark:text-[#f2efe8]">
                      {book.title}
                    </h4>
                    <p className="mt-0.5 text-sm text-slate-600 dark:text-[#a4a4a4]">
                      {book.series
                        ? `${book.author} · ${book.series}`
                        : book.author}
                    </p>
                  </div>

                  <span
                    className={
                      book.status === "reading"
                        ? "inline-flex items-center rounded-full bg-amber-50 dark:bg-[#efd395]/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-800 dark:text-[#efd395] ring-1 ring-inset ring-amber-600/20 dark:ring-[#efd395]/35 shrink-0"
                        : "inline-flex items-center rounded-full bg-slate-100 dark:bg-[#262625] px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:text-[#a4a4a4] ring-1 ring-inset ring-slate-200/80 dark:ring-[#4b4a48]/60 shrink-0"
                    }
                  >
                    {book.status === "reading" ? "Reading" : "Read"}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <div>
            <h3 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#efd395] mb-4">
              <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Listening</span>
            </h3>

            <motion.ul
              variants={trackListVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="divide-y divide-slate-200/80 dark:divide-[#4b4a48]/55"
            >
              {tracks.map((track, index) => (
                <motion.li
                  key={track.title}
                  variants={STAGGER_ITEM}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-4"
                >
                  <span className="font-mono text-xs text-slate-400 dark:text-[#777674] tabular-nums shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-base font-medium text-slate-950 dark:text-[#f2efe8]">
                      {track.title}
                    </h4>
                    <p className="mt-0.5 text-sm text-slate-600 dark:text-[#a4a4a4]">
                      {track.artist}
                    </p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
