---
title: "Sum of Array Elements"
topic: "Arrays"
difficulty: Easy
time: "O(n)"
space: "O(1)"
---

Return the sum of all elements of an array.

## Key idea

Single pass with a running accumulator.

## Approach

1. Start `total = 0`.
2. Add each element.
3. Return `total`.

## Watch out

Use `long long` for the accumulator — `int` overflows on large inputs.

## Solution

```cpp
long long sumArray(vector<int>& nums) {
    long long total = 0;
    for (int x : nums) total += x;
    return total;
}
```
