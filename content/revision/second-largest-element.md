---
title: "Second Largest Element"
topic: "Arrays"
difficulty: Easy
time: "O(n)"
space: "O(1)"
---

Find the second largest *distinct* element of an array (or -1).

## Key idea

Track two values in one pass: `largest` and `second`.

## Approach

1. `largest = second = -inf`.
2. If `x > largest`: `second = largest; largest = x`.
3. Else if `largest > x > second`: `second = x`.
4. Return -1 if `second` is still -inf.

## Watch out

Duplicates of the maximum must not become the second largest — the strict `x < largest` check handles it.

## Solution

```cpp
int secondLargest(vector<int>& a) {
    long long largest = LLONG_MIN, second = LLONG_MIN;
    for (int x : a) {
        if (x > largest) { second = largest; largest = x; }
        else if (x < largest && x > second) second = x;
    }
    return second == LLONG_MIN ? -1 : (int)second;
}
```
