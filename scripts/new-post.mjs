import fs from "node:fs";
import path from "node:path";

const rawTitle = process.argv.slice(2).join(" ").trim();

if (!rawTitle) {
  console.error('Usage: pnpm new-post "Your Post Title"');
  process.exit(1);
}

const slug = rawTitle
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

if (!slug) {
  console.error("Could not derive a valid slug from the provided title.");
  process.exit(1);
}

const blogDir = path.join(process.cwd(), "content", "blog");
fs.mkdirSync(blogDir, { recursive: true });

const targetPath = path.join(blogDir, `${slug}.md`);
if (fs.existsSync(targetPath)) {
  console.error(`Post already exists: content/blog/${slug}.md`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const safeTitle = rawTitle.replace(/"/g, '\\"');

const template = `---
title: "${safeTitle}"
date: ${today}
summary: "One-sentence summary of what this post covers."
tags: [engineering]
draft: true
---

Write your post in Markdown here.

## Section heading

Add code blocks, tables, lists, or images stored in \`public/blog/${slug}/\`:

\`\`\`ts
// Example snippet
export function hello() {
  return "world";
}
\`\`\`
`;

fs.writeFileSync(targetPath, template, "utf8");
console.log(`Created content/blog/${slug}.md (draft: true)`);
