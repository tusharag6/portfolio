---
title: "Implement Two Stacks in an Array"
topic: "Stack & Queue"
difficulty: Medium
time: "O(1)"
space: "O(n)"
---

Implement two stacks that share one array so total space is fully used.

## Key idea

Grow the stacks toward each other from opposite ends.

## Approach

1. Stack 1 starts at index `-1` and grows right; stack 2 starts at `n` and grows left.
2. Push is allowed while `top1 + 1 < top2`.
3. Overflow only when the two tops are adjacent — so any split of capacity works.

## Watch out

Condition for a full array is `top1 + 1 == top2`, not a fixed half each.

## Solution

```cpp
class TwoStacks {
    vector<int> a;
    int t1 = -1, t2;
public:
    TwoStacks(int n) : a(n), t2(n) {}
    void push1(int x) {
        if (t1 + 1 == t2) throw overflow_error("full");
        a[++t1] = x;
    }
    void push2(int x) {
        if (t1 + 1 == t2) throw overflow_error("full");
        a[--t2] = x;
    }
    int pop1() { return a[t1--]; }
    int pop2() { return a[t2++]; }
};
```
