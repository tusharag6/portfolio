---
title: "Reverse a String II"
topic: "Strings"
difficulty: Easy
url: https://leetcode.com/problems/reverse-string/
time: "O(n)"
space: "O(1)"
---

Reverse a string (given as a character array) in place, iteratively.

## Key idea

Two pointers swapping inward — the iterative counterpart of the recursive version.

## Approach

1. `l = 0`, `r = n-1`.
2. Swap, move inward, stop when `l >= r`.

## Solution

```python
l, r = 0, len(s) - 1
while l < r:
    s[l], s[r] = s[r], s[l]
    l += 1; r -= 1
```
