---
title: "Sum of First N Numbers"
topic: "Recursion"
difficulty: Easy
time: "O(n)"
space: "O(n)"
---

Compute 1 + 2 + … + n recursively.

## Key idea

`sum(n) = n + sum(n-1)`, base `sum(0) = 0`.

## Approach

1. Base: `n == 0` → 0.
2. Recurse on `n-1` and add `n`.

## Watch out

Closed form `n(n+1)/2` is O(1) — recursion here is for practice.

## Solution

```python
def f(n):
    return 0 if n == 0 else n + f(n - 1)
```
