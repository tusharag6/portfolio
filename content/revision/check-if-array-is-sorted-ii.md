---
title: "Check if Array Is Sorted II"
topic: "Recursion"
difficulty: Easy
time: "O(n)"
space: "O(n)"
---

Check, recursively, whether an array is sorted in non-decreasing order.

## Key idea

Sorted iff `a[i-1] <= a[i]` and the rest is sorted.

## Approach

1. Base: `i == n-1` → true.
2. If `a[i] > a[i+1]` → false.
3. Recurse with `i+1`.

## Solution

```cpp
bool sortedFrom(vector<int>& a, int i) {
    if (i >= (int)a.size() - 1) return true;
    return a[i] <= a[i + 1] && sortedFrom(a, i + 1);
}
```
