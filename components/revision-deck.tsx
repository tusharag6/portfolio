"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { FOCUS_RING, FOCUS_RING_CARD } from "@/components/ui/styles";
import { PillButton } from "@/components/ui/pill-button";
import RevisionSync from "@/components/revision-sync";
import type { RevisionCard } from "@/lib/revision/types";
import { formatInterval, NEW_STATE, schedule, type CardState, type Rating } from "@/lib/revision/schedule";
import {
  buildQueue,
  deckStats,
  rateInSprint,
  sprintSize,
  startSprint as pickSprint,
  type Sprint,
} from "@/lib/revision/queue";
import {
  applyAliases,
  dayKey,
  getServerSnapshot,
  getSnapshot,
  mergeData,
  rateCard,
  resetProgress,
  sanitize,
  setData,
  subscribe,
} from "@/lib/revision/store";
import type { SyncConfig } from "@/lib/revision/sync";

type Mode = "due" | "sprint" | "all" | "weak";

const SPRINT_SIZE = 8;

/** Wall clock, read only from event handlers and lazy state init. */
const clock = () => Date.now();

const MODES: { id: Mode; label: string }[] = [
  { id: "due", label: "Due" },
  { id: "sprint", label: "Sprint" },
  { id: "all", label: "Everything" },
  { id: "weak", label: "Missed" },
];

const RATINGS: { id: Rating; label: string; key: string }[] = [
  { id: "again", label: "Again", key: "1" },
  { id: "hard", label: "Hard", key: "2" },
  { id: "good", label: "Good", key: "3" },
  { id: "easy", label: "Easy", key: "4" },
];

const DIFFICULTY_TONE: Record<RevisionCard["difficulty"], string> = {
  Easy: "text-emerald-700 dark:text-emerald-300",
  Medium: "text-amber-700 dark:text-amber-300",
  Hard: "text-rose-700 dark:text-rose-300",
};

const MUTED = "text-slate-500 dark:text-[color:var(--ax-muted)]";
const STRONG = "font-semibold text-slate-950 dark:text-[color:var(--ax-ink)]";
const PANEL =
  "rounded-xl border border-slate-200 dark:border-[var(--ax-line)] bg-white dark:bg-[var(--ax-panel)]";

export default function RevisionDeck({
  cards,
  syncConfig,
}: {
  cards: RevisionCard[];
  syncConfig: SyncConfig | null;
}) {
  const data = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  // Lazy init is fine; handlers refresh `now` so "Again" cards re-queue immediately.
  const [now, setNow] = useState(clock);
  const [mode, setMode] = useState<Mode>("due");
  const [topic, setTopic] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [recallOn, setRecallOn] = useState(false);
  const [sprint, setSprint] = useState<Sprint | null>(null);
  const [notice, setNotice] = useState("");
  const importRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  // Bumped after each rating so the next card is brought into view (see effect below).
  const [advanced, setAdvanced] = useState(0);

  const topics = Array.from(new Set(cards.map((c) => c.topic))).sort();
  const byId = new Map(cards.map((c) => [c.id, c]));
  const stateOf = (id: string): CardState => data.cards[id] ?? NEW_STATE;

  const topicSize = topic === null ? cards.length : cards.filter((c) => c.topic === topic).length;
  const queue = mode === "sprint" ? [] : buildQueue(cards, data, { mode, topic, now });

  const sprintActive = mode === "sprint" && sprint !== null && sprint.done < sprint.ids.length;
  const sprintFinished = mode === "sprint" && sprint !== null && sprint.done >= sprint.ids.length;
  const current = sprintActive ? byId.get(sprint.ids[sprint.done]) : mode === "sprint" ? undefined : queue[0];

  const { due: dueTotal, fresh: newCount, today: reviewedToday, streak } = deckStats(cards, data, now);

  function rate(rating: Rating) {
    if (!current) return;
    const t = clock();
    rateCard(current.id, rating, t);
    setNow(t);
    setRevealed(false);
    if (sprintActive) setSprint(rateInSprint(sprint, rating));
    setAdvanced((n) => n + 1);
  }

  function startSprint() {
    const t = clock();
    setNow(t);
    setRevealed(false);
    setSprint(pickSprint(cards, data, { topic, now: t, size: SPRINT_SIZE }));
  }

  function selectMode(next: Mode) {
    setMode(next);
    setRevealed(false);
    setNow(clock());
  }

  function selectTopic(next: string | null) {
    setTopic(next);
    setSprint(null);
    setRevealed(false);
    setNow(clock());
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `dsa-revise-backup-${dayKey(clock())}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function importData(file: File | undefined) {
    if (!file) return;
    try {
      const incoming = sanitize(JSON.parse(await file.text()));
      setData(mergeData(getSnapshot(), incoming));
      setNotice(`Imported ${Object.keys(incoming.cards).length} cards.`);
    } catch {
      setNotice("That file isn't a valid backup.");
    }
    if (importRef.current) importRef.current.value = "";
  }

  function reset() {
    if (!window.confirm("Reset all revision progress (and the synced copy, if any)?")) return;
    // The reset is recorded as `resetAt`; the next sync carries it to the remote copy and other devices.
    const t = clock();
    resetProgress(t);
    setSprint(null);
    setNow(t);
  }

  // After rating, the long answer collapses into a short new card. On a phone the page would be left
  // scrolled past it (at the footer), so return to the top of the page — stats, modes and the next card
  // in one view — whenever the card's top had scrolled out of sight. Focus follows for keyboard users.
  useEffect(() => {
    const el = cardRef.current;
    if (!advanced || !el) return;
    if (el.getBoundingClientRect().top < 0) window.scrollTo({ top: 0 });
    el.focus({ preventScroll: true });
  }, [advanced]);

  // Move progress saved under a renamed card's old id (listed in its `aliases`) to the new id.
  useEffect(() => {
    const cur = getSnapshot();
    const next = applyAliases(cur, cards);
    if (next !== cur) setData(next);
  }, [cards]);

  // Keep due counts, streak and queue current while the tab stays open (overnight, between sessions).
  // Safe mid-card: newly due cards sort after the ones already due, so the current card doesn't change.
  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === "visible") setNow(clock());
    };
    const timer = setInterval(refresh, 60_000);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (!current) return;
      if (!revealed && (e.key === " " || e.key === "Enter")) {
        // Avoid double-firing when a button is focused (Enter/Space already clicks it).
        if (target?.tagName === "BUTTON" || target?.tagName === "SUMMARY") return;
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

  const progressLabel = sprintActive
    ? `${sprint.done + 1} / ${sprint.ids.length}`
    : `${queue.length} left`;

  return (
    <div className="mt-8">
      {/* Status */}
      <div className={cn("flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs", MUTED)}>
        <Stat value={dueTotal} label="due" />
        <Stat value={newCount} label="new" />
        <Stat value={`${streak}d`} label="streak" />
        <Stat value={reviewedToday} label="today" />
        <label className="ml-auto inline-flex cursor-pointer items-center gap-2 select-none">
          <input
            type="checkbox"
            checked={recallOn}
            onChange={(e) => setRecallOn(e.target.checked)}
            className="size-3.5 accent-slate-950 dark:accent-[var(--ax-accent)]"
          />
          Recall first
        </label>
      </div>

      {/* Mode */}
      <div role="group" aria-label="Queue mode" className="mt-4 flex flex-wrap gap-2">
        {MODES.map((m) => (
          <Chip key={m.id} active={mode === m.id} onClick={() => selectMode(m.id)}>
            {m.label}
          </Chip>
        ))}
      </div>

      {/* Card / states */}
      <div ref={cardRef} tabIndex={-1} className="mt-5 outline-none">
        {current ? (
          <CardView
            key={current.id}
            card={current}
            revealed={revealed}
            recallOn={recallOn}
            onReveal={() => setRevealed(true)}
            onRate={rate}
            progressLabel={progressLabel}
            now={now}
            state={stateOf(current.id)}
          />
        ) : mode === "sprint" && !sprintFinished ? (
          <Panel
            title={`A quick sprint of ${Math.min(SPRINT_SIZE, topicSize)} cards`}
            body="Due cards first, then the ones you haven't seen for longest. About five minutes."
            action={<PillButton surface="card" onClick={startSprint} disabled={topicSize === 0}>Start sprint</PillButton>}
          />
        ) : sprintFinished ? (
          <SprintSummary sprint={sprint} streak={streak} onAgain={startSprint} />
        ) : mode === "weak" ? (
          <Panel title="Nothing missed." body="Cards you last rated Again or Hard collect here until you get them right." />
        ) : (
          <Panel
            title="All caught up."
            body={`Nothing is due${topic ? ` in ${topic}` : ""}. Come back later, or keep going anyway.`}
            action={<PillButton surface="card" onClick={() => selectMode("all")}>Practice everything</PillButton>}
          />
        )}
      </div>

      {/* Topic filter */}
      <details className="mt-8">
        <summary
          className={cn(
            "cursor-pointer select-none rounded-sm font-mono text-xs hover:text-slate-950 dark:hover:text-[color:var(--ax-accent)]",
            MUTED,
            FOCUS_RING
          )}
        >
          Topics{topic ? ` · ${topic}` : ""}
        </summary>
        <div role="group" aria-label="Topic filter" className="mt-3 flex flex-wrap gap-2">
          <Chip active={topic === null} onClick={() => selectTopic(null)}>All topics</Chip>
          {topics.map((t) => (
            <Chip key={t} active={topic === t} onClick={() => selectTopic(t)}>{t}</Chip>
          ))}
        </div>
      </details>

      {/* Data & sync */}
      <details className="mt-4">
        <summary
          className={cn(
            "cursor-pointer select-none rounded-sm font-mono text-xs hover:text-slate-950 dark:hover:text-[color:var(--ax-accent)]",
            MUTED,
            FOCUS_RING
          )}
        >
          Data &amp; sync
        </summary>
        <div className="mt-3 space-y-4">
          <RevisionSync config={syncConfig} />
          <div className="flex flex-wrap items-center gap-2">
            <PillButton variant="subtle" size="sm" onClick={exportData}>Export backup</PillButton>
            <PillButton variant="subtle" size="sm" onClick={() => importRef.current?.click()}>Import backup</PillButton>
            <PillButton variant="subtle" size="sm" onClick={reset}>Reset progress</PillButton>
            <input
              ref={importRef}
              type="file"
              accept="application/json"
              className="sr-only"
              aria-label="Import backup file"
              onChange={(e) => void importData(e.target.files?.[0])}
            />
          </div>
          {notice && <p role="status" className={cn("text-sm", MUTED)}>{notice}</p>}
        </div>
      </details>

      <p className="mt-8 hidden font-mono text-[11px] text-slate-400 dark:text-[color:var(--ax-subtle)] sm:block">
        space · reveal &nbsp; 1–4 · rate
      </p>
    </div>
  );
}

function Stat({ value, label }: { value: number | string; label: string }) {
  return (
    <span>
      <b className="text-slate-950 dark:text-[color:var(--ax-ink)]">{value}</b> {label}
    </span>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-full border px-3 py-1 font-mono text-[11px] transition-colors",
        FOCUS_RING,
        active
          ? "border-slate-950 bg-slate-950 text-white dark:border-[var(--ax-accent)] dark:bg-[var(--ax-accent)] dark:text-[color:var(--ax-btn-ink)]"
          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950 dark:border-[var(--ax-sec-border)] dark:bg-[var(--ax-sec-bg)] dark:text-[color:var(--ax-muted)] dark:hover:border-[var(--ax-sec-hover-border)] dark:hover:text-[color:var(--ax-ink)]"
      )}
    >
      {children}
    </button>
  );
}

function Panel({ title, body, action }: { title: string; body: string; action?: React.ReactNode }) {
  return (
    <div className={cn(PANEL, "p-8 text-center")}>
      <p className="text-lg font-semibold tracking-tight">{title}</p>
      <p className={cn("mx-auto mt-2 max-w-md text-sm", MUTED)}>{body}</p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

function SprintSummary({ sprint, streak, onAgain }: { sprint: Sprint; streak: number; onAgain: () => void }) {
  const total = sprintSize(sprint);
  const retries = sprint.ids.length - total;
  const solid = sprint.tally.good + sprint.tally.easy;
  return (
    <div className={cn(PANEL, "p-8 text-center")}>
      <p className="text-lg font-semibold tracking-tight">Sprint done — {total} cards.</p>
      <p className={cn("mt-2 text-sm", MUTED)}>
        {solid} solid · {sprint.tally.hard} shaky · {sprint.tally.again} to revisit
        {retries > 0 && <> · {retries} retried</>}
        {streak > 0 && <> · <b className={STRONG}>{streak}-day</b> streak</>}
      </p>
      <div className="mt-5 flex justify-center">
        <PillButton surface="card" onClick={onAgain}>Another sprint</PillButton>
      </div>
    </div>
  );
}

function CardView({
  card,
  revealed,
  recallOn,
  onReveal,
  onRate,
  progressLabel,
  now,
  state,
}: {
  card: RevisionCard;
  revealed: boolean;
  recallOn: boolean;
  onReveal: () => void;
  onRate: (r: Rating) => void;
  progressLabel: string;
  now: number;
  state: CardState;
}) {
  const [recall, setRecall] = useState("");

  return (
    <article aria-label={card.title} className={cn(PANEL, "p-5 sm:p-7")}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
        <span className="rounded-full bg-slate-100 dark:bg-[var(--ax-surface)] px-2.5 py-0.5 text-slate-600 dark:text-[color:var(--ax-muted)]">
          {card.topic}
        </span>
        <span className={DIFFICULTY_TONE[card.difficulty]}>{card.difficulty}</span>
        {state.lapses > 0 && (
          <span className="text-rose-700 dark:text-rose-300">missed {state.lapses}×</span>
        )}
        <span className="ml-auto text-slate-400 dark:text-[color:var(--ax-subtle)]">{progressLabel}</span>
      </div>

      <h2 className="mt-4 text-xl sm:text-2xl font-semibold tracking-tight text-balance">{card.title}</h2>
      <div
        className="prose-blog revise-prose mt-3 !text-base"
        dangerouslySetInnerHTML={{ __html: card.promptHtml }}
      />

      {!revealed ? (
        <div className="mt-7">
          {recallOn ? (
            <>
              <label htmlFor="recall" className={cn("text-sm", MUTED)}>
                Pattern, approach, complexity — in your own words:
              </label>
              <textarea
                id="recall"
                rows={3}
                value={recall}
                onChange={(e) => setRecall(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") onReveal();
                }}
                className={cn(
                  "mt-2 w-full resize-y rounded-[6px] border border-slate-300 dark:border-[var(--ax-sec-border)] bg-white dark:bg-[var(--ax-sec-bg)] p-3 text-sm",
                  FOCUS_RING_CARD
                )}
              />
            </>
          ) : (
            <p className={cn("text-sm", MUTED)}>Recall the pattern and the approach before you reveal.</p>
          )}
          <PillButton className="mt-3 w-full sm:w-auto" size="lg" surface="card" onClick={onReveal}>
            Show answer
          </PillButton>
        </div>
      ) : (
        <div className="mt-7 border-t border-slate-200 dark:border-[var(--ax-line)] pt-6">
          {recall.trim() && (
            <div className="mb-6 rounded-lg bg-slate-100 dark:bg-[var(--ax-surface)] px-4 py-3">
              <p className={cn("font-mono text-[11px] uppercase tracking-wider", MUTED)}>You said</p>
              <p className="mt-1 whitespace-pre-wrap text-sm">{recall}</p>
            </div>
          )}

          <div className="prose-blog revise-prose" dangerouslySetInnerHTML={{ __html: card.answerHtml }} />

          <p className={cn("mt-5 font-mono text-xs", MUTED)}>
            time <b className="text-slate-950 dark:text-[color:var(--ax-ink)]">{card.time}</b> · space{" "}
            <b className="text-slate-950 dark:text-[color:var(--ax-ink)]">{card.space}</b>
          </p>

          {card.url && (
            <a
              href={card.url}
              target="_blank"
              rel="noreferrer"
              className={cn(
                "mt-3 inline-flex items-center gap-1.5 rounded-sm font-mono text-xs underline underline-offset-4 hover:text-slate-950 dark:hover:text-[color:var(--ax-accent)]",
                MUTED,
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
                  "cursor-pointer rounded-lg border border-slate-200 dark:border-[var(--ax-sec-border)] bg-slate-50 dark:bg-[var(--ax-sec-bg)] px-2 py-3 text-center transition-colors hover:border-slate-950 dark:hover:border-[var(--ax-accent)]",
                  FOCUS_RING_CARD
                )}
              >
                <span className="block text-sm font-medium">{r.label}</span>
                <span className={cn("mt-0.5 block font-mono text-[11px]", MUTED)}>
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
