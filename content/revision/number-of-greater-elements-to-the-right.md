---
title: "Number of Greater Elements to the Right"
topic: "Stack & Queue"
difficulty: Medium
time: "O(n log n)"
space: "O(n)"
---

For each element (or query index), count the elements to its right that are strictly greater.

## Key idea

Process from the right while maintaining a sorted structure; the count is how many stored values exceed the current one.

## Approach

1. Traverse right → left, keeping a sorted list.
2. Use `bisect_right` to find how many stored values are `> a[i]`.
3. Insert `a[i]` into the sorted list.
4. (A Fenwick tree over compressed values gives guaranteed O(n log n).)

## Watch out

`list.insert` is O(n); for large n use a BIT / merge-sort counting.

## Solution

```python
import bisect
seen, res = [], [0] * len(a)
for i in range(len(a) - 1, -1, -1):
    res[i] = len(seen) - bisect.bisect_right(seen, a[i])
    bisect.insort(seen, a[i])
```
