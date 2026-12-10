---
title: "Move Zeroes to End"
topic: "Arrays"
difficulty: Easy
url: https://leetcode.com/problems/move-zeroes/
time: "O(n)"
space: "O(1)"
---

Move all zeroes to the end while keeping the relative order of non-zero elements, in place.

## Key idea

Two pointers: `j` marks the next slot for a non-zero element.

## Approach

1. `j = 0`.
2. For each `i`, if `a[i] != 0` swap `a[i]` with `a[j]` and `j += 1`.

## Solution

```python
j = 0
for i in range(len(a)):
    if a[i] != 0:
        a[i], a[j] = a[j], a[i]
        j += 1
```
