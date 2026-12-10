---
title: "Print Numbers N to 1 Recursively"
topic: "Recursion"
difficulty: Easy
time: "O(n)"
space: "O(n)"
---

Print N…1 using recursion.

## Key idea

Print *before* recursing on `n-1`.

## Approach

1. Base: `n == 0` → return.
2. Print `n`.
3. `go(n - 1)`.

## Solution

```python
def go(n):
    if n == 0: return
    print(n)
    go(n - 1)
```
