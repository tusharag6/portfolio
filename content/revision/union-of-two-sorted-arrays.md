---
title: "Union of Two Sorted Arrays"
topic: "Arrays"
difficulty: Easy
time: "O(n+m)"
space: "O(n+m)"
---

Return the sorted union (distinct elements) of two sorted arrays.

## Key idea

Merge with two pointers, only appending a value if it differs from the last appended.

## Approach

1. Walk `i` and `j`, taking the smaller head each time.
2. Append only if `out` is empty or `out[-1] != value`.
3. Drain whichever array remains with the same check.

## Watch out

Check against the *last appended* value so duplicates inside one array are skipped too.

## Solution

```python
i = j = 0
out = []
def add(v):
    if not out or out[-1] != v:
        out.append(v)
while i < len(a) and j < len(b):
    if a[i] <= b[j]: add(a[i]); i += 1
    else: add(b[j]); j += 1
while i < len(a): add(a[i]); i += 1
while j < len(b): add(b[j]); j += 1
```
