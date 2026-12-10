---
title: "Search in Rotated Sorted Array II"
topic: "Binary Search"
difficulty: Medium
url: https://leetcode.com/problems/search-in-rotated-sorted-array-ii/
time: "O(log n) avg · O(n) worst"
space: "O(1)"
---

Same as above, but the array may contain duplicates; return whether the target exists.

## Key idea

Duplicates can hide which half is sorted (`a[lo] == a[mid] == a[hi]`) — in that case shrink both ends by one.

## Approach

1. If `a[mid] == t` → true.
2. If `a[lo] == a[mid] == a[hi]`: `lo++`, `hi--`, continue.
3. Otherwise apply the normal sorted-half check.

## Watch out

That tie case is why the worst case degrades to O(n) (e.g. all equal).

## Solution

```python
lo, hi = 0, len(a) - 1
while lo <= hi:
    mid = (lo + hi) // 2
    if a[mid] == t: return True
    if a[lo] == a[mid] == a[hi]:
        lo += 1; hi -= 1
    elif a[lo] <= a[mid]:
        if a[lo] <= t < a[mid]: hi = mid - 1
        else: lo = mid + 1
    else:
        if a[mid] < t <= a[hi]: lo = mid + 1
        else: hi = mid - 1
return False
```
