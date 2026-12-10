---
title: "Implement N Stacks in an Array"
topic: "Stack & Queue"
difficulty: Hard
time: "O(1) per op"
space: "O(n)"
---

Implement N stacks in one array of size S so any stack can use any free slot.

## Key idea

Keep a free-list: `next[]` links each slot either to the next element below it in its stack or to the next free slot.

## Approach

1. Arrays: `data[S]`, `next[S]`, `top[N]` (init -1), `free` (init 0, `next[i] = i+1`).
2. push(x, m): `i = free`; `free = next[i]`; `data[i] = x`; `next[i] = top[m]`; `top[m] = i`.
3. pop(m): `i = top[m]`; `top[m] = next[i]`; `next[i] = free`; `free = i`.

## Watch out

Check `free == -1` for a full array and `top[m] == -1` for an empty stack.

## Solution

```cpp
class NStacks {
    vector<int> data, nxt, top;
    int freeSlot = 0;
public:
    NStacks(int n, int s) : data(s), nxt(s), top(n, -1) {
        for (int i = 0; i < s; i++) nxt[i] = i + 1;
        nxt[s - 1] = -1;
    }
    bool push(int x, int m) {
        if (freeSlot == -1) return false;
        int i = freeSlot;
        freeSlot = nxt[i];
        data[i] = x;
        nxt[i] = top[m];
        top[m] = i;
        return true;
    }
    int pop(int m) {
        if (top[m] == -1) return -1;
        int i = top[m];
        top[m] = nxt[i];
        nxt[i] = freeSlot;
        freeSlot = i;
        return data[i];
    }
};
```
