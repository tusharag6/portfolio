---
title: "Intersection of Two Sorted Arrays"
topic: "Arrays"
difficulty: Easy
time: "O(n+m)"
space: "O(1) extra"
---

Return the elements common to two sorted arrays (each matching pair used once).

## Key idea

Two pointers: advance the smaller side; on equality take it and advance both.

## Approach

1. `i = j = 0`.
2. If `a[i] < b[j]`: `i++`; if greater: `j++`.
3. If equal: append and advance both.

## Watch out

For the *distinct* version, skip appending a value equal to the last appended.

## Solution

```cpp
vector<int> intersection(vector<int>& a, vector<int>& b) {
    vector<int> out;
    int i = 0, j = 0;
    while (i < (int)a.size() && j < (int)b.size()) {
        if (a[i] < b[j]) i++;
        else if (a[i] > b[j]) j++;
        else { out.push_back(a[i]); i++; j++; }
    }
    return out;
}
```
