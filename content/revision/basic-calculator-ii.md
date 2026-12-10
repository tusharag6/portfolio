---
title: "Basic Calculator II"
topic: "Stack & Queue"
difficulty: Medium
url: https://leetcode.com/problems/basic-calculator-ii/
time: "O(n)"
space: "O(n)"
---

Evaluate an expression with non-negative integers and `+ - * /` (no parentheses), spaces ignored.

## Key idea

Resolve `*` and `/` immediately against the stack top; push signed numbers for `+`/`-`; sum the stack at the end.

## Approach

1. Track the previous operator `op` (init `+`).
2. When a number ends (or at the end of the string) apply `op`: `+` push `n`, `-` push `-n`, `*` top×n, `/` truncating top÷n.
3. Return `sum(stack)`.

## Watch out

C++ integer `/` truncates toward zero, matching the problem — but keep numbers in `long long` while parsing to avoid overflow.

## Solution

```cpp
int calculate(string s) {
    vector<long long> st;
    long long num = 0;
    char op = '+';
    s.push_back('+');                      // sentinel flushes the last number
    for (char ch : s) {
        if (isdigit((unsigned char)ch)) {
            num = num * 10 + (ch - '0');
        } else if (ch != ' ') {
            if (op == '+') st.push_back(num);
            else if (op == '-') st.push_back(-num);
            else if (op == '*') st.back() *= num;
            else st.back() /= num;
            op = ch;
            num = 0;
        }
    }
    return (int)accumulate(st.begin(), st.end(), 0LL);
}
```
