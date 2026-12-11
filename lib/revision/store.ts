import { schedule, NEW_STATE, type CardState, type Rating } from "./schedule";

const RATINGS: Rating[] = ["again", "hard", "good", "easy"];

/** Everything we persist (locally and, optionally, in Supabase). */
export type AppData = {
  cards: Record<string, CardState>;
  /**
   * Device id → local-date key (YYYY-MM-DD) → reviews made on that device that day.
   * Each device only ever increments its own counts, so merging can take the max per device
   * and summing across devices gives the true total. Drives the streak and "today".
   */
  activity: Record<string, Record<string, number>>;
  /** Epoch ms of the last "Reset progress" (0 = never). Anything reviewed before it is dropped on merge. */
  resetAt: number;
};

const KEY = "dsa-revise:v2";
const DEVICE_KEY = "dsa-revise:device";
/** Bucket for activity saved before counts were kept per device. */
const LEGACY_DEVICE = "legacy";
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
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
      ...(RATINGS.includes(c.last as Rating) ? { last: c.last } : {}),
    };
  }
  const activity: AppData["activity"] = {};
  const add = (device: string, day: string, n: unknown) => {
    if (!DAY_RE.test(day) || !(Number(n) > 0)) return;
    (activity[device] ??= {})[day] = Number(n);
  };
  for (const [key, value] of Object.entries((src.activity ?? {}) as Record<string, unknown>)) {
    if (value && typeof value === "object") {
      for (const [day, n] of Object.entries(value)) add(key, day, n);
    } else {
      add(LEGACY_DEVICE, key, value); // old flat shape: day → count
    }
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
    for (const [device, days] of Object.entries(src)) {
      for (const [day, n] of Object.entries(days)) {
        if (day < resetDay) continue;
        const mine = (activity[device] ??= {});
        mine[day] = Math.max(mine[day] ?? 0, n);
      }
    }
  }
  return { cards, activity, resetAt };
}

/** Reviews per local day. */
export function dailyTotals(data: AppData): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const days of Object.values(data.activity)) {
    for (const [day, n] of Object.entries(days)) totals[day] = (totals[day] ?? 0) + n;
  }
  return totals;
}

/** A random id for this browser, kept locally (never synced as its own field). */
export function getDeviceId(): string {
  try {
    let id = localStorage.getItem(DEVICE_KEY);
    if (!id) {
      id = typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2);
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  } catch {
    return "this-browser";
  }
}

/**
 * Move progress saved under a card's old ids (its `aliases`) to its current id; the newest copy wins.
 * Returns the same object when nothing changes.
 */
export function applyAliases(data: AppData, cards: { id: string; aliases: string[] }[]): AppData {
  let next: AppData["cards"] | null = null;
  for (const { id, aliases } of cards) {
    for (const alias of aliases) {
      const old = (next ?? data.cards)[alias];
      if (!old) continue;
      next ??= { ...data.cards };
      const cur = next[id];
      if (!cur || old.seen > cur.seen) next[id] = old;
      delete next[alias];
    }
  }
  return next ? { ...data, cards: next } : data;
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
export function computeStreak(activity: Record<string, number>, now: number): number {
  const cursor = new Date(now);
  if (!activity[dayKey(cursor.getTime())]) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (activity[dayKey(cursor.getTime())]) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function rateCard(id: string, rating: Rating, now: number, device = getDeviceId()) {
  const cur = getSnapshot();
  const day = dayKey(now);
  const mine = cur.activity[device] ?? {};
  setData({
    cards: { ...cur.cards, [id]: schedule(cur.cards[id] ?? NEW_STATE, rating, now) },
    activity: { ...cur.activity, [device]: { ...mine, [day]: (mine[day] ?? 0) + 1 } },
    resetAt: cur.resetAt,
  });
}

/** Clears progress and records when, so syncing devices drop their older copies. Returns the new data. */
export function resetProgress(now: number): AppData {
  const next: AppData = { cards: {}, activity: {}, resetAt: now };
  setData(next);
  return next;
}
