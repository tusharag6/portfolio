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

Use a wide integer type in languages with overflow (Python is fine).

## Solution

```python
total = 0
for x in nums:
    total += x
return total
```
