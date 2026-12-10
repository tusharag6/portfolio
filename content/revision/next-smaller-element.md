---
title: "Next Smaller Element"
topic: "Stack & Queue"
difficulty: Medium
time: "O(n)"
space: "O(n)"
---

For each element, find the nearest smaller element to its right (or -1).

## Key idea

Monotonic stack — the mirror of Next Greater: scan from the right, keep a stack of increasing candidates.

## Approach

1. Traverse right → left.
2. Pop while the top is `>= x`.
3. Answer is the top if any, else -1.
4. Push `x`.

## Solution

```python
res, st = [-1] * len(a), []
for i in range(len(a) - 1, -1, -1):
    while st and st[-1] >= a[i]:
        st.pop()
    if st: res[i] = st[-1]
    st.append(a[i])
```
