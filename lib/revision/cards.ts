/**
 * Private DSA revision deck. Add a card by appending an object here — `id`
 * must stay stable once you've started reviewing (progress is keyed by it).
 */

export type Difficulty = "Easy" | "Medium" | "Hard";

export type RevisionCard = {
  id: string;
  title: string;
  /** Pattern / topic bucket, used for filtering. */
  topic: string;
  difficulty: Difficulty;
  url?: string;
  /** The question as you'd want to see it cold. Front of the card. */
  prompt: string;
  /** The "aha" — what you should recall before looking at steps. */
  insight: string;
  approach: string[];
  time: string;
  space: string;
  /** Optional reference solution, plain text. */
  code?: string;
  /** Mistakes you tend to make. Shown on the back. */
  gotcha?: string;
};

export const CARDS: RevisionCard[] = [
  {
    id: "two-sum",
    title: "Two Sum",
    topic: "Hash Map",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/two-sum/",
    prompt:
      "Given an array of integers and a target, return the indices of the two numbers that add up to the target. Exactly one solution exists.",
    insight: "Store what you've seen; look up the complement instead of scanning.",
    approach: [
      "Walk the array once, keeping value → index in a map.",
      "For each x, check whether target - x is already in the map.",
      "If yes, return both indices; otherwise record x.",
    ],
    time: "O(n)",
    space: "O(n)",
    code: `seen = {}
for i, x in enumerate(nums):
    if target - x in seen:
        return [seen[target - x], i]
    seen[x] = i`,
    gotcha: "Check the map before inserting, so an element can't pair with itself.",
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    topic: "Stack",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/valid-parentheses/",
    prompt:
      "Given a string of ()[]{} characters, decide whether every bracket is closed by the same type in the correct order.",
    insight: "The most recent opener must be the first one closed — that's a stack.",
    approach: [
      "Push openers.",
      "On a closer, the stack must be non-empty and its top must be the matching opener; pop it.",
      "Valid only if the stack is empty at the end.",
    ],
    time: "O(n)",
    space: "O(n)",
    code: `pair = {")": "(", "]": "[", "}": "{"}
st = []
for c in s:
    if c in pair:
        if not st or st.pop() != pair[c]:
            return False
    else:
        st.append(c)
return not st`,
    gotcha: "Forgetting the final empty-stack check (\"(((\" would pass).",
  },
  {
    id: "best-time-stock",
    title: "Best Time to Buy and Sell Stock",
    topic: "Greedy / One Pass",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    prompt:
      "Given daily prices, find the maximum profit from one buy followed by one later sell (or 0 if none).",
    insight: "Track the cheapest price so far; every day is a candidate sell day.",
    approach: [
      "Keep min_price seen so far.",
      "Profit today = price - min_price; update the best.",
      "Update min_price after computing profit.",
    ],
    time: "O(n)",
    space: "O(1)",
    code: `lo, best = float("inf"), 0
for p in prices:
    lo = min(lo, p)
    best = max(best, p - lo)`,
  },
  {
    id: "longest-substring-no-repeat",
    title: "Longest Substring Without Repeating Characters",
    topic: "Sliding Window",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    prompt: "Return the length of the longest substring of s with no repeated characters.",
    insight:
      "Variable window: grow the right edge, and jump the left edge past the previous occurrence of a duplicate.",
    approach: [
      "Map each char to its last seen index.",
      "On a repeat inside the current window, move left to last_index + 1.",
      "Window length = right - left + 1; track the max.",
    ],
    time: "O(n)",
    space: "O(min(n, alphabet))",
    code: `last, left, best = {}, 0, 0
for right, c in enumerate(s):
    if c in last and last[c] >= left:
        left = last[c] + 1
    last[c] = right
    best = max(best, right - left + 1)`,
    gotcha: "Never move left backwards — guard with last[c] >= left.",
  },
  {
    id: "maximum-subarray",
    title: "Maximum Subarray (Kadane)",
    topic: "Dynamic Programming",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/maximum-subarray/",
    prompt: "Find the contiguous subarray with the largest sum and return that sum.",
    insight:
      "At each element: extend the running subarray, or start fresh here — whichever is larger.",
    approach: [
      "cur = max(x, cur + x)",
      "best = max(best, cur)",
      "Initialise with the first element so all-negative arrays work.",
    ],
    time: "O(n)",
    space: "O(1)",
    code: `cur = best = nums[0]
for x in nums[1:]:
    cur = max(x, cur + x)
    best = max(best, cur)`,
    gotcha: "Initialising best to 0 breaks arrays that are all negative.",
  },
  {
    id: "binary-search",
    title: "Binary Search",
    topic: "Binary Search",
    difficulty: "Easy",
    url: "https://leetcode.com/problems/binary-search/",
    prompt: "Given a sorted array and a target, return its index or -1 in O(log n).",
    insight: "Halve the search space each step; keep an invariant on what lo/hi mean.",
    approach: [
      "lo = 0, hi = n - 1 (inclusive bounds).",
      "mid = lo + (hi - lo) // 2.",
      "If a[mid] < target: lo = mid + 1; if > target: hi = mid - 1.",
      "Loop while lo <= hi.",
    ],
    time: "O(log n)",
    space: "O(1)",
    code: `lo, hi = 0, len(a) - 1
while lo <= hi:
    mid = lo + (hi - lo) // 2
    if a[mid] == t: return mid
    if a[mid] < t: lo = mid + 1
    else: hi = mid - 1
return -1`,
    gotcha: "Mixing inclusive and exclusive bounds causes infinite loops / off-by-ones.",
  },
  {
    id: "merge-intervals",
    title: "Merge Intervals",
    topic: "Sorting / Intervals",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/merge-intervals/",
    prompt: "Merge all overlapping intervals and return the non-overlapping result.",
    insight: "Sort by start; then overlaps are always with the last merged interval.",
    approach: [
      "Sort by start.",
      "If the current start <= last merged end, extend: end = max(end, cur_end).",
      "Otherwise append as a new interval.",
    ],
    time: "O(n log n)",
    space: "O(n)",
    code: `intervals.sort()
out = [intervals[0]]
for s, e in intervals[1:]:
    if s <= out[-1][1]:
        out[-1][1] = max(out[-1][1], e)
    else:
        out.append([s, e])`,
    gotcha: "Use max() on the end — a later interval can sit entirely inside the last one.",
  },
  {
    id: "number-of-islands",
    title: "Number of Islands",
    topic: "Graph / BFS-DFS",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/number-of-islands/",
    prompt: "Count connected groups of '1's (4-directional) in a grid of '0'/'1'.",
    insight: "Each unvisited land cell starts a new island — flood-fill it so it's never counted twice.",
    approach: [
      "Scan every cell.",
      "On an unvisited '1': count++ and DFS/BFS to mark the whole component.",
      "Mark visited by mutating the grid ('0') or with a set.",
    ],
    time: "O(R·C)",
    space: "O(R·C) worst-case recursion / queue",
    code: `def dfs(r, c):
    if not (0 <= r < R and 0 <= c < C) or g[r][c] != "1":
        return
    g[r][c] = "0"
    for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
        dfs(r + dr, c + dc)`,
    gotcha: "Deep recursion on big grids — switch to an iterative BFS if needed.",
  },
  {
    id: "coin-change",
    title: "Coin Change",
    topic: "Dynamic Programming",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/coin-change/",
    prompt: "Given coin denominations and an amount, return the fewest coins that make it, or -1.",
    insight: "dp[a] = 1 + min(dp[a - coin]) — greedy fails, so build up from 0.",
    approach: [
      "dp[0] = 0, everything else = infinity.",
      "For each amount a, try every coin <= a.",
      "Answer is dp[amount], or -1 if still infinity.",
    ],
    time: "O(amount · coins)",
    space: "O(amount)",
    code: `dp = [0] + [inf] * amount
for a in range(1, amount + 1):
    for c in coins:
        if c <= a:
            dp[a] = min(dp[a], dp[a - c] + 1)
return dp[amount] if dp[amount] != inf else -1`,
  },
  {
    id: "top-k-frequent",
    title: "Top K Frequent Elements",
    topic: "Heap / Bucket",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/top-k-frequent-elements/",
    prompt: "Return the k most frequent elements of an array, better than O(n log n).",
    insight:
      "Count frequencies, then either keep a size-k min-heap or bucket values by frequency (counts are bounded by n).",
    approach: [
      "Counter to get frequencies.",
      "Heap: push (freq, val), pop when size > k → O(n log k).",
      "Bucket: buckets[freq] lists values; scan from high freq down → O(n).",
    ],
    time: "O(n log k) heap · O(n) bucket",
    space: "O(n)",
  },
  {
    id: "course-schedule",
    title: "Course Schedule",
    topic: "Graph / Topo Sort",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/course-schedule/",
    prompt:
      "Given prerequisites pairs [a, b] (take b before a), can all courses be finished?",
    insight: "It's cycle detection in a directed graph — Kahn's algorithm finds it via in-degrees.",
    approach: [
      "Build adjacency list and in-degree counts.",
      "Queue all nodes with in-degree 0.",
      "Pop, decrement neighbours' in-degree, enqueue new zeros.",
      "Possible iff the number of popped nodes == number of courses.",
    ],
    time: "O(V + E)",
    space: "O(V + E)",
    gotcha: "Edge direction: b → a (b must come first).",
  },
  {
    id: "three-sum",
    title: "3Sum",
    topic: "Two Pointers",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/3sum/",
    prompt: "Find all unique triplets in an array that sum to zero.",
    insight: "Sort, fix one number, then solve two-sum on the rest with two pointers.",
    approach: [
      "Sort the array.",
      "For each i (skip duplicates), set l = i+1, r = n-1.",
      "Sum too small → l++, too big → r--; on a match record it and skip duplicate l/r values.",
    ],
    time: "O(n²)",
    space: "O(1) extra (ignoring output)",
    gotcha: "Skip duplicates for i, l and r — otherwise you return repeated triplets.",
  },
  {
    id: "lru-cache",
    title: "LRU Cache",
    topic: "Design",
    difficulty: "Medium",
    url: "https://leetcode.com/problems/lru-cache/",
    prompt: "Design a cache with O(1) get and put that evicts the least recently used key at capacity.",
    insight: "Hash map for lookup + doubly linked list for recency order — move to front on every access.",
    approach: [
      "Map key → node; list ordered most → least recent (with sentinel head/tail).",
      "get: if present, move node to front, return value.",
      "put: update and move to front, or insert at front; if over capacity, remove the node before tail and delete its key.",
    ],
    time: "O(1) per op",
    space: "O(capacity)",
    gotcha: "Node must store its key so eviction can delete it from the map.",
  },
];

export const TOPICS = Array.from(new Set(CARDS.map((c) => c.topic))).sort();
