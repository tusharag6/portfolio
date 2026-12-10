---
title: "Implement Two Stacks in an Array"
topic: "Stack & Queue"
difficulty: Medium
time: "O(1)"
space: "O(n)"
---

Implement two stacks that share one array so total space is fully used.

## Key idea

Grow the stacks toward each other from opposite ends.

## Approach

1. Stack 1 starts at index `-1` and grows right; stack 2 starts at `n` and grows left.
2. Push is allowed while `top1 + 1 < top2`.
3. Overflow only when the two tops are adjacent — so any split of capacity works.

## Watch out

Condition for a full array is `top1 + 1 == top2`, not a fixed half each.

## Solution

```python
class TwoStacks:
    def __init__(self, n):
        self.a, self.t1, self.t2 = [0] * n, -1, n
    def push1(self, x):
        if self.t1 + 1 == self.t2: raise OverflowError
        self.t1 += 1; self.a[self.t1] = x
    def push2(self, x):
        if self.t1 + 1 == self.t2: raise OverflowError
        self.t2 -= 1; self.a[self.t2] = x
    def pop1(self):
        v = self.a[self.t1]; self.t1 -= 1; return v
    def pop2(self):
        v = self.a[self.t2]; self.t2 += 1; return v
```
