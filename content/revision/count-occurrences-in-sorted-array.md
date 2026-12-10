---
title: "Count Occurrences in Sorted Array"
topic: "Binary Search"
difficulty: Easy
time: "O(log n)"
space: "O(1)"
---

Count how many times a value occurs in a sorted array.

## Key idea

`upper_bound(x) − lower_bound(x)`.

## Approach

1. Find the lower and upper bounds.
2. Subtract.

## Solution

```cpp
int countOccurrences(vector<int>& a, int x) {
    return upper_bound(a.begin(), a.end(), x) - lower_bound(a.begin(), a.end(), x);
}
```
