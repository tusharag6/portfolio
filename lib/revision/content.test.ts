import fs from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";
import { checkDeck } from "./parse";

// Runs the card checks over content/revision — also available as `pnpm check-cards`.
it("every card in content/revision is valid", () => {
  const dir = path.join(process.cwd(), "content", "revision");
  const sources = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => ({ id: f.replace(/\.md$/, ""), raw: fs.readFileSync(path.join(dir, f), "utf8") }));
  expect(sources.length).toBeGreaterThan(0);
  expect(checkDeck(sources)).toEqual([]);
});
