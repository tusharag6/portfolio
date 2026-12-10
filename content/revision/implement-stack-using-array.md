---
title: "Implement Stack Using Array"
topic: "Stack & Queue"
difficulty: Easy
time: "O(1)"
space: "O(n)"
---

Implement a stack with push, pop, top and isEmpty on top of a fixed array.

## Key idea

An index `top` into the array: push increments then writes, pop reads then decrements.

## Approach

1. `top = -1`.
2. push: if `top == cap-1` → overflow; `a[++top] = x`.
3. pop: if `top == -1` → underflow; return `a[top--]`.

## Solution

```cpp
class Stack {
    vector<int> a;
    int top = -1;
public:
    Stack(int cap) : a(cap) {}
    void push(int x) {
        if (top == (int)a.size() - 1) throw overflow_error("stack overflow");
        a[++top] = x;
    }
    int pop() {
        if (top == -1) throw underflow_error("stack underflow");
        return a[top--];
    }
    int peek() { return a[top]; }
    bool empty() { return top == -1; }
};
```
