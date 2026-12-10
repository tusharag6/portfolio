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

```python
l, r = 0, len(a) - 1
while l < r:
    a[l], a[r] = a[r], a[l]
    l += 1
    r -= 1
```
