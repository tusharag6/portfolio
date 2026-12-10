---
title: "String to Integer (atoi)"
topic: "Strings"
difficulty: Medium
url: https://leetcode.com/problems/string-to-integer-atoi/
time: "O(n)"
space: "O(1)"
---

Implement atoi: skip leading whitespace, read an optional sign, parse digits until a non-digit, clamp to the 32-bit signed range.

## Key idea

A small state machine: whitespace → sign → digits, with overflow checked before each append.

## Approach

1. Skip spaces.
2. Read `+`/`-` once.
3. For each digit: `res = res*10 + d`.
4. Clamp to `[-2^31, 2^31-1]`.

## Watch out

Check overflow while parsing (in fixed-width languages, before multiplying): compare against `INT_MAX // 10`.

## Solution

```cpp
int myAtoi(string s) {
    int i = 0, n = s.size(), sign = 1;
    long long res = 0;
    while (i < n && s[i] == ' ') i++;
    if (i < n && (s[i] == '+' || s[i] == '-')) sign = (s[i++] == '-') ? -1 : 1;
    while (i < n && isdigit((unsigned char)s[i])) {
        res = res * 10 + (s[i++] - '0');
        if (sign * res >= INT_MAX) return INT_MAX;
        if (sign * res <= INT_MIN) return INT_MIN;
    }
    return (int)(sign * res);
}
```
