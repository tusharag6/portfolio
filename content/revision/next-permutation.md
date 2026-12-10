---
title: "Next Permutation"
topic: "Arrays"
difficulty: Medium
url: https://leetcode.com/problems/next-permutation/
time: "O(n)"
space: "O(1)"
---

Rearrange the array into the next lexicographically greater permutation (or the smallest if none), in place.

## Key idea

Find the rightmost dip, swap it with the next-larger element from the right, then reverse the suffix.

## Approach

1. Find the largest `i` with `a[i] < a[i+1]` (the pivot).
2. If none, reverse the whole array.
3. Find the rightmost `j > i` with `a[j] > a[i]` and swap.
4. Reverse `a[i+1:]` to make the suffix smallest.

## Watch out

The suffix after the pivot is non-increasing, so reversing it sorts it ascending.

## Solution

```python
i = len(a) - 2
while i >= 0 and a[i] >= a[i + 1]:
    i -= 1
if i >= 0:
    j = len(a) - 1
    while a[j] <= a[i]:
        j -= 1
    a[i], a[j] = a[j], a[i]
a[i + 1:] = reversed(a[i + 1:])
```
