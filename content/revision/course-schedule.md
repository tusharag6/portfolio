---
title: "Course Schedule"
topic: "Graph / Topo Sort"
difficulty: Medium
url: https://leetcode.com/problems/course-schedule/
time: "O(V + E)"
space: "O(V + E)"
---

Given prerequisites pairs [a, b] (take b before a), can all courses be finished?

## Key idea

It's cycle detection in a directed graph — Kahn's algorithm finds it via in-degrees.

## Approach

1. Build adjacency list and in-degree counts.
2. Queue all nodes with in-degree 0.
3. Pop, decrement neighbours' in-degree, enqueue new zeros.
4. Possible iff the number of popped nodes == number of courses.

## Watch out

Edge direction: b → a (b must come first).
