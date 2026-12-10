---
title: "Top K Frequent Elements"
topic: "Heap / Bucket"
difficulty: Medium
url: https://leetcode.com/problems/top-k-frequent-elements/
time: "O(n log k) heap · O(n) bucket"
space: "O(n)"
---

Return the k most frequent elements of an array, better than O(n log n).

## Key idea

Count frequencies, then either keep a size-k min-heap or bucket values by frequency (counts are bounded by n).

## Approach

1. Counter to get frequencies.
2. Heap: push (freq, val), pop when size > k → O(n log k).
3. Bucket: buckets[freq] lists values; scan from high freq down → O(n).
