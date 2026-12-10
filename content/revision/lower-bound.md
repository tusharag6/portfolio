---
title: "Lower Bound"
topic: "Binary Search"
difficulty: Easy
time: "O(log n)"
space: "O(1)"
---

In a sorted array, find the first index `i` with `a[i] >= x` (or n if none).

## Key idea

The 'first true' template: search the boundary of the predicate `a[i] >= x`.

## Approach

1. `lo = 0`, `hi = n` (hi is exclusive / the answer if none).
2. While `lo < hi`: `mid`; if `a[mid] >= x` then `hi = mid` else `lo = mid + 1`.
3. Return `lo`.

## Watch out

`hi = n`, not `n-1` — the answer can be one past the end.

## Solution

```cpp
int lowerBound(vector<int>& a, int x) {      // same as std::lower_bound
    int lo = 0, hi = a.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= x) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
```
