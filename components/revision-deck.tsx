"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { FOCUS_RING, FOCUS_RING_CARD } from "@/components/ui/styles";
import { PillButton } from "@/components/ui/pill-button";
import type { RevisionCard } from "@/lib/revision/cards";
import {
  formatInterval,
  NEW_STATE,
  schedule,
  type Rating,
} from "@/lib/revision/schedule";
import {
  getServerSnapshot,
  getSnapshot,
  rateCard,
  resetProgress,
  subscribe,
} from "@/lib/revision/store";

type Mode = "due" | "all";

const RATINGS: { id: Rating; label: string; key: string }[] = [
  { id: "again", label: "Again", key: "1" },
  { id: "hard", label: "Hard", key: "2" },
  { id: "good", label: "Good", key: "3" },
  { id: "easy", label: "Easy", key: "4" },
];

const DIFFICULTY_TONE: Record<RevisionCard["difficulty"], string> = {
  Easy: "text-emerald-700 dark:text-emerald-300",
  Medium: "text-amber-700 dark:text-[#efd395]",
  Hard: "text-rose-700 dark:text-rose-300",
};

export default function RevisionDeck({
  cards,
  topics,
}: {
  cards: RevisionCard[];
  topics: string[];
}) {
  const progress = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  // Lazy init is fine; handlers refresh `now` so "Again" cards re-queue immediately.
  const [now, setNow] = useState(() => Date.now());
  const [mode, setMode] = useState<Mode>("due");
  const [topic, setTopic] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [reviewedThisSession, setReviewedThisSession] = useState(0);

  const stateOf = (id: string) => progress[id] ?? NEW_STATE;
  const inTopic = cards.filter((c) => topic === null || c.topic === topic);
  const dueCards = inTopic
    .filter((c) => stateOf(c.id).due <= now)
    .sort((a, b) => stateOf(a.id).due - stateOf(b.id).due);
  const allCards = [...inTopic].sort(
    (a, b) => stateOf(a.id).seen - stateOf(b.id).seen
  );
  const queue = mode === "due" ? dueCards : allCards;
  const current = queue[0];

  const newCount = cards.filter((c) => stateOf(c.id).reps === 0 && stateOf(c.id).seen === 0).length;
  const dueTotal = cards.filter((c) => stateOf(c.id).due <= now).length;

  function rate(rating: Rating) {
    if (!current) return;
    const t = Date.now();
    rateCard(current.id, rating, t);
    setNow(t);
    setRevealed(false);
    setReviewedThisSession((n) => n + 1);
  }

  function selectTopic(next: string | null) {
    setTopic(next);
    setRevealed(false);
    setNow(Date.now());
  }

  function selectMode(next: Mode) {
    setMode(next);
    setRevealed(false);
    setNow(Date.now());
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (!current) return;
      if (!revealed && (e.key === " " || e.key === "Enter")) {
        // Avoid double-firing when a button is focused (Enter/Space already clicks it).
        if (target?.tagName === "BUTTON") return;
        e.preventDefault();
        setRevealed(true);
        return;
      }
      if (revealed) {
        const match = RATINGS.find((r) => r.key === e.key);
        if (match) {
          e.preventDefault();
          rate(match.id);
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="mt-8">
      {/* Status */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-slate-500 dark:text-[#a4a4a4]">
        <span>
          <b className="text-slate-950 dark:text-[#f2efe8]">{dueTotal}</b> due
        </span>
        <span>
          <b className="text-slate-950 dark:text-[#f2efe8]">{newCount}</b> new
        </span>
        <span>
          <b className="text-slate-950 dark:text-[#f2efe8]">{cards.length}</b> total
        </span>
        <span>
          <b className="text-slate-950 dark:text-[#f2efe8]">{reviewedThisSession}</b> this session
        </span>
      </div>

      {/* Card */}
      <div className="mt-5">
        {current ? (
          <CardView
            key={current.id}
            card={current}
            revealed={revealed}
            onReveal={() => setRevealed(true)}
            onRate={rate}
            remaining={queue.length}
            now={now}
            state={stateOf(current.id)}
          />
        ) : (
          <div className="rounded-2xl border border-slate-200 dark:border-[#4b4a48]/70 bg-white dark:bg-[#262625] p-8 text-center">
            <p className="text-lg font-semibold tracking-tight">All caught up.</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-[#a4a4a4]">
              Nothing is due{topic ? ` in ${topic}` : ""}. Come back later, or keep going anyway.
            </p>
            <PillButton className="mt-5" surface="card" onClick={() => selectMode("all")}>
              Practice everything
            </PillButton>
          </div>
        )}
      </div>

      <details className="mt-8 group">
        <summary className={cn("cursor-pointer select-none rounded-sm font-mono text-xs text-slate-500 dark:text-[#a4a4a4] hover:text-slate-950 dark:hover:text-[#efd395]", FOCUS_RING)}>
          Filters{topic ? ` · ${topic}` : ""}{mode === "all" ? " · everything" : ""}
        </summary>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Queue mode" className="flex gap-2">
          <Chip active={mode === "due"} onClick={() => selectMode("due")}>
            Due
          </Chip>
          <Chip active={mode === "all"} onClick={() => selectMode("all")}>
            Everything
          </Chip>
        </div>
        <span aria-hidden="true" className="mx-1 h-4 w-px bg-slate-300 dark:bg-[#4b4a48]" />
        <div role="group" aria-label="Topic filter" className="flex flex-wrap gap-2">
          <Chip active={topic === null} onClick={() => selectTopic(null)}>
            All topics
          </Chip>
          {topics.map((t) => (
            <Chip key={t} active={topic === t} onClick={() => selectTopic(t)}>
              {t}
            </Chip>
          ))}
        </div>
      </div>

      </details>

      <div className="mt-10 flex items-center justify-between font-mono text-[11px] text-slate-400 dark:text-[#6f6e6a]">
        <span className="hidden sm:inline">space · reveal &nbsp; 1–4 · rate</span>
        <button
          type="button"
          className={cn("cursor-pointer rounded-sm underline underline-offset-4 hover:text-slate-700 dark:hover:text-[#efd395]", FOCUS_RING)}
          onClick={() => {
            if (window.confirm("Reset all revision progress on this device?")) {
              resetProgress();
              setReviewedThisSession(0);
              setNow(Date.now());
            }
          }}
        >
          Reset progress
        </button>
      </div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] transition-colors",
        FOCUS_RING,
        active
          ? "border-slate-950 bg-slate-950 text-white dark:border-[#efd395] dark:bg-[#efd395] dark:text-[#131313]"
          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950 dark:border-[#4b4a48]/70 dark:bg-[#1b1b1a] dark:text-[#a4a4a4] dark:hover:text-[#f2efe8]"
      )}
    >
      {children}
    </button>
  );
}

function CardView({
  card,
  revealed,
  onReveal,
  onRate,
  remaining,
  now,
  state,
}: {
  card: RevisionCard;
  revealed: boolean;
  onReveal: () => void;
  onRate: (r: Rating) => void;
  remaining: number;
  now: number;
  state: ReturnType<typeof schedule>;
}) {
  return (
    <article
      aria-label={card.title}
      className="rounded-2xl border border-slate-200 dark:border-[#4b4a48]/70 bg-white dark:bg-[#262625] p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
        <span className="rounded-full bg-slate-100 dark:bg-[#1b1b1a] px-2.5 py-0.5 text-slate-600 dark:text-[#a4a4a4]">
          {card.topic}
        </span>
        <span className={DIFFICULTY_TONE[card.difficulty]}>{card.difficulty}</span>
        <span className="ml-auto text-slate-400 dark:text-[#6f6e6a]">{remaining} left</span>
      </div>

      <h2 className="mt-4 text-xl sm:text-2xl font-semibold tracking-tight text-balance">
        {card.title}
      </h2>
      <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-[#c7c4bc] text-pretty">
        {card.prompt}
      </p>

      {!revealed ? (
        <div className="mt-7">
          <p className="text-sm text-slate-500 dark:text-[#a4a4a4]">
            Recall the pattern and the approach before you reveal.
          </p>
          <PillButton className="mt-3 w-full sm:w-auto" size="lg" surface="card" onClick={onReveal}>
            Show answer
          </PillButton>
        </div>
      ) : (
        <div className="mt-7 border-t border-slate-200 dark:border-[#4b4a48]/60 pt-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#a4a4a4]">
            Key idea
          </p>
          <p className="mt-1.5 text-base font-medium leading-relaxed text-slate-950 dark:text-[#efd395] text-pretty">
            {card.insight}
          </p>

          <ol className="mt-5 list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-slate-700 dark:text-[#c7c4bc] marker:font-mono marker:text-slate-400">
            {card.approach.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <p className="mt-5 font-mono text-xs text-slate-600 dark:text-[#a4a4a4]">
            time <b className="text-slate-950 dark:text-[#f2efe8]">{card.time}</b> · space{" "}
            <b className="text-slate-950 dark:text-[#f2efe8]">{card.space}</b>
          </p>

          {card.gotcha && (
            <p className="mt-4 rounded-lg bg-amber-50 dark:bg-[#efd395]/10 px-3.5 py-2.5 text-sm text-amber-900 dark:text-[#efd395]">
              <span className="font-mono text-[11px] uppercase tracking-wider opacity-70">Watch out · </span>
              {card.gotcha}
            </p>
          )}

          {card.code && (
            <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-100 dark:bg-[#1b1b1a] p-4 font-mono text-[13px] leading-relaxed text-slate-800 dark:text-[#f2efe8]">
              <code>{card.code}</code>
            </pre>
          )}

          {card.url && (
            <a
              href={card.url}
              target="_blank"
              rel="noreferrer"
              className={cn(
                "mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-[#a4a4a4] underline underline-offset-4 hover:text-slate-950 dark:hover:text-[#efd395] rounded-sm",
                FOCUS_RING_CARD
              )}
            >
              Open problem <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}

          <div className="mt-7 grid grid-cols-4 gap-2" role="group" aria-label="How well did you recall it?">
            {RATINGS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => onRate(r.id)}
                className={cn(
                  "cursor-pointer rounded-xl border border-slate-200 dark:border-[#4b4a48]/70 bg-slate-50 dark:bg-[#1b1b1a] px-2 py-3 text-center transition-colors hover:border-slate-950 dark:hover:border-[#efd395]",
                  FOCUS_RING_CARD
                )}
              >
                <span className="block text-sm font-medium">{r.label}</span>
                <span className="mt-0.5 block font-mono text-[11px] text-slate-500 dark:text-[#a4a4a4]">
                  {formatInterval(schedule(state, r.id, now).interval)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
