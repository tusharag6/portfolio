import { NEW_STATE, type CardState, type Rating } from "./schedule";
import { computeStreak, dailyTotals, dayKey, type AppData } from "./store";
import type { RevisionCard } from "./types";

/** Queue modes that are a pure view of the data. Sprint is separate: it has its own progress. */
export type QueueMode = "due" | "all" | "weak";

export type Sprint = {
  /** Card ids in the order they are shown. A card rated Again is appended once more as a retry. */
  ids: string[];
  /** How many of `ids` have been rated. The current card is `ids[done]`. */
  done: number;
  /** Ratings of first attempts only (retries don't count twice). */
  tally: Record<Rating, number>;
};

type Filter = { topic: string | null; now: number };

const stateOf = (data: AppData, id: string): CardState => data.cards[id] ?? NEW_STATE;

function inTopic(cards: RevisionCard[], topic: string | null) {
  return topic === null ? cards : cards.filter((c) => c.topic === topic);
}

/** Due now: never-seen cards first (due 0), then the most overdue. */
function dueCards(cards: RevisionCard[], data: AppData, now: number) {
  return cards
    .filter((c) => stateOf(data, c.id).due <= now)
    .sort((a, b) => stateOf(data, a.id).due - stateOf(data, b.id).due);
}

function byLeastRecentlySeen(cards: RevisionCard[], data: AppData) {
  return [...cards].sort((a, b) => stateOf(data, a.id).seen - stateOf(data, b.id).seen);
}

/**
 * "Missed" means the latest rating was Again or Hard, so a card leaves the list once you get it right.
 * Data saved before `last` existed falls back to "has ever lapsed".
 */
export function isMissed(s: CardState): boolean {
  return s.last ? s.last === "again" || s.last === "hard" : s.lapses > 0;
}

/** The cards to show, in order, for a queue mode within a topic (null = all topics). */
export function buildQueue(
  cards: RevisionCard[],
  data: AppData,
  { mode, topic, now }: Filter & { mode: QueueMode }
): RevisionCard[] {
  const pool = inTopic(cards, topic);
  switch (mode) {
    case "due":
      return dueCards(pool, data, now);
    case "all":
      return byLeastRecentlySeen(pool, data);
    case "weak":
      return byLeastRecentlySeen(pool.filter((c) => isMissed(stateOf(data, c.id))), data);
  }
}

/** Header numbers, always across every topic. */
export function deckStats(cards: RevisionCard[], data: AppData, now: number) {
  const totals = dailyTotals(data);
  return {
    due: cards.filter((c) => stateOf(data, c.id).due <= now).length,
    fresh: cards.filter((c) => stateOf(data, c.id).seen === 0).length,
    today: totals[dayKey(now)] ?? 0,
    streak: computeStreak(totals, now),
  };
}

/** Due cards first, then the least recently seen; null when the topic has no cards. */
export function startSprint(
  cards: RevisionCard[],
  data: AppData,
  { topic, now, size }: Filter & { size: number }
): Sprint | null {
  const pool = inTopic(cards, topic);
  const due = dueCards(pool, data, now);
  const rest = byLeastRecentlySeen(pool.filter((c) => stateOf(data, c.id).due > now), data);
  const ids = [...due, ...rest].slice(0, size).map((c) => c.id);
  return ids.length ? { ids, done: 0, tally: { again: 0, hard: 0, good: 0, easy: 0 } } : null;
}

/** Record a rating for the current sprint card and move on; Again earns the card one retry at the end. */
export function rateInSprint(sprint: Sprint, rating: Rating): Sprint {
  const id = sprint.ids[sprint.done];
  const firstAttempt = sprint.ids.indexOf(id) === sprint.done;
  return {
    ids: firstAttempt && rating === "again" ? [...sprint.ids, id] : sprint.ids,
    done: sprint.done + 1,
    tally: firstAttempt ? { ...sprint.tally, [rating]: sprint.tally[rating] + 1 } : sprint.tally,
  };
}

/** Distinct cards in the sprint (retries excluded). */
export function sprintSize(sprint: Sprint): number {
  return new Set(sprint.ids).size;
}
