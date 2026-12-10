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

```cpp
class MyStack {
    queue<int> q;
public:
    void push(int x) {
        q.push(x);
        for (int i = 0; i < (int)q.size() - 1; i++) {   // rotate newest to the front
            q.push(q.front());
            q.pop();
        }
    }
    int pop() { int v = q.front(); q.pop(); return v; }
    int top() { return q.front(); }
    bool empty() { return q.empty(); }
};
```
