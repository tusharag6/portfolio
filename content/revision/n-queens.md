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

```cpp
void go(int r, int n, vector<int>& pos, vector<bool>& cols,
        vector<bool>& d1, vector<bool>& d2, vector<vector<string>>& out) {
    if (r == n) {
        vector<string> board(n, string(n, '.'));
        for (int i = 0; i < n; i++) board[i][pos[i]] = 'Q';
        out.push_back(board);
        return;
    }
    for (int c = 0; c < n; c++) {
        int a = r - c + n - 1, b = r + c;
        if (cols[c] || d1[a] || d2[b]) continue;
        cols[c] = d1[a] = d2[b] = true;
        pos[r] = c;
        go(r + 1, n, pos, cols, d1, d2, out);
        cols[c] = d1[a] = d2[b] = false;
    }
}
// init: pos(n), cols(n), d1(2n - 1), d2(2n - 1); call go(0, n, ...)
```
