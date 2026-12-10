---
title: "Next Greater Element I"
topic: "Stack & Queue"
difficulty: Easy
url: https://leetcode.com/problems/next-greater-element-i/
time: "O(n+m)"
space: "O(n)"
---

For each element of `nums1` (a subset of `nums2`), find the next greater element to its right in `nums2`, or -1.

## Key idea

Monotonic decreasing stack over `nums2`: an element is popped exactly when its next greater arrives.

## Approach

1. Scan `nums2`; while the stack top < `x`, record `nxt[top] = x` and pop.
2. Push `x`.
3. Anything left has no greater element (-1).
4. Answer each `nums1` element from the map.

## Solution

```cpp
vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {
    unordered_map<int, int> nxt;
    stack<int> st;
    for (int x : nums2) {
        while (!st.empty() && st.top() < x) { nxt[st.top()] = x; st.pop(); }
        st.push(x);
    }
    vector<int> res;
    for (int x : nums1) res.push_back(nxt.count(x) ? nxt[x] : -1);
    return res;
}
```
