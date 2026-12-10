import { schedule, NEW_STATE, type CardState, type Rating } from "./schedule";

export type ProgressMap = Record<string, CardState>;

const KEY = "dsa-revise:v1";
const EMPTY: ProgressMap = {};

const listeners = new Set<() => void>();
let cache: { raw: string | null; data: ProgressMap } = { raw: null, data: EMPTY };

function readRaw(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/** Referentially stable until the stored string changes (required by useSyncExternalStore). */
export function getSnapshot(): ProgressMap {
  const raw = readRaw();
  if (raw === cache.raw) return cache.data;
  let data = EMPTY;
  if (raw) {
    try {
      data = JSON.parse(raw) as ProgressMap;
    } catch {}
  }
  cache = { raw, data };
  return data;
}

export const getServerSnapshot = (): ProgressMap => EMPTY;

export function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function write(next: ProgressMap) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

export function rateCard(id: string, rating: Rating, now: number) {
  const current = getSnapshot();
  write({ ...current, [id]: schedule(current[id] ?? NEW_STATE, rating, now) });
}

export function resetProgress() {
  write({});
}
