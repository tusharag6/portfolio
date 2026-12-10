---
title: "Rat in a Maze"
topic: "Backtracking"
difficulty: Medium
time: "O(4^(n²))"
space: "O(n²)"
---

A rat starts at (0,0) of an n×n grid and must reach (n-1,n-1) moving through cells marked 1 (D, L, R, U). Return all paths, lexicographically.

## Key idea

DFS with a visited matrix; unmark on return so other paths can reuse the cell.

## Approach

1. Mark `(r,c)` visited; if destination, record the path string.
2. Try directions in the order `D, L, R, U` (already lexicographic).
3. Recurse only into in-bounds, open, unvisited cells.
4. Unmark on the way out.

## Watch out

Check the start cell is open; unmarking is the backtracking step.

## Solution

```python
dirs = [("D",1,0),("L",0,-1),("R",0,1),("U",-1,0)]
out, seen = [], [[False]*n for _ in range(n)]
def go(r, c, path):
    if r == n - 1 and c == n - 1:
        out.append(path); return
    seen[r][c] = True
    for ch, dr, dc in dirs:
        nr, nc = r + dr, c + dc
        if 0 <= nr < n and 0 <= nc < n and m[nr][nc] and not seen[nr][nc]:
            go(nr, nc, path + ch)
    seen[r][c] = False
if m[0][0]: go(0, 0, "")
```
