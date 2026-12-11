import { describe, expect, it } from "vitest";
import { checkDeck, parseCardSource } from "./parse";

const card = (front: string, body = "Question?\n\n## Key idea\n\nIdea.\n\n## Solution\n\n```cpp\nint x;\n```\n") =>
  `---\n${front}\n---\n\n${body}`;
const GOOD = 'title: "Two Sum"\ntopic: "Arrays"\ndifficulty: Easy\nurl: https://leetcode.com/problems/two-sum/\ntime: "O(n)"\nspace: "O(n)"';

describe("parseCardSource", () => {
  it("splits the prompt from the answer at the first ## outside a code fence", () => {
    const { card: c, problems } = parseCardSource("two-sum", card(GOOD, "```\n## not a heading\n```\nQ\n\n## Key idea\n\nA"));
    expect(problems).toEqual([]);
    expect(c.prompt).toContain("not a heading");
    expect(c.answer.startsWith("## Key idea")).toBe(true);
  });

  it("reads aliases", () => {
    const { card: c } = parseCardSource("two-sum", card(`${GOOD}\naliases: [two-sum-old, 2sum]`));
    expect(c.aliases).toEqual(["two-sum-old", "2sum"]);
  });

  it.each([
    ["unknown difficulty", GOOD.replace("Easy", "Easyy"), /difficulty/],
    ["missing title", GOOD.replace('title: "Two Sum"\n', ""), /title/],
    ["missing topic", GOOD.replace('topic: "Arrays"\n', ""), /topic/],
    ["non-http url", GOOD.replace("https://leetcode.com/problems/two-sum/", "leetcode two sum"), /url/],
  ])("flags %s", (_name, front, pattern) => {
    const { problems } = parseCardSource("x", card(front));
    expect(problems.join("\n")).toMatch(pattern);
  });

  it("flags a card with no answer section", () => {
    expect(parseCardSource("x", card(GOOD, "Only a question.")).problems.join()).toMatch(/answer/);
  });

  it("flags a Solution section without a code block", () => {
    expect(parseCardSource("x", card(GOOD, "Q\n\n## Solution\n\nTODO")).problems.join()).toMatch(/code/);
  });

  it("allows theory cards with no Solution section", () => {
    expect(parseCardSource("x", card(GOOD, "Q\n\n## Key idea\n\nIdea.")).problems).toEqual([]);
  });
});

describe("checkDeck", () => {
  it("flags duplicate titles", () => {
    const problems = checkDeck([
      { id: "a", raw: card(GOOD) },
      { id: "b", raw: card(GOOD) },
    ]);
    expect(problems.join()).toMatch(/b.*Two Sum/);
  });

  it("flags an alias that is another card's id or another card's alias", () => {
    const problems = checkDeck([
      { id: "a", raw: card(`${GOOD}\naliases: [b]`) },
      { id: "b", raw: card(GOOD.replace("Two Sum", "Three Sum")) },
      { id: "c", raw: card(`${GOOD.replace("Two Sum", "Four Sum")}\naliases: [old]`) },
      { id: "d", raw: card(`${GOOD.replace("Two Sum", "Five Sum")}\naliases: [old]`) },
    ]);
    expect(problems.join("\n")).toMatch(/a: alias "b"/);
    expect(problems.join("\n")).toMatch(/d: alias "old"/);
  });
});
