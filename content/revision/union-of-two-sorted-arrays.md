---
title: "Union of Two Sorted Arrays"
topic: "Arrays"
difficulty: Easy
time: "O(n+m)"
space: "O(n+m)"
---

Return the sorted union (distinct elements) of two sorted arrays.

## Key idea

Merge with two pointers, only appending a value if it differs from the last appended.

## Approach

1. Walk `i` and `j`, taking the smaller head each time.
2. Append only if `out` is empty or `out[-1] != value`.
3. Drain whichever array remains with the same check.

## Watch out

Check against the *last appended* value so duplicates inside one array are skipped too.

## Solution

```cpp
vector<int> unionSorted(vector<int>& a, vector<int>& b) {
    vector<int> out;
    auto add = [&](int v) {
        if (out.empty() || out.back() != v) out.push_back(v);
    };
    int i = 0, j = 0, n = a.size(), m = b.size();
    while (i < n && j < m) {
        if (a[i] <= b[j]) add(a[i++]);
        else add(b[j++]);
    }
    while (i < n) add(a[i++]);
    while (j < m) add(b[j++]);
    return out;
}
```
