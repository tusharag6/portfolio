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

```python
A, B = (a, b) if len(a) <= len(b) else (b, a)
n, m = len(A), len(B)
lo, hi, half = 0, n, (n + m + 1) // 2
inf = float("inf")
while lo <= hi:
    i = (lo + hi) // 2
    j = half - i
    aL = A[i - 1] if i else -inf
    aR = A[i] if i < n else inf
    bL = B[j - 1] if j else -inf
    bR = B[j] if j < m else inf
    if aL <= bR and bL <= aR:
        if (n + m) % 2: return max(aL, bL)
        return (max(aL, bL) + min(aR, bR)) / 2
    if aL > bR: hi = i - 1
    else: lo = i + 1
```
