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

```cpp
class Queue {
    vector<int> a;
    int front = 0, size = 0;
public:
    Queue(int cap) : a(cap) {}
    void enqueue(int x) {
        if (size == (int)a.size()) throw overflow_error("queue overflow");
        a[(front + size) % a.size()] = x;
        size++;
    }
    int dequeue() {
        if (size == 0) throw underflow_error("queue underflow");
        int v = a[front];
        front = (front + 1) % a.size();
        size--;
        return v;
    }
};
```
