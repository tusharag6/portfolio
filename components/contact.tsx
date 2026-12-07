"use client";
import Link from "next/link";
import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const contactLinks = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/tusharag6",
    handle: "in/tusharag6",
  },
  {
    name: "GitHub",
    href: "https://github.com/tusharag6",
    handle: "@tusharag6",
  },
  {
    name: "X",
    href: "https://x.com/tusharag6",
    handle: "@tusharag6",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="pb-12 scroll-mt-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        viewport={{ once: true, margin: "-30px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10"
      >
        <div>
          <h2 className="font-semibold text-2xl tracking-tight text-slate-950">
            Get in touch
          </h2>
        </div>

        <div className="md:col-span-2">
          <p className="text-base text-slate-600 leading-relaxed max-w-xl">
            Want to collaborate, discuss a project, or just say hello? You can
            reach me through any of the links below, or check out my résumé.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {contactLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 hover:border-slate-300 hover:text-slate-950 hover:shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
              >
                <span className="font-medium text-slate-900">{item.name}</span>
                <span className="font-mono text-xs text-slate-500">
                  {item.handle}
                </span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-slate-400 transition-transform duration-200 group-hover:text-slate-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
