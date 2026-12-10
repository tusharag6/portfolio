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

```cpp
vector<int> searchRange(vector<int>& nums, int target) {
    int first = lower_bound(nums.begin(), nums.end(), target) - nums.begin();
    if (first == (int)nums.size() || nums[first] != target) return {-1, -1};
    int last = (int)(upper_bound(nums.begin(), nums.end(), target) - nums.begin()) - 1;
    return {first, last};
}
```
