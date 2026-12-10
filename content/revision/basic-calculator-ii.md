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

Truncate toward zero on division: `int(a / b)`, not `a // b` (differs for negatives).

## Solution

```python
st, num, op = [], 0, "+"
for i, ch in enumerate(s + "+"):
    if ch.isdigit():
        num = num * 10 + int(ch)
    elif ch != " ":
        if op == "+": st.append(num)
        elif op == "-": st.append(-num)
        elif op == "*": st.append(st.pop() * num)
        else: st.append(int(st.pop() / num))
        op, num = ch, 0
return sum(st)
```
