---
title: "Generate Parentheses"
topic: "Recursion"
difficulty: Medium
url: https://leetcode.com/problems/generate-parentheses/
time: "O(4ⁿ/√n)"
space: "O(n)"
---

Generate all well-formed strings of n pairs of parentheses.

## Key idea

Build left to right, tracking opens and closes used: add `(` while opens < n, add `)` while closes < opens.

## Approach

1. State: `open`, `close`, current string.
2. If `open < n`: add `(`.
3. If `close < open`: add `)`.
4. When length is `2n`, record it.

## Watch out

The `close < open` rule alone guarantees validity — no need to validate afterwards.

## Solution

```cpp
void go(string& cur, int o, int c, int n, vector<string>& out) {
    if ((int)cur.size() == 2 * n) { out.push_back(cur); return; }
    if (o < n) { cur.push_back('('); go(cur, o + 1, c, n, out); cur.pop_back(); }
    if (c < o) { cur.push_back(')'); go(cur, o, c + 1, n, out); cur.pop_back(); }
}
// call: string cur; go(cur, 0, 0, n, out);
```
