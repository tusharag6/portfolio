---
title: "Power Set"
topic: "Recursion"
difficulty: Medium
url: https://leetcode.com/problems/subsets/
time: "O(n·2ⁿ)"
space: "O(n)"
---

Return all subsets of a set of distinct elements.

## Key idea

Each element is either in or out — a binary decision tree with 2ⁿ leaves.

## Approach

1. At index `i`: recurse once *without* `a[i]`, once *with* it.
2. At `i == n`, record the current path.
3. Alternatively iterate masks `0 .. 2ⁿ-1`.

## Solution

```cpp
void go(int i, vector<int>& a, vector<int>& cur, vector<vector<int>>& out) {
    if (i == (int)a.size()) { out.push_back(cur); return; }
    go(i + 1, a, cur, out);                                  // skip
    cur.push_back(a[i]); go(i + 1, a, cur, out); cur.pop_back();   // take
}
```
