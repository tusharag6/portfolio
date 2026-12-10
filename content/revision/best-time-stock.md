---
title: "Best Time to Buy and Sell Stock"
topic: "Arrays"
difficulty: Easy
url: https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
time: "O(n)"
space: "O(1)"
---

Given daily prices, find the maximum profit from one buy followed by one later sell (or 0 if none).

## Key idea

Track the cheapest price so far; every day is a candidate sell day.

## Approach

1. Keep min_price seen so far.
2. Profit today = price - min_price; update the best.
3. Update min_price after computing profit.

## Solution

```cpp
int maxProfit(vector<int>& prices) {
    int lo = INT_MAX, best = 0;
    for (int p : prices) {
        lo = min(lo, p);
        best = max(best, p - lo);
    }
    return best;
}
```
