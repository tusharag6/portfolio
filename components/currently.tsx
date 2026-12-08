"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Bookmark,
  Headphones,
  Pause,
  Play,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { books, tracks } from "@/lib/currently";
import { EASE_FLUID, EASE_SMOOTH, SECTION_REVEAL } from "@/lib/motion";

/** Home section ("Off the clock") pairing a tactile bookshelf with a Spotify-linked turntable. */
export default function Currently() {
  const [selectedBookId, setSelectedBookId] = useState(books[0].id);
  const [activeTrackId, setActiveTrackId] = useState(tracks[0].id);
  const [spinning, setSpinning] = useState(true);
  const prefersReduced = useReducedMotion();

  const activeBook = books.find((b) => b.id === selectedBookId) ?? books[0];
  const activeTrack =
    tracks.find((t) => t.id === activeTrackId) ?? tracks[0];

  return (
    <section id="currently" className="pb-6 scroll-mt-10">
      <motion.div {...SECTION_REVEAL}>
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-8">
          <div>
            <h2 className="font-semibold text-2xl tracking-tight text-slate-950 dark:text-[#f2efe8]">
              Off the clock
            </h2>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-[#a4a4a4] leading-relaxed">
              Books on my shelf and tracks on heavy rotation.
            </p>
          </div>
          <p className="font-mono text-[11px] text-slate-400 dark:text-[#777674] shrink-0">
            Updated Dec 2026
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-stretch">
          {/* Left: Tactile Bookshelf */}
          <div className="flex flex-col">
            <div className="min-h-7 flex items-center justify-between mb-3.5">
              <h3 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#efd395]">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>On the shelf</span>
              </h3>
              <span className="font-mono text-[11px] text-slate-400 dark:text-[#777674]">
                Tap a spine
              </span>
            </div>

            <div className="flex-1 flex flex-col rounded-2xl border border-slate-200/90 dark:border-[#4b4a48]/60 bg-white/80 dark:bg-[#1b1b1a]/85 p-5 shadow-2xs">
              <div className="flex items-end justify-between gap-2 sm:gap-2.5 border-b-4 border-slate-300/90 dark:border-[#3a3833] pt-2 pb-1">
                {books.map((book) => {
                  const selected = book.id === activeBook.id;
                  return (
                    <motion.button
                      key={book.id}
                      type="button"
                      onClick={() => setSelectedBookId(book.id)}
                      aria-label={`${book.title} by ${book.author}`}
                      aria-pressed={selected}
                      animate={{
                        y: selected ? -8 : 0,
                        rotate: selected ? -2 : 0,
                      }}
                      whileHover={{ y: selected ? -10 : -4 }}
                      transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                      className={`group relative flex-1 min-w-0 ${book.spineHeight} overflow-hidden rounded-t-md border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1b1b1a] ${
                        book.spineImage
                          ? "border-slate-300/80 dark:border-[#4b4a48]/80 bg-slate-900"
                          : book.spineTone
                      } ${
                        selected
                          ? "shadow-lg ring-1 ring-amber-500/40 dark:ring-[#efd395]/45"
                          : "opacity-85 hover:opacity-100"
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
                              className="text-[11px] font-medium tracking-tight leading-none overflow-hidden text-ellipsis whitespace-nowrap max-h-24"
                              style={{ writingMode: "vertical-rl" }}
                            >
                              {book.title}
                            </span>
                            <span className="font-mono text-[9px] opacity-75">
                              {book.initials}
                            </span>
                          </div>
                        </>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              <div className="relative mt-3.5 h-[126px] md:h-[114px] overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={activeBook.id}
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, y: -6 }
                    }
                    transition={{ duration: 0.26, ease: EASE_SMOOTH }}
                    className="flex items-start gap-3.5"
                  >
                    <motion.div
                      initial={
                        prefersReduced
                          ? false
                          : { scale: 0.94, rotate: -1.5 }
                      }
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                      className="relative w-[68px] aspect-[2/3] rounded-md overflow-hidden border border-slate-200/90 dark:border-[#4b4a48]/70 bg-slate-100 dark:bg-[#262625] shrink-0 shadow-xs"
                    >
                      <Image
                        src={activeBook.cover}
                        alt={`${activeBook.title} cover`}
                        fill
                        sizes="68px"
                        className="object-cover"
                      />
                    </motion.div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-base font-medium text-slate-950 dark:text-[#f2efe8] truncate">
                          {activeBook.title}
                        </h4>
                        <span
                          className={
                            activeBook.status === "reading"
                              ? "inline-flex items-center rounded-full bg-amber-50 dark:bg-[#efd395]/12 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-800 dark:text-[#efd395] ring-1 ring-inset ring-amber-600/20 dark:ring-[#efd395]/35 shrink-0"
                              : "inline-flex items-center rounded-full bg-slate-100 dark:bg-[#262625] px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:text-[#a4a4a4] ring-1 ring-inset ring-slate-200/80 dark:ring-[#4b4a48]/60 shrink-0"
                          }
                        >
                          {activeBook.status === "reading" ? "Reading" : "Read"}
                        </span>
                      </div>

                      <p className="text-xs text-slate-500 dark:text-[#a4a4a4] mt-0.5">
                        {activeBook.series
                          ? `${activeBook.author} · ${activeBook.series}`
                          : activeBook.author}
                      </p>

                      {activeBook.quote ? (
                        <blockquote className="mt-2 pl-2.5 border-l-2 border-amber-500/60 dark:border-[#efd395]/50 text-xs italic text-slate-600 dark:text-[#c7c4bc] leading-snug">
                          &ldquo;{activeBook.quote}&rdquo;
                        </blockquote>
                      ) : (
                        <p className="mt-2 font-mono text-[11px] text-slate-400 dark:text-[#777674]">
                          {activeBook.genre} · {activeBook.year}
                        </p>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right: Vinyl Turntable & Spotify Tracklist */}
          <div className="flex flex-col">
            <div className="min-h-7 flex items-center justify-between mb-3.5">
              <h3 className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#efd395]">
                <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                <span>On loop</span>
              </h3>
              <button
                type="button"
                onClick={() => setSpinning((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-[#4b4a48]/70 bg-white dark:bg-[#262625] px-2.5 py-0.5 font-mono text-[11px] leading-5 text-slate-700 dark:text-[#f2efe8] hover:border-slate-300 dark:hover:border-[#efd395]/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395]"
              >
                {spinning ? (
                  <>
                    <Pause className="w-3 h-3" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" aria-hidden="true" />
                    <span>Spin</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-[#4b4a48]/60 bg-white/80 dark:bg-[#1b1b1a]/85 p-5 shadow-2xs">
              <div className="rounded-xl border border-slate-200/80 dark:border-[#4b4a48]/50 bg-slate-50/90 dark:bg-[#131313]/75 p-4 flex items-center gap-5">
                {/* Vinyl Platter */}
                <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                  <motion.div
                    animate={
                      spinning && !prefersReduced
                        ? { rotate: 360 }
                        : { rotate: 0 }
                    }
                    transition={
                      spinning && !prefersReduced
                        ? { repeat: Infinity, duration: 5, ease: "linear" }
                        : { duration: 0.4 }
                    }
                    className="w-28 h-28 rounded-full bg-slate-900 dark:bg-[#0d0d0d] border border-slate-700 dark:border-[#4b4a48] shadow-md flex items-center justify-center relative"
                  >
                    <div className="absolute inset-2 rounded-full border border-white/10" />
                    <div className="absolute inset-4 rounded-full border border-white/10" />
                    <div className="absolute inset-6 rounded-full border border-[#efd395]/25" />
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center border border-black/20 transition-colors duration-300"
                      style={{ backgroundColor: activeTrack.accent }}
                    >
                      <div className="w-2 h-2 rounded-full bg-slate-950" />
                    </div>
                  </motion.div>

                  {/* Tonearm */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: spinning ? 22 : 4 }}
                    transition={{ duration: 0.45, ease: EASE_SMOOTH }}
                    className="origin-top-right absolute -top-1 right-0 w-1 h-16 rounded-full bg-slate-400 dark:bg-[#efd395]/80 shadow-xs"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-amber-700 dark:text-[#efd395]">
                      {spinning ? "NOW SPINNING" : "NEEDLE LIFTED"}
                    </span>
                    {spinning && !prefersReduced && (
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
                            className="w-0.5 h-3 origin-bottom rounded-full bg-amber-600 dark:bg-[#efd395]"
                          />
                        ))}
                      </span>
                    )}
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeTrack.id}
                      initial={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, y: 4 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, y: -4 }
                      }
                      transition={{ duration: 0.16, ease: EASE_FLUID }}
                    >
                      <h4 className="mt-1 text-base font-medium text-slate-950 dark:text-[#f2efe8] truncate">
                        {activeTrack.title}
                      </h4>

                      <p className="text-xs text-slate-500 dark:text-[#a4a4a4] truncate">
                        {activeTrack.artist}
                      </p>

                      <p className="mt-2 font-mono text-[11px] text-slate-400 dark:text-[#777674]">
                        {activeTrack.release}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between px-2.5 mb-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400 dark:text-[#777674]">
                  <span>Queue</span>
                  <span>Click to play</span>
                </div>

                <div className="space-y-0.5">
                  {tracks.map((track, idx) => {
                    const active = track.id === activeTrack.id;
                    return (
                      <Link
                        key={track.id}
                        href={track.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onPointerEnter={(e) => {
                          if (e.pointerType !== "touch") {
                            setActiveTrackId(track.id);
                          }
                        }}
                        onFocus={() => setActiveTrackId(track.id)}
                        aria-label={`Open ${track.title} by ${track.artist} on Spotify`}
                        className={`group w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-[#efd395] ${
                          active
                            ? "bg-slate-100/90 dark:bg-[#262625] text-slate-950 dark:text-[#f2efe8] shadow-2xs"
                            : "text-slate-600 dark:text-[#a4a4a4] hover:bg-slate-100/60 dark:hover:bg-[#262625]/60"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono text-[11px] text-slate-400 dark:text-[#777674] tabular-nums shrink-0">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="text-sm font-medium truncate group-hover:text-amber-800 dark:group-hover:text-[#efd395] transition-colors">
                            {track.title}
                          </span>
                        </span>

                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 dark:text-[#777674] shrink-0">
                          <span className="tabular-nums">{track.duration}</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:text-amber-700 dark:group-hover:text-[#efd395] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
