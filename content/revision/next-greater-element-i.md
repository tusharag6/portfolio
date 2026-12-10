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

```python
nxt, st = {}, []
for x in nums2:
    while st and st[-1] < x:
        nxt[st.pop()] = x
    st.append(x)
return [nxt.get(x, -1) for x in nums1]
```
