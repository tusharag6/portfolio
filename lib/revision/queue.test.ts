import { describe, expect, it } from "vitest";
import { buildQueue, deckStats, startSprint, rateInSprint } from "./queue";
import { NEW_STATE, type CardState } from "./schedule";
import { sanitize, type AppData } from "./store";
import type { RevisionCard } from "./types";

const DAY = 86_400_000;
const NOW = new Date(2026, 5, 10, 12).getTime();

const mk = (id: string, topic = "Arrays"): RevisionCard => ({
  id, title: id, topic, difficulty: "Easy", time: "", space: "", aliases: [], promptHtml: "", answerHtml: "",
});
const st = (s: Partial<CardState>): CardState => ({ ...NEW_STATE, ...s });
const data = (cards: Record<string, Partial<CardState>>, extra: Partial<AppData> = {}): AppData =>
  sanitize({ cards: Object.fromEntries(Object.entries(cards).map(([k, v]) => [k, st(v)])), ...extra });
const ids = (cs: RevisionCard[]) => cs.map((c) => c.id);

// a: new, b: due yesterday (seen long ago), c: due next week, d: overdue most, e: Stacks topic, new
const CARDS = [mk("a"), mk("b"), mk("c"), mk("d"), mk("e", "Stacks")];
const DATA = data({
  b: { due: NOW - DAY, seen: NOW - 10 * DAY, reps: 2 },
  c: { due: NOW + 7 * DAY, seen: NOW - 2 * DAY, reps: 3 },
  d: { due: NOW - 5 * DAY, seen: NOW - 6 * DAY, reps: 1, lapses: 1 },
});

describe("buildQueue", () => {
  it("due: only cards due now, never-seen first, then most overdue", () => {
    expect(ids(buildQueue(CARDS, DATA, { mode: "due", topic: null, now: NOW }))).toEqual(["a", "e", "d", "b"]);
  });

  it("all: every card, least recently seen first", () => {
    expect(ids(buildQueue(CARDS, DATA, { mode: "all", topic: null, now: NOW }))).toEqual(["a", "e", "b", "d", "c"]);
  });

  it("filters by topic", () => {
    expect(ids(buildQueue(CARDS, DATA, { mode: "all", topic: "Stacks", now: NOW }))).toEqual(["e"]);
  });
});

describe("deckStats", () => {
  it("counts due, new, today and streak across all topics", () => {
    const d = data({}, { activity: { phone: { "2026-06-10": 3, "2026-06-09": 1 } } });
    expect(deckStats(CARDS, d, NOW)).toEqual({ due: 5, fresh: 5, today: 3, streak: 2 });
    expect(deckStats(CARDS, DATA, NOW)).toMatchObject({ due: 4, fresh: 2 });
  });
});

describe("sprint", () => {
  it("takes due cards first, then the least recently seen, up to the size", () => {
    const s = startSprint(CARDS, DATA, { topic: null, now: NOW, size: 5 });
    expect(s?.ids).toEqual(["a", "e", "d", "b", "c"]);
    expect(startSprint(CARDS, DATA, { topic: null, now: NOW, size: 2 })?.ids).toEqual(["a", "e"]);
  });

  it("is null when the topic has no cards", () => {
    expect(startSprint(CARDS, DATA, { topic: "Graphs", now: NOW, size: 8 })).toBeNull();
  });

  it("advances and tallies ratings", () => {
    let s = startSprint(CARDS, DATA, { topic: null, now: NOW, size: 2 })!;
    s = rateInSprint(s, "good");
    expect(s.done).toBe(1);
    s = rateInSprint(s, "easy");
    expect(s.done).toBe(2);
    expect(s.tally).toEqual({ again: 0, hard: 0, good: 1, easy: 1 });
  });
});

describe("missed (weak) queue", () => {
  const cards = [mk("again"), mk("hard"), mk("recovered"), mk("legacy"), mk("clean")];
  const d = data({
    again: { seen: NOW - 1 * DAY, lapses: 1, last: "again" },
    hard: { seen: NOW - 3 * DAY, last: "hard" },
    recovered: { seen: NOW - 2 * DAY, lapses: 2, last: "good" },
    legacy: { seen: NOW - 4 * DAY, lapses: 1 }, // saved before `last` existed
    clean: { seen: NOW - 5 * DAY, last: "easy" },
  });

  it("holds cards whose latest rating was Again or Hard, least recently seen first", () => {
    expect(ids(buildQueue(cards, d, { mode: "weak", topic: null, now: NOW }))).toEqual(["legacy", "hard", "again"]);
  });
});

describe("sprint retries", () => {
  const begin = () => startSprint(CARDS, DATA, { topic: null, now: NOW, size: 2 })!; // ["a", "e"]

  it("shows a card rated Again once more at the end of the sprint", () => {
    let s = rateInSprint(begin(), "again"); // a
    expect(s.ids).toEqual(["a", "e", "a"]);
    s = rateInSprint(s, "good"); // e
    expect(s.ids[s.done]).toBe("a");
    s = rateInSprint(s, "again"); // a, second miss: no further retry
    expect(s.ids).toEqual(["a", "e", "a"]);
    expect(s.done).toBe(3);
  });

  it("tallies only first attempts", () => {
    let s = rateInSprint(begin(), "again");
    s = rateInSprint(s, "good");
    s = rateInSprint(s, "good");
    expect(s.tally).toEqual({ again: 1, hard: 0, good: 1, easy: 0 });
  });
});
