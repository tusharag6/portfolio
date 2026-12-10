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

```cpp
vector<vector<int>> fourSum(vector<int>& nums, int target) {
    int n = nums.size();
    sort(nums.begin(), nums.end());
    vector<vector<int>> out;
    for (int i = 0; i < n - 3; i++) {
        if (i && nums[i] == nums[i - 1]) continue;
        for (int j = i + 1; j < n - 2; j++) {
            if (j > i + 1 && nums[j] == nums[j - 1]) continue;
            int l = j + 1, r = n - 1;
            while (l < r) {
                long long s = (long long)nums[i] + nums[j] + nums[l] + nums[r];
                if (s < target) l++;
                else if (s > target) r--;
                else {
                    out.push_back({nums[i], nums[j], nums[l], nums[r]});
                    l++; r--;
                    while (l < r && nums[l] == nums[l - 1]) l++;
                    while (l < r && nums[r] == nums[r + 1]) r--;
                }
            }
        }
    }
    return out;
}
```
