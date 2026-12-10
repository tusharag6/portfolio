---
title: "Implement Queue Using Array"
topic: "Stack & Queue"
difficulty: Easy
time: "O(1)"
space: "O(n)"
---

Implement a queue with enqueue / dequeue on a fixed array without wasting freed slots.

## Key idea

Circular buffer: `front` and `size`, index with modulo.

## Approach

1. `front = 0`, `size = 0`.
2. enqueue: if full → overflow; `a[(front+size) % cap] = x`; `size++`.
3. dequeue: if empty → underflow; read `a[front]`; `front = (front+1) % cap`; `size--`.

## Watch out

Tracking `size` avoids the classic ambiguity of `front == rear` meaning both empty and full.

## Solution

```python
class Queue:
    def __init__(self, cap):
        self.a, self.front, self.size = [0] * cap, 0, 0
    def enqueue(self, x):
        if self.size == len(self.a): raise OverflowError
        self.a[(self.front + self.size) % len(self.a)] = x
        self.size += 1
    def dequeue(self):
        if self.size == 0: raise IndexError
        v = self.a[self.front]
        self.front = (self.front + 1) % len(self.a); self.size -= 1
        return v
```
