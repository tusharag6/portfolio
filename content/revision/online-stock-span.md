---
title: "Online Stock Span"
topic: "Stack & Queue"
difficulty: Medium
url: https://leetcode.com/problems/online-stock-span/
time: "amortised O(1)"
space: "O(n)"
---

For each day's price, return the span: consecutive previous days (including today) with price ≤ today's.

## Key idea

Monotonic stack of `(price, span)`; pop smaller-or-equal prices and absorb their spans.

## Approach

1. `span = 1`.
2. While the top price `<= price`: `span += top.span`, pop.
3. Push `(price, span)` and return `span`.

## Solution

```cpp
class StockSpanner {
    stack<pair<int, int>> st;              // {price, span}
public:
    int next(int price) {
        int span = 1;
        while (!st.empty() && st.top().first <= price) {
            span += st.top().second;
            st.pop();
        }
        st.push({price, span});
        return span;
    }
};
```
