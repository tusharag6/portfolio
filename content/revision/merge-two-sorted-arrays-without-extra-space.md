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

```cpp
void mergeInPlace(vector<long long>& a, vector<long long>& b) {
    int n = a.size(), m = b.size(), total = n + m;
    auto at = [&](int i) -> long long& { return i < n ? a[i] : b[i - n]; };
    for (int gap = (total + 1) / 2; gap > 0; gap = (gap == 1) ? 0 : (gap + 1) / 2)
        for (int i = 0; i + gap < total; i++)
            if (at(i) > at(i + gap)) swap(at(i), at(i + gap));
}
```
