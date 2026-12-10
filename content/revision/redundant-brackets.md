---
title: "Redundant Brackets"
topic: "Stack & Queue"
difficulty: Medium
time: "O(n)"
space: "O(n)"
---

Given a valid expression, does it contain redundant (removable) brackets?

## Key idea

Push operators and `(`. At each `)`, if no operator appeared since the matching `(`, the brackets are redundant.

## Approach

1. Push `(` and every operator (`+ - * /`).
2. On `)`: pop until `(`; if no operator was popped → redundant.
3. Operands are ignored.

## Watch out

`((a+b))` and `(a)` are redundant; `(a+b)` is not.

## Solution

```cpp
bool hasRedundant(const string& s) {
    stack<char> st;
    for (char ch : s) {
        if (ch == '(' || ch == '+' || ch == '-' || ch == '*' || ch == '/') {
            st.push(ch);
        } else if (ch == ')') {
            bool hasOp = false;
            while (st.top() != '(') { st.pop(); hasOp = true; }
            st.pop();
            if (!hasOp) return true;
        }
    }
    return false;
}
```
