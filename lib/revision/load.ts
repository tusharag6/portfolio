import "server-only";
import { cache } from "react";
import fs from "node:fs";
import path from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import { wrapArticleBlocks } from "@/lib/blog";
import { parseCardSource } from "./parse";
import type { RevisionCard } from "./types";

const DIR = path.join(process.cwd(), "content", "revision");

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

async function parseCard(file: string): Promise<RevisionCard> {
  const id = file.replace(/\.md$/, "");
  // Validation problems are reported by `pnpm check-cards`; here the lenient defaults are used.
  const { card } = parseCardSource(id, fs.readFileSync(path.join(DIR, file), "utf8"));
  const { prompt, answer, ...meta } = card;
  return { ...meta, promptHtml: await render(prompt), answerHtml: await render(answer) };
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
