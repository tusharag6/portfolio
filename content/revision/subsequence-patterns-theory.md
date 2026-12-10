---
title: "Subsequence Patterns (Theory)"
topic: "Recursion"
difficulty: Medium
time: "O(2ⁿ)"
space: "O(n)"
---

What is a subsequence, and what are the standard recursive patterns for generating and counting them?

## Key idea

A subsequence keeps the relative order but may skip elements — at each index choose *take* or *not take*.

## Approach

1. Subarray = contiguous, subsequence = order kept but gaps allowed, subset = order irrelevant.
2. Skeleton: `f(i, path)` → `f(i+1, path)` (skip) and `f(i+1, path + [a[i]])` (take).
3. n elements → 2ⁿ subsequences.
4. Variants: print all; does one with sum K exist (return bool, short-circuit); count with sum K (return `left + right`).
5. Add `if i > prev and a[i] == a[i-1]: continue` style dedupe for duplicates after sorting.

## Solution

```cpp
void f(int i, vector<int>& a, vector<int>& path) {
    if (i == (int)a.size()) { /* handle(path) */ return; }
    f(i + 1, a, path);                 // not take
    path.push_back(a[i]);
    f(i + 1, a, path);                 // take
    path.pop_back();
}
```
