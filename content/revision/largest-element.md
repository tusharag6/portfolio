---
title: "Largest Element"
topic: "Arrays"
difficulty: Easy
time: "O(n)"
space: "O(1)"
---

Find the largest element in an array.

## Key idea

Keep a running maximum, seeded with the first element.

## Approach

1. `best = a[0]`.
2. Update `best` whenever a bigger element appears.

## Watch out

Seeding with 0 breaks all-negative arrays; seed with `a[0]` (or -inf).

## Solution

```cpp
int largest(vector<int>& a) {
    int best = a[0];
    for (int x : a) best = max(best, x);
    return best;
}
```
