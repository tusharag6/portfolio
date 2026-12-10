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

```cpp
struct Node {
    int val;
    Node* next;
    Node(int v, Node* n = nullptr) : val(v), next(n) {}
};

class Stack {
    Node* head = nullptr;
public:
    void push(int x) { head = new Node(x, head); }
    int pop() {
        Node* t = head;
        int v = t->val;
        head = head->next;
        delete t;
        return v;
    }
    bool empty() { return head == nullptr; }
};
```
