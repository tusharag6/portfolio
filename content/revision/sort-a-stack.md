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

```cpp
void insertSorted(stack<int>& st, int x) {
    if (st.empty() || st.top() <= x) { st.push(x); return; }
    int t = st.top(); st.pop();
    insertSorted(st, x);
    st.push(t);
}

void sortStack(stack<int>& st) {
    if (st.empty()) return;
    int x = st.top(); st.pop();
    sortStack(st);
    insertSorted(st, x);
}
```
