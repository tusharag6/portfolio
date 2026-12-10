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

```cpp
void nextPermutation(vector<int>& a) {
    int n = a.size(), i = n - 2;
    while (i >= 0 && a[i] >= a[i + 1]) i--;
    if (i >= 0) {
        int j = n - 1;
        while (a[j] <= a[i]) j--;
        swap(a[i], a[j]);
    }
    reverse(a.begin() + i + 1, a.end());
}
```
