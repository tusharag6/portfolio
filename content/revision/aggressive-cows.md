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

```cpp
bool feasible(vector<int>& stalls, int k, int d) {
    int cnt = 1, last = stalls[0];
    for (int i = 1; i < (int)stalls.size(); i++)
        if (stalls[i] - last >= d) { cnt++; last = stalls[i]; }
    return cnt >= k;
}

int aggressiveCows(vector<int>& stalls, int k) {
    sort(stalls.begin(), stalls.end());
    int lo = 1, hi = stalls.back() - stalls[0], ans = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (feasible(stalls, k, mid)) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
}
```
