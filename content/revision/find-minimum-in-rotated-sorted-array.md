---
title: "Find Minimum in Rotated Sorted Array"
topic: "Binary Search"
difficulty: Medium
url: https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/
time: "O(log n)"
space: "O(1)"
---

Find the minimum of a rotated sorted array of distinct values.

## Key idea

Compare `a[mid]` with `a[hi]`: if `a[mid] > a[hi]` the minimum is to the right, otherwise `mid` could be it.

## Approach

1. `lo = 0`, `hi = n-1`.
2. While `lo < hi`: if `a[mid] > a[hi]` → `lo = mid+1`, else `hi = mid`.
3. Return `a[lo]`.

## Watch out

Compare with `a[hi]`, not `a[lo]` — comparing with `lo` fails when the array isn't rotated.

## Solution

```cpp
int findMin(vector<int>& a) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] > a[hi]) lo = mid + 1;
        else hi = mid;
    }
    return a[lo];
}
```
