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

```python
def f(i):
    return 0 if i == len(a) else a[i] + f(i + 1)
```
