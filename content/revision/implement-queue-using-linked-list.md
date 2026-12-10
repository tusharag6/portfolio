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

```cpp
struct Node {
    int val;
    Node* next = nullptr;
    Node(int v) : val(v) {}
};

class Queue {
    Node *head = nullptr, *tail = nullptr;
public:
    void enqueue(int x) {
        Node* n = new Node(x);
        if (tail) tail->next = n; else head = n;
        tail = n;
    }
    int dequeue() {
        Node* t = head;
        int v = t->val;
        head = head->next;
        if (!head) tail = nullptr;
        delete t;
        return v;
    }
    bool empty() { return head == nullptr; }
};
```
