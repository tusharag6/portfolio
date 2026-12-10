---
title: "Maximum Subarray (Kadane)"
topic: "Arrays"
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

```cpp
int maxSubArray(vector<int>& nums) {
    int cur = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        cur = max(nums[i], cur + nums[i]);
        best = max(best, cur);
    }
    return best;
}
```
