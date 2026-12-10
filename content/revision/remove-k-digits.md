---
title: "Remove K Digits"
topic: "Stack & Queue"
difficulty: Medium
url: https://leetcode.com/problems/remove-k-digits/
time: "O(n)"
space: "O(n)"
---

Remove k digits from a number string to make the smallest possible number.

## Key idea

Greedy with a monotonic increasing stack: whenever a digit is smaller than the stack top, the top is better removed.

## Approach

1. For each digit, while `k > 0` and the top > digit: pop, `k--`.
2. Push the digit.
3. If `k` remains, trim the end.
4. Strip leading zeros; return "0" if empty.

## Watch out

Leading zeros and the all-removed case ("0") are the usual failures.

## Solution

```python
st = []
for d in num:
    while k and st and st[-1] > d:
        st.pop(); k -= 1
    st.append(d)
if k: st = st[:-k]
return "".join(st).lstrip("0") or "0"
```
