---
title: "Palindrome Check"
topic: "Strings"
difficulty: Easy
url: https://leetcode.com/problems/valid-palindrome/
time: "O(n)"
space: "O(1)"
---

Check whether a string reads the same forwards and backwards, ignoring case and non-alphanumeric characters.

## Key idea

Two pointers from the ends, skipping characters that don't count.

## Approach

1. Advance `l` while `s[l]` isn't alphanumeric; retreat `r` likewise.
2. Compare lowercase characters; mismatch → false.
3. Move both inward until they cross.

## Watch out

Don't build a cleaned copy unless asked — pointer skipping keeps it O(1) space.

## Solution

```python
l, r = 0, len(s) - 1
while l < r:
    while l < r and not s[l].isalnum(): l += 1
    while l < r and not s[r].isalnum(): r -= 1
    if s[l].lower() != s[r].lower():
        return False
    l += 1; r -= 1
return True
```
