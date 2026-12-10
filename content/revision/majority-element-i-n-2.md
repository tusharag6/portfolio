---
title: "Majority Element I (> n/2)"
topic: "Arrays"
difficulty: Easy
url: https://leetcode.com/problems/majority-element/
time: "O(n)"
space: "O(1)"
---

Find the element appearing more than n/2 times (guaranteed to exist).

## Key idea

Boyer–Moore voting: the majority outlasts every cancellation by other elements.

## Approach

1. Keep a `candidate` and a `count`.
2. If `count == 0`, adopt the current element.
3. Matching element: `count++`, else `count--`.
4. (If existence isn't guaranteed, verify with a second pass.)

## Solution

```python
cand, count = None, 0
for x in nums:
    if count == 0:
        cand = x
    count += 1 if x == cand else -1
return cand
```
