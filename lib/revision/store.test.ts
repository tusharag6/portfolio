import { describe, expect, it } from "vitest";
import { applyAliases, computeStreak, dailyTotals, dayKey, mergeData, sameData, sanitize } from "./store";
import { NEW_STATE } from "./schedule";

const at = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h).getTime();
const card = (seen: number, extra: Partial<typeof NEW_STATE> = {}) => ({ ...NEW_STATE, seen, due: seen, ...extra });

describe("dayKey", () => {
  it("formats the local calendar date", () => {
    expect(dayKey(at(2026, 3, 5, 23))).toBe("2026-03-05");
  });
});

describe("sanitize", () => {
  it("returns empty data for garbage", () => {
    expect(sanitize(null)).toEqual(sanitize({}));
    expect(Object.keys(sanitize("nope").cards)).toHaveLength(0);
  });

  it("fills missing card fields with defaults and drops non-objects", () => {
    const out = sanitize({ cards: { a: { due: "5" }, b: 3 } });
    expect(out.cards).toEqual({ a: { ...NEW_STATE, due: 5 } });
  });

  it("keeps only well-formed activity days with positive counts", () => {
    const out = sanitize({ activity: { "2026-01-02": 3, "bad-day": 4, "2026-01-03": 0 } });
    expect(dailyTotals(out)).toEqual({ "2026-01-02": 3 });
  });
});

describe("mergeData", () => {
  it("keeps the most recently reviewed copy of each card", () => {
    const a = sanitize({ cards: { x: card(100, { reps: 1 }), y: card(500) } });
    const b = sanitize({ cards: { x: card(200, { reps: 2 }), z: card(50) } });
    const m = mergeData(a, b);
    expect(m.cards.x.reps).toBe(2);
    expect(Object.keys(m.cards).sort()).toEqual(["x", "y", "z"]);
  });

  it("is order-insensitive", () => {
    const a = sanitize({ cards: { x: card(100) }, activity: { "2026-01-01": 2 } });
    const b = sanitize({ cards: { x: card(300) }, activity: { "2026-01-02": 1 } });
    expect(sameData(mergeData(a, b), mergeData(b, a))).toBe(true);
  });
});

describe("computeStreak", () => {
  const now = at(2026, 3, 2);

  it("counts consecutive days ending today, across a month boundary", () => {
    const activity = { "2026-02-27": 1, "2026-02-28": 4, "2026-03-01": 2, "2026-03-02": 1 };
    expect(computeStreak(activity, now)).toBe(4);
  });

  it("still counts yesterday's run while today is empty", () => {
    expect(computeStreak({ "2026-02-28": 1, "2026-03-01": 1 }, now)).toBe(2);
  });

  it("is zero after a missed day", () => {
    expect(computeStreak({ "2026-02-28": 1 }, now)).toBe(0);
  });
});

describe("reset across devices", () => {
  const before = at(2026, 4, 1);
  const resetAt = at(2026, 4, 3);
  const after = at(2026, 4, 4);

  it("a stale device's pre-reset progress does not come back after a reset", () => {
    const resetDevice = sanitize({ resetAt });
    const staleDevice = sanitize({
      cards: { x: card(before, { reps: 5 }) },
      activity: { "2026-04-01": 7 },
    });
    const merged = mergeData(resetDevice, staleDevice);
    expect(merged.cards).toEqual({});
    expect(merged.resetAt).toBe(resetAt);
    expect(computeStreak(dailyTotals(merged), after)).toBe(0);
    expect(sameData(merged, mergeData(staleDevice, resetDevice))).toBe(true);
  });

  it("reviews made after the reset survive the merge", () => {
    const resetDevice = sanitize({ resetAt });
    const other = sanitize({ cards: { x: card(before), y: card(after, { reps: 1 }) } });
    const merged = mergeData(resetDevice, other);
    expect(Object.keys(merged.cards)).toEqual(["y"]);
  });
});

describe("activity from several devices", () => {
  const laptop = sanitize({ activity: { laptop: { "2026-05-01": 10 } } });
  const phone = sanitize({ activity: { phone: { "2026-05-01": 5 } } });

  it("sums same-day reviews made on different devices", () => {
    expect(dailyTotals(mergeData(laptop, phone))["2026-05-01"]).toBe(15);
  });

  it("does not double count when the same data is merged again", () => {
    const once = mergeData(laptop, phone);
    const twice = mergeData(mergeData(once, phone), laptop);
    expect(dailyTotals(twice)["2026-05-01"]).toBe(15);
  });

  it("keeps the higher count when one device's copy is behind", () => {
    const later = sanitize({ activity: { phone: { "2026-05-01": 8 } } });
    expect(dailyTotals(mergeData(phone, later))["2026-05-01"]).toBe(8);
  });

  it("reads the old flat activity shape", () => {
    const old = sanitize({ activity: { "2026-05-01": 3 } });
    expect(dailyTotals(old)).toEqual({ "2026-05-01": 3 });
    expect(dailyTotals(mergeData(old, phone))["2026-05-01"]).toBe(8);
  });
});

describe("renamed cards", () => {
  it("moves progress from an old id to the card's new id", () => {
    const d = sanitize({ cards: { "two-sum-old": card(100, { reps: 3 }), other: card(50) } });
    const out = applyAliases(d, [{ id: "two-sum", aliases: ["two-sum-old"] }]);
    expect(out.cards["two-sum"].reps).toBe(3);
    expect(out.cards["two-sum-old"]).toBeUndefined();
    expect(out.cards.other).toBeDefined();
  });

  it("keeps the newer copy when both ids have progress, and is a no-op when nothing matches", () => {
    const d = sanitize({ cards: { old: card(300, { reps: 9 }), neu: card(200, { reps: 1 }) } });
    expect(applyAliases(d, [{ id: "neu", aliases: ["old"] }]).cards.neu.reps).toBe(9);
    const plain = sanitize({ cards: { x: card(1) } });
    expect(applyAliases(plain, [{ id: "y", aliases: ["z"] }])).toBe(plain);
  });
});
