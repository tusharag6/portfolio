import { cache } from "react";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type BlogHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type BlogPostMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  project?: string;
  draft: boolean;
  readingTime: string;
};

export type BlogPost = BlogPostMeta & {
  contentHtml: string;
  headings: BlogHeading[];
};

export type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function extractText(node: HastNode): string {
  if (node.type === "text" && typeof node.value === "string") {
    return node.value;
  }
  if (!Array.isArray(node.children)) {
    return "";
  }
  return node.children.map(extractText).join("");
}

function collectHeadings(node: HastNode, out: BlogHeading[]) {
  if (
    node.type === "element" &&
    (node.tagName === "h2" || node.tagName === "h3")
  ) {
    const id =
      typeof node.properties?.id === "string" ? node.properties.id : "";
    const text = extractText(node).trim();
    if (id && text) {
      node.children?.push({
        type: "element",
        tagName: "a",
        properties: {
          href: `#${encodeURIComponent(id)}`,
          className: ["heading-anchor"],
          ariaLabel: `Link to ${text}`,
        },
        children: [{ type: "text", value: "#" }],
      });
      out.push({
        id,
        text,
        level: node.tagName === "h2" ? 2 : 3,
      });
    }
  }
  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      collectHeadings(child, out);
    }
  }
}

export function wrapArticleBlocks(node: HastNode) {
  node.children = node.children?.map((child) => {
    wrapArticleBlocks(child);
    if (child.tagName !== "table" && child.tagName !== "pre") return child;
    return {
      type: "element",
      tagName: "div",
      properties: { className: [child.tagName === "pre" ? "code-block" : "table-scroll"] },
      children: [child],
    };
  });
}

function computeReadingTime(markdown: string): string {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && value.trim()) {
    return value.trim();
  }
  return new Date().toISOString().slice(0, 10);
}

function parsePostFile(slug: string, raw: string): {
  meta: BlogPostMeta;
  body: string;
} {
  const { data, content } = matter(raw);
  const title =
    typeof data.title === "string" && data.title.trim()
      ? data.title.trim()
      : slug;
  const summary =
    typeof data.summary === "string" ? data.summary.trim() : "";
  const tags = Array.isArray(data.tags)
    ? data.tags.map((t) => String(t).trim()).filter(Boolean)
    : [];
  const project =
    typeof data.project === "string" && data.project.trim()
      ? data.project.trim()
      : undefined;

  return {
    meta: {
      slug,
      title,
      date: normalizeDate(data.date),
      summary,
      tags,
      project,
      draft: Boolean(data.draft),
      readingTime: computeReadingTime(content),
    },
    body: content,
  };
}

export const getPublishedPosts = cache(function getPublishedPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"));

  return files
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
      return parsePostFile(slug, raw).meta;
    })
    .filter((post) => !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
});

export const getPublishedPostBySlug = cache(async function getPublishedPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const { meta, body } = parsePostFile(slug, raw);
  if (meta.draft) {
    return null;
  }

  const headings: BlogHeading[] = [];
  const rehypeCollectHeadings = () => (tree: HastNode) => {
    collectHeadings(tree, headings);
  };

  const processed = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeCollectHeadings)
    .use(rehypeKatex)
    .use(rehypePrettyCode, {
      theme: {
        light: "github-light",
        dark: "github-dark-dimmed",
      },
      keepBackground: false,
    })
    .use(() => wrapArticleBlocks)
    .use(rehypeStringify)
    .process(body);

  return {
    ...meta,
    contentHtml: String(processed),
    headings,
  };
});
