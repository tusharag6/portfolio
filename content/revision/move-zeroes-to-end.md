---
title: "Move Zeroes to End"
topic: "Arrays"
difficulty: Easy
url: https://leetcode.com/problems/move-zeroes/
time: "O(n)"
space: "O(1)"
---

Move all zeroes to the end while keeping the relative order of non-zero elements, in place.

## Key idea

Two pointers: `j` marks the next slot for a non-zero element.

## Approach

1. `j = 0`.
2. For each `i`, if `a[i] != 0` swap `a[i]` with `a[j]` and `j += 1`.

## Solution

```cpp
void moveZeroes(vector<int>& a) {
    int j = 0;
    for (int i = 0; i < (int)a.size(); i++)
        if (a[i] != 0) swap(a[i], a[j++]);
}
```
