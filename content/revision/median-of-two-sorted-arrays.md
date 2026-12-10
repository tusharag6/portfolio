---
title: "Median of Two Sorted Arrays"
topic: "Binary Search"
difficulty: Hard
url: https://leetcode.com/problems/median-of-two-sorted-arrays/
time: "O(log(min(n,m)))"
space: "O(1)"
---

Find the median of two sorted arrays in logarithmic time.

## Key idea

Binary search the partition of the *smaller* array so that everything on the left halves ≤ everything on the right halves.

## Approach

1. Make `A` the shorter array.
2. Pick `i` cuts in `A`, `j = (n+m+1)//2 - i` in `B`.
3. Valid when `A[i-1] <= B[j]` and `B[j-1] <= A[i]` (use ±∞ at the edges).
4. Odd total → `max(left)`; even → average of `max(left)` and `min(right)`.

## Watch out

Binary search over the shorter array guarantees `j` stays in range.

## Solution

```cpp
double findMedianSortedArrays(vector<int>& a, vector<int>& b) {
    if (a.size() > b.size()) return findMedianSortedArrays(b, a);
    int n = a.size(), m = b.size(), half = (n + m + 1) / 2;
    int lo = 0, hi = n;
    while (lo <= hi) {
        int i = (lo + hi) / 2, j = half - i;
        int aL = i ? a[i - 1] : INT_MIN, aR = i < n ? a[i] : INT_MAX;
        int bL = j ? b[j - 1] : INT_MIN, bR = j < m ? b[j] : INT_MAX;
        if (aL <= bR && bL <= aR) {
            if ((n + m) % 2) return max(aL, bL);
            return ((double)max(aL, bL) + min(aR, bR)) / 2;
        }
        if (aL > bR) hi = i - 1;
        else lo = i + 1;
    }
    return 0;
}
```
