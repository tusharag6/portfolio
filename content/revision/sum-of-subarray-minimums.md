---
title: "Sum of Subarray Minimums"
topic: "Stack & Queue"
difficulty: Medium
url: https://leetcode.com/problems/sum-of-subarray-minimums/
time: "O(n)"
space: "O(n)"
---

Sum the minimum of every contiguous subarray (mod 1e9+7).

## Key idea

Count each element's *contribution*: it is the minimum of `(i - prevLess) × (nextLess - i)` subarrays.

## Approach

1. Find the previous strictly-smaller index (`left`) and next smaller-or-equal index (`right`) with a monotonic stack.
2. Contribution = `a[i] * (i - left) * (right - i)`.
3. Sum all contributions.

## Watch out

Break ties asymmetrically (strict on one side, non-strict on the other) so equal values aren't double counted.

## Solution

```cpp
int sumSubarrayMins(vector<int>& a) {
    const int MOD = 1e9 + 7;
    int n = a.size();
    long long ans = 0;
    stack<int> st;
    for (int i = 0; i <= n; i++) {
        while (!st.empty() && (i == n || a[st.top()] > a[i])) {
            int mid = st.top(); st.pop();
            int left = st.empty() ? -1 : st.top();
            ans = (ans + (long long)a[mid] * (mid - left) % MOD * (i - mid)) % MOD;
        }
        st.push(i);
    }
    return (int)ans;
}
```
