---
title: "Sum of Array Elements Using Recursion"
topic: "Recursion"
difficulty: Easy
time: "O(n)"
space: "O(n)"
---

Sum an array recursively.

## Key idea

Walk an index: `sum(i) = a[i] + sum(i+1)`, base at `i == n`.

## Approach

1. Base: `i == len(a)` → 0.
2. Return `a[i] + f(i+1)`.

## Solution

```cpp
long long sumRec(vector<int>& a, int i) {
    return i == (int)a.size() ? 0 : a[i] + sumRec(a, i + 1);
}
```
