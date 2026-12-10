---
title: "Find Missing Number"
topic: "Arrays"
difficulty: Easy
url: https://leetcode.com/problems/missing-number/
time: "O(n)"
space: "O(1)"
---

An array holds n distinct numbers from 0..n. Find the one that is missing.

## Key idea

Expected sum minus actual sum — or XOR everything with the indices.

## Approach

1. Expected = `n*(n+1)/2`.
2. Subtract the array sum; what remains is the missing value.
3. XOR variant avoids overflow: XOR all indices `0..n` and all elements.

## Solution

```cpp
int missingNumber(vector<int>& nums) {
    int x = nums.size();
    for (int i = 0; i < (int)nums.size(); i++) x ^= i ^ nums[i];
    return x;
}
```
