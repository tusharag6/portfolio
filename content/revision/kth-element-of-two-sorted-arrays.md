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

```cpp
int kthElement(vector<int>& a, vector<int>& b, int k) {
    if (a.size() > b.size()) return kthElement(b, a, k);
    int n = a.size(), m = b.size();
    int lo = max(0, k - m), hi = min(k, n);
    while (lo <= hi) {
        int i = (lo + hi) / 2, j = k - i;
        int aL = i ? a[i - 1] : INT_MIN, aR = i < n ? a[i] : INT_MAX;
        int bL = j ? b[j - 1] : INT_MIN, bR = j < m ? b[j] : INT_MAX;
        if (aL <= bR && bL <= aR) return max(aL, bL);
        if (aL > bR) hi = i - 1;
        else lo = i + 1;
    }
    return -1;
}
```
