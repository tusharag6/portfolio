---
title: "Sum of Subarray Ranges"
topic: "Stack & Queue"
difficulty: Medium
url: https://leetcode.com/problems/sum-of-subarray-ranges/
time: "O(n)"
space: "O(n)"
---

Sum (max − min) over every contiguous subarray.

## Key idea

Sum of ranges = (sum of subarray maximums) − (sum of subarray minimums), each via a monotonic-stack contribution count.

## Approach

1. Compute the sum of subarray minimums (as in the previous card).
2. Compute the sum of subarray maximums the same way with the comparison flipped.
3. Return `maxSum - minSum`.

## Solution

```cpp
long long subArrayRanges(vector<int>& a) {
    int n = a.size();
    auto total = [&](auto cmp) {
        long long ans = 0;
        stack<int> st;
        for (int i = 0; i <= n; i++) {
            while (!st.empty() && (i == n || cmp(a[st.top()], a[i]))) {
                int mid = st.top(); st.pop();
                int left = st.empty() ? -1 : st.top();
                ans += (long long)a[mid] * (mid - left) * (i - mid);
            }
            st.push(i);
        }
        return ans;
    };
    return total(less<int>()) - total(greater<int>());   // sum of maxes - sum of mins
}
```
