---
title: "Valid Parentheses"
topic: "Stack & Queue"
difficulty: Easy
url: https://leetcode.com/problems/valid-parentheses/
time: "O(n)"
space: "O(n)"
---

Given a string of ()[]{} characters, decide whether every bracket is closed by the same type in the correct order.

## Key idea

The most recent opener must be the first one closed — that's a stack.

## Approach

1. Push openers.
2. On a closer, the stack must be non-empty and its top must be the matching opener; pop it.
3. Valid only if the stack is empty at the end.

## Watch out

Forgetting the final empty-stack check ("(((" would pass).

## Solution

```python
pair = {")": "(", "]": "[", "}": "{"}
st = []
for c in s:
    if c in pair:
        if not st or st.pop() != pair[c]:
            return False
    else:
        st.append(c)
return not st
```
