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

```python
n, st, ans = len(a), [], 0
for i in range(n + 1):
    cur = a[i] if i < n else float("-inf")
    while st and a[st[-1]] > cur:
        mid = st.pop()
        left = st[-1] if st else -1
        ans += a[mid] * (mid - left) * (i - mid)
    st.append(i)
return ans % (10**9 + 7)
```
