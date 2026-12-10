---
title: "Search in Rotated Sorted Array I"
topic: "Binary Search"
difficulty: Medium
url: https://leetcode.com/problems/search-in-rotated-sorted-array/
time: "O(log n)"
space: "O(1)"
---

Search a target in a rotated sorted array of distinct values.

## Key idea

At any `mid`, at least one half is sorted. Check whether the target lies in the sorted half; otherwise go to the other.

## Approach

1. If `a[mid] == target` return.
2. If `a[lo] <= a[mid]` the left half is sorted: target in `[a[lo], a[mid])` → `hi = mid-1`, else `lo = mid+1`.
3. Otherwise the right half is sorted: mirror the check.

## Watch out

Use `<=` in `a[lo] <= a[mid]` so the 1-element left half counts as sorted.

## Solution

```cpp
int search(vector<int>& a, int t) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == t) return mid;
        if (a[lo] <= a[mid]) {                       // left half sorted
            if (a[lo] <= t && t < a[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {                                     // right half sorted
            if (a[mid] < t && t <= a[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}
```
