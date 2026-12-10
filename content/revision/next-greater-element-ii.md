---
title: "Next Greater Element II"
topic: "Stack & Queue"
difficulty: Medium
url: https://leetcode.com/problems/next-greater-element-ii/
time: "O(n)"
space: "O(n)"
---

Same as Next Greater Element, but the array is circular.

## Key idea

Traverse the array twice (indices `0 .. 2n-1`, using `i % n`) so wrap-around candidates are seen.

## Approach

1. Result initialised to -1.
2. For `i` in `0..2n-1`: while stack top's value < `nums[i % n]`, set its answer.
3. Only push indices during the first pass (`i < n`).

## Watch out

Store *indices* on the stack so you can write the answer back.

## Solution

```cpp
vector<int> nextGreaterElements(vector<int>& nums) {
    int n = nums.size();
    vector<int> res(n, -1);
    stack<int> st;                                  // indices
    for (int i = 0; i < 2 * n; i++) {
        int x = nums[i % n];
        while (!st.empty() && nums[st.top()] < x) { res[st.top()] = x; st.pop(); }
        if (i < n) st.push(i);
    }
    return res;
}
```
