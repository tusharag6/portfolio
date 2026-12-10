---
title: "4Sum"
topic: "Arrays"
difficulty: Medium
url: https://leetcode.com/problems/4sum/
time: "O(n³)"
space: "O(1) extra"
---

Find all unique quadruplets that sum to a target.

## Key idea

Sort, fix two numbers, then two-pointer the remaining pair — 3Sum with one more loop.

## Approach

1. Sort the array.
2. Loops `i` and `j` (`j > i`), skipping duplicate values at each level.
3. `l = j+1`, `r = n-1`; move by sum vs target.
4. On a match record it and skip duplicate `l` / `r`.

## Watch out

Skip duplicates at all four positions. Sums can overflow in fixed-width ints — widen before adding.

## Solution

```python
nums.sort(); out = []
for i in range(n - 3):
    if i and nums[i] == nums[i - 1]: continue
    for j in range(i + 1, n - 2):
        if j > i + 1 and nums[j] == nums[j - 1]: continue
        l, r = j + 1, n - 1
        while l < r:
            s = nums[i] + nums[j] + nums[l] + nums[r]
            if s < target: l += 1
            elif s > target: r -= 1
            else:
                out.append([nums[i], nums[j], nums[l], nums[r]])
                l += 1; r -= 1
                while l < r and nums[l] == nums[l - 1]: l += 1
                while l < r and nums[r] == nums[r + 1]: r -= 1
```
