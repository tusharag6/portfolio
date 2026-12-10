---
title: "Painter's Partition"
topic: "Binary Search"
difficulty: Hard
time: "O(n log sum)"
space: "O(1)"
---

Split an array of board lengths into k contiguous parts so that the largest part-sum is as small as possible.

## Key idea

Binary search the answer (max allowed part-sum); greedily check how many painters are needed.

## Approach

1. Search range `[max(a), sum(a)]`.
2. `feasible(limit)`: scan, start a new painter when the running sum would exceed `limit`.
3. If painters `<= k` → `hi = mid`, else `lo = mid + 1`.

## Watch out

Lower bound must be `max(a)` — a single board can't be split.

## Solution

```cpp
bool feasible(vector<int>& a, int k, long long limit) {
    int painters = 1;
    long long cur = 0;
    for (int x : a) {
        if (cur + x > limit) { painters++; cur = x; }
        else cur += x;
    }
    return painters <= k;
}

long long minTime(vector<int>& a, int k) {
    long long lo = *max_element(a.begin(), a.end()), hi = accumulate(a.begin(), a.end(), 0LL);
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (feasible(a, k, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
```
