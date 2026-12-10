---
title: "Square Root of a Number"
topic: "Binary Search"
difficulty: Easy
url: https://leetcode.com/problems/sqrtx/
time: "O(log n)"
space: "O(1)"
---

Return ⌊√x⌋ without using a built-in sqrt.

## Key idea

Binary search the answer space `[0, x]` for the largest `m` with `m*m <= x`.

## Approach

1. `lo = 0`, `hi = x`.
2. If `mid*mid <= x`: record `mid`, `lo = mid+1`; else `hi = mid-1`.

## Watch out

Compare `mid <= x // mid` to avoid overflow in fixed-width integers.

## Solution

```python
lo, hi, ans = 0, x, 0
while lo <= hi:
    mid = (lo + hi) // 2
    if mid * mid <= x:
        ans, lo = mid, mid + 1
    else:
        hi = mid - 1
return ans
```
