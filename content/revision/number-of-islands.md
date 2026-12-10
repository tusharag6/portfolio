---
title: "Number of Islands"
topic: "Graph / BFS-DFS"
difficulty: Medium
url: https://leetcode.com/problems/number-of-islands/
time: "O(R·C)"
space: "O(R·C) worst-case recursion / queue"
---

Count connected groups of '1's (4-directional) in a grid of '0'/'1'.

## Key idea

Each unvisited land cell starts a new island — flood-fill it so it's never counted twice.

## Approach

1. Scan every cell.
2. On an unvisited '1': count++ and DFS/BFS to mark the whole component.
3. Mark visited by mutating the grid ('0') or with a set.

## Watch out

Deep recursion on big grids — switch to an iterative BFS if needed.

## Solution

```python
def dfs(r, c):
    if not (0 <= r < R and 0 <= c < C) or g[r][c] != "1":
        return
    g[r][c] = "0"
    for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
        dfs(r + dr, c + dc)
```
