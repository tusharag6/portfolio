---
title: "Recursive Atoi"
topic: "Recursion"
difficulty: Medium
time: "O(n)"
space: "O(n)"
---

Convert a numeric string to an integer using recursion.

## Key idea

`value(s[:i+1]) = value(s[:i]) × 10 + digit(s[i])`, or peel from the end.

## Approach

1. Base: empty string → 0.
2. Recurse on `s[:-1]`.
3. Return `10 * that + int(s[-1])`.
4. Handle a leading `-` once, outside the recursion.

## Watch out

Handle the sign outside the recursive helper so it isn't applied at every level.

## Solution

```cpp
long long atoiRec(const string& s, int n) {
    if (n == 0) return 0;
    return atoiRec(s, n - 1) * 10 + (s[n - 1] - '0');
}
// call: atoiRec(s, s.size())
```
