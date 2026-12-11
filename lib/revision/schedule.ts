export type Rating = "again" | "hard" | "good" | "easy";

export type CardState = {
  /** Epoch ms when the card is next due. 0 = never reviewed (new). */
  due: number;
  /** Current interval in days. */
  interval: number;
  ease: number;
  reps: number;
  lapses: number;
  /** Epoch ms of the last review (0 = never). */
  seen: number;
  /** The most recent rating; absent for never-reviewed cards and data saved before it existed. */
  last?: Rating;
};

export const NEW_STATE: CardState = {
  due: 0,
  interval: 0,
  ease: 2.5,
  reps: 0,
  lapses: 0,
  seen: 0,
};

const DAY = 86_400_000;

/** Simplified SM-2. Pure so the UI can preview intervals on the buttons. */
export function schedule(prev: CardState, rating: Rating, now: number): CardState {
  let { interval, ease, reps, lapses } = prev;

  switch (rating) {
    case "again":
      lapses += 1;
      reps = 0;
      interval = 0;
      ease = Math.max(1.3, ease - 0.2);
      break;
    case "hard":
      interval = Math.max(1, Math.round(Math.max(interval, 1) * 1.2));
      ease = Math.max(1.3, ease - 0.15);
      reps += 1;
      break;
    case "good":
      interval = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(interval * ease);
      reps += 1;
      break;
    case "easy":
      interval =
        reps === 0 ? 4 : Math.max(interval + 1, Math.round(interval * ease * 1.3));
      ease += 0.15;
      reps += 1;
      break;
  }

  return {
    due: interval === 0 ? now : now + interval * DAY,
    interval,
    ease,
    reps,
    lapses,
    seen: now,
    last: rating,
  };
}

export function formatInterval(days: number): string {
  if (days === 0) return "now";
  if (days < 30) return `${days}d`;
  if (days < 365) return `${Math.round(days / 30)}mo`;
  return `${(days / 365).toFixed(1)}y`;
}
