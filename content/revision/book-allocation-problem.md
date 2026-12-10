---
title: "Book Allocation Problem"
topic: "Binary Search"
difficulty: Hard
url: https://leetcode.com/problems/split-array-largest-sum/
time: "O(n log sum)"
space: "O(1)"
---

Allocate n books (page counts, contiguous) to m students so that the maximum pages given to any student is minimised.

## Key idea

Identical to Painter's Partition — binary search the maximum pages per student.

## Approach

1. If `m > n` → -1 (not enough books).
2. Range `[max(pages), sum(pages)]`.
3. `feasible(limit)`: count students needed with a greedy scan.
4. Shrink to the smallest feasible limit.

## Watch out

Each student must get at least one book and allocations must be contiguous.

## Solution

```python
if m > len(pages): return -1
def students(limit):
    cnt, cur = 1, 0
    for p in pages:
        if cur + p > limit: cnt += 1; cur = p
        else: cur += p
    return cnt
lo, hi = max(pages), sum(pages)
while lo < hi:
    mid = (lo + hi) // 2
    if students(mid) <= m: hi = mid
    else: lo = mid + 1
return lo
```
