---
title: "Count Occurrences in Sorted Array"
topic: "Binary Search"
difficulty: Easy
time: "O(log n)"
space: "O(1)"
---

Count how many times a value occurs in a sorted array.

## Key idea

`upper_bound(x) − lower_bound(x)`.

## Approach

1. Find the lower and upper bounds.
2. Subtract.

## Solution

```python
import bisect
return bisect.bisect_right(a, x) - bisect.bisect_left(a, x)
```
