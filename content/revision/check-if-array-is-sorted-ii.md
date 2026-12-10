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

```python
def sorted_from(i):
    if i >= len(a) - 1: return True
    return a[i] <= a[i + 1] and sorted_from(i + 1)
```
