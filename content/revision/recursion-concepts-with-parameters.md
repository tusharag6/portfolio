---
title: "Recursion Concepts with Parameters"
topic: "Recursion"
difficulty: Easy
time: "—"
space: "O(depth)"
---

What are "parameterised" and "functional" recursion, and when do you use each?

## Key idea

Parameterised: carry the answer down in arguments. Functional: return the answer up from the calls.

## Approach

1. **Parameterised** — pass an accumulator (`sum`, `index`, `path`); the base case usually stores/prints it.
2. **Functional** — `f(n)` returns a value built from `f(n-1)`, e.g. `n + f(n-1)`.
3. Backtracking is parameterised (state passed down, undone on return).
4. DP/recurrences are functional (answers combined on the way up).

## Solution

```python
# parameterised
def total(i, acc):
    if i == 0: return acc
    return total(i - 1, acc + i)

# functional
def total(n):
    return 0 if n == 0 else n + total(n - 1)
```
