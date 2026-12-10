---
title: "Evaluate Reverse Polish Notation"
topic: "Stack & Queue"
difficulty: Medium
url: https://leetcode.com/problems/evaluate-reverse-polish-notation/
time: "O(n)"
space: "O(n)"
---

Evaluate an arithmetic expression in postfix notation.

## Key idea

Operands go on a stack; an operator pops two, applies, and pushes the result.

## Approach

1. Number → push.
2. Operator → pop `b` then `a`, push `a op b`.
3. Answer is the single remaining value.

## Watch out

Operand order matters for `-` and `/`: the first popped value is the *right* operand (`b`), so compute `a op b`. C++ `/` already truncates toward zero, which is what the problem wants.

## Solution

```cpp
int evalRPN(vector<string>& tokens) {
    stack<long long> st;
    for (auto& t : tokens) {
        if (t == "+" || t == "-" || t == "*" || t == "/") {
            long long b = st.top(); st.pop();
            long long a = st.top(); st.pop();
            st.push(t == "+" ? a + b : t == "-" ? a - b : t == "*" ? a * b : a / b);
        } else {
            st.push(stoll(t));
        }
    }
    return (int)st.top();
}
```
