"use client";
import Link from "next/link";
import React, { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUp, Check, Mail } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import SocialIcon from "@/components/social-icons";
import { EASE_SMOOTH } from "@/lib/motion";
import { REPO_URL, SITE_EMAIL, SOCIAL_LINKS, SOCIAL_ORDER } from "@/lib/site";

const SIGNATURE_STROKES = [
  {
    id: "t-crossbar",
    d: "M 18 14 Q 33 9 49 13",
    width: 16,
    delay: 0.05,
    duration: 0.22,
  },
  {
    id: "t-stem",
    d: "M 35 12 Q 31 24 27 38",
    width: 16,
    delay: 0.23,
    duration: 0.22,
  },
  {
    id: "ush-loop",
    d: "M 41 29 Q 48 36 54 27 Q 60 35 66 26 C 70 19 75 9 79 11 C 82 13 76 31 80 34",
    width: 18,
    delay: 0.4,
    duration: 0.38,
  },
  {
    id: "har-tail",
    d: "M 79 29 Q 85 24 89 32 C 94 25 100 24 104 32 C 109 26 116 25 129 26",
    width: 20,
    delay: 0.72,
    duration: 0.36,
  },
] as const;

function formatIstTime(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

let cachedIstMinute = -1;
let cachedIstTime = "";

function getIstTimeSnapshot(): string {
  const minute = Math.floor(Date.now() / 60_000);
  if (minute !== cachedIstMinute) {
    cachedIstMinute = minute;
    cachedIstTime = formatIstTime(new Date(minute * 60_000));
  }
  return cachedIstTime;
}

function getIstTimeServerSnapshot(): string | null {
  return null;
}

function subscribeIstClock(onStoreChange: () => void) {
  const clock = setInterval(onStoreChange, 30_000);
  return () => clearInterval(clock);
}

/** Handwritten Satisfy signature revealed sequentially from T to r via stroke masking. */
function AnimatedSignature({ active }: { active: boolean }) {
  const rawId = useId();
  const maskId = `sig-mask-${rawId.replace(/:/g, "")}`;
  return (
    <div className="relative shrink-0 px-1 select-none">
      <span className="sr-only">Tushar</span>
      <svg
        viewBox="0 0 144 50"
        aria-hidden="true"
        className="w-[126px] sm:w-[144px] h-auto text-slate-800 dark:text-[#f2efe8] overflow-visible"
      >
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="144" height="50">
            <rect width="144" height="50" fill="black" />
            {SIGNATURE_STROKES.map((stroke) => (
              <motion.path
                key={stroke.id}
                d={stroke.d}
                fill="none"
                stroke="white"
                strokeWidth={stroke.width}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={
                  active
                    ? { pathLength: 1, opacity: 1 }
                    : { pathLength: 0, opacity: 0 }
                }
                transition={{
                  pathLength: {
                    delay: stroke.delay,
                    duration: stroke.duration,
                    ease: "easeInOut",
                  },
                  opacity: { delay: stroke.delay, duration: 0.04 },
                }}
              />
            ))}
            {/* Guarantees full glyph edges remain crisp once the pen finishes r */}
            <motion.rect
              x="0"
              y="0"
              width="144"
              height="50"
              fill="white"
              initial={{ opacity: 0 }}
              animate={active ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 1.0, duration: 0.2 }}
            />
          </mask>
        </defs>
        <text
          x="72"
          y="35"
          textAnchor="middle"
          fill="currentColor"
          className="motion-reduce:[mask:none]"
          mask={`url(#${maskId})`}
          style={{
            fontFamily: "var(--font-signature)",
            fontSize: "34px",
          }}
        >
          Tushar
        </text>
      </svg>
    </div>
  );
}

/** Site-wide editorial footer with animated signature break line, social links, copy email, IST clock, and back-to-top action. */
export default function Footer() {
  const [copyFailed, setCopyFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const istTime = useSyncExternalStore(
    subscribeIstClock,
    getIstTimeSnapshot,
    getIstTimeServerSnapshot
  );
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const breakRef = useRef<HTMLDivElement>(null);
  const isBreakInView = useInView(breakRef, { once: true, amount: 0.25 });

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_EMAIL);
      setCopyFailed(false);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyFailed(true);
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0 });
  };

  return (
    <footer className="pt-8 pb-12 mt-10 flex flex-col items-center text-center">
      {/* Tapering horizontal rule interrupted by pen-drawn signature */}
      <div ref={breakRef} className="w-full flex items-center gap-4 sm:gap-5">
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={
            isBreakInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }
          }
          transition={{ delay: 0.72, duration: 0.6, ease: EASE_SMOOTH }}
          className="h-px flex-1 origin-right bg-gradient-to-r from-transparent via-slate-300/75 to-slate-300 dark:via-[#4b4a48]/70 dark:to-[#efd395]/35"
        />

        <AnimatedSignature active={isBreakInView} />

        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={
            isBreakInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }
          }
          transition={{ delay: 0.72, duration: 0.6, ease: EASE_SMOOTH }}
          className="h-px flex-1 origin-left bg-gradient-to-l from-transparent via-slate-300/75 to-slate-300 dark:via-[#4b4a48]/70 dark:to-[#efd395]/35"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4, ease: EASE_SMOOTH }}
        viewport={{ once: true, amount: 0.25 }}
        className="flex flex-col items-center"
      >
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
          {SOCIAL_ORDER.map((id) => {
            const item = SOCIAL_LINKS[id];
            return (
              <Link
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313] rounded-sm"
              >
                <SocialIcon id={item.id} variant="outline" className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={copied ? "Email copied" : "Copy email address"}
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#efd395] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313] rounded-sm"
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
                  <Check
                    className="w-4 h-4 text-emerald-600 dark:text-[#efd395]"
                    aria-hidden="true"
                  />
                  <span className="text-slate-900 dark:text-[#efd395]">
                    Copied email
                  </span>
                </motion.span>
              ) : (
                <motion.span
                  key="email"
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email</span>
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <span role="status" className={copyFailed ? "font-mono text-xs" : "sr-only"}>
            {copyFailed ? "Could not copy the email address. Try again." : copied ? "Email copied" : ""}
          </span>
        </div>

        <div className="mt-6 space-y-1 text-sm text-slate-500 dark:text-[#92908c] leading-relaxed">
          <p>Something personal, built by AI, me, and lots of migraine meds.</p>
          <p>
            Inspired by places across the internet. Here&apos;s the{" "}
            <Link
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-slate-800 dark:text-[#f2efe8] underline decoration-dotted decoration-2 decoration-slate-400 dark:decoration-[#a4a4a4]/80 underline-offset-[5px] hover:text-slate-950 dark:hover:text-[#efd395] hover:decoration-slate-950 dark:hover:decoration-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313] rounded-sm"
            >
              code
            </Link>
            .
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] text-slate-600 dark:text-[#92908c]">
          <span>Bangalore{istTime ? ` · ${istTime} IST` : ", IN"}</span>
          <span aria-hidden="true">·</span>
          <Link
            href="/privacy"
            className="inline-flex items-center hover:text-slate-800 dark:hover:text-[#efd395] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313] rounded-sm"
          >
            Privacy
          </Link>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex items-center gap-1 hover:text-slate-800 dark:hover:text-[#efd395] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#131313] rounded-sm"
          >
            <span>Back to top</span>
            <ArrowUp
              className="w-3 h-3 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
