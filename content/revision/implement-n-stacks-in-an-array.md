---
title: "Implement N Stacks in an Array"
topic: "Stack & Queue"
difficulty: Hard
time: "O(1) per op"
space: "O(n)"
---

Implement N stacks in one array of size S so any stack can use any free slot.

## Key idea

Keep a free-list: `next[]` links each slot either to the next element below it in its stack or to the next free slot.

## Approach

1. Arrays: `data[S]`, `next[S]`, `top[N]` (init -1), `free` (init 0, `next[i] = i+1`).
2. push(x, m): `i = free`; `free = next[i]`; `data[i] = x`; `next[i] = top[m]`; `top[m] = i`.
3. pop(m): `i = top[m]`; `top[m] = next[i]`; `next[i] = free`; `free = i`.

## Watch out

Check `free == -1` for a full array and `top[m] == -1` for an empty stack.

## Solution

```python
class NStacks:
    def __init__(self, n, s):
        self.data, self.top = [0] * s, [-1] * n
        self.next = list(range(1, s)) + [-1]
        self.free = 0
    def push(self, x, m):
        if self.free == -1: return False
        i = self.free; self.free = self.next[i]
        self.data[i] = x; self.next[i] = self.top[m]; self.top[m] = i
        return True
    def pop(self, m):
        if self.top[m] == -1: return -1
        i = self.top[m]; self.top[m] = self.next[i]
        self.next[i] = self.free; self.free = i
        return self.data[i]
```
