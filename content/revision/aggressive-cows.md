---
title: "Aggressive Cows"
topic: "Binary Search"
difficulty: Hard
time: "O(n log n + n log range)"
space: "O(1)"
---

Place k cows in n stalls (positions) to maximise the minimum distance between any two cows.

## Key idea

Binary search the minimum distance `d`; greedily place cows as far left as possible and count.

## Approach

1. Sort the stalls.
2. `feasible(d)`: place the first cow at stall 0, then the next whenever the gap `>= d`.
3. If cows placed `>= k` → try bigger (`lo = mid+1`), else `hi = mid-1`.

## Watch out

Maximising a minimum: when feasible, move `lo` *up* and remember `mid`.

## Solution

```python
stalls.sort()
def feasible(d):
    cnt, last = 1, stalls[0]
    for s in stalls[1:]:
        if s - last >= d:
            cnt += 1; last = s
    return cnt >= k
lo, hi, ans = 1, stalls[-1] - stalls[0], 0
while lo <= hi:
    mid = (lo + hi) // 2
    if feasible(mid): ans, lo = mid, mid + 1
    else: hi = mid - 1
return ans
```
