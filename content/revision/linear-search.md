---
title: "Linear Search"
topic: "Arrays"
difficulty: Easy
time: "O(n)"
space: "O(1)"
---

Return the index of the first occurrence of a target in an unsorted array, or -1.

## Key idea

No structure to exploit — scan until found.

## Approach

1. Loop through indices.
2. Return the index on first match.
3. Return -1 after the loop.

## Watch out

If the array is sorted, binary search is the answer instead.

## Solution

```cpp
int linearSearch(vector<int>& a, int target) {
    for (int i = 0; i < (int)a.size(); i++)
        if (a[i] == target) return i;
    return -1;
}
```
