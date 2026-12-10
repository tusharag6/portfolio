---
title: "PRATA — Roti Prata"
topic: "Binary Search"
difficulty: Medium
url: https://www.spoj.com/problems/PRATA/
time: "O(c · log T)"
space: "O(1)"
---

A restaurant must cook P prata with several cooks of rank R: a cook of rank R makes the 1st prata in R minutes, the 2nd in 2R, the 3rd in 3R… Cooks work in parallel. Minimum time to finish P pratas?

## Key idea

Binary search the total time `T`; count how many pratas each cook can finish within `T`.

## Approach

1. A cook of rank `R` finishes `x` pratas in `R·x(x+1)/2` minutes — solve for the largest `x`.
2. `count(T) = Σ x_i`; feasible if `>= P`.
3. Search `T` in `[0, R_min · P(P+1)/2]` for the smallest feasible value.

## Watch out

Solve `x(x+1)/2 <= T/R` with an integer square root or a small inner loop.

## Solution

```python
import math
def made(T, R):
    return (math.isqrt(1 + 8 * (T // R)) - 1) // 2
lo, hi = 0, min(ranks) * P * (P + 1) // 2
while lo < hi:
    mid = (lo + hi) // 2
    if sum(made(mid, r) for r in ranks) >= P: hi = mid
    else: lo = mid + 1
return lo
```
