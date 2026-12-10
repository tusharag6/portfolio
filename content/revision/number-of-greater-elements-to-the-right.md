---
title: "Number of Greater Elements to the Right"
topic: "Stack & Queue"
difficulty: Medium
time: "O(n log n)"
space: "O(n)"
---

For each element (or query index), count the elements to its right that are strictly greater.

## Key idea

Process from the right while maintaining a sorted structure; the count is how many stored values exceed the current one.

## Approach

1. Coordinate-compress the values to ranks `0..m-1`.
2. Traverse right → left with a Fenwick tree (BIT) holding the ranks seen so far.
3. `res[i] = seen - (count of stored ranks <= rank(a[i]))`.
4. Insert `rank(a[i])` into the BIT and increment `seen`.

## Watch out

A sorted `vector` with `insert` is O(n) per insert; a Fenwick tree over compressed values keeps the whole thing at O(n log n).

## Solution

```cpp
vector<int> countGreaterRight(vector<int>& a) {
    int n = a.size();
    vector<int> vals(a);
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int m = vals.size();
    vector<int> bit(m + 1, 0), res(n);
    auto add = [&](int i) { for (i++; i <= m; i += i & -i) bit[i]++; };
    auto prefix = [&](int i) { int s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };
    int seen = 0;
    for (int i = n - 1; i >= 0; i--) {
        int r = lower_bound(vals.begin(), vals.end(), a[i]) - vals.begin();
        res[i] = seen - prefix(r + 1);               // seen minus those <= a[i]
        add(r);
        seen++;
    }
    return res;
}
```
