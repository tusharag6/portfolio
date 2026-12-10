---
title: "Recursion Theory"
topic: "Recursion"
difficulty: Easy
time: "—"
space: "O(depth)"
---

What are the parts of a recursive function, and how does the call stack behave?

## Key idea

Every recursive solution = base case + a smaller subproblem + combining the result.

## Approach

1. **Base case** — the input small enough to answer directly; without it you get infinite recursion / stack overflow.
2. **Recursive case** — call yourself on a strictly smaller input.
3. Each call gets a stack frame; space is O(max depth), even if nothing else is allocated.
4. Draw the recursion tree: time ≈ (number of nodes) × (work per node).
5. Tail recursion doesn't remove the frame in most languages (Python, Java).

## Watch out

Typical bugs: missing base case, a subproblem that doesn't shrink, and exponential blow-up from recomputing overlapping subproblems (→ memoise).
