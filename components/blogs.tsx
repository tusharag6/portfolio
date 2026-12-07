"use client";
import React from "react";
import { motion } from "motion/react";

const Blogs = () => {
  return (
    <section
      id="blog"
      className="pb-14 border-b border-slate-200/80 mb-14 scroll-mt-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        viewport={{ once: true, margin: "-30px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10"
      >
        <div>
          <h2 className="font-semibold text-2xl tracking-tight text-slate-950">
            Blog
          </h2>
          <p className="mt-2 text-sm text-slate-500 leading-relaxed max-w-xs">
            Notes on engineering, side projects, and lessons from building.
          </p>
        </div>

        <div className="md:col-span-2">
          <div className="rounded-xl border border-dashed border-slate-300/90 bg-white/70 p-6">
            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
              Publishing soon
            </span>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              No articles published yet—first posts are on the way over the
              next few days.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Blogs;
