---
title: "Upper Bound"
topic: "Binary Search"
difficulty: Easy
time: "O(log n)"
space: "O(1)"
---

In a sorted array, find the first index `i` with `a[i] > x` (or n).

## Key idea

Same template as lower bound with a strict predicate.

## Approach

1. `lo = 0`, `hi = n`.
2. If `a[mid] > x`: `hi = mid`, else `lo = mid + 1`.
3. Return `lo`.

## Solution

```python
lo, hi = 0, len(a)
while lo < hi:
    mid = (lo + hi) // 2
    if a[mid] > x: hi = mid
    else: lo = mid + 1
return lo
```
