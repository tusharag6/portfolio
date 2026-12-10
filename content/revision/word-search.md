---
title: "Word Search"
topic: "Backtracking"
difficulty: Medium
url: https://leetcode.com/problems/word-search/
time: "O(R·C·3^L)"
space: "O(L)"
---

Does a word exist in a grid by moving through adjacent (up/down/left/right) cells, using each cell at most once per path?

## Key idea

DFS from every cell matching `word[0]`, marking the cell visited on the way in and *unmarking on the way out*.

## Approach

1. `dfs(r, c, k)`: out of bounds or mismatch → false; `k == L-1` → true.
2. Mark the cell (e.g. set to `#`).
3. Try the 4 neighbours with `k+1`.
4. Restore the cell, return the result.

## Watch out

Forgetting to restore the cell breaks other starting paths — that is the 'backtrack'.

## Solution

```cpp
bool dfs(vector<vector<char>>& b, const string& w, int r, int c, int k) {
    if (r < 0 || c < 0 || r >= (int)b.size() || c >= (int)b[0].size() || b[r][c] != w[k])
        return false;
    if (k == (int)w.size() - 1) return true;
    char ch = b[r][c];
    b[r][c] = '#';                                   // mark visited
    bool found = dfs(b, w, r + 1, c, k + 1) || dfs(b, w, r - 1, c, k + 1) ||
                 dfs(b, w, r, c + 1, k + 1) || dfs(b, w, r, c - 1, k + 1);
    b[r][c] = ch;                                    // backtrack
    return found;
}
```
