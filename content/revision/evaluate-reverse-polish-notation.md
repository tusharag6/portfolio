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

Operand order matters for `-` and `/`: it's `a op b` with `a` pushed first. LeetCode division truncates toward zero — use `int(a / b)` in Python.

## Solution

```python
st = []
for t in tokens:
    if t in "+-*/" and len(t) == 1:
        b, a = st.pop(), st.pop()
        st.append(a + b if t == "+" else a - b if t == "-"
                  else a * b if t == "*" else int(a / b))
    else:
        st.append(int(t))
return st[0]
```
