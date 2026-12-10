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

```python
def dfs(r, c, k):
    if not (0 <= r < R and 0 <= c < C) or board[r][c] != word[k]:
        return False
    if k == len(word) - 1:
        return True
    ch, board[r][c] = board[r][c], "#"
    found = any(dfs(r + dr, c + dc, k + 1)
                for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)))
    board[r][c] = ch
    return found
```
