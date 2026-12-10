---
title: "N-Queens"
topic: "Backtracking"
difficulty: Hard
url: https://leetcode.com/problems/n-queens/
time: "O(n!)"
space: "O(n)"
---

Place n queens on an n×n board so no two attack each other; return all arrangements.

## Key idea

Place one queen per row; track attacked columns and both diagonals in O(1) with sets (or boolean arrays).

## Approach

1. `go(row)`: if `row == n` record the board.
2. For each column: skip if `col`, `row - col` or `row + col` is taken.
3. Place, recurse `row+1`, remove.

## Watch out

Diagonal ids: `row - col` identifies one diagonal direction, `row + col` the other.

## Solution

```python
cols, d1, d2 = set(), set(), set()
board, out = [], []
def go(r):
    if r == n:
        out.append(["." * c + "Q" + "." * (n - c - 1) for c in board]); return
    for c in range(n):
        if c in cols or r - c in d1 or r + c in d2: continue
        cols.add(c); d1.add(r - c); d2.add(r + c); board.append(c)
        go(r + 1)
        cols.remove(c); d1.remove(r - c); d2.remove(r + c); board.pop()
go(0)
```
