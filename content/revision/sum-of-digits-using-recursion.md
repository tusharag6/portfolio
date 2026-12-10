---
title: "Sum of Digits Using Recursion"
topic: "Recursion"
difficulty: Easy
time: "O(log n)"
space: "O(log n)"
---

Sum the digits of a non-negative integer recursively.

## Key idea

Peel the last digit with `% 10`, recurse on `// 10`.

## Approach

1. Base: `n == 0` → 0.
2. Return `n % 10 + f(n // 10)`.

## Solution

```cpp
int digitSum(int n) {
    return n == 0 ? 0 : n % 10 + digitSum(n / 10);
}
```
