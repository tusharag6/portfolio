---
title: "Spiral Matrix"
topic: "Arrays"
difficulty: Medium
url: https://leetcode.com/problems/spiral-matrix/
time: "O(R·C)"
space: "O(1) extra"
---

Return all elements of an m×n matrix in spiral order.

## Key idea

Shrink four boundaries (top, bottom, left, right) as you peel each layer.

## Approach

1. Walk the top row left→right, then `top++`.
2. Walk the right column down, then `right--`.
3. If rows remain, walk the bottom row right→left, then `bottom--`.
4. If columns remain, walk the left column up, then `left++`.

## Watch out

The two guard checks before the bottom/left passes prevent double-counting on single-row/column leftovers.

## Solution

```cpp
vector<int> spiralOrder(vector<vector<int>>& m) {
    int top = 0, bot = m.size() - 1, left = 0, right = m[0].size() - 1;
    vector<int> out;
    while (top <= bot && left <= right) {
        for (int c = left; c <= right; c++) out.push_back(m[top][c]);
        top++;
        for (int r = top; r <= bot; r++) out.push_back(m[r][right]);
        right--;
        if (top <= bot) {
            for (int c = right; c >= left; c--) out.push_back(m[bot][c]);
            bot--;
        }
        if (left <= right) {
            for (int r = bot; r >= top; r--) out.push_back(m[r][left]);
            left++;
        }
    }
    return out;
}
```
