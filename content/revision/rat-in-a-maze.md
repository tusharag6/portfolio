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

```cpp
void go(int r, int c, int n, vector<vector<int>>& m,
        vector<vector<bool>>& seen, string& path, vector<string>& out) {
    if (r == n - 1 && c == n - 1) { out.push_back(path); return; }
    seen[r][c] = true;
    const char dir[] = {'D', 'L', 'R', 'U'};
    const int dr[] = {1, 0, 0, -1}, dc[] = {0, -1, 1, 0};
    for (int k = 0; k < 4; k++) {
        int nr = r + dr[k], nc = c + dc[k];
        if (nr >= 0 && nc >= 0 && nr < n && nc < n && m[nr][nc] && !seen[nr][nc]) {
            path.push_back(dir[k]);
            go(nr, nc, n, m, seen, path, out);
            path.pop_back();
        }
    }
    seen[r][c] = false;
}
// call only when m[0][0] == 1
```
