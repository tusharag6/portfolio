---
title: "Letter Combinations of a Phone Number"
topic: "Backtracking"
difficulty: Medium
url: https://leetcode.com/problems/letter-combinations-of-a-phone-number/
time: "O(4ⁿ·n)"
space: "O(n)"
---

Given a digit string (2–9), return every letter combination its phone-keypad mapping could produce.

## Key idea

One level of recursion per digit; branch over that digit's letters.

## Approach

1. Map digits to letters (`2→abc … 9→wxyz`).
2. `go(i, cur)`: if `i == len(digits)` record `cur`.
3. For each letter of `digits[i]`, recurse with `cur + letter`.
4. Empty input → empty list (not `[""]`).

## Solution

```cpp
vector<string> letterCombinations(string digits) {
    if (digits.empty()) return {};
    static const vector<string> m = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};
    vector<string> out;
    string cur;
    function<void(int)> go = [&](int i) {
        if (i == (int)digits.size()) { out.push_back(cur); return; }
        for (char ch : m[digits[i] - '0']) {
            cur.push_back(ch);
            go(i + 1);
            cur.pop_back();
        }
    };
    go(0);
    return out;
}
```
