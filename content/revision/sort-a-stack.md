---
title: "Sort a Stack"
topic: "Stack & Queue"
difficulty: Medium
time: "O(n²)"
space: "O(n)"
---

Sort a stack (smallest on top or largest on top as specified) using only recursion.

## Key idea

Pop everything recursively, then insert each element back into its correct *sorted position*.

## Approach

1. `sort(st)`: if empty return; pop `x`; `sort(st)`; `insert_sorted(st, x)`.
2. `insert_sorted`: if the stack is empty or `top <= x` push `x`; else pop `t`, recurse, push `t` back.

## Solution

```python
def insert_sorted(st, x):
    if not st or st[-1] <= x:
        st.append(x); return
    t = st.pop()
    insert_sorted(st, x)
    st.append(t)

def sort(st):
    if not st: return
    x = st.pop()
    sort(st)
    insert_sorted(st, x)
```
