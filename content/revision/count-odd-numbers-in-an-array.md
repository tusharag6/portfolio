---
title: "Count Odd Numbers in an Array"
topic: "Arrays"
difficulty: Easy
time: "O(n)"
space: "O(1)"
---

Count how many elements of the array are odd.

## Key idea

Test parity with `x % 2` (or `x & 1`).

## Approach

1. Loop over the array.
2. Increment a counter when the element is odd.

## Watch out

In languages where `%` keeps the sign, `-3 % 2` is `-1` — compare with `!= 0`, not `== 1`.

## Solution

```cpp
int countOdd(vector<int>& nums) {
    int cnt = 0;
    for (int x : nums) if (x & 1) cnt++;
    return cnt;
}
```
