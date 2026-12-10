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

Compute `mid * mid` in `long long` (or compare `mid <= x / mid`) to avoid overflow.

## Solution

```cpp
int mySqrt(int x) {
    int lo = 0, hi = x, ans = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if ((long long)mid * mid <= x) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
}
```
