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

```cpp
class MyQueue {
    stack<int> in, out;
    void move() {
        if (out.empty())
            while (!in.empty()) { out.push(in.top()); in.pop(); }
    }
public:
    void push(int x) { in.push(x); }
    int pop() { move(); int v = out.top(); out.pop(); return v; }
    int peek() { move(); return out.top(); }
    bool empty() { return in.empty() && out.empty(); }
};
```
