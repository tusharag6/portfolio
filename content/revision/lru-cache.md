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

## Solution

```cpp
class LRUCache {
    int cap;
    list<pair<int, int>> order;                                   // front = most recent {key, value}
    unordered_map<int, list<pair<int, int>>::iterator> pos;
public:
    LRUCache(int capacity) : cap(capacity) {}

    int get(int key) {
        auto it = pos.find(key);
        if (it == pos.end()) return -1;
        order.splice(order.begin(), order, it->second);           // move to front, O(1)
        return it->second->second;
    }

    void put(int key, int value) {
        auto it = pos.find(key);
        if (it != pos.end()) {
            it->second->second = value;
            order.splice(order.begin(), order, it->second);
            return;
        }
        if ((int)order.size() == cap) {
            pos.erase(order.back().first);                        // evict least recent
            order.pop_back();
        }
        order.emplace_front(key, value);
        pos[key] = order.begin();
    }
};
```
