---
title: "Merge Two Sorted Arrays Without Extra Space"
topic: "Arrays"
difficulty: Medium
time: "O((n+m) log(n+m))"
space: "O(1)"
---

Merge sorted arrays `a` (size n) and `b` (size m) so that `a` holds the smallest n elements and `b` the rest, both sorted, with no extra array.

## Key idea

Gap method (shell-sort style): compare elements `gap` apart across the virtual concatenation and halve the gap until 1.

## Approach

1. `gap = ceil((n+m)/2)`.
2. Compare `i` and `i+gap` across both arrays, swapping if out of order.
3. `gap = ceil(gap/2)`; repeat until the gap pass with 1 completes.

## Watch out

Alternative with O(min) cost: swap `a[n-1-i]` with `b[i]` while `a[n-1-i] > b[i]`, then sort both.

## Solution

```python
import math
total = n + m
gap = math.ceil(total / 2)
get = lambda i: a[i] if i < n else b[i - n]
def put(i, v):
    if i < n: a[i] = v
    else: b[i - n] = v
while gap > 0:
    for i in range(total - gap):
        x, y = get(i), get(i + gap)
        if x > y:
            put(i, y); put(i + gap, x)
    if gap == 1: break
    gap = math.ceil(gap / 2)
```
