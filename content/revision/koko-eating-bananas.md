---
title: "Koko Eating Bananas"
topic: "Binary Search"
difficulty: Medium
url: https://leetcode.com/problems/koko-eating-bananas/
time: "O(n log max)"
space: "O(1)"
---

Koko eats at speed k bananas/hour (one pile per hour at most). Find the minimum k to finish all piles within h hours.

## Key idea

Binary search on the answer: feasibility is monotonic in k, so find the smallest feasible speed.

## Approach

1. Search `k` in `[1, max(piles)]`.
2. Hours needed = `sum(ceil(p / k))`.
3. If hours `<= h` → try smaller (`hi = mid`); else `lo = mid + 1`.

## Watch out

This 'binary search on answer' shape is shared by the next four cards.

## Solution

```cpp
int minEatingSpeed(vector<int>& piles, int h) {
    int lo = 1, hi = *max_element(piles.begin(), piles.end());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long long hours = 0;
        for (int p : piles) hours += (p + mid - 1) / mid;    // ceil(p / mid)
        if (hours <= h) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
```
