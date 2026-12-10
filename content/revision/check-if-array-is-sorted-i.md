---
title: "Check if Array Is Sorted I"
topic: "Arrays"
difficulty: Easy
time: "O(n)"
space: "O(1)"
---

Return whether the array is sorted in non-decreasing order.

## Key idea

Sorted means every adjacent pair is in order — one violation is enough to fail.

## Approach

1. Loop `i` from 1 to n-1.
2. If `a[i] < a[i-1]` return false.
3. Return true.

## Watch out

Use `<` not `<=` — equal neighbours are allowed.

## Solution

```cpp
bool isSorted(vector<int>& a) {
    for (int i = 1; i < (int)a.size(); i++)
        if (a[i] < a[i - 1]) return false;
    return true;
}
```
