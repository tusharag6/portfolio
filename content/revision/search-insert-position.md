---
title: "Search Insert Position"
topic: "Binary Search"
difficulty: Easy
url: https://leetcode.com/problems/search-insert-position/
time: "O(log n)"
space: "O(1)"
---

Return the index of the target in a sorted array, or where it would be inserted.

## Key idea

That's exactly the lower bound.

## Approach

1. Run lower bound for `target`.
2. Return the index it finds.

## Solution

```python
lo, hi = 0, len(nums)
while lo < hi:
    mid = (lo + hi) // 2
    if nums[mid] >= target: hi = mid
    else: lo = mid + 1
return lo
```
