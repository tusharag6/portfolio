---
title: "Maximum Consecutive Ones"
topic: "Arrays"
difficulty: Easy
url: https://leetcode.com/problems/max-consecutive-ones/
time: "O(n)"
space: "O(1)"
---

Given a binary array, return the length of the longest run of 1s.

## Key idea

Running streak that resets on every 0.

## Approach

1. `run = best = 0`.
2. On 1: `run += 1`, `best = max(best, run)`.
3. On 0: `run = 0`.

## Solution

```python
run = best = 0
for x in nums:
    run = run + 1 if x == 1 else 0
    best = max(best, run)
return best
```
