import { describe, expect, it } from "vitest";
import { formatInterval, NEW_STATE, schedule } from "./schedule";

const DAY = 86_400_000;
const T0 = Date.UTC(2026, 0, 10, 12);

describe("schedule", () => {
  it("good on a new card is due tomorrow", () => {
    const s = schedule(NEW_STATE, "good", T0);
    expect(s).toMatchObject({ interval: 1, reps: 1, lapses: 0, ease: 2.5, seen: T0 });
    expect(s.due).toBe(T0 + DAY);
  });

  it("good grows 1d → 3d → interval × ease", () => {
    const a = schedule(NEW_STATE, "good", T0);
    const b = schedule(a, "good", T0);
    const c = schedule(b, "good", T0);
    expect([a.interval, b.interval, c.interval]).toEqual([1, 3, 8]); // round(3 × 2.5)
  });

  it("easy on a new card jumps to 4 days and raises ease", () => {
    const s = schedule(NEW_STATE, "easy", T0);
    expect(s.interval).toBe(4);
    expect(s.ease).toBeCloseTo(2.65);
  });

  it("hard keeps at least a 1-day interval and lowers ease", () => {
    const s = schedule(NEW_STATE, "hard", T0);
    expect(s.interval).toBe(1);
    expect(s.ease).toBeCloseTo(2.35);
  });

  it("again resets reps, counts a lapse and is due immediately", () => {
    const learned = { ...NEW_STATE, interval: 10, reps: 4, ease: 2.5 };
    const s = schedule(learned, "again", T0);
    expect(s).toMatchObject({ interval: 0, reps: 0, lapses: 1, due: T0 });
    expect(s.ease).toBeCloseTo(2.3);
  });

  it("ease never drops below 1.3", () => {
    let s = { ...NEW_STATE, ease: 1.35 };
    for (let i = 0; i < 5; i++) s = schedule(s, "again", T0);
    expect(s.ease).toBe(1.3);
  });
});

describe("formatInterval", () => {
  it.each([
    [0, "now"],
    [1, "1d"],
    [29, "29d"],
    [60, "2mo"],
    [400, "1.1y"],
  ])("%i days → %s", (days, label) => {
    expect(formatInterval(days)).toBe(label);
  });
});

describe("last rating", () => {
  it("remembers the most recent rating", () => {
    const a = schedule(NEW_STATE, "again", T0);
    expect(a.last).toBe("again");
    expect(schedule(a, "good", T0).last).toBe("good");
  });
});
