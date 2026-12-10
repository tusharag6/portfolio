---
title: "EKO — Wood Cutting"
topic: "Binary Search"
difficulty: Medium
url: https://www.spoj.com/problems/EKO/
time: "O(n log H)"
space: "O(1)"
---

A saw set to height H cuts the part of every tree above H. Find the maximum integer H such that the wood collected is at least M.

## Key idea

Binary search on H — wood collected decreases as H rises, so find the largest H that still yields `>= M`.

## Approach

1. Search `H` in `[0, max(tree)]`.
2. `wood(H) = Σ max(0, t - H)`.
3. If `wood(H) >= M`: record, `lo = H+1`; else `hi = H-1`.

## Watch out

Sum with 64-bit integers — total wood can exceed 32 bits.

## Solution

```python
lo, hi, ans = 0, max(trees), 0
while lo <= hi:
    mid = (lo + hi) // 2
    if sum(max(0, t - mid) for t in trees) >= M:
        ans, lo = mid, mid + 1
    else:
        hi = mid - 1
return ans
```
