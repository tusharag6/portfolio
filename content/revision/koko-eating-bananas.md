---
title: "Koko Eating Bananas"
topic: "Binary Search"
difficulty: Medium
url: https://leetcode.com/problems/koko-eating-bananas/
time: "O(n log max)"
space: "O(1)"
---

Koko eats at speed k bananas/hour (one pile per hour at most). Find the minimum k to finish all piles within h hours.

## Key idea

Binary search on the answer: feasibility is monotonic in k, so find the smallest feasible speed.

## Approach

1. Search `k` in `[1, max(piles)]`.
2. Hours needed = `sum(ceil(p / k))`.
3. If hours `<= h` → try smaller (`hi = mid`); else `lo = mid + 1`.

## Watch out

This 'binary search on answer' shape is shared by the next four cards.

## Solution

```python
import math
lo, hi = 1, max(piles)
while lo < hi:
    mid = (lo + hi) // 2
    if sum(math.ceil(p / mid) for p in piles) <= h: hi = mid
    else: lo = mid + 1
return lo
```
