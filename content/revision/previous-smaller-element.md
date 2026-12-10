---
title: "Previous Smaller Element"
topic: "Stack & Queue"
difficulty: Medium
time: "O(n)"
space: "O(n)"
---

For each element, find the nearest smaller element to its left (or -1).

## Key idea

Monotonic stack scanning left → right; pop everything `>= x` since they can never be a left-smaller for later elements.

## Approach

1. Pop while the top is `>= x`.
2. Answer is the top if present, else -1.
3. Push `x`.

## Solution

```cpp
vector<int> prevSmaller(vector<int>& a) {
    vector<int> res;
    stack<int> st;
    for (int x : a) {
        while (!st.empty() && st.top() >= x) st.pop();
        res.push_back(st.empty() ? -1 : st.top());
        st.push(x);
    }
    return res;
}
```
