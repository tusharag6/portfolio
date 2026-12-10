---
title: "Reverse an Array"
topic: "Arrays"
difficulty: Easy
time: "O(n)"
space: "O(1)"
---

Reverse an array in place.

## Key idea

Two pointers from both ends, swapping inward.

## Approach

1. `l = 0`, `r = n-1`.
2. Swap `a[l]` and `a[r]`, move both inward.
3. Stop when `l >= r`.

## Solution

```cpp
void reverseArray(vector<int>& a) {
    int l = 0, r = (int)a.size() - 1;
    while (l < r) swap(a[l++], a[r--]);
}
```
