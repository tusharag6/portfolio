---
title: "PRATA — Roti Prata"
topic: "Binary Search"
difficulty: Medium
url: https://www.spoj.com/problems/PRATA/
time: "O(c · log T)"
space: "O(1)"
---

A restaurant must cook P prata with several cooks of rank R: a cook of rank R makes the 1st prata in R minutes, the 2nd in 2R, the 3rd in 3R… Cooks work in parallel. Minimum time to finish P pratas?

## Key idea

Binary search the total time `T`; count how many pratas each cook can finish within `T`.

## Approach

1. A cook of rank `R` finishes `x` pratas in `R·x(x+1)/2` minutes — solve for the largest `x`.
2. `count(T) = Σ x_i`; feasible if `>= P`.
3. Search `T` in `[0, R_min · P(P+1)/2]` for the smallest feasible value.

## Watch out

Solve `x(x+1)/2 <= T/R` with an integer square root or a small inner loop.

## Solution

```cpp
// largest x with R * x * (x + 1) / 2 <= T
long long pratasBy(long long T, long long R) {
    long long x = (long long)((sqrtl(1 + 8.0L * (T / R)) - 1) / 2);
    while (R * (x + 1) * (x + 2) / 2 <= T) x++;     // fix floating-point error
    while (x > 0 && R * x * (x + 1) / 2 > T) x--;
    return x;
}

long long minTime(vector<int>& ranks, long long P) {
    long long lo = 0;
    long long hi = (long long)*min_element(ranks.begin(), ranks.end()) * P * (P + 1) / 2;
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2, made = 0;
        for (int r : ranks) made += pratasBy(mid, r);
        if (made >= P) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
```
