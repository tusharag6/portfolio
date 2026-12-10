---
title: "Remove Duplicates from Sorted Array"
topic: "Arrays"
difficulty: Easy
url: https://leetcode.com/problems/remove-duplicates-from-sorted-array/
time: "O(n)"
space: "O(1)"
---

Remove duplicates from a sorted array in place and return the count of unique elements.

## Key idea

Two pointers: `i` is the last unique slot, `j` scans ahead for a new value.

## Approach

1. `i = 0`.
2. For `j` from 1: if `a[j] != a[i]` then `i += 1; a[i] = a[j]`.
3. Return `i + 1`.

## Watch out

Only works because the array is sorted — duplicates are adjacent.

## Solution

```cpp
int removeDuplicates(vector<int>& a) {
    int i = 0;
    for (int j = 1; j < (int)a.size(); j++)
        if (a[j] != a[i]) a[++i] = a[j];
    return i + 1;
}
```
