---
title: "Reverse a String I"
topic: "Recursion"
difficulty: Easy
time: "O(n)"
space: "O(n)"
---

Reverse a string using recursion.

## Key idea

Swap the ends, then recurse on the inside — or recurse on `s[1:]` and append `s[0]`.

## Approach

1. Base: `l >= r` → done.
2. Swap `s[l]` and `s[r]`.
3. Recurse with `l+1`, `r-1`.

## Solution

```cpp
void rev(string& s, int l, int r) {
    if (l >= r) return;
    swap(s[l], s[r]);
    rev(s, l + 1, r - 1);
}
```
