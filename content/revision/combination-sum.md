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

```cpp
void go(int i, int rem, vector<int>& c, vector<int>& path, vector<vector<int>>& out) {
    if (rem == 0) { out.push_back(path); return; }
    if (rem < 0 || i == (int)c.size()) return;
    path.push_back(c[i]);
    go(i, rem - c[i], c, path, out);      // take again (reuse)
    path.pop_back();
    go(i + 1, rem, c, path, out);         // move on
}
```
