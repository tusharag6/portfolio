---
title: "Factorial of a Number"
topic: "Recursion"
difficulty: Easy
time: "O(n)"
space: "O(n)"
---

Compute n! recursively.

## Key idea

`n! = n × (n-1)!`, with `0! = 1`.

## Approach

1. Base: `n <= 1` → 1.
2. Return `n * f(n-1)`.

## Watch out

Factorials overflow 64-bit ints at n = 21 in fixed-width languages.

## Solution

```python
def fact(n):
    return 1 if n <= 1 else n * fact(n - 1)
```
