---
title: "Count Subsequences with Sum K"
topic: "Recursion"
difficulty: Medium
time: "O(2ⁿ)"
space: "O(n)"
---

Count the subsequences of an array that sum to K.

## Key idea

Same take / not-take recursion, but *return the count* of both branches instead of a boolean.

## Approach

1. Base: `i == n` → `1 if rem == 0 else 0`.
2. `return f(i+1, rem) + f(i+1, rem - a[i])`.
3. Memoise on `(i, rem)` → O(n·K).

## Watch out

With zeros or negatives the count includes every distinct index-set, which is intended.

## Solution

```python
from functools import lru_cache
@lru_cache(None)
def f(i, rem):
    if i == len(a):
        return 1 if rem == 0 else 0
    return f(i + 1, rem) + f(i + 1, rem - a[i])
```
