---
title: "Print All Subsequences"
topic: "Recursion"
difficulty: Medium
time: "O(n·2ⁿ)"
space: "O(n)"
---

Print every subsequence of an array/string.

## Key idea

Take / not-take recursion; print when the index reaches the end.

## Approach

1. Base: `i == n` → print the current path (the empty path included).
2. Take: push `a[i]`, recurse, pop.
3. Not take: recurse.

## Watch out

Order of the two branches decides the output order — take-first gives longer subsequences first.

## Solution

```python
def go(i, path):
    if i == len(a):
        print(path); return
    path.append(a[i]); go(i + 1, path); path.pop()
    go(i + 1, path)
```
