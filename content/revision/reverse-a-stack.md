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

```cpp
void insertBottom(stack<int>& st, int x) {
    if (st.empty()) { st.push(x); return; }
    int t = st.top(); st.pop();
    insertBottom(st, x);
    st.push(t);
}

void reverseStack(stack<int>& st) {
    if (st.empty()) return;
    int x = st.top(); st.pop();
    reverseStack(st);
    insertBottom(st, x);
}
```
