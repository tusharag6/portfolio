import "server-only";
import { cache } from "react";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import { wrapArticleBlocks } from "@/lib/blog";
import type { Difficulty, RevisionCard } from "./types";

const DIR = path.join(process.cwd(), "content", "revision");
const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];

async function render(markdown: string): Promise<string> {
  if (!markdown.trim()) return "";
  const out = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypePrettyCode, {
      theme: { light: "github-light", dark: "github-dark-dimmed" },
      keepBackground: false,
    })
    .use(() => wrapArticleBlocks)
    .use(rehypeStringify)
    .process(markdown);
  return String(out);
}

/** Split at the first `## ` heading that isn't inside a fenced code block. */
function splitSections(body: string): { prompt: string; answer: string } {
  let inFence = false;
  const lines = body.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*```/.test(lines[i])) inFence = !inFence;
    if (!inFence && /^## /.test(lines[i])) {
      return {
        prompt: lines.slice(0, i).join("\n"),
        answer: lines.slice(i).join("\n"),
      };
    }
  }
  return { prompt: body, answer: "" };
}

async function parseCard(file: string): Promise<RevisionCard> {
  const id = file.replace(/\.md$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  const { prompt, answer } = splitSections(content);
  const difficulty = DIFFICULTIES.find((d) => d === data.difficulty) ?? "Medium";

  return {
    id,
    title: typeof data.title === "string" && data.title.trim() ? data.title.trim() : id,
    topic: typeof data.topic === "string" && data.topic.trim() ? data.topic.trim() : "General",
    difficulty,
    url: typeof data.url === "string" && data.url.trim() ? data.url.trim() : undefined,
    time: data.time != null ? String(data.time) : "—",
    space: data.space != null ? String(data.space) : "—",
    promptHtml: await render(prompt),
    answerHtml: await render(answer),
  };
}

/** All cards, in filename order. Files starting with `_` are ignored (drafts / templates). */
export const getCards = cache(async function getCards(): Promise<RevisionCard[]> {
  if (!fs.existsSync(DIR)) return [];
  const files = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .sort();
  return Promise.all(files.map(parseCard));
});
