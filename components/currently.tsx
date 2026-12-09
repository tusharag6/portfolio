"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Bookmark,
  Disc3,
  Quote,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useInView,
  useReducedMotion,
} from "motion/react";
import { Card } from "@/components/ui/card";
import { PillButton } from "@/components/ui/pill-button";
import { FOCUS_RING_BASE, FOCUS_RING_LINK } from "@/components/ui/styles";
import { books, tracks } from "@/lib/currently";
import { EASE_FLUID, EASE_SMOOTH, SECTION_REVEAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

const VINYL_TARGET_DPS = 72;

/** Home section ("Off the clock") pairing a tactile bookshelf with a Spotify-linked turntable. */
export default function Currently() {
  const [selectedBookId, setSelectedBookId] = useState(books[0].id);
  const [direction, setDirection] = useState(1);
  const [activeTrackId, setActiveTrackId] = useState(tracks[0].id);
  const [spinning, setSpinning] = useState(false);
  const prefersReduced = useReducedMotion();
  const deckRef = useRef<HTMLDivElement>(null);
  const bookRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const trackRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(deckRef);
  const discRotation = useMotionValue(0);
  const spinVelocityRef = useRef(0);

  useAnimationFrame((_, delta) => {
    if (!inView || prefersReduced) return;
    const dt = Math.min(delta, 50) / 1000;
    const targetVelocity = spinning && !prefersReduced ? VINYL_TARGET_DPS : 0;
    spinVelocityRef.current +=
      (targetVelocity - spinVelocityRef.current) * Math.min(1, dt * 4.5);

    if (spinVelocityRef.current > 0.05) {
      discRotation.set((discRotation.get() + spinVelocityRef.current * dt) % 360);
    }
  });

  const activeBookIndex = Math.max(
    0,
    books.findIndex((b) => b.id === selectedBookId)
  );
  const activeBook = books[activeBookIndex] ?? books[0];
  const activeTrack =
    tracks.find((t) => t.id === activeTrackId) ?? tracks[0];

  const handleSelectBook = (id: string, idx: number) => {
    setDirection(idx >= activeBookIndex ? 1 : -1);
    setSelectedBookId(id);
  };

  const handleBookKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIdx =
      e.key === "ArrowRight"
        ? (idx + 1) % books.length
        : (idx - 1 + books.length) % books.length;
    handleSelectBook(books[nextIdx].id, nextIdx);
    bookRefs.current[nextIdx]?.focus();
  };

  const handleTrackKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const nextIdx =
      e.key === "ArrowDown"
        ? (idx + 1) % tracks.length
        : (idx - 1 + tracks.length) % tracks.length;
    setActiveTrackId(tracks[nextIdx].id);
    trackRefs.current[nextIdx]?.focus();
  };

  const slideVariants = {
    enter: (dir: number) =>
      prefersReduced ? { opacity: 0 } : { opacity: 0, x: dir * 24 },
    center: { opacity: 1, x: 0 },
    exit: (dir: number) =>
      prefersReduced ? { opacity: 0 } : { opacity: 0, x: dir * -24 },
  };

  return (
    <section id="currently" className="pb-6 scroll-mt-10">
      <motion.div {...SECTION_REVEAL}>
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-8">
          <div>
            <h2 className="font-semibold text-2xl tracking-tight text-slate-950 dark:text-[color:var(--ax-ink)]">
              Off the clock
            </h2>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-[color:var(--ax-muted)] leading-relaxed">
              Books on my shelf and tracks on heavy rotation.
            </p>
          </div>
          <p className="font-mono text-[11px] text-slate-600 dark:text-[color:var(--ax-subtle)] shrink-0">
            Updated Dec 2026
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-stretch">
          {/* Left: Tactile Bookshelf */}
          <div className="flex flex-col">
            <div className="min-h-7 flex items-center justify-between mb-3.5">
              <h3 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[color:var(--ax-accent)]">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>On the shelf</span>
              </h3>
              <span className="font-mono text-[11px] text-slate-600 dark:text-[color:var(--ax-subtle)]">
                Select a spine
              </span>
            </div>

            <Card variant="subtle" radius="2xl" className="flex-1 flex flex-col p-5">
              <div className="flex items-end justify-between gap-1.5 sm:gap-2.5 border-b-4 border-slate-300/90 dark:border-[#3a3833] pt-2 pb-1">
                {books.map((book, idx) => {
                  const selected = book.id === activeBook.id;
                  return (
                    <motion.button
                      key={book.id}
                      ref={(el) => {
                        bookRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => handleSelectBook(book.id, idx)}
                      onKeyDown={(e) => handleBookKeyDown(e, idx)}
                      aria-label={`${book.title} by ${book.author}`}
                      title={`${book.title} — ${book.author}`}
                      aria-pressed={selected}
                      animate={{
                        y: selected ? -8 : 0,
                        rotate: selected ? -2 : 0,
                      }}
                      whileHover={{ y: selected ? -10 : -4 }}
                      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                      className={`group relative flex-1 min-w-0 ${book.spineHeight} overflow-hidden rounded-t-md border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[var(--ax-accent)] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[var(--ax-surface)] ${
                        book.spineImage
                          ? "border-slate-300/80 dark:border-[var(--ax-line)]/80 bg-slate-900"
                          : book.spineTone
                      } ${
                        selected
                          ? "shadow-lg ring-1 ring-slate-600/60 dark:ring-[var(--ax-accent)]/50"
                          : "hover:shadow-sm"
                      }`}
                    >
                      {book.spineImage ? (
                        <Image
                          src={book.spineImage}
                          alt={`${book.title} spine`}
                          fill
                          sizes="96px"
                          className="object-cover object-center"
                        />
                      ) : (
                        <>
                          {/* Subtle 3D cloth-spine crease & foil bands */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 shadow-[inset_3px_0_6px_rgba(255,255,255,0.18),inset_-4px_0_8px_rgba(0,0,0,0.32)]"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-x-1 top-2.5 h-px bg-current opacity-25"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-x-1 bottom-2.5 h-px bg-current opacity-25"
                          />

                          <div className="relative z-10 h-full px-1 py-3 flex flex-col items-center justify-between">
                            {book.status === "reading" ? (
                              <Bookmark
                                className="w-3 h-3 shrink-0 fill-current"
                                aria-hidden="true"
                              />
                            ) : (
                              <span className="h-3" aria-hidden="true" />
                            )}
                            <span
                              className="text-[11px] font-medium tracking-tight leading-none overflow-hidden text-ellipsis whitespace-nowrap flex-1 min-h-0"
                              style={{ writingMode: "vertical-rl" }}
                            >
                              {book.title}
                            </span>
                            <span aria-hidden="true" className="font-mono text-[11px]">
                              {book.initials}
                            </span>
                          </div>
                        </>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              <div className="relative mt-3.5 min-h-[134px] md:min-h-[122px]">
                <AnimatePresence
                  mode="popLayout"
                  custom={direction}
                  initial={false}
                >
                  <motion.div
                    key={activeBook.id}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.32, ease: EASE_SMOOTH }}
                    className="flex items-start gap-4"
                  >
                    <div className="relative w-[76px] aspect-[2/3] rounded-lg overflow-hidden border border-slate-200/90 dark:border-[var(--ax-line)]/70 bg-slate-100 dark:bg-[var(--ax-panel)] shrink-0 shadow-sm">
                      <Image
                        src={activeBook.cover}
                        alt={`${activeBook.title} cover`}
                        fill
                        sizes="76px"
                        className="object-cover"
                      />
                    </div>

                    <div className="relative min-w-0 flex-1 pt-0.5">
                      {activeBook.quote && (
                        <Quote
                          aria-hidden="true"
                          className="absolute right-0 bottom-0 w-10 h-10 text-slate-200/70 dark:text-[#2c2b29] pointer-events-none"
                        />
                      )}

                      <div className="flex items-center justify-between gap-2">
                        <span className={activeBook.status === "reading" ? "font-mono text-[11px] uppercase text-slate-950 dark:text-[color:var(--ax-accent)]" : "font-mono text-[11px] uppercase text-slate-600 dark:text-[color:var(--ax-muted)]"}>
                          {activeBook.status === "reading"
                            ? "Reading now"
                            : "Finished"}
                        </span>
                        <span className="font-mono text-[11px] text-slate-600 dark:text-[color:var(--ax-subtle)]">
                          {activeBook.year}
                        </span>
                      </div>

                      <h4 className="mt-0.5 text-base font-semibold tracking-tight text-slate-950 dark:text-[color:var(--ax-ink)] truncate">
                        {activeBook.title}
                      </h4>

                      <p className="text-xs text-slate-500 dark:text-[color:var(--ax-muted)]">
                        {activeBook.series
                          ? `${activeBook.author} · ${activeBook.series}`
                          : activeBook.author}
                      </p>

                      {activeBook.quote ? (
                        <p className="relative z-10 mt-2 text-xs italic text-slate-600 dark:text-[color:var(--ax-body)] leading-snug text-pretty">
                          &ldquo;{activeBook.quote}&rdquo;
                        </p>
                      ) : (
                        <p className="relative z-10 mt-2 font-mono text-xs text-slate-500 dark:text-[color:var(--ax-muted)]">
                          {activeBook.genre}
                        </p>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Card>
          </div>

          {/* Right: Vinyl Turntable & Spotify Tracklist */}
          <div className="flex flex-col">
            <div className="min-h-7 flex items-center justify-between mb-3.5">
              <h3 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[color:var(--ax-accent)]">
                <Disc3 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>On loop</span>
              </h3>
              <PillButton asChild variant="subtle" size="xs" className="min-w-[68px] dark:bg-[var(--ax-panel)] dark:text-[color:var(--ax-ink)] text-slate-700">
                <motion.button
                  type="button"
                  onClick={() => setSpinning((prev) => !prev)}
                  tabIndex={0}
                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                  aria-pressed={spinning}
                >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={spinning ? "stop" : "spin"}
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, y: 4, scale: 0.95 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, y: -4, scale: 0.95 }
                    }
                    transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <span>{spinning ? "Stop" : "Spin"}</span>
                  </motion.span>
                </AnimatePresence>
                </motion.button>
              </PillButton>
            </div>

            <Card variant="subtle" radius="2xl" className="flex-1 flex flex-col justify-between p-5">
              <div ref={deckRef} className="rounded-xl bg-slate-50/90 dark:bg-[var(--ax-canvas)]/75 p-4 flex items-center gap-5">
                {/* Vinyl Platter */}
                <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                  <motion.div
                    style={{ rotate: discRotation }}
                    className="w-28 h-28 rounded-full bg-slate-900 dark:bg-[#0d0d0d] border border-slate-700 dark:border-[var(--ax-line)] shadow-md flex items-center justify-center relative overflow-hidden"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,255,255,0.08)_30deg,transparent_85deg,rgba(255,255,255,0.06)_205deg,transparent_255deg)]"
                    />
                    <div className="absolute inset-2 rounded-full border border-white/10" />
                    <div className="absolute inset-4 rounded-full border border-white/10" />
                    <div className="absolute inset-6 rounded-full border border-[var(--ax-accent)]/25" />
                    <div
                      className="relative z-10 w-9 h-9 rounded-full flex items-center justify-center border border-black/20 transition-colors duration-300"
                      style={{ backgroundColor: activeTrack.accent }}
                    >
                      <div className="w-2 h-2 rounded-full bg-slate-950" />
                    </div>
                  </motion.div>

                  {/* Tonearm */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: spinning ? 22 : 4 }}
                    transition={{ duration: 0.55, ease: EASE_SMOOTH }}
                    className="origin-top-right absolute -top-1 right-0 w-1 h-16 rounded-full bg-slate-400 dark:bg-[var(--ax-accent)]/80 shadow-xs"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="h-4 flex items-center">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={spinning ? "spinning" : "paused"}
                        initial={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, y: 3 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, y: -3 }
                        }
                        transition={{ duration: 0.18, ease: EASE_SMOOTH }}
                        className="flex items-center gap-2"
                      >
                        <span className="font-mono text-[11px] text-slate-700 dark:text-[color:var(--ax-accent)]">
                          {spinning ? "SPINNING" : "STOPPED"}
                        </span>
                        {spinning && inView && !prefersReduced && (
                          <span
                            className="inline-flex items-end gap-0.5 h-3"
                            aria-hidden="true"
                          >
                            {[0.6, 1, 0.45].map((h, i) => (
                              <motion.span
                                key={i}
                                animate={{ scaleY: [h, 0.3, 1, h] }}
                                transition={{
                                  repeat: Infinity,
                                  duration: 0.9 + i * 0.15,
                                  ease: "easeInOut",
                                }}
                                className="w-0.5 h-3 origin-bottom rounded-full bg-slate-600 dark:bg-[var(--ax-accent)]"
                              />
                            ))}
                          </span>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeTrack.id}
                      initial={
                        prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }
                      }
                      transition={{ duration: 0.16, ease: EASE_FLUID }}
                    >
                      <h4 className="mt-1 text-base font-medium text-slate-950 dark:text-[color:var(--ax-ink)] truncate">
                        {activeTrack.title}
                      </h4>

                      <p className="text-xs text-slate-500 dark:text-[color:var(--ax-muted)] truncate">
                        {activeTrack.artist}
                      </p>

                      <p className="mt-2 font-mono text-xs text-slate-600 dark:text-[color:var(--ax-subtle)]">
                        {activeTrack.release}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between px-2.5 mb-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-[color:var(--ax-subtle)]">
                  <span>Queue</span>
                  <span>Select a track</span>
                </div>

                <div className="space-y-0.5">
                  {tracks.map((track, idx) => {
                    const active = track.id === activeTrack.id;
                    return (
                      <div key={track.id} className="flex items-center gap-2">
                        <button
                          ref={(el) => {
                            trackRefs.current[idx] = el;
                          }}
                          type="button"
                          onClick={() => setActiveTrackId(track.id)}
                          onKeyDown={(e) => handleTrackKeyDown(e, idx)}
                          aria-pressed={active} aria-label={`Cue ${track.title}`}
                          className={cn(
                            "group min-w-0 flex-1 px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-3 transition-colors cursor-pointer",
                            FOCUS_RING_BASE,
                            active
                              ? "bg-slate-100/90 dark:bg-[var(--ax-panel)] text-slate-950 dark:text-[color:var(--ax-ink)] shadow-2xs"
                              : "text-slate-600 dark:text-[color:var(--ax-muted)] hover:bg-slate-100/60 dark:hover:bg-[var(--ax-panel)]/60"
                          )}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span className="font-mono text-[11px] text-slate-600 dark:text-[color:var(--ax-subtle)] tabular-nums shrink-0">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="text-sm font-medium truncate group-hover:text-slate-800 dark:group-hover:text-[color:var(--ax-accent)] transition-colors">
                              {track.title}
                            </span>
                          </span>

                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-600 dark:text-[color:var(--ax-subtle)] shrink-0">
                            <span className="tabular-nums">{track.duration}</span>
                          </span>
                        </button>
                        <Link href={track.spotifyUrl} target="_blank" rel="noopener noreferrer"
                          aria-label={`Open ${track.title} on Spotify`}
                          className={cn(
                            "inline-flex items-center gap-1 px-1 font-mono text-xs text-slate-500 dark:text-[color:var(--ax-muted)] hover:text-slate-950 dark:hover:text-[color:var(--ax-accent)] transition-colors shrink-0",
                            FOCUS_RING_LINK
                          )}>
                          Spotify <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
