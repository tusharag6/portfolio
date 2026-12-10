---
title: "Print Name N Times Recursively"
topic: "Recursion"
difficulty: Easy
time: "O(n)"
space: "O(n)"
---

Print a name n times without loops.

## Key idea

Parameterised recursion with a counter: act, then recurse with `i+1` until `i > n`.

## Approach

1. Base: `i > n` → return.
2. Print the name.
3. Recurse with `i + 1`.

## Solution

```cpp
void go(int i, int n) {
    if (i > n) return;
    cout << "Name" << endl;
    go(i + 1, n);
}
```
