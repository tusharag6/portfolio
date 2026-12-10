---
title: "Single Element in Sorted Array"
topic: "Binary Search"
difficulty: Medium
url: https://leetcode.com/problems/single-element-in-a-sorted-array/
time: "O(log n)"
space: "O(1)"
---

Every element appears twice except one; find it in O(log n) (array sorted).

## Key idea

Before the single element pairs start at even indices; after it they start at odd indices. Binary search on that parity break.

## Approach

1. Force `mid` to be even (`mid -= mid % 2`).
2. If `a[mid] == a[mid+1]` the single is to the right: `lo = mid + 2`.
3. Else it is at `mid` or left: `hi = mid`.

## Solution

```cpp
int singleNonDuplicate(vector<int>& a) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        mid -= mid % 2;                              // make mid even
        if (a[mid] == a[mid + 1]) lo = mid + 2;
        else hi = mid;
    }
    return a[lo];
}
```
