---
title: "Reverse an Array Using Recursion"
topic: "Recursion"
difficulty: Easy
time: "O(n)"
space: "O(n)"
---

Reverse an array in place with recursion.

## Key idea

Two-pointer swap expressed as recursion, or a single index `i` swapping with `n-1-i`.

## Approach

1. Base: `i >= n/2`.
2. Swap `a[i]` with `a[n-1-i]`.
3. Recurse with `i+1`.

## Solution

```cpp
void rev(vector<int>& a, int i) {
    if (i >= (int)a.size() / 2) return;
    swap(a[i], a[a.size() - 1 - i]);
    rev(a, i + 1);
}
```
