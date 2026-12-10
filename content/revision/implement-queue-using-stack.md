---
title: "Implement Queue Using Stack"
topic: "Stack & Queue"
difficulty: Easy
url: https://leetcode.com/problems/implement-queue-using-stacks/
time: "amortised O(1)"
space: "O(n)"
---

Implement a FIFO queue using only stack operations.

## Key idea

Two stacks: `inp` receives pushes; `out` serves pops, refilled from `inp` only when empty — reversing twice restores order.

## Approach

1. push: append to `inp`.
2. pop/peek: if `out` is empty, move everything from `inp` to `out`; take `out`'s top.
3. Each element moves at most once → amortised O(1).

## Watch out

Only refill `out` when it is *empty*, otherwise order breaks.

## Solution

```python
class MyQueue:
    def __init__(self): self.inp, self.out = [], []
    def push(self, x): self.inp.append(x)
    def _move(self):
        if not self.out:
            while self.inp: self.out.append(self.inp.pop())
    def pop(self): self._move(); return self.out.pop()
    def peek(self): self._move(); return self.out[-1]
    def empty(self): return not self.inp and not self.out
```
