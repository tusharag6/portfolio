"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import SocialIcon from "@/components/social-icons";
import { EASE_FLUID } from "@/lib/motion";
import { SITE_EMAIL, SOCIAL_LINKS, SOCIAL_ORDER } from "@/lib/site";

export default function Hero() {
  const [copyFailed, setCopyFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_EMAIL);
      setCopyFailed(false);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyFailed(true);
    }
  };

  return (
    <section className="pt-4 pb-14 mb-14">
      <div className="max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_FLUID }}
          className="flex items-start justify-between gap-6"
        >
          <div>
            <h1 className="font-semibold text-3xl sm:text-4xl tracking-tight text-slate-950 dark:text-[#f2efe8]">
              Hello, I&apos;m Tushar.
            </h1>
            <p className="mt-2 text-slate-500 dark:text-[#a4a4a4] font-normal text-xl sm:text-2xl tracking-tight">
              Internet native. Endlessly curious.
            </p>
          </div>
          <Image
            src="/dp.png"
            width={80}
            height={80}
            preload
            alt="Portrait of Tushar Agrawal"
            className="rounded-2xl shrink-0 ring-1 ring-slate-200/80 dark:ring-[#4b4a48]/80 shadow-xs object-cover"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06, ease: EASE_FLUID }}
          className="text-slate-600 dark:text-[#a4a4a4] text-base sm:text-lg leading-relaxed mt-6"
        >
          A software engineer based in Bangalore, building for the web and
          exploring the engineering behind it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.12, ease: EASE_FLUID }}
          className="flex flex-wrap items-center gap-x-4 gap-y-3 mt-8"
        >
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={handleCopyEmail}
            aria-label={copied ? "Email copied" : "Copy my email address"}
            className="inline-flex items-center gap-1.5 bg-slate-950 hover:bg-slate-800 dark:bg-[#efd395] dark:hover:bg-[#f5dfa9] font-mono text-xs font-medium rounded-full px-5 py-2.5 text-white dark:text-[#131313] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="copied"
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.15 }}
                >
                  Copy my email
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
          <span role="status" className={copyFailed ? "font-mono text-xs" : "sr-only"}>
            {copyFailed ? "Could not copy the email address. Try again." : copied ? "Email copied" : ""}
          </span>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-700 hover:text-slate-950 dark:text-[#f2efe8] dark:hover:text-[#efd395] border border-slate-300 dark:border-[#4b4a48]/80 bg-white hover:bg-slate-100/70 dark:bg-[#1b1b1a] dark:hover:bg-[#262625] rounded-full px-4 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313]"
          >
            <span>
              View résumé
              <span className="sr-only"> (PDF, opens in new tab)</span>
            </span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <div className="flex items-center gap-3.5 pl-1">
            {SOCIAL_ORDER.map((id) => {
              const item = SOCIAL_LINKS[id];
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.name}
                  className="inline-flex items-center justify-center text-slate-500 hover:text-slate-950 dark:text-[#a4a4a4] dark:hover:text-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313] rounded-sm"
                >
                  <SocialIcon
                    id={item.id}
                    variant="solid"
                    className="w-5 h-5"
                  />
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
