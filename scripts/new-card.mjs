import fs from "node:fs";
import path from "node:path";

const rawTitle = process.argv.slice(2).join(" ").trim();

if (!rawTitle) {
  console.error('Usage: pnpm new-card "Two Sum"');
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

const dir = path.join(process.cwd(), "content", "revision");
fs.mkdirSync(dir, { recursive: true });

const target = path.join(dir, `${slug}.md`);
if (fs.existsSync(target)) {
  console.error(`Card already exists: content/revision/${slug}.md`);
  process.exit(1);
}

const safeTitle = rawTitle.replace(/"/g, '\\"');

const template = `---
title: "${safeTitle}"
topic: "Arrays"
difficulty: Medium
url: https://leetcode.com/problems/${slug}/
time: "O(n)"
space: "O(1)"
---

The question as you want to see it cold. Everything before the first heading is the front of the card.

## Key idea

The one-sentence "aha" you should recall first.

## Approach

1. First step.
2. Second step.

## Watch out

The mistake you tend to make (delete this section if none).

## Solution

\`\`\`python
# reference solution
\`\`\`
`;

fs.writeFileSync(target, template, "utf8");
console.log(`Created content/revision/${slug}.md`);
