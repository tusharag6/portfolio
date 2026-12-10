---
title: "Spiral Matrix"
topic: "Arrays"
difficulty: Medium
url: https://leetcode.com/problems/spiral-matrix/
time: "O(R·C)"
space: "O(1) extra"
---

Return all elements of an m×n matrix in spiral order.

## Key idea

Shrink four boundaries (top, bottom, left, right) as you peel each layer.

## Approach

1. Walk the top row left→right, then `top++`.
2. Walk the right column down, then `right--`.
3. If rows remain, walk the bottom row right→left, then `bottom--`.
4. If columns remain, walk the left column up, then `left++`.

## Watch out

The two guard checks before the bottom/left passes prevent double-counting on single-row/column leftovers.

## Solution

```python
top, bot, left, right = 0, len(m) - 1, 0, len(m[0]) - 1
out = []
while top <= bot and left <= right:
    out += m[top][left:right + 1]; top += 1
    for r in range(top, bot + 1): out.append(m[r][right])
    right -= 1
    if top <= bot:
        out += m[bot][left:right + 1][::-1]; bot -= 1
    if left <= right:
        for r in range(bot, top - 1, -1): out.append(m[r][left])
        left += 1
```
