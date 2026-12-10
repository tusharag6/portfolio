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

```cpp
bool check(int n, int d) {
    if ((long long)d * d > n) return true;
    if (n % d == 0) return false;
    return check(n, d + 1);
}
bool isPrime(int n) { return n >= 2 && check(n, 2); }
```
