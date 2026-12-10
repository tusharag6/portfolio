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

```cpp
bool isPalindrome(string s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        while (l < r && !isalnum((unsigned char)s[l])) l++;
        while (l < r && !isalnum((unsigned char)s[r])) r--;
        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) return false;
        l++; r--;
    }
    return true;
}
```
