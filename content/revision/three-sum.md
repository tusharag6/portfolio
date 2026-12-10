---
title: "3Sum"
topic: "Two Pointers"
difficulty: Medium
url: https://leetcode.com/problems/3sum/
time: "O(n²)"
space: "O(1) extra (ignoring output)"
---

Find all unique triplets in an array that sum to zero.

## Key idea

Sort, fix one number, then solve two-sum on the rest with two pointers.

## Approach

1. Sort the array.
2. For each i (skip duplicates), set l = i+1, r = n-1.
3. Sum too small → l++, too big → r--; on a match record it and skip duplicate l/r values.

## Watch out

Skip duplicates for i, l and r — otherwise you return repeated triplets.
