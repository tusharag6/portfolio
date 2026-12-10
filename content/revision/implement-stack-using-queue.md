---
title: "Implement Stack Using Queue"
topic: "Stack & Queue"
difficulty: Easy
url: https://leetcode.com/problems/implement-stack-using-queues/
time: "push O(n), pop O(1)"
space: "O(n)"
---

Implement a LIFO stack using only queue operations.

## Key idea

With a single queue: after pushing, rotate the queue `size-1` times so the newest element reaches the front.

## Approach

1. push: `q.append(x)`, then move the first `len-1` elements to the back.
2. pop / top: take the front.
3. Cost: push O(n), pop O(1) (or the reverse with the two-queue lazy variant).

## Solution

```python
from collections import deque
class MyStack:
    def __init__(self): self.q = deque()
    def push(self, x):
        self.q.append(x)
        for _ in range(len(self.q) - 1):
            self.q.append(self.q.popleft())
    def pop(self): return self.q.popleft()
    def top(self): return self.q[0]
    def empty(self): return not self.q
```
