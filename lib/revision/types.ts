export type Difficulty = "Easy" | "Medium" | "Hard";

/** A revision card, as compiled from content/revision/<id>.md. */
export type RevisionCard = {
  /** File name without extension. Progress is keyed by this — keep it stable. */
  id: string;
  title: string;
  topic: string;
  difficulty: Difficulty;
  url?: string;
  time: string;
  space: string;
  /** Rendered HTML: the question (everything before the first `##`). */
  promptHtml: string;
  /** Rendered HTML: every `##` section — key idea, approach, solution… */
  answerHtml: string;
};
