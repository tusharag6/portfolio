---
title: "Recursive Atoi"
topic: "Recursion"
difficulty: Medium
time: "O(n)"
space: "O(n)"
---

Convert a numeric string to an integer using recursion.

## Key idea

`value(s[:i+1]) = value(s[:i]) × 10 + digit(s[i])`, or peel from the end.

## Approach

1. Base: empty string → 0.
2. Recurse on `s[:-1]`.
3. Return `10 * that + int(s[-1])`.
4. Handle a leading `-` once, outside the recursion.

## Watch out

Handle the sign outside the recursive helper so it isn't applied at every level.

## Solution

```python
def atoi(s):
    if not s: return 0
    return atoi(s[:-1]) * 10 + (ord(s[-1]) - ord("0"))
```
