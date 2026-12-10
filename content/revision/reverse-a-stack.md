---
title: "Reverse a Stack"
topic: "Recursion"
difficulty: Medium
time: "O(n²)"
space: "O(n)"
---

Reverse a stack using only recursion (no extra data structure).

## Key idea

Two recursions: pop everything, then insert each element at the bottom while unwinding.

## Approach

1. `reverse(st)`: if empty return; pop `x`; `reverse(st)`; `insert_bottom(st, x)`.
2. `insert_bottom(st, x)`: if empty push `x`; else pop `t`, recurse, push `t` back.

## Watch out

`insert_bottom` is itself O(n), hence O(n²) overall.

## Solution

```python
def insert_bottom(st, x):
    if not st:
        st.append(x); return
    t = st.pop()
    insert_bottom(st, x)
    st.append(t)

def reverse(st):
    if not st: return
    x = st.pop()
    reverse(st)
    insert_bottom(st, x)
```
