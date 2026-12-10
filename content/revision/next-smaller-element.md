---
title: "Next Smaller Element"
topic: "Stack & Queue"
difficulty: Medium
time: "O(n)"
space: "O(n)"
---

For each element, find the nearest smaller element to its right (or -1).

## Key idea

Monotonic stack — the mirror of Next Greater: scan from the right, keep a stack of increasing candidates.

## Approach

1. Traverse right → left.
2. Pop while the top is `>= x`.
3. Answer is the top if any, else -1.
4. Push `x`.

## Solution

```cpp
vector<int> nextSmaller(vector<int>& a) {
    int n = a.size();
    vector<int> res(n, -1);
    stack<int> st;
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && st.top() >= a[i]) st.pop();
        if (!st.empty()) res[i] = st.top();
        st.push(a[i]);
    }
    return res;
}
```
