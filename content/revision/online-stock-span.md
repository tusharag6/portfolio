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

```python
class StockSpanner:
    def __init__(self): self.st = []
    def next(self, price):
        span = 1
        while self.st and self.st[-1][0] <= price:
            span += self.st.pop()[1]
        self.st.append((price, span))
        return span
```
