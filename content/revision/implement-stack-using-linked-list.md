---
title: "Implement Stack Using Linked List"
topic: "Stack & Queue"
difficulty: Easy
time: "O(1)"
space: "O(n)"
---

Implement a stack with a singly linked list.

## Key idea

The head is the top: push and pop both work at the head in O(1).

## Approach

1. push: new node whose `next = head`; `head = node`.
2. pop: `val = head.val`; `head = head.next`.
3. Empty when `head is None`.

## Solution

```python
class Node:
    def __init__(self, val, nxt=None): self.val, self.next = val, nxt
class Stack:
    def __init__(self): self.head = None
    def push(self, x): self.head = Node(x, self.head)
    def pop(self):
        v = self.head.val; self.head = self.head.next; return v
```
