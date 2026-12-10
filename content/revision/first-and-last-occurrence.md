---
title: "First and Last Occurrence"
topic: "Binary Search"
difficulty: Medium
url: https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/
time: "O(log n)"
space: "O(1)"
---

Find the first and last index of a target in a sorted array, or [-1, -1].

## Key idea

First = lower bound; last = upper bound − 1; verify the value actually matches.

## Approach

1. `first = lower_bound(x)`; if out of range or `a[first] != x` → `[-1, -1]`.
2. `last = upper_bound(x) - 1`.

## Solution

```python
import bisect
first = bisect.bisect_left(nums, target)
if first == len(nums) or nums[first] != target:
    return [-1, -1]
return [first, bisect.bisect_right(nums, target) - 1]
```
