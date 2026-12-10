---
title: "EKO — Wood Cutting"
topic: "Binary Search"
difficulty: Medium
url: https://www.spoj.com/problems/EKO/
time: "O(n log H)"
space: "O(1)"
---

A saw set to height H cuts the part of every tree above H. Find the maximum integer H such that the wood collected is at least M.

## Key idea

Binary search on H — wood collected decreases as H rises, so find the largest H that still yields `>= M`.

## Approach

1. Search `H` in `[0, max(tree)]`.
2. `wood(H) = Σ max(0, t - H)`.
3. If `wood(H) >= M`: record, `lo = H+1`; else `hi = H-1`.

## Watch out

Sum with 64-bit integers — total wood can exceed 32 bits.

## Solution

```cpp
long long woodAt(vector<int>& trees, int H) {
    long long s = 0;
    for (int t : trees) s += max(0, t - H);
    return s;
}

int maxHeight(vector<int>& trees, long long M) {
    int lo = 0, hi = *max_element(trees.begin(), trees.end()), ans = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (woodAt(trees, mid) >= M) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
}
```
