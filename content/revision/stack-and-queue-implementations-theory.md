---
title: "Stack and Queue Implementations (Theory)"
topic: "Stack & Queue"
difficulty: Easy
time: "O(1) per op"
space: "O(n)"
---

Compare the ways to implement a stack and a queue, and what each costs.

## Key idea

Stack = LIFO (push/pop/top at one end). Queue = FIFO (enqueue at the back, dequeue at the front).

## Approach

1. **Array stack**: keep a `top` index; fixed capacity → overflow/underflow checks.
2. **Array queue**: use `front`/`rear` indices; a *circular* buffer reuses freed slots.
3. **Linked-list versions**: no capacity limit; stack pushes/pops at the head, queue keeps head + tail pointers.
4. One structure from the other: stack from two queues (or one with rotation), queue from two stacks (amortised O(1)).
5. All core operations should be O(1).

## Watch out

Always handle empty-pop and full-push explicitly.
