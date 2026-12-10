---
title: "Left Rotate Array by One"
topic: "Arrays"
difficulty: Easy
time: "O(n)"
space: "O(1)"
---

Rotate an array left by one position in place.

## Key idea

Save the first element, shift everything left, drop the saved one at the end.

## Approach

1. `first = a[0]`.
2. For `i` in `1..n-1`: `a[i-1] = a[i]`.
3. `a[n-1] = first`.

## Solution

```python
first = a[0]
for i in range(1, len(a)):
    a[i - 1] = a[i]
a[-1] = first
```
