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

```cpp
int studentsNeeded(vector<int>& pages, int limit) {
    int cnt = 1, cur = 0;
    for (int p : pages) {
        if (cur + p > limit) { cnt++; cur = p; }
        else cur += p;
    }
    return cnt;
}

int allocateBooks(vector<int>& pages, int m) {
    if (m > (int)pages.size()) return -1;
    int lo = *max_element(pages.begin(), pages.end());
    int hi = accumulate(pages.begin(), pages.end(), 0);
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (studentsNeeded(pages, mid) <= m) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
```
