---
title: "Find Peak Element"
topic: "Binary Search"
difficulty: Medium
url: https://leetcode.com/problems/find-peak-element/
time: "O(log n)"
space: "O(1)"
---

Find any index whose value is strictly greater than both neighbours (out-of-range counts as -∞).

## Key idea

Follow the slope uphill: if `a[mid] < a[mid+1]` a peak exists to the right, otherwise at `mid` or left.

## Approach

1. `lo = 0`, `hi = n-1`.
2. While `lo < hi`: if `a[mid] < a[mid+1]` → `lo = mid+1`, else `hi = mid`.
3. Return `lo`.

## Solution

```cpp
int findPeakElement(vector<int>& a) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < a[mid + 1]) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
```
