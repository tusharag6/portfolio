---
title: "Fibonacci Number"
topic: "Recursion"
difficulty: Easy
url: https://leetcode.com/problems/fibonacci-number/
time: "O(2ⁿ) naive · O(n) memoised"
space: "O(n)"
---

Return F(n) where F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2).

## Key idea

The naive recursion recomputes the same subproblems — memoise (or iterate) to make it linear.

## Approach

1. Base: `n < 2` → n.
2. Return `f(n-1) + f(n-2)` — cache results in a dict.
3. Iterative version keeps just the last two values: O(1) space.

## Solution

```python
from functools import lru_cache
@lru_cache(None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
```
