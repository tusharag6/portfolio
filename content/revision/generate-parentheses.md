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

```python
out = []
def go(cur, o, c):
    if len(cur) == 2 * n:
        out.append(cur); return
    if o < n: go(cur + "(", o + 1, c)
    if c < o: go(cur + ")", o, c + 1)
go("", 0, 0)
```
