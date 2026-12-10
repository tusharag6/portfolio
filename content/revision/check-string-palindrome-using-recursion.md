---
title: "Check String Palindrome Using Recursion"
topic: "Recursion"
difficulty: Easy
time: "O(n)"
space: "O(n)"
---

Check whether a string is a palindrome using recursion.

## Key idea

Compare the outer pair; if equal, the string is a palindrome iff the inside is.

## Approach

1. Base: `l >= r` → true.
2. If `s[l] != s[r]` → false.
3. Recurse inward.

## Solution

```python
def pal(l, r):
    if l >= r: return True
    return s[l] == s[r] and pal(l + 1, r - 1)
```
