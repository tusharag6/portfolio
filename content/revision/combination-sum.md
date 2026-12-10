---
title: "Combination Sum"
topic: "Backtracking"
difficulty: Medium
url: https://leetcode.com/problems/combination-sum/
time: "O(2^t) roughly (t = target/min)"
space: "O(target/min)"
---

Given distinct candidates and a target, return all unique combinations that sum to the target. Each candidate may be reused any number of times.

## Key idea

At each index: either *take it again* (stay on the same index) or *move on* — reuse is the "stay".

## Approach

1. `go(i, rem, path)`; if `rem == 0` record, if `rem < 0` or `i == n` return.
2. Take: push `c[i]`, `go(i, rem - c[i])`, pop.
3. Skip: `go(i+1, rem)`.

## Watch out

To avoid duplicate combinations, never go back to earlier indices.

## Solution

```python
out, path = [], []
def go(i, rem):
    if rem == 0:
        out.append(path[:]); return
    if rem < 0 or i == len(c): return
    path.append(c[i]); go(i, rem - c[i]); path.pop()
    go(i + 1, rem)
go(0, target)
```
