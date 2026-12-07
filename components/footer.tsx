"use client";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, Check, Mail } from "lucide-react";
import { motion } from "motion/react";
import SocialIcon from "@/components/social-icons";
import { REPO_URL, SITE_EMAIL, SOCIAL_LINKS, type SocialId } from "@/lib/site";

const footerOrder: SocialId[] = ["x", "github", "linkedin"];
const LINE_EASE = [0.32, 0.72, 0, 1] as const;

function formatIstTime(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

/** Site-wide editorial footer with tapering signature break line, social links, copy email, IST clock, and back-to-top action. */
export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setIstTime(formatIstTime(new Date()));
    const clock = setInterval(() => {
      setIstTime(formatIstTime(new Date()));
    }, 30_000);

    return () => {
      clearInterval(clock);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_EMAIL);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_EMAIL}`;
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="pt-8 pb-12 mt-10 flex flex-col items-center text-center">
      {/* Tapering horizontal rule interrupted by signature wordmark */}
      <div className="w-full flex items-center gap-4 sm:gap-5">
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.55, ease: LINE_EASE }}
          viewport={{ once: true, amount: 0.5 }}
          className="h-px flex-1 origin-right bg-gradient-to-r from-transparent via-slate-300/75 to-slate-300 dark:via-[#4b4a48]/70 dark:to-[#efd395]/35"
        />

        <motion.p
          initial={{ opacity: 0, y: 4 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
          className="[font-family:var(--font-signature)] text-3xl sm:text-[34px] leading-none text-slate-800 dark:text-[#f2efe8] select-none shrink-0 px-1"
        >
          Tushar
        </motion.p>

        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.55, ease: LINE_EASE }}
          viewport={{ once: true, amount: 0.5 }}
          className="h-px flex-1 origin-left bg-gradient-to-l from-transparent via-slate-300/75 to-slate-300 dark:via-[#4b4a48]/70 dark:to-[#efd395]/35"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
        {footerOrder.map((id) => {
          const item = SOCIAL_LINKS[id];
          return (
            <Link
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
            >
              <SocialIcon id={item.id} variant="outline" className="w-4 h-4" />
              <span>{item.name}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label="Copy email address"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#efd395] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
        >
          {copied ? (
            <>
              <Check
                className="w-4 h-4 text-emerald-600 dark:text-[#efd395]"
                aria-hidden="true"
              />
              <span className="text-slate-900 dark:text-[#efd395]">
                Copied email
              </span>
            </>
          ) : (
            <>
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Email</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-6 space-y-1 text-sm text-slate-500 dark:text-[#777674] leading-relaxed">
        <p>Something personal, built by AI, me, and lots of migraine meds.</p>
        <p>
          Inspired by places across the internet. Here&apos;s the{" "}
          <Link
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-800 dark:text-[#f2efe8] underline decoration-dotted decoration-2 decoration-slate-400 dark:decoration-[#a4a4a4]/80 underline-offset-[5px] hover:text-slate-950 dark:hover:text-[#efd395] hover:decoration-slate-950 dark:hover:decoration-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
          >
            code
          </Link>
          .
        </p>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] text-slate-400 dark:text-[#777674]">
        <span>Bangalore{istTime ? ` · ${istTime} IST` : ", IN"}</span>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={handleBackToTop}
          className="group inline-flex items-center gap-1 hover:text-slate-800 dark:hover:text-[#efd395] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 dark:focus-visible:ring-offset-[#131313] rounded-sm"
        >
          <span>Back to top</span>
          <ArrowUp
            className="w-3 h-3 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </footer>
  );
}
