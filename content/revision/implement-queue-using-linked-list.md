---
title: "Implement Queue Using Linked List"
topic: "Stack & Queue"
difficulty: Easy
time: "O(1)"
space: "O(n)"
---

Implement a queue with a singly linked list.

## Key idea

Keep both `head` (dequeue end) and `tail` (enqueue end) so each op is O(1).

## Approach

1. enqueue: append at `tail`; if the list was empty set `head = tail`.
2. dequeue: remove at `head`; if the list becomes empty set `tail = None`.

## Watch out

Forgetting to reset `tail` when the last element is dequeued leaves a dangling pointer.

## Solution

```python
class Queue:
    def __init__(self): self.head = self.tail = None
    def enqueue(self, x):
        n = Node(x)
        if self.tail: self.tail.next = n
        else: self.head = n
        self.tail = n
    def dequeue(self):
        v = self.head.val; self.head = self.head.next
        if not self.head: self.tail = None
        return v
```
