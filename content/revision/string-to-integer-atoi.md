---
title: "String to Integer (atoi)"
topic: "Strings"
difficulty: Medium
url: https://leetcode.com/problems/string-to-integer-atoi/
time: "O(n)"
space: "O(1)"
---

Implement atoi: skip leading whitespace, read an optional sign, parse digits until a non-digit, clamp to the 32-bit signed range.

## Key idea

A small state machine: whitespace → sign → digits, with overflow checked before each append.

## Approach

1. Skip spaces.
2. Read `+`/`-` once.
3. For each digit: `res = res*10 + d`.
4. Clamp to `[-2^31, 2^31-1]`.

## Watch out

Check overflow while parsing (in fixed-width languages, before multiplying): compare against `INT_MAX // 10`.

## Solution

```python
i, n, sign, res = 0, len(s), 1, 0
while i < n and s[i] == " ": i += 1
if i < n and s[i] in "+-":
    sign = -1 if s[i] == "-" else 1
    i += 1
while i < n and s[i].isdigit():
    res = res * 10 + int(s[i]); i += 1
    if sign * res >= 2**31 - 1: return 2**31 - 1
    if sign * res <= -2**31: return -2**31
return sign * res
```
