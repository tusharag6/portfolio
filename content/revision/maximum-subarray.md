---
title: "Maximum Subarray (Kadane)"
topic: "Dynamic Programming"
difficulty: Medium
url: https://leetcode.com/problems/maximum-subarray/
time: "O(n)"
space: "O(1)"
---

Find the contiguous subarray with the largest sum and return that sum.

## Key idea

At each element: extend the running subarray, or start fresh here — whichever is larger.

## Approach

1. cur = max(x, cur + x)
2. best = max(best, cur)
3. Initialise with the first element so all-negative arrays work.

## Watch out

Initialising best to 0 breaks arrays that are all negative.

## Solution

```python
cur = best = nums[0]
for x in nums[1:]:
    cur = max(x, cur + x)
    best = max(best, cur)
```
