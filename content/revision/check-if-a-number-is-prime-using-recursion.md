---
title: "Check if a Number Is Prime Using Recursion"
topic: "Recursion"
difficulty: Easy
time: "O(√n)"
space: "O(√n)"
---

Decide whether n is prime using recursion.

## Key idea

Recursively test divisors from 2 upward, stopping at √n.

## Approach

1. `n < 2` → false.
2. Helper `check(d)`: if `d*d > n` → true; if `n % d == 0` → false; else `check(d+1)`.

## Watch out

Stopping at `d*d > n` is what makes it O(√n) instead of O(n).

## Solution

```python
def prime(n):
    def check(d):
        if d * d > n: return True
        if n % d == 0: return False
        return check(d + 1)
    return n >= 2 and check(2)
```
