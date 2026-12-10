---
title: "Two Sum"
topic: "Arrays"
difficulty: Easy
url: https://leetcode.com/problems/two-sum/
time: "O(n)"
space: "O(n)"
---

Given an array of integers and a target, return the indices of the two numbers that add up to the target. Exactly one solution exists.

## Key idea

Store what you've seen; look up the complement instead of scanning.

## Approach

1. Walk the array once, keeping value → index in a map.
2. For each x, check whether target - x is already in the map.
3. If yes, return both indices; otherwise record x.

## Watch out

Check the map before inserting, so an element can't pair with itself.

## Solution

```cpp
vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        auto it = seen.find(target - nums[i]);
        if (it != seen.end()) return {it->second, i};
        seen[nums[i]] = i;
    }
    return {};
}
```
