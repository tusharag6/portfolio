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

```python
out, path = [], []
def go(i):
    if i == len(a):
        out.append(path[:]); return
    go(i + 1)
    path.append(a[i]); go(i + 1); path.pop()
go(0)
```
