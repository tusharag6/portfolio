"use client";
import Link from "next/link";
import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { motion } from "motion/react";

const EMAIL = "tushar.code.inbox@gmail.com";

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
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: mailto link remains directly clickable.
    }
  };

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
          <h2 className="font-semibold text-2xl tracking-tight text-slate-950 dark:text-[#f2efe8]">
            Get in touch
          </h2>
        </div>

        <div className="md:col-span-2">
          <p className="text-base text-slate-600 dark:text-[#a4a4a4] leading-relaxed max-w-xl">
            Want to collaborate, discuss a project, or just say hello? Email me
            directly or reach out on any of the profiles below.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 hover:bg-slate-800 dark:bg-[#efd395] dark:hover:bg-[#f5dfa9] px-4 py-2 font-mono text-xs font-medium text-white dark:text-[#131313] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313]"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              {EMAIL}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 dark:border-[#4b4a48]/80 bg-white dark:bg-[#1b1b1a] hover:bg-slate-100/70 dark:hover:bg-[#262625] px-3.5 py-2 font-mono text-xs font-medium text-slate-700 dark:text-[#f2efe8] hover:text-slate-950 dark:hover:text-[#efd395] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313]"
            >
              {copied ? (
                <>
                  <Check
                    className="w-3.5 h-3.5 text-emerald-600 dark:text-[#efd395]"
                    aria-hidden="true"
                  />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            {contactLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-[#4b4a48]/60 bg-white dark:bg-[#262625]/95 px-4 py-2 text-sm text-slate-700 dark:text-[#a4a4a4] hover:border-slate-300 dark:hover:border-[#efd395]/50 hover:text-slate-950 dark:hover:text-[#f2efe8] hover:shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131313]"
              >
                <span className="font-medium text-slate-900 dark:text-[#f2efe8]">
                  {item.name}
                </span>
                <span className="font-mono text-xs text-slate-500 dark:text-[#a4a4a4]">
                  {item.handle}
                </span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-slate-400 dark:text-[#777674] transition-transform duration-200 group-hover:text-slate-950 dark:group-hover:text-[#efd395] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
