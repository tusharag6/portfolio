---
title: "Letter Combinations of a Phone Number"
topic: "Backtracking"
difficulty: Medium
url: https://leetcode.com/problems/letter-combinations-of-a-phone-number/
time: "O(4ⁿ·n)"
space: "O(n)"
---

Given a digit string (2–9), return every letter combination its phone-keypad mapping could produce.

## Key idea

One level of recursion per digit; branch over that digit's letters.

## Approach

1. Map digits to letters (`2→abc … 9→wxyz`).
2. `go(i, cur)`: if `i == len(digits)` record `cur`.
3. For each letter of `digits[i]`, recurse with `cur + letter`.
4. Empty input → empty list (not `[""]`).

## Solution

```python
m = {"2":"abc","3":"def","4":"ghi","5":"jkl","6":"mno","7":"pqrs","8":"tuv","9":"wxyz"}
out = []
def go(i, cur):
    if i == len(digits):
        out.append(cur); return
    for ch in m[digits[i]]:
        go(i + 1, cur + ch)
if digits: go(0, "")
```
