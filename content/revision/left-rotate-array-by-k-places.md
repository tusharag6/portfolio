---
title: "Left Rotate Array by K Places"
topic: "Arrays"
difficulty: Medium
url: https://leetcode.com/problems/rotate-array/
time: "O(n)"
space: "O(1)"
---

Rotate an array left by k places in place.

## Key idea

Reversal trick: reverse the first k, reverse the rest, then reverse the whole array.

## Approach

1. `k %= n` (k can exceed n).
2. Reverse `a[0:k]`.
3. Reverse `a[k:n]`.
4. Reverse the entire array.

## Watch out

Right rotation by k is the same as left rotation by `n - k`. Forgetting `k %= n` breaks `k > n`.

## Solution

```python
def rev(l, r):
    while l < r:
        a[l], a[r] = a[r], a[l]
        l += 1; r -= 1

k %= n
rev(0, k - 1); rev(k, n - 1); rev(0, n - 1)
```
