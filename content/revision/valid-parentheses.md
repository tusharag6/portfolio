---
title: "Valid Parentheses"
topic: "Stack & Queue"
difficulty: Easy
url: https://leetcode.com/problems/valid-parentheses/
time: "O(n)"
space: "O(n)"
---

Given a string of ()[]{} characters, decide whether every bracket is closed by the same type in the correct order.

## Key idea

The most recent opener must be the first one closed — that's a stack.

## Approach

1. Push openers.
2. On a closer, the stack must be non-empty and its top must be the matching opener; pop it.
3. Valid only if the stack is empty at the end.

## Watch out

Forgetting the final empty-stack check ("(((" would pass).

## Solution

```cpp
bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') {
            st.push(c);
        } else {
            if (st.empty()) return false;
            char o = st.top(); st.pop();
            if ((c == ')' && o != '(') || (c == ']' && o != '[') || (c == '}' && o != '{'))
                return false;
        }
    }
    return st.empty();
}
```
