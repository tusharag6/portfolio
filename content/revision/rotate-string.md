---
title: "Rotate String"
topic: "Strings"
difficulty: Easy
url: https://leetcode.com/problems/rotate-string/
time: "O(n)"
space: "O(n)"
---

Can string `s` become `goal` by repeatedly moving its leftmost character to the end?

## Key idea

Every rotation of `s` is a substring of `s + s`.

## Approach

1. If lengths differ → false.
2. Return `goal in s + s`.

## Watch out

Keep the length check: without it `goal = "a"` would pass for `s = "ab"` because `"a"` is a substring of `"abab"`.

## Solution

```cpp
bool rotateString(string s, string goal) {
    return s.size() == goal.size() && (s + s).find(goal) != string::npos;
}
```
