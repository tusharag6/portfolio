import matter from "gray-matter";
import type { Difficulty } from "./types";

const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];

/** A card's source, parsed but not rendered: the prompt and answer are still Markdown. */
export type ParsedCard = {
  id: string;
  title: string;
  topic: string;
  difficulty: Difficulty;
  url?: string;
  time: string;
  space: string;
  /** Earlier ids (file names) of this card, so progress survives a rename. */
  aliases: string[];
  prompt: string;
  answer: string;
};

const text = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : undefined);

/** Split at the first `## ` heading that isn't inside a fenced code block. */
function splitSections(body: string): { prompt: string; answer: string } {
  let inFence = false;
  const lines = body.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*```/.test(lines[i])) inFence = !inFence;
    if (!inFence && /^## /.test(lines[i])) {
      return { prompt: lines.slice(0, i).join("\n"), answer: lines.slice(i).join("\n") };
    }
  }
  return { prompt: body, answer: "" };
}

/** The body of the `## Solution` section, or null when there is none. */
function solutionSection(answer: string): string | null {
  const m = /^## Solution[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(answer);
  return m ? m[1] : null;
}

/**
 * Parse one card file. Always returns a usable card (lenient defaults), plus the problems
 * that `pnpm check-cards` reports — the page renders a broken card rather than crashing.
 */
export function parseCardSource(id: string, raw: string): { card: ParsedCard; problems: string[] } {
  const { data, content } = matter(raw);
  const { prompt, answer } = splitSections(content);
  const problems: string[] = [];

  const title = text(data.title);
  const topic = text(data.topic);
  const url = text(data.url);
  const difficulty = DIFFICULTIES.find((d) => d === data.difficulty);
  const aliases = Array.isArray(data.aliases)
    ? data.aliases.map(String).map((a: string) => a.trim()).filter(Boolean)
    : [];

  if (!title) problems.push("missing `title`");
  if (!topic) problems.push("missing `topic`");
  if (!difficulty) problems.push(`\`difficulty\` must be one of ${DIFFICULTIES.join(", ")} (got ${JSON.stringify(data.difficulty)})`);
  if (url && !/^https?:\/\//.test(url)) problems.push(`\`url\` must start with http(s):// (got "${url}")`);
  if (data.aliases !== undefined && !Array.isArray(data.aliases)) problems.push("`aliases` must be a list");
  if (!prompt.trim()) problems.push("empty prompt (write the question before the first `## `)");
  if (!answer.trim()) problems.push("no answer: add at least one `## ` section");
  const solution = solutionSection(answer);
  if (solution !== null && !/```/.test(solution)) problems.push("`## Solution` has no code block");

  return {
    card: {
      id,
      title: title ?? id,
      topic: topic ?? "General",
      difficulty: difficulty ?? "Medium",
      url,
      time: data.time != null ? String(data.time) : "—",
      space: data.space != null ? String(data.space) : "—",
      aliases,
      prompt,
      answer,
    },
    problems,
  };
}

/** Every problem in a deck, as "<id>: <problem>" lines; includes rules that span cards. */
export function checkDeck(sources: { id: string; raw: string }[]): string[] {
  const out: string[] = [];
  const cards = sources.map(({ id, raw }) => {
    const { card, problems } = parseCardSource(id, raw);
    out.push(...problems.map((p) => `${id}: ${p}`));
    return card;
  });

  const ids = new Set(cards.map((c) => c.id));
  const titles = new Map<string, string>();
  const aliasOwner = new Map<string, string>();
  for (const c of cards) {
    const key = c.title.toLowerCase();
    const first = titles.get(key);
    if (first) out.push(`${c.id}: duplicate title "${c.title}" (also ${first})`);
    else titles.set(key, c.id);

    for (const alias of c.aliases) {
      if (ids.has(alias)) out.push(`${c.id}: alias "${alias}" is another card's file name`);
      const owner = aliasOwner.get(alias);
      if (owner && owner !== c.id) out.push(`${c.id}: alias "${alias}" is already used by ${owner}`);
      else aliasOwner.set(alias, c.id);
    }
  }
  return out;
}
