---
title: "Longest Substring Without Repeating Characters"
topic: "Sliding Window"
difficulty: Medium
url: https://leetcode.com/problems/longest-substring-without-repeating-characters/
time: "O(n)"
space: "O(min(n, alphabet))"
---

Return the length of the longest substring of s with no repeated characters.

## Key idea

Variable window: grow the right edge, and jump the left edge past the previous occurrence of a duplicate.

## Approach

1. Map each char to its last seen index.
2. On a repeat inside the current window, move left to last_index + 1.
3. Window length = right - left + 1; track the max.

## Watch out

Never move left backwards — guard with last[c] >= left.

## Solution

```python
last, left, best = {}, 0, 0
for right, c in enumerate(s):
    if c in last and last[c] >= left:
        left = last[c] + 1
    last[c] = right
    best = max(best, right - left + 1)
```
