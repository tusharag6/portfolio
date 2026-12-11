import { schedule, NEW_STATE, type CardState, type Rating } from "./schedule";

/** Everything we persist (locally and, optionally, in Supabase). */
export type AppData = {
  cards: Record<string, CardState>;
  /** Local-date key (YYYY-MM-DD) → number of reviews that day. Drives the streak. */
  activity: Record<string, number>;
  /** Epoch ms of the last "Reset progress" (0 = never). Anything reviewed before it is dropped on merge. */
  resetAt: number;
};

const KEY = "dsa-revise:v2";
const EMPTY: AppData = { cards: {}, activity: {}, resetAt: 0 };

const listeners = new Set<() => void>();
let cache: { raw: string | null; data: AppData } = { raw: null, data: EMPTY };

function readRaw(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/** Referentially stable until the stored string changes (required by useSyncExternalStore). */
export function getSnapshot(): AppData {
  const raw = readRaw();
  if (raw === cache.raw) return cache.data;
  let data = EMPTY;
  if (raw) {
    try {
      data = sanitize(JSON.parse(raw));
    } catch {}
  }
  cache = { raw, data };
  return data;
}

export const getServerSnapshot = (): AppData => EMPTY;

export function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

/** Defensive parse: used for localStorage, Supabase rows and imported files. */
export function sanitize(input: unknown): AppData {
  const src = (input && typeof input === "object" ? input : {}) as Partial<AppData>;
  const cards: AppData["cards"] = {};
  for (const [id, s] of Object.entries(src.cards ?? {})) {
    if (!s || typeof s !== "object") continue;
    const c = s as Partial<CardState>;
    cards[id] = {
      due: Number(c.due) || 0,
      interval: Number(c.interval) || 0,
      ease: Number(c.ease) || NEW_STATE.ease,
      reps: Number(c.reps) || 0,
      lapses: Number(c.lapses) || 0,
      seen: Number(c.seen) || 0,
    };
  }
  const activity: AppData["activity"] = {};
  for (const [day, n] of Object.entries(src.activity ?? {})) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(day) && Number(n) > 0) activity[day] = Number(n);
  }
  return { cards, activity, resetAt: Number(src.resetAt) || 0 };
}

/**
 * Union of two datasets; per card the most recently reviewed copy wins.
 * The later `resetAt` wins too, and drops every card reviewed — and every activity day — before it,
 * so a reset on one device is not undone by a stale copy on another.
 */
export function mergeData(a: AppData, b: AppData): AppData {
  const resetAt = Math.max(a.resetAt, b.resetAt);
  const resetDay = resetAt ? dayKey(resetAt) : "";

  const cards: AppData["cards"] = {};
  for (const src of [a.cards, b.cards]) {
    for (const [id, s] of Object.entries(src)) {
      if (s.seen <= resetAt) continue;
      const mine = cards[id];
      if (!mine || s.seen > mine.seen) cards[id] = s;
    }
  }

  const activity: AppData["activity"] = {};
  for (const src of [a.activity, b.activity]) {
    for (const [day, n] of Object.entries(src)) {
      if (day < resetDay) continue;
      activity[day] = Math.max(activity[day] ?? 0, n);
    }
  }
  return { cards, activity, resetAt };
}

/** Reviews per local day. */
export function dailyTotals(data: AppData): Record<string, number> {
  return data.activity;
}

function stable(v: unknown): string {
  return JSON.stringify(v, (_k, val) =>
    val && typeof val === "object" && !Array.isArray(val)
      ? Object.fromEntries(Object.entries(val).sort(([x], [y]) => (x < y ? -1 : 1)))
      : val
  );
}

/** Order-insensitive equality (merging reorders keys). */
export function sameData(a: AppData, b: AppData): boolean {
  return stable(a) === stable(b);
}

/** Replace everything (sync merge, import, reset). */
export function setData(next: AppData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

export function dayKey(ms: number): string {
  const d = new Date(ms);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Consecutive days with at least one review, ending today (or yesterday if today is still empty). */
export function computeStreak(activity: AppData["activity"], now: number): number {
  const cursor = new Date(now);
  if (!activity[dayKey(cursor.getTime())]) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (activity[dayKey(cursor.getTime())]) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function rateCard(id: string, rating: Rating, now: number) {
  const cur = getSnapshot();
  const day = dayKey(now);
  setData({
    cards: { ...cur.cards, [id]: schedule(cur.cards[id] ?? NEW_STATE, rating, now) },
    activity: { ...cur.activity, [day]: (cur.activity[day] ?? 0) + 1 },
    resetAt: cur.resetAt,
  });
}

/** Clears progress and records when, so syncing devices drop their older copies. Returns the new data. */
export function resetProgress(now: number): AppData {
  const next: AppData = { cards: {}, activity: {}, resetAt: now };
  setData(next);
  return next;
}
