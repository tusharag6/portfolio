---
title: "Largest Odd Number in a String"
topic: "Strings"
difficulty: Easy
url: https://leetcode.com/problems/largest-odd-number-in-string/
time: "O(n)"
space: "O(1)"
---

Given a numeric string, return the largest-valued odd number that is a substring (or "").

## Key idea

A number is odd iff its last digit is odd, and longer is larger — so cut at the rightmost odd digit and keep the whole prefix.

## Approach

1. Scan from the right for the first odd digit.
2. Return `num[:i+1]`; if none, return "".

## Solution

```python
for i in range(len(num) - 1, -1, -1):
    if int(num[i]) % 2 == 1:
        return num[:i + 1]
return ""
```
