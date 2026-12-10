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

```python
def total(cmp):
    st, ans = [], 0
    for i in range(len(a) + 1):
        while st and (i == len(a) or cmp(a[st[-1]], a[i])):
            mid = st.pop()
            left = st[-1] if st else -1
            ans += a[mid] * (mid - left) * (i - mid)
        st.append(i)
    return ans
return total(lambda x, y: x < y) - total(lambda x, y: x > y)
```
