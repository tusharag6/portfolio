---
title: "Merge Intervals"
topic: "Sorting / Intervals"
difficulty: Medium
url: https://leetcode.com/problems/merge-intervals/
time: "O(n log n)"
space: "O(n)"
---

Merge all overlapping intervals and return the non-overlapping result.

## Key idea

Sort by start; then overlaps are always with the last merged interval.

## Approach

1. Sort by start.
2. If the current start <= last merged end, extend: end = max(end, cur_end).
3. Otherwise append as a new interval.

## Watch out

Use max() on the end — a later interval can sit entirely inside the last one.

## Solution

```python
intervals.sort()
out = [intervals[0]]
for s, e in intervals[1:]:
    if s <= out[-1][1]:
        out[-1][1] = max(out[-1][1], e)
    else:
        out.append([s, e])
```
