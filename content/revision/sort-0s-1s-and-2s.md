---
title: "Sort 0s, 1s and 2s"
topic: "Arrays"
difficulty: Medium
url: https://leetcode.com/problems/sort-colors/
time: "O(n)"
space: "O(1)"
---

Sort an array containing only 0, 1 and 2 in one pass, in place.

## Key idea

Dutch National Flag: three regions — 0s before `low`, 1s up to `mid`, 2s after `high`.

## Approach

1. `low = mid = 0`, `high = n-1`.
2. `a[mid] == 0`: swap with `low`, both `++`.
3. `a[mid] == 1`: `mid++`.
4. `a[mid] == 2`: swap with `high`, `high--` (do NOT advance `mid`).

## Watch out

After swapping with `high`, the swapped-in value is unexamined, so `mid` stays put.

## Solution

```cpp
void sortColors(vector<int>& a) {
    int low = 0, mid = 0, high = (int)a.size() - 1;
    while (mid <= high) {
        if (a[mid] == 0) swap(a[low++], a[mid++]);
        else if (a[mid] == 1) mid++;
        else swap(a[mid], a[high--]);
    }
}
```
