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

```cpp
void insertBottom(stack<int>& st, int x) {
    if (st.empty()) { st.push(x); return; }
    int t = st.top(); st.pop();
    insertBottom(st, x);
    st.push(t);
}
```
