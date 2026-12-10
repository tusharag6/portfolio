---
title: "Binary Search"
topic: "Binary Search"
difficulty: Easy
url: https://leetcode.com/problems/binary-search/
time: "O(log n)"
space: "O(1)"
---

Given a sorted array and a target, return its index or -1 in O(log n).

## Key idea

Halve the search space each step; keep an invariant on what lo/hi mean.

## Approach

1. lo = 0, hi = n - 1 (inclusive bounds).
2. mid = lo + (hi - lo) // 2.
3. If a[mid] < target: lo = mid + 1; if > target: hi = mid - 1.
4. Loop while lo <= hi.

## Watch out

Mixing inclusive and exclusive bounds causes infinite loops / off-by-ones.

## Solution

```cpp
int search(vector<int>& a, int target) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}
```
