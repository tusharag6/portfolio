---
title: "Check if Subsequence with Sum K Exists"
topic: "Recursion"
difficulty: Medium
time: "O(2ⁿ)"
space: "O(n)"
---

Does any subsequence of the array sum to K?

## Key idea

Take / not-take recursion that *returns a bool* and short-circuits as soon as one branch succeeds.

## Approach

1. Base: `i == n` → `rem == 0`.
2. `return f(i+1, rem) or f(i+1, rem - a[i])`.
3. Memoise on `(i, rem)` for the O(n·K) DP form.

## Solution

```python
def f(i, rem):
    if i == len(a):
        return rem == 0
    return f(i + 1, rem) or f(i + 1, rem - a[i])
```
