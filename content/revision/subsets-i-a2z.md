---
title: "Subsets I (A2Z)"
topic: "Backtracking"
difficulty: Medium
url: https://leetcode.com/problems/subsets/
time: "O(n·2ⁿ)"
space: "O(n)"
---

Return all subsets of an array of distinct integers.

## Key idea

Pick-or-skip recursion; every node of the decision tree is a leaf worth recording.

## Approach

1. At index `i`: skip → `go(i+1)`.
2. Pick → push `a[i]`, `go(i+1)`, pop.
3. At `i == n`, copy the path to the answer.

## Watch out

Copy the path (`path[:]`) when recording — otherwise every entry aliases the same list.

## Solution

```cpp
void go(int i, vector<int>& a, vector<int>& path, vector<vector<int>>& out) {
    if (i == (int)a.size()) { out.push_back(path); return; }
    go(i + 1, a, path, out);
    path.push_back(a[i]); go(i + 1, a, path, out); path.pop_back();
}
```
