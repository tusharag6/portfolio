---
title: "Painter's Partition"
topic: "Binary Search"
difficulty: Hard
time: "O(n log sum)"
space: "O(1)"
---

Split an array of board lengths into k contiguous parts so that the largest part-sum is as small as possible.

## Key idea

Binary search the answer (max allowed part-sum); greedily check how many painters are needed.

## Approach

1. Search range `[max(a), sum(a)]`.
2. `feasible(limit)`: scan, start a new painter when the running sum would exceed `limit`.
3. If painters `<= k` → `hi = mid`, else `lo = mid + 1`.

## Watch out

Lower bound must be `max(a)` — a single board can't be split.

## Solution

```python
def feasible(limit):
    painters, cur = 1, 0
    for x in a:
        if cur + x > limit:
            painters += 1; cur = x
        else:
            cur += x
    return painters <= k
lo, hi = max(a), sum(a)
while lo < hi:
    mid = (lo + hi) // 2
    if feasible(mid): hi = mid
    else: lo = mid + 1
return lo
```
