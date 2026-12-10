---
title: "Floor and Ceil in Sorted Array"
topic: "Binary Search"
difficulty: Easy
time: "O(log n)"
space: "O(1)"
---

For `x`, find the floor (largest element ≤ x) and ceil (smallest element ≥ x) in a sorted array.

## Key idea

Ceil = element at lower bound; floor = element at (upper bound − 1).

## Approach

1. `i = lower_bound(x)` → ceil is `a[i]` if `i < n`, else -1.
2. `j = upper_bound(x) - 1` → floor is `a[j]` if `j >= 0`, else -1.

## Watch out

Handle both ends: no ceil beyond the max, no floor below the min.

## Solution

```python
import bisect
i = bisect.bisect_left(a, x)
j = bisect.bisect_right(a, x) - 1
ceil_ = a[i] if i < len(a) else -1
floor_ = a[j] if j >= 0 else -1
```
