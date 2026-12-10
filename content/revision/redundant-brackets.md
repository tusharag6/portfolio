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

```python
st = []
for ch in s:
    if ch in "(+-*/":
        st.append(ch)
    elif ch == ")":
        has_op = False
        while st[-1] != "(":
            st.pop(); has_op = True
        st.pop()
        if not has_op: return True
return False
```
