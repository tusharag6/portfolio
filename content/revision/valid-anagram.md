---
title: "Valid Anagram"
topic: "Strings"
difficulty: Easy
url: https://leetcode.com/problems/valid-anagram/
time: "O(n)"
space: "O(1) (26 letters)"
---

Are two strings anagrams of each other?

## Key idea

Same character counts. Count up for `s`, down for `t`; everything must return to zero.

## Approach

1. Different lengths → false.
2. Increment `cnt[c]` for chars in `s`, decrement for chars in `t`.
3. All counts zero → true.

## Watch out

For Unicode input use a hash map instead of a fixed 26-slot array.

## Solution

```python
from collections import Counter
return Counter(s) == Counter(t)
```
