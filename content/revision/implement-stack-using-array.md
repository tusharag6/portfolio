---
title: "Implement Stack Using Array"
topic: "Stack & Queue"
difficulty: Easy
time: "O(1)"
space: "O(n)"
---

Implement a stack with push, pop, top and isEmpty on top of a fixed array.

## Key idea

An index `top` into the array: push increments then writes, pop reads then decrements.

## Approach

1. `top = -1`.
2. push: if `top == cap-1` → overflow; `a[++top] = x`.
3. pop: if `top == -1` → underflow; return `a[top--]`.

## Solution

```python
class Stack:
    def __init__(self, cap):
        self.a, self.top = [0] * cap, -1
    def push(self, x):
        if self.top == len(self.a) - 1: raise OverflowError
        self.top += 1; self.a[self.top] = x
    def pop(self):
        if self.top == -1: raise IndexError
        v = self.a[self.top]; self.top -= 1; return v
```
