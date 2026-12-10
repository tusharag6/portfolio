---
title: "3Sum"
topic: "Arrays"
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

## Solution

```cpp
vector<vector<int>> threeSum(vector<int>& nums) {
    int n = nums.size();
    sort(nums.begin(), nums.end());
    vector<vector<int>> out;
    for (int i = 0; i < n - 2; i++) {
        if (i && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int s = nums[i] + nums[l] + nums[r];
            if (s < 0) l++;
            else if (s > 0) r--;
            else {
                out.push_back({nums[i], nums[l], nums[r]});
                l++; r--;
                while (l < r && nums[l] == nums[l - 1]) l++;
                while (l < r && nums[r] == nums[r + 1]) r--;
            }
        }
    }
    return out;
}
```
