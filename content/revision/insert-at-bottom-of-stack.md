---
title: "Insert at Bottom of Stack"
topic: "Stack & Queue"
difficulty: Easy
time: "O(n)"
space: "O(n)"
---

Insert an element at the bottom of a stack.

## Key idea

Pop everything recursively, push the new element on the empty stack, then restore the popped ones.

## Approach

1. Base: stack empty → push `x`.
2. Otherwise pop `t`, recurse, push `t` back.

## Watch out

This helper is the building block for *Reverse a Stack*.

## Solution

```python
def insert_bottom(st, x):
    if not st:
        st.append(x); return
    t = st.pop()
    insert_bottom(st, x)
    st.append(t)
```
