---
title: "Previous Smaller Element"
topic: "Stack & Queue"
difficulty: Medium
time: "O(n)"
space: "O(n)"
---

For each element, find the nearest smaller element to its left (or -1).

## Key idea

Monotonic stack scanning left → right; pop everything `>= x` since they can never be a left-smaller for later elements.

## Approach

1. Pop while the top is `>= x`.
2. Answer is the top if present, else -1.
3. Push `x`.

## Solution

```python
res, st = [], []
for x in a:
    while st and st[-1] >= x:
        st.pop()
    res.append(st[-1] if st else -1)
    st.append(x)
```
