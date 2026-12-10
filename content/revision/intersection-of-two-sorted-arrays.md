---
title: "Intersection of Two Sorted Arrays"
topic: "Arrays"
difficulty: Easy
time: "O(n+m)"
space: "O(1) extra"
---

Return the elements common to two sorted arrays (each matching pair used once).

## Key idea

Two pointers: advance the smaller side; on equality take it and advance both.

## Approach

1. `i = j = 0`.
2. If `a[i] < b[j]`: `i++`; if greater: `j++`.
3. If equal: append and advance both.

## Watch out

For the *distinct* version, skip appending a value equal to the last appended.

## Solution

```python
i = j = 0
out = []
while i < len(a) and j < len(b):
    if a[i] < b[j]: i += 1
    elif a[i] > b[j]: j += 1
    else:
        out.append(a[i]); i += 1; j += 1
```
