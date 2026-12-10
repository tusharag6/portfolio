---
title: "Kth Element of Two Sorted Arrays"
topic: "Binary Search"
difficulty: Hard
time: "O(log(min(n,m)))"
space: "O(1)"
---

Find the k-th smallest element of the merge of two sorted arrays.

## Key idea

The same partition search as the median, but the left side must contain exactly k elements.

## Approach

1. Make `A` the shorter array.
2. `lo = max(0, k - m)`, `hi = min(k, n)`.
3. Take `i` from `A`, `j = k - i` from `B`.
4. Valid when `A[i-1] <= B[j]` and `B[j-1] <= A[i]`; answer is `max(A[i-1], B[j-1])`.

## Watch out

The bounds `max(0, k-m)` and `min(k, n)` stop either cut from running off its array.

## Solution

```python
A, B = (a, b) if len(a) <= len(b) else (b, a)
n, m = len(A), len(B)
lo, hi = max(0, k - m), min(k, n)
inf = float("inf")
while lo <= hi:
    i = (lo + hi) // 2
    j = k - i
    aL = A[i - 1] if i else -inf
    aR = A[i] if i < n else inf
    bL = B[j - 1] if j else -inf
    bR = B[j] if j < m else inf
    if aL <= bR and bL <= aR: return max(aL, bL)
    if aL > bR: hi = i - 1
    else: lo = i + 1
```
