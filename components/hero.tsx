"use client";
import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import SocialIcon from "@/components/social-icons";
import { PillButton } from "@/components/ui/pill-button";
import { SlideArrow } from "@/components/ui/slide-arrow";
import { FOCUS_RING_LINK } from "@/components/ui/styles";
import { EASE_FLUID } from "@/lib/motion";
import { SITE_EMAIL, SOCIAL_LINKS, SOCIAL_ORDER } from "@/lib/site";
import { useCopyToClipboard } from "@/lib/use-copy-to-clipboard";
import { cn } from "@/lib/utils";

export default function Hero() {
  const { copied, copyFailed, copy } = useCopyToClipboard();

  return (
    <section className="pt-4 pb-14 mb-14">
      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] items-center gap-6 sm:gap-10">
        <div className="max-w-xl min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_FLUID }}
          >
            <h1 className="font-semibold text-3xl sm:text-4xl tracking-tight text-slate-950 dark:text-[color:var(--ax-ink)] text-balance">
              Hello, I&apos;m Tushar.
            </h1>
            <p className="mt-2 text-slate-500 dark:text-[color:var(--ax-muted)] font-normal text-xl sm:text-2xl tracking-tight">
              Internet native. Endlessly curious.
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: EASE_FLUID }}
            className="text-slate-600 dark:text-[color:var(--ax-muted)] text-base sm:text-lg leading-relaxed text-pretty mt-6"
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
            <PillButton asChild variant="primary" size="lg">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  if (window.matchMedia("(max-width: 639px)").matches) {
                    window.location.href = `mailto:${SITE_EMAIL}`;
                  } else {
                    void copy(SITE_EMAIL);
                  }
                }}
                aria-label={copied ? "Email copied" : "Email me"}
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
                      <span className="sm:hidden">Email me</span>
                      <span className="hidden sm:inline">Copy my email</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </PillButton>
            <span
              role="status"
              className={
                copyFailed
                  ? "font-mono text-xs text-amber-800 dark:text-[color:var(--ax-accent)]"
                  : "sr-only"
              }
            >
              {copyFailed
                ? `Clipboard unavailable — email ${SITE_EMAIL}`
                : copied
                  ? "Email copied"
                  : ""}
            </span>

            <PillButton asChild variant="secondary" size="md">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <span>
                  View résumé
                  <span className="sr-only"> (PDF, opens in new tab)</span>
                </span>
                <SlideArrow direction="up-right" />
              </a>
            </PillButton>

            <div className="flex shrink-0 items-center gap-4">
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
                    className={cn(
                      "inline-flex min-h-10 min-w-10 items-center justify-center text-slate-500 hover:text-slate-950 dark:text-[color:var(--ax-muted)] dark:hover:text-[color:var(--ax-accent)] transition-colors",
                      FOCUS_RING_LINK
                    )}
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

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06, ease: EASE_FLUID }}
          className="hidden sm:block sm:justify-self-end p-2 rounded-[1.25rem] border border-slate-200/90 dark:border-[var(--ax-line)]/70 bg-white/80 dark:bg-[var(--ax-surface)]/80"
        >
          <Image
            src="/dp.png"
            width={112}
            height={112}
            preload
            alt="Portrait of Tushar Agrawal"
            className="w-[112px] h-[112px] rounded-xl ring-1 ring-slate-200/80 dark:ring-[var(--ax-line)]/80 object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
