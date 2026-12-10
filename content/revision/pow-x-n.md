---
title: "Pow(x, n)"
topic: "Recursion"
difficulty: Medium
url: https://leetcode.com/problems/powx-n/
time: "O(log n)"
space: "O(log n)"
---

Compute x raised to the integer power n (n may be negative).

## Key idea

Fast exponentiation: `x^n = (x^(n/2))²`, times an extra `x` if n is odd.

## Approach

1. If `n < 0`: use `1/x` and `-n`.
2. Base: `n == 0` → 1.
3. `half = pow(x, n // 2)`; result `half*half` (× `x` if odd).

## Watch out

Negating `n = -2³¹` overflows in 32-bit — widen to 64-bit first.

## Solution

```cpp
double power(double x, long long n) {
    if (n < 0) return power(1 / x, -n);
    if (n == 0) return 1;
    double half = power(x, n / 2);
    return (n % 2) ? half * half * x : half * half;
}
double myPow(double x, int n) { return power(x, n); }
```
