---
title: "Coin Change"
topic: "Dynamic Programming"
difficulty: Medium
url: https://leetcode.com/problems/coin-change/
time: "O(amount · coins)"
space: "O(amount)"
---

Given coin denominations and an amount, return the fewest coins that make it, or -1.

## Key idea

dp[a] = 1 + min(dp[a - coin]) — greedy fails, so build up from 0.

## Approach

1. dp[0] = 0, everything else = infinity.
2. For each amount a, try every coin <= a.
3. Answer is dp[amount], or -1 if still infinity.

## Solution

```python
dp = [0] + [inf] * amount
for a in range(1, amount + 1):
    for c in coins:
        if c <= a:
            dp[a] = min(dp[a], dp[a - c] + 1)
return dp[amount] if dp[amount] != inf else -1
```
