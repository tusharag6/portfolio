---
title: "LRU Cache"
topic: "Stack & Queue"
difficulty: Medium
url: https://leetcode.com/problems/lru-cache/
time: "O(1) per op"
space: "O(capacity)"
---

Design a cache with O(1) get and put that evicts the least recently used key at capacity.

## Key idea

Hash map for lookup + doubly linked list for recency order — move to front on every access.

## Approach

1. Map key → node; list ordered most → least recent (with sentinel head/tail).
2. get: if present, move node to front, return value.
3. put: update and move to front, or insert at front; if over capacity, remove the node before tail and delete its key.

## Watch out

Node must store its key so eviction can delete it from the map.
