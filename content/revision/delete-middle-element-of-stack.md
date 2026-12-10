---
title: "Delete Middle Element of Stack"
topic: "Stack & Queue"
difficulty: Easy
time: "O(n)"
space: "O(n)"
---

Delete the middle element of a stack without extra data structures.

## Key idea

Recurse down tracking the index; when the current depth is the middle, skip it, then push everything back.

## Approach

1. `go(cur)`: if `cur == size // 2` pop and return (middle found).
2. Otherwise pop `x`, `go(cur + 1)`, push `x` back.
3. Middle index counted from the top: `size // 2`.

## Solution

```cpp
void deleteMid(stack<int>& st, int cur, int size) {
    if (cur == size / 2) { st.pop(); return; }
    int x = st.top(); st.pop();
    deleteMid(st, cur + 1, size);
    st.push(x);
}
// call: deleteMid(st, 0, st.size())
```
