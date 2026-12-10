---
title: "Print Numbers 1 to N Recursively"
topic: "Recursion"
difficulty: Easy
time: "O(n)"
space: "O(n)"
---

Print 1…N using recursion (without passing an ascending counter).

## Key idea

Print *after* the recursive call returns: the call stack unwinds from N down, printing `1..N` in order.

## Approach

1. Base: `n == 0` → return.
2. `go(n - 1)` first.
3. Then print `n`.

## Watch out

Where the print sits (before vs after the call) decides ascending vs descending order.

## Solution

```cpp
void go(int n) {
    if (n == 0) return;
    go(n - 1);
    cout << n << endl;
}
```
