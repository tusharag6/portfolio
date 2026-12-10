---
title: "Remove K Digits"
topic: "Stack & Queue"
difficulty: Medium
url: https://leetcode.com/problems/remove-k-digits/
time: "O(n)"
space: "O(n)"
---

Remove k digits from a number string to make the smallest possible number.

## Key idea

Greedy with a monotonic increasing stack: whenever a digit is smaller than the stack top, the top is better removed.

## Approach

1. For each digit, while `k > 0` and the top > digit: pop, `k--`.
2. Push the digit.
3. If `k` remains, trim the end.
4. Strip leading zeros; return "0" if empty.

## Watch out

Leading zeros and the all-removed case ("0") are the usual failures.

## Solution

```cpp
string removeKdigits(string num, int k) {
    string st;
    for (char d : num) {
        while (k && !st.empty() && st.back() > d) { st.pop_back(); k--; }
        st.push_back(d);
    }
    st.resize(st.size() - k);                        // drop leftover k digits from the end
    int i = 0;
    while (i < (int)st.size() && st[i] == '0') i++;  // strip leading zeros
    st = st.substr(i);
    return st.empty() ? "0" : st;
}
```
