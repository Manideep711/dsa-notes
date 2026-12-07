import React, { useEffect, useMemo, useState } from "react";
import { tokens } from "./tokens";

// 7-node balanced BST / Binary Tree with fixed SVG coordinates
const TREE_NODES = [
  { id: 10, val: 10, x: 240, y: 42, left: 5, right: 15 },
  { id: 5, val: 5, x: 130, y: 122, left: 2, right: 7 },
  { id: 15, val: 15, x: 350, y: 122, left: 12, right: 20 },
  { id: 2, val: 2, x: 75, y: 204, left: null, right: null },
  { id: 7, val: 7, x: 185, y: 204, left: null, right: null },
  { id: 12, val: 12, x: 295, y: 204, left: null, right: null },
  { id: 20, val: 20, x: 405, y: 204, left: null, right: null },
];

const NODE_MAP = Object.fromEntries(TREE_NODES.map((n) => [n.id, n]));

const TREE_EDGES = TREE_NODES.flatMap((n) => {
  const edges = [];
  if (n.left !== null) edges.push({ from: n.id, to: n.left });
  if (n.right !== null) edges.push({ from: n.id, to: n.right });
  return edges;
});

const ALGO_META = {
  bfs: {
    id: "bfs",
    label: "Tree BFS",
    badge: "Queue · O(V)",
    color: tokens.accent2,
    code: [
      "function bfs(root) {",
      "  const queue = [root], res = [];",
      "  while (queue.length > 0) {",
      "    const node = queue.shift();",
      "    res.push(node.val);",
      "    if (node.left)  queue.push(node.left);",
      "    if (node.right) queue.push(node.right);",
      "  }",
      "  return res;",
      "}",
    ],
  },
  dfs: {
    id: "dfs",
    label: "Iterative DFS",
    badge: "Stack · O(V)",
    color: tokens.accent4,
    code: [
      "function preorderDFS(root) {",
      "  const stack = [root], res = [];",
      "  while (stack.length > 0) {",
      "    const node = stack.pop();",
      "    res.push(node.val);",
      "    if (node.right) stack.push(node.right);",
      "    if (node.left)  stack.push(node.left);",
      "  }",
      "  return res;",
      "}",
    ],
  },
  bst: {
    id: "bst",
    label: "BST Search",
    badge: "O(log N)",
    color: tokens.accent3,
    code: [
      "function searchBST(root, target) {",
      "  let curr = root;",
      "  while (curr !== null) {",
      "    if (target === curr.val) return curr;",
      "    else if (target < curr.val) curr = curr.left;",
      "    else curr = curr.right;",
      "  }",
      "  return null;",
      "}",
    ],
  },
  heap: {
    id: "heap",
    label: "Min-Heap Insert",
    badge: "Sift Up · O(log N)",
    color: tokens.accent,
    code: [
      "function push(heap, val) {",
      "  heap.push(val);",
      "  let i = heap.length - 1;",
      "  while (i > 0) {",
      "    const p = (i - 1) >> 1;",
      "    if (heap[i] < heap[p]) swap(heap, i, p);",
      "    else break;",
      "    i = p;",
      "  }",
      "}",
    ],
  },
  maxSumBst: {
    id: "maxSumBst",
    label: "Max Sum BST",
    badge: "Post-Order · O(N)",
    color: tokens.accent5,
    code: [
      "function postOrder(node) {",
      "  if (!node) return [true, +∞, -∞, 0];",
      "  const L = postOrder(node.left);",
      "  const R = postOrder(node.right);",
      "  if (L.ok && R.ok && val > L.max && val < R.min) {",
      "    const sum = L.sum + R.sum + val;",
      "    maxSum = Math.max(maxSum, sum);",
      "    return [true, min(val, L.min), max(val, R.max), sum];",
      "  }",
      "  return [false, 0, 0, 0];",
      "}",
    ],
  },
  avl: {
    id: "avl",
    label: "AVL Rotations",
    badge: "LL / RR / LR / RL",
    color: tokens.accent3,
    code: [
      "function insertAVL(node, key) {",
      "  // 1. Standard BST insert + update height",
      "  const bf = height(node.left) - height(node.right);",
      "  if (bf > 1 && key < node.left.val)",
      "    return rightRotate(node);              // LL",
      "  if (bf < -1 && key > node.right.val)",
      "    return leftRotate(node);               // RR",
      "  if (bf > 1 && key > node.left.val) {",
      "    node.left = leftRotate(node.left);     // LR step 1",
      "    return rightRotate(node);              // LR step 2",
      "  }",
      "  if (bf < -1 && key < node.right.val) {",
      "    node.right = rightRotate(node.right);  // RL step 1",
      "    return leftRotate(node);               // RL step 2",
      "  }",
      "  return node;",
      "}",
    ],
  },
  twoHeaps: {
    id: "twoHeaps",
    label: "Two-Heaps Median",
    badge: "Stream · O(log N)",
    color: tokens.accent2,
    code: [
      "function addNum(num) {",
      "  small.push(num);                 // 1. Push to Max-Heap",
      "  large.push(small.pop());         // 2. Balance order",
      "  if (large.size > small.size) {",
      "    small.push(large.pop());       // 3. Balance sizes",
      "  }",
      "}",
      "function findMedian() {",
      "  return small.size > large.size",
      "    ? small.peek()",
      "    : (small.peek() + large.peek()) / 2;",
      "}",
    ],
  },
  dijkstra: {
    id: "dijkstra",
    label: "Dijkstra",
    badge: "Shortest Path · O(E log V)",
    color: tokens.accent,
    code: [
      "dist[src] = 0; pq.push([0, src]);",
      "while (pq.length > 0) {",
      "  const [d, u] = pq.pop();",
      "  if (d > dist[u]) continue; // stale",
      "  for (const [v, w] of adj[u]) {",
      "    if (dist[u] + w < dist[v]) {",
      "      dist[v] = dist[u] + w;",
      "      pq.push([dist[v], v]);",
      "    }",
      "  }",
      "}",
    ],
  },
  trie: {
    id: "trie",
    label: "Trie Search",
    badge: "Prefix Tree · O(L)",
    color: tokens.accent5,
    code: [
      "function search(word) {",
      "  let curr = root;",
      "  for (const ch of word) {",
      "    if (!curr.children[ch]) return false;",
      "    curr = curr.children[ch];",
      "  }",
      "  return curr.isEnd;",
      "}",
    ],
  },
  monoStack: {
    id: "monoStack",
    label: "Monotonic Stack",
    badge: "NGE · O(N)",
    color: tokens.accent2,
    code: [
      "const res = Array(n).fill(-1), st = [];",
      "for (let i = 0; i < n; i++) {",
      "  while (st.length && nums[st.at(-1)] < nums[i]) {",
      "    const idx = st.pop();",
      "    res[idx] = nums[i];",
      "  }",
      "  st.push(i);",
      "}",
    ],
  },
  knapsack: {
    id: "knapsack",
    label: "0/1 Knapsack",
    badge: "2D DP · O(N·W)",
    color: tokens.accent4,
    code: [
      "for (let i = 1; i <= n; i++) {",
      "  for (let w = 1; w <= W; w++) {",
      "    const skip = dp[i - 1][w];",
      "    let take = 0;",
      "    if (wt[i - 1] <= w)",
      "      take = val[i - 1] + dp[i - 1][w - wt[i - 1]];",
      "    dp[i][w] = Math.max(skip, take);",
      "  }",
      "}",
    ],
  },
  jumpGame: {
    id: "jumpGame",
    label: "Jump Game",
    badge: "Greedy · O(N)",
    color: tokens.accent3,
    code: [
      "let maxReach = 0;",
      "for (let i = 0; i < nums.length; i++) {",
      "  if (i > maxReach) return false;",
      "  maxReach = Math.max(maxReach, i + nums[i]);",
      "}",
      "return true;",
    ],
  },
};

function generateJumpSteps(jumpCase) {
  const nums = jumpCase === "reachable" ? [2, 3, 1, 1, 4] : [3, 2, 1, 0, 4];
  let maxReach = 0;
  const steps = [];

  steps.push({
    type: "jumpGame",
    nums,
    i: -1,
    maxReach: 0,
    status: "running",
    activeLine: 0,
    message: `Array = [${nums.join(", ")}]. Initialize maxReach = 0.`,
  });

  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) {
      steps.push({
        type: "jumpGame",
        nums,
        i,
        maxReach,
        status: "fail",
        activeLine: 2,
        message: `Index ${i} > maxReach (${maxReach}) → Stuck! Cannot reach end (false).`,
      });
      return steps;
    }

    const nextReach = Math.max(maxReach, i + nums[i]);
    steps.push({
      type: "jumpGame",
      nums,
      i,
      maxReach: nextReach,
      status: nextReach >= nums.length - 1 ? "success" : "running",
      activeLine: 3,
      message: `At i=${i} (jump=${nums[i]}): maxReach = max(${maxReach}, ${i}+${nums[i]}) = ${nextReach}.`,
    });
    maxReach = nextReach;
  }

  steps.push({
    type: "jumpGame",
    nums,
    i: nums.length - 1,
    maxReach,
    status: "success",
    activeLine: 5,
    message: `All indices reachable! Reached last index ${nums.length - 1} (true).`,
  });
  return steps;
}

function generateKnapsackSteps() {
  const wt = [1, 3, 4];
  const val = [15, 20, 30];
  const W = 4;
  const n = wt.length;
  const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
  const cloneDp = () => dp.map((row) => [...row]);
  const steps = [];

  steps.push({
    type: "knapsack",
    wt,
    val,
    W,
    dp: cloneDp(),
    cur: null,
    skipCell: null,
    takeCell: null,
    choice: "Base row/col = 0",
    activeLine: 0,
    message: "Items: wt=[1,3,4], val=[15,20,30], W=4. Row 0 & Col 0 initialized to 0.",
  });

  for (let i = 1; i <= n; i++) {
    for (let w = 1; w <= W; w++) {
      const skip = dp[i - 1][w];
      const canTake = wt[i - 1] <= w;
      const take = canTake ? val[i - 1] + dp[i - 1][w - wt[i - 1]] : -1;
      dp[i][w] = canTake ? Math.max(skip, take) : skip;

      steps.push({
        type: "knapsack",
        wt,
        val,
        W,
        dp: cloneDp(),
        cur: [i, w],
        skipCell: [i - 1, w],
        takeCell: canTake ? [i - 1, w - wt[i - 1]] : null,
        choice: canTake
          ? `max(skip=${skip}, take=${val[i - 1]}+${dp[i - 1][w - wt[i - 1]]}=${take}) = ${dp[i][w]}`
          : `wt=${wt[i - 1]} > w=${w} → skip (${skip})`,
        activeLine: canTake ? 6 : 2,
        message: canTake
          ? `dp[${i}][${w}] (item wt=${wt[i - 1]}, val=${val[i - 1]}): max(skip ${skip}, take ${take}) = ${dp[i][w]}.`
          : `dp[${i}][${w}]: item wt=${wt[i - 1]} exceeds capacity ${w} → copy skip=${skip}.`,
      });
    }
  }

  steps.push({
    type: "knapsack",
    wt,
    val,
    W,
    dp: cloneDp(),
    cur: [n, W],
    skipCell: null,
    takeCell: null,
    choice: `Optimal = ${dp[n][W]}`,
    activeLine: 8,
    message: `DP Table complete! Maximum value for capacity W=${W} is dp[${n}][${W}] = ${dp[n][W]}.`,
  });
  return steps;
}

function generateMonoStackSteps() {
  const nums = [2, 1, 5, 6, 2, 3];
  const res = Array(nums.length).fill(-1);
  const st = [];
  const steps = [];

  steps.push({
    type: "monoStack",
    nums,
    res: [...res],
    stack: [],
    i: -1,
    poppedIdx: null,
    activeLine: 0,
    message: "Array = [2, 1, 5, 6, 2, 3]. Initialize res = [-1, ...] and empty stack.",
  });

  for (let i = 0; i < nums.length; i++) {
    steps.push({
      type: "monoStack",
      nums,
      res: [...res],
      stack: [...st],
      i,
      poppedIdx: null,
      activeLine: 1,
      message: `Inspect index ${i} (val = ${nums[i]}).`,
    });

    while (st.length > 0 && nums[st[st.length - 1]] < nums[i]) {
      const idx = st.pop();
      res[idx] = nums[i];
      steps.push({
        type: "monoStack",
        nums,
        res: [...res],
        stack: [...st],
        i,
        poppedIdx: idx,
        activeLine: 4,
        message: `${nums[i]} > nums[${idx}]=${nums[idx]} → pop idx ${idx}, set NGE[${idx}] = ${nums[i]}!`,
      });
    }

    st.push(i);
    steps.push({
      type: "monoStack",
      nums,
      res: [...res],
      stack: [...st],
      i,
      poppedIdx: null,
      activeLine: 6,
      message: `Push index ${i} (val = ${nums[i]}) onto monotonic decreasing stack.`,
    });
  }

  steps.push({
    type: "monoStack",
    nums,
    res: [...res],
    stack: [...st],
    i: -1,
    poppedIdx: null,
    activeLine: 7,
    message: `Done! Remaining indices [${st.join(", ")}] have no greater element (-1).`,
  });
  return steps;
}

const TRIE_NODES = [
  { id: "root", ch: "root", x: 240, y: 34, isEnd: false, next: { c: "c", d: "d" } },
  { id: "c", ch: "c", x: 155, y: 92, isEnd: false, next: { a: "ca" } },
  { id: "d", ch: "d", x: 325, y: 92, isEnd: false, next: { o: "do" } },
  { id: "ca", ch: "a", x: 155, y: 150, isEnd: false, next: { r: "car", t: "cat" } },
  { id: "do", ch: "o", x: 325, y: 150, isEnd: false, next: { g: "dog" } },
  { id: "car", ch: "r*", x: 105, y: 208, isEnd: true, next: {} },
  { id: "cat", ch: "t*", x: 205, y: 208, isEnd: true, next: {} },
  { id: "dog", ch: "g*", x: 325, y: 208, isEnd: true, next: {} },
];
const TRIE_MAP = Object.fromEntries(TRIE_NODES.map((n) => [n.id, n]));
const TRIE_EDGES = [
  ["root", "c"],
  ["root", "d"],
  ["c", "ca"],
  ["ca", "car"],
  ["ca", "cat"],
  ["d", "do"],
  ["do", "dog"],
];

function generateTrieSteps(word) {
  const steps = [];
  let currId = "root";
  const path = ["root"];

  steps.push({
    type: "trie",
    word,
    charIdx: -1,
    current: "root",
    path: [...path],
    result: null,
    activeLine: 1,
    message: `Start at root. Searching for "${word}" in Trie {car, cat, dog}.`,
  });

  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const curr = TRIE_MAP[currId];
    if (!curr.next[ch]) {
      steps.push({
        type: "trie",
        word,
        charIdx: i,
        current: currId,
        path: [...path],
        result: "not_found",
        activeLine: 3,
        message: `At node '${curr.ch}': no child edge for '${ch}' → return false.`,
      });
      return steps;
    }

    currId = curr.next[ch];
    path.push(currId);
    steps.push({
      type: "trie",
      word,
      charIdx: i,
      current: currId,
      path: [...path],
      result: null,
      activeLine: 4,
      message: `Matched '${ch}' → advance to node '${TRIE_MAP[currId].ch}'.`,
    });
  }

  const endNode = TRIE_MAP[currId];
  steps.push({
    type: "trie",
    word,
    charIdx: word.length - 1,
    current: currId,
    path: [...path],
    result: endNode.isEnd ? "found" : "prefix_only",
    activeLine: 6,
    message: endNode.isEnd
      ? `End of "${word}" and isEnd == true → return true!`
      : `End of "${word}" but isEnd == false → prefix exists, full word is false!`,
  });
  return steps;
}

const DIJKSTRA_NODES = [
  { id: 0, x: 72, y: 125 },
  { id: 1, x: 200, y: 48 },
  { id: 2, x: 200, y: 202 },
  { id: 3, x: 340, y: 48 },
  { id: 4, x: 412, y: 148 },
];

const DIJKSTRA_EDGES = [
  { u: 0, v: 1, w: 4 },
  { u: 0, v: 2, w: 1 },
  { u: 2, v: 1, w: 2 },
  { u: 2, v: 3, w: 5 },
  { u: 1, v: 3, w: 1 },
  { u: 1, v: 4, w: 7 },
  { u: 3, v: 4, w: 2 },
];

function generateDijkstraSteps() {
  const adj = Array.from({ length: 5 }, () => []);
  DIJKSTRA_EDGES.forEach(({ u, v, w }) => {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  });

  const dist = [0, Infinity, Infinity, Infinity, Infinity];
  const settled = [];
  const pq = [[0, 0]];
  const steps = [];

  const fmtPq = () => pq.map(([d, n]) => `(${d}, n${n})`);

  steps.push({
    type: "dijkstra",
    dist: [...dist],
    settled: [...settled],
    current: null,
    activeEdge: null,
    pq: fmtPq(),
    activeLine: 0,
    message: "Initialize dist[0] = 0, others = ∞. Push (0, node 0) into Min-Heap.",
  });

  while (pq.length > 0) {
    pq.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const [d, u] = pq.shift();

    if (d > dist[u]) {
      steps.push({
        type: "dijkstra",
        dist: [...dist],
        settled: [...settled],
        current: u,
        activeEdge: null,
        pq: fmtPq(),
        activeLine: 3,
        message: `Popped stale (${d}, n${u}) since d=${d} > dist[${u}]=${dist[u]}. Skip!`,
      });
      continue;
    }

    if (!settled.includes(u)) settled.push(u);
    steps.push({
      type: "dijkstra",
      dist: [...dist],
      settled: [...settled],
      current: u,
      activeEdge: null,
      pq: fmtPq(),
      activeLine: 2,
      message: `Pop (${d}, n${u}) from Min-Heap — node ${u} settled at distance ${d}.`,
    });

    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        const old = dist[v] === Infinity ? "∞" : dist[v];
        dist[v] = dist[u] + w;
        pq.push([dist[v], v]);
        pq.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        steps.push({
          type: "dijkstra",
          dist: [...dist],
          settled: [...settled],
          current: u,
          activeEdge: [u, v],
          pq: fmtPq(),
          activeLine: 6,
          message: `Relax ${u} → ${v} (w=${w}): ${dist[u]} + ${w} < ${old} → dist[${v}] = ${dist[v]}.`,
        });
      }
    }
  }

  steps.push({
    type: "dijkstra",
    dist: [...dist],
    settled: [...settled],
    current: null,
    activeEdge: null,
    pq: [],
    activeLine: 10,
    message: `Dijkstra complete! Final shortest distances from 0: [${dist.join(", ")}].`,
  });
  return steps;
}

function generateTwoHeapsSteps() {
  const stream = [5, 15, 1, 3, 8, 7];
  const small = []; // Max-Heap (kept sorted desc for display)
  const large = []; // Min-Heap (kept sorted asc for display)
  const steps = [];

  const getMedian = () => {
    if (small.length === 0) return "—";
    if (small.length > large.length) return small[0];
    return ((small[0] + large[0]) / 2).toFixed(1).replace(/\.0$/, "");
  };

  steps.push({
    type: "twoHeaps",
    stream,
    streamIdx: -1,
    small: [],
    large: [],
    median: "—",
    activeLine: 0,
    message: "Stream ready: [5, 15, 1, 3, 8, 7]. Both heaps are empty.",
  });

  stream.forEach((num, idx) => {
    small.push(num);
    small.sort((a, b) => b - a);
    steps.push({
      type: "twoHeaps",
      stream,
      streamIdx: idx,
      small: [...small],
      large: [...large],
      median: getMedian(),
      activeLine: 1,
      message: `addNum(${num}): Push ${num} into small (Max-Heap).`,
    });

    const movedToLarge = small.shift();
    large.push(movedToLarge);
    large.sort((a, b) => a - b);
    steps.push({
      type: "twoHeaps",
      stream,
      streamIdx: idx,
      small: [...small],
      large: [...large],
      median: getMedian(),
      activeLine: 2,
      message: `Move small.pop() (${movedToLarge}) → large (Min-Heap) so small ≤ large.`,
    });

    if (large.length > small.length) {
      const movedBack = large.shift();
      small.push(movedBack);
      small.sort((a, b) => b - a);
      steps.push({
        type: "twoHeaps",
        stream,
        streamIdx: idx,
        small: [...small],
        large: [...large],
        median: getMedian(),
        activeLine: 4,
        message: `large.size > small.size → rebalance ${movedBack} back to small. Median = ${getMedian()}.`,
      });
    } else {
      steps.push({
        type: "twoHeaps",
        stream,
        streamIdx: idx,
        small: [...small],
        large: [...large],
        median: getMedian(),
        activeLine: 8,
        message: `Sizes balanced (${small.length} vs ${large.length}). Median = ${getMedian()}.`,
      });
    }
  });

  return steps;
}

function generateAvlSteps(avlCase) {
  if (avlCase === "LL") {
    return [
      {
        type: "avl",
        nodes: [
          { val: 30, x: 240, y: 48, bf: "+1", status: "ok" },
          { val: 20, x: 150, y: 126, bf: "0", status: "ok" },
        ],
        edges: [[0, 1]],
        rotation: "None yet",
        activeLine: 0,
        message: "Initial balanced tree: 30 (BF=+1), 20 (BF=0). Next: insert 10.",
      },
      {
        type: "avl",
        nodes: [
          { val: 30, x: 240, y: 48, bf: "+2", status: "bad" },
          { val: 20, x: 150, y: 126, bf: "+1", status: "ok" },
          { val: 10, x: 80, y: 204, bf: "0", status: "new" },
        ],
        edges: [[0, 1], [1, 2]],
        rotation: "LL Detected (BF=+2)",
        activeLine: 3,
        message: "Inserted 10 → 30 has BF = +2 (Left-Left imbalance). Trigger rightRotate(30).",
      },
      {
        type: "avl",
        nodes: [
          { val: 20, x: 240, y: 60, bf: "0", status: "balanced" },
          { val: 10, x: 145, y: 155, bf: "0", status: "balanced" },
          { val: 30, x: 335, y: 155, bf: "0", status: "balanced" },
        ],
        edges: [[0, 1], [0, 2]],
        rotation: "rightRotate(30) Complete",
        activeLine: 4,
        message: "Right rotation complete! 20 is the new root; all Balance Factors are 0.",
      },
    ];
  }

  if (avlCase === "RR") {
    return [
      {
        type: "avl",
        nodes: [
          { val: 10, x: 240, y: 48, bf: "-1", status: "ok" },
          { val: 20, x: 330, y: 126, bf: "0", status: "ok" },
        ],
        edges: [[0, 1]],
        rotation: "None yet",
        activeLine: 0,
        message: "Initial balanced tree: 10 (BF=-1), 20 (BF=0). Next: insert 30.",
      },
      {
        type: "avl",
        nodes: [
          { val: 10, x: 240, y: 48, bf: "-2", status: "bad" },
          { val: 20, x: 330, y: 126, bf: "-1", status: "ok" },
          { val: 30, x: 400, y: 204, bf: "0", status: "new" },
        ],
        edges: [[0, 1], [1, 2]],
        rotation: "RR Detected (BF=-2)",
        activeLine: 5,
        message: "Inserted 30 → 10 has BF = -2 (Right-Right imbalance). Trigger leftRotate(10).",
      },
      {
        type: "avl",
        nodes: [
          { val: 20, x: 240, y: 60, bf: "0", status: "balanced" },
          { val: 10, x: 145, y: 155, bf: "0", status: "balanced" },
          { val: 30, x: 335, y: 155, bf: "0", status: "balanced" },
        ],
        edges: [[0, 1], [0, 2]],
        rotation: "leftRotate(10) Complete",
        activeLine: 6,
        message: "Left rotation complete! 20 is the new root; all Balance Factors are 0.",
      },
    ];
  }

  if (avlCase === "LR") {
    return [
      {
        type: "avl",
        nodes: [
          { val: 30, x: 240, y: 48, bf: "+1", status: "ok" },
          { val: 10, x: 150, y: 126, bf: "0", status: "ok" },
        ],
        edges: [[0, 1]],
        rotation: "None yet",
        activeLine: 0,
        message: "Initial balanced tree: 30 (BF=+1), 10 (BF=0). Next: insert 20.",
      },
      {
        type: "avl",
        nodes: [
          { val: 30, x: 240, y: 48, bf: "+2", status: "bad" },
          { val: 10, x: 150, y: 126, bf: "-1", status: "ok" },
          { val: 20, x: 215, y: 204, bf: "0", status: "new" },
        ],
        edges: [[0, 1], [1, 2]],
        rotation: "LR Detected (BF=+2)",
        activeLine: 7,
        message: "Inserted 20 → 30 has BF = +2, and 20 > 10 (Left-Right zig-zag).",
      },
      {
        type: "avl",
        nodes: [
          { val: 30, x: 240, y: 48, bf: "+2", status: "bad" },
          { val: 20, x: 150, y: 126, bf: "+1", status: "ok" },
          { val: 10, x: 80, y: 204, bf: "0", status: "ok" },
        ],
        edges: [[0, 1], [1, 2]],
        rotation: "Step 1: leftRotate(10) → LL",
        activeLine: 8,
        message: "Step 1: leftRotate(10) straightens the zig-zag into a standard LL case.",
      },
      {
        type: "avl",
        nodes: [
          { val: 20, x: 240, y: 60, bf: "0", status: "balanced" },
          { val: 10, x: 145, y: 155, bf: "0", status: "balanced" },
          { val: 30, x: 335, y: 155, bf: "0", status: "balanced" },
        ],
        edges: [[0, 1], [0, 2]],
        rotation: "Step 2: rightRotate(30) Complete",
        activeLine: 9,
        message: "Step 2: rightRotate(30) balances the tree! 20 is the new root.",
      },
    ];
  }

  return [
    {
      type: "avl",
      nodes: [
        { val: 10, x: 240, y: 48, bf: "-1", status: "ok" },
        { val: 30, x: 330, y: 126, bf: "0", status: "ok" },
      ],
      edges: [[0, 1]],
      rotation: "None yet",
      activeLine: 0,
      message: "Initial balanced tree: 10 (BF=-1), 30 (BF=0). Next: insert 20.",
    },
    {
      type: "avl",
      nodes: [
        { val: 10, x: 240, y: 48, bf: "-2", status: "bad" },
        { val: 30, x: 330, y: 126, bf: "+1", status: "ok" },
        { val: 20, x: 265, y: 204, bf: "0", status: "new" },
      ],
      edges: [[0, 1], [1, 2]],
      rotation: "RL Detected (BF=-2)",
      activeLine: 11,
      message: "Inserted 20 → 10 has BF = -2, and 20 < 30 (Right-Left zig-zag).",
    },
    {
      type: "avl",
      nodes: [
        { val: 10, x: 240, y: 48, bf: "-2", status: "bad" },
        { val: 20, x: 330, y: 126, bf: "-1", status: "ok" },
        { val: 30, x: 400, y: 204, bf: "0", status: "ok" },
      ],
      edges: [[0, 1], [1, 2]],
      rotation: "Step 1: rightRotate(30) → RR",
      activeLine: 12,
      message: "Step 1: rightRotate(30) straightens the zig-zag into a standard RR case.",
    },
    {
      type: "avl",
      nodes: [
        { val: 20, x: 240, y: 60, bf: "0", status: "balanced" },
        { val: 10, x: 145, y: 155, bf: "0", status: "balanced" },
        { val: 30, x: 335, y: 155, bf: "0", status: "balanced" },
      ],
      edges: [[0, 1], [0, 2]],
      rotation: "Step 2: leftRotate(10) Complete",
      activeLine: 13,
      message: "Step 2: leftRotate(10) balances the tree! 20 is the new root.",
    },
  ];
}

const MAX_SUM_NODES = [
  { id: "n1", val: 1, x: 240, y: 42, left: "n2", right: "n3" },
  { id: "n2", val: 4, x: 130, y: 122, left: "n4", right: "n5" },
  { id: "n3", val: 3, x: 350, y: 122, left: "n6", right: "n7" },
  { id: "n4", val: 2, x: 75, y: 204, left: null, right: null },
  { id: "n5", val: 5, x: 185, y: 204, left: null, right: null },
  { id: "n6", val: 2, x: 295, y: 204, left: null, right: null },
  { id: "n7", val: 8, x: 405, y: 204, left: null, right: null },
];
const MAX_SUM_MAP = Object.fromEntries(MAX_SUM_NODES.map((n) => [n.id, n]));
const MAX_SUM_EDGES = MAX_SUM_NODES.flatMap((n) => {
  const e = [];
  if (n.left) e.push({ from: n.id, to: n.left });
  if (n.right) e.push({ from: n.id, to: n.right });
  return e;
});

function generateMaxSumBstSteps() {
  const steps = [];
  const tuples = {};
  let maxSum = 0;

  steps.push({
    type: "maxSumBst",
    current: null,
    tuples: {},
    maxSum: 0,
    activeLine: 0,
    message: "Start post-order DFS (Left → Right → Root) with global maxSum = 0.",
  });

  function dfs(id) {
    if (!id) return { ok: true, min: Infinity, max: -Infinity, sum: 0 };
    const node = MAX_SUM_MAP[id];

    steps.push({
      type: "maxSumBst",
      current: id,
      tuples: { ...tuples },
      maxSum,
      activeLine: 2,
      message: `Visit node ${node.val} → recurse left & right subtrees first.`,
    });

    const L = dfs(node.left);
    const R = dfs(node.right);

    const isValid = L.ok && R.ok && node.val > L.max && node.val < R.min;
    if (isValid) {
      const sum = L.sum + R.sum + node.val;
      maxSum = Math.max(maxSum, sum);
      const res = {
        ok: true,
        min: Math.min(node.val, L.min),
        max: Math.max(node.val, R.max),
        sum,
      };
      tuples[id] = res;
      steps.push({
        type: "maxSumBst",
        current: id,
        tuples: { ...tuples },
        maxSum,
        activeLine: 6,
        message: `Node ${node.val} is valid BST! sum = ${sum}, maxSum = ${maxSum}.`,
      });
      return res;
    } else {
      const res = { ok: false, min: 0, max: 0, sum: 0 };
      tuples[id] = res;
      steps.push({
        type: "maxSumBst",
        current: id,
        tuples: { ...tuples },
        maxSum,
        activeLine: 9,
        message: `Node ${node.val} fails BST check (${node.val} ≤ left.max ${L.max}). Return invalid.`,
      });
      return res;
    }
  }

  dfs("n1");
  steps.push({
    type: "maxSumBst",
    current: null,
    tuples: { ...tuples },
    maxSum,
    activeLine: 10,
    message: `Post-order complete! Maximum Sum BST = ${maxSum}.`,
  });
  return steps;
}

function generateBfsSteps() {
  const steps = [];
  const queue = [10];
  const visited = [];

  steps.push({
    type: "tree",
    current: null,
    frontier: [...queue],
    visited: [...visited],
    frontierLabel: "Queue (front → back)",
    activeLine: 1,
    message: "Initialize queue with root node 10.",
  });

  while (queue.length > 0) {
    const currId = queue.shift();
    const node = NODE_MAP[currId];
    steps.push({
      type: "tree",
      current: currId,
      frontier: [...queue],
      visited: [...visited],
      frontierLabel: "Queue (front → back)",
      activeLine: 3,
      message: `Dequeue ${node.val} from the front of the queue.`,
    });

    visited.push(node.val);
    steps.push({
      type: "tree",
      current: currId,
      frontier: [...queue],
      visited: [...visited],
      frontierLabel: "Queue (front → back)",
      activeLine: 4,
      message: `Visit ${node.val} and append to traversal output.`,
    });

    if (node.left !== null) {
      queue.push(node.left);
      steps.push({
        type: "tree",
        current: currId,
        frontier: [...queue],
        visited: [...visited],
        frontierLabel: "Queue (front → back)",
        activeLine: 5,
        message: `Enqueue left child ${node.left}.`,
      });
    }
    if (node.right !== null) {
      queue.push(node.right);
      steps.push({
        type: "tree",
        current: currId,
        frontier: [...queue],
        visited: [...visited],
        frontierLabel: "Queue (front → back)",
        activeLine: 6,
        message: `Enqueue right child ${node.right}.`,
      });
    }
  }

  steps.push({
    type: "tree",
    current: null,
    frontier: [],
    visited: [...visited],
    frontierLabel: "Queue (front → back)",
    activeLine: 8,
    message: `Queue is empty. BFS complete: [${visited.join(", ")}].`,
  });
  return steps;
}

function generateDfsSteps() {
  const steps = [];
  const stack = [10];
  const visited = [];

  steps.push({
    type: "tree",
    current: null,
    frontier: [...stack],
    visited: [...visited],
    frontierLabel: "Stack (bottom → top)",
    activeLine: 1,
    message: "Push root node 10 onto the explicit stack.",
  });

  while (stack.length > 0) {
    const currId = stack.pop();
    const node = NODE_MAP[currId];
    steps.push({
      type: "tree",
      current: currId,
      frontier: [...stack],
      visited: [...visited],
      frontierLabel: "Stack (bottom → top)",
      activeLine: 3,
      message: `Pop ${node.val} from the top of the stack.`,
    });

    visited.push(node.val);
    steps.push({
      type: "tree",
      current: currId,
      frontier: [...stack],
      visited: [...visited],
      frontierLabel: "Stack (bottom → top)",
      activeLine: 4,
      message: `Visit ${node.val} (Root before children).`,
    });

    if (node.right !== null) {
      stack.push(node.right);
      steps.push({
        type: "tree",
        current: currId,
        frontier: [...stack],
        visited: [...visited],
        frontierLabel: "Stack (bottom → top)",
        activeLine: 5,
        message: `Push right child ${node.right} first so left is popped next.`,
      });
    }
    if (node.left !== null) {
      stack.push(node.left);
      steps.push({
        type: "tree",
        current: currId,
        frontier: [...stack],
        visited: [...visited],
        frontierLabel: "Stack (bottom → top)",
        activeLine: 6,
        message: `Push left child ${node.left} on top of the stack.`,
      });
    }
  }

  steps.push({
    type: "tree",
    current: null,
    frontier: [],
    visited: [...visited],
    frontierLabel: "Stack (bottom → top)",
    activeLine: 8,
    message: `Stack is empty. Preorder DFS complete: [${visited.join(", ")}].`,
  });
  return steps;
}

function generateBstSteps(target) {
  const steps = [];
  let currId = 10;
  const path = [];

  steps.push({
    type: "bst",
    current: 10,
    path: [10],
    found: null,
    notFound: false,
    activeLine: 1,
    message: `Start searching for target ${target} at root (10).`,
  });

  while (currId !== null) {
    const node = NODE_MAP[currId];
    path.push(currId);

    if (target === node.val) {
      steps.push({
        type: "bst",
        current: currId,
        path: [...path],
        found: currId,
        notFound: false,
        activeLine: 3,
        message: `Found! ${target} === ${node.val}.`,
      });
      return steps;
    }

    if (target < node.val) {
      steps.push({
        type: "bst",
        current: currId,
        path: [...path],
        found: null,
        notFound: false,
        activeLine: 4,
        message: `${target} < ${node.val} → discard right subtree, move left.`,
      });
      currId = node.left;
    } else {
      steps.push({
        type: "bst",
        current: currId,
        path: [...path],
        found: null,
        notFound: false,
        activeLine: 5,
        message: `${target} > ${node.val} → discard left subtree, move right.`,
      });
      currId = node.right;
    }
  }

  steps.push({
    type: "bst",
    current: null,
    path: [...path],
    found: null,
    notFound: true,
    activeLine: 7,
    message: `Reached null pointer. ${target} is not in the BST.`,
  });
  return steps;
}

function generateHeapSteps(val) {
  const heap = [4, 8, 12, 15, 20, 18];
  const steps = [];

  steps.push({
    type: "heap",
    heap: [...heap],
    highlight: [],
    compare: [],
    swapped: [],
    activeLine: 0,
    message: `Initial Min-Heap with 6 elements. Ready to insert ${val}.`,
  });

  heap.push(val);
  let i = heap.length - 1;
  steps.push({
    type: "heap",
    heap: [...heap],
    highlight: [i],
    compare: [],
    swapped: [],
    activeLine: 1,
    message: `Append ${val} at index ${i} (next complete-tree leaf).`,
  });

  while (i > 0) {
    const p = (i - 1) >> 1;
    steps.push({
      type: "heap",
      heap: [...heap],
      highlight: [],
      compare: [i, p],
      swapped: [],
      activeLine: 4,
      message: `Compare child[${i}]=${heap[i]} with parent[${p}]=${heap[p]}.`,
    });

    if (heap[i] < heap[p]) {
      [heap[i], heap[p]] = [heap[p], heap[i]];
      steps.push({
        type: "heap",
        heap: [...heap],
        highlight: [],
        compare: [],
        swapped: [i, p],
        activeLine: 5,
        message: `${heap[p]} < ${heap[i]} → Swap index ${i} and ${p} (sift up).`,
      });
      i = p;
    } else {
      steps.push({
        type: "heap",
        heap: [...heap],
        highlight: [i],
        compare: [],
        swapped: [],
        activeLine: 6,
        message: `${heap[i]} >= ${heap[p]} → Min-Heap property satisfied!`,
      });
      return steps;
    }
  }

  steps.push({
    type: "heap",
    heap: [...heap],
    highlight: [0],
    compare: [],
    swapped: [],
    activeLine: 8,
    message: `Reached root (index 0). Min-Heap property restored!`,
  });
  return steps;
}

function heapNodePos(index) {
  const level = Math.floor(Math.log2(index + 1));
  const levelStart = Math.pow(2, level) - 1;
  const posInLevel = index - levelStart;
  const countInLevel = Math.pow(2, level);
  const width = 440;
  const x = 20 + ((posInLevel + 0.5) / countInLevel) * width;
  const y = 42 + level * 80;
  return { x, y };
}

export function AlgorithmLab() {
  const [algoId, setAlgoId] = useState("bfs");
  const [bstTarget, setBstTarget] = useState(7);
  const [heapVal, setHeapVal] = useState(3);
  const [avlCase, setAvlCase] = useState("LR");
  const [trieWord, setTrieWord] = useState("car");
  const [jumpCase, setJumpCase] = useState("reachable");
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(850);

  const meta = ALGO_META[algoId];

  const steps = useMemo(() => {
    if (algoId === "bfs") return generateBfsSteps();
    if (algoId === "dfs") return generateDfsSteps();
    if (algoId === "bst") return generateBstSteps(bstTarget);
    if (algoId === "maxSumBst") return generateMaxSumBstSteps();
    if (algoId === "avl") return generateAvlSteps(avlCase);
    if (algoId === "twoHeaps") return generateTwoHeapsSteps();
    if (algoId === "dijkstra") return generateDijkstraSteps();
    if (algoId === "trie") return generateTrieSteps(trieWord);
    if (algoId === "monoStack") return generateMonoStackSteps();
    if (algoId === "knapsack") return generateKnapsackSteps();
    if (algoId === "jumpGame") return generateJumpSteps(jumpCase);
    return generateHeapSteps(heapVal);
  }, [algoId, bstTarget, heapVal, avlCase, trieWord, jumpCase]);

  const currentStep = steps[Math.min(stepIdx, steps.length - 1)];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [algoId, bstTarget, heapVal, avlCase, trieWord, jumpCase]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
    }, speed);
    return () => clearTimeout(timer);
  }, [playing, stepIdx, steps.length, speed]);

  // Keyboard shortcuts inside Algorithm Lab: Space (play/pause), Left/Right arrows (step)
  useEffect(() => {
    function onKey(e) {
      if (document.activeElement?.tagName === "INPUT") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setPlaying(false);
        setStepIdx((p) => Math.min(steps.length - 1, p + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setPlaying(false);
        setStepIdx((p) => Math.max(0, p - 1));
      } else if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => {
          if (!p && stepIdx >= steps.length - 1) setStepIdx(0);
          return !p;
        });
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [steps.length, stepIdx]);

  return (
    <div className="ds-lab fade-in">
      <div className="ds-lab-header">
        <div>
          <div className="ds-kicker" style={{ color: meta.color }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: meta.color }} />
            Interactive Step-by-Step Viewer
          </div>
          <h1 className="ds-title" style={{ marginBottom: 6 }}>
            Algorithm Lab
          </h1>
          <p className="ds-summary">
            Step through tree traversals, BST search, and heap operations with synchronized data structures and live code tracing.
          </p>
        </div>

        <div className="ds-lab-pills">
          {Object.values(ALGO_META).map((item) => {
            const active = item.id === algoId;
            return (
              <button
                key={item.id}
                className={`ds-lab-pill${active ? " active" : ""}`}
                onClick={() => setAlgoId(item.id)}
                style={active ? { borderColor: item.color, color: tokens.text, background: `${item.color}18` } : undefined}
              >
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: item.color }} />
                <span>{item.label}</span>
                <span className="ds-lab-pill-badge">{item.badge}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="ds-lab-toolbar">
        <div className="ds-lab-controls">
          <button
            className="ds-ctrl-btn"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            title="Reset"
            disabled={stepIdx === 0}
          >
            ⏮ Reset
          </button>
          <button
            className="ds-ctrl-btn"
            onClick={() => {
              setPlaying(false);
              setStepIdx((p) => Math.max(0, p - 1));
            }}
            title="Step Back (←)"
            disabled={stepIdx === 0}
          >
            ◀ Prev
          </button>
          <button
            className="ds-ctrl-btn primary"
            style={{ background: meta.color, color: "#09090b" }}
            onClick={() => {
              if (!playing && stepIdx >= steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
            title="Play / Pause (Space)"
          >
            {playing ? "⏸ Pause" : stepIdx >= steps.length - 1 ? "↻ Replay" : "▶ Play"}
          </button>
          <button
            className="ds-ctrl-btn"
            onClick={() => {
              setPlaying(false);
              setStepIdx((p) => Math.min(steps.length - 1, p + 1));
            }}
            title="Step Forward (→)"
            disabled={stepIdx >= steps.length - 1}
          >
            Next ▶
          </button>
        </div>

        <div className="ds-lab-params">
          {algoId === "bst" && (
            <label className="ds-param-group">
              <span>Target</span>
              <input
                type="number"
                className="ds-param-input"
                value={bstTarget}
                onChange={(e) => setBstTarget(Number(e.target.value) || 0)}
              />
              <div className="ds-preset-row">
                {[7, 12, 20, 9].map((v) => (
                  <button
                    key={v}
                    className={`ds-preset-btn${bstTarget === v ? " active" : ""}`}
                    onClick={() => setBstTarget(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </label>
          )}

          {algoId === "heap" && (
            <label className="ds-param-group">
              <span>Insert</span>
              <input
                type="number"
                className="ds-param-input"
                value={heapVal}
                onChange={(e) => setHeapVal(Number(e.target.value) || 0)}
              />
              <div className="ds-preset-row">
                {[3, 1, 10, 19].map((v) => (
                  <button
                    key={v}
                    className={`ds-preset-btn${heapVal === v ? " active" : ""}`}
                    onClick={() => setHeapVal(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </label>
          )}

          {algoId === "avl" && (
            <div className="ds-param-group">
              <span>Case</span>
              <div className="ds-preset-row">
                {["LL", "RR", "LR", "RL"].map((c) => (
                  <button
                    key={c}
                    className={`ds-preset-btn${avlCase === c ? " active" : ""}`}
                    onClick={() => setAvlCase(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {algoId === "jumpGame" && (
            <div className="ds-param-group">
              <span>Array</span>
              <div className="ds-preset-row">
                {[
                  { id: "reachable", label: "[2,3,1,1,4]" },
                  { id: "stuck", label: "[3,2,1,0,4]" },
                ].map((c) => (
                  <button
                    key={c.id}
                    className={`ds-preset-btn${jumpCase === c.id ? " active" : ""}`}
                    onClick={() => setJumpCase(c.id)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {algoId === "trie" && (
            <div className="ds-param-group">
              <span>Query</span>
              <div className="ds-preset-row">
                {["car", "cat", "cap", "do"].map((w) => (
                  <button
                    key={w}
                    className={`ds-preset-btn${trieWord === w ? " active" : ""}`}
                    onClick={() => setTrieWord(w)}
                  >
                    "{w}"
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="ds-speed-group">
            {[
              { label: "0.5x", ms: 1400 },
              { label: "1x", ms: 850 },
              { label: "2x", ms: 400 },
            ].map((s) => (
              <button
                key={s.label}
                className={`ds-preset-btn${speed === s.ms ? " active" : ""}`}
                onClick={() => setSpeed(s.ms)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Step Scrubber + Message */}
      <div className="ds-lab-status">
        <div className="ds-lab-message">
          <span className="ds-step-badge" style={{ color: meta.color, borderColor: `${meta.color}44`, background: `${meta.color}14` }}>
            Step {stepIdx + 1} / {steps.length}
          </span>
          <span>{currentStep.message}</span>
        </div>

        <input
          type="range"
          min={0}
          max={steps.length - 1}
          value={stepIdx}
          onChange={(e) => {
            setPlaying(false);
            setStepIdx(Number(e.target.value));
          }}
          className="ds-scrubber"
          style={{ accentColor: meta.color }}
          aria-label="Algorithm step scrubber"
        />
      </div>

      {/* Main 2-column Stage */}
      <div className="ds-lab-grid">
        {/* Left: SVG Visualization + State */}
        <div className="ds-lab-card">
          <div className="ds-lab-card-title">Visualization</div>
          <div className="ds-svg-stage">
            {currentStep.type === "jumpGame" ? (
              <svg viewBox="0 0 480 200" width="100%" style={{ maxWidth: 520, height: "auto" }}>
                {/* Max Reach Range Bar */}
                <rect
                  x={44}
                  y={140}
                  width={Math.min(currentStep.nums.length - 1, currentStep.maxReach) * 86 + 60}
                  height={8}
                  rx={4}
                  fill={currentStep.status === "fail" ? tokens.danger : tokens.accent3}
                  opacity={0.7}
                  style={{ transition: "width 0.25s ease" }}
                />

                {currentStep.nums.map((jump, idx) => {
                  const x = 44 + idx * 86;
                  const y = 62;
                  const isCurr = currentStep.i === idx;
                  const isReachable = idx <= currentStep.maxReach;
                  const isStuck = currentStep.status === "fail" && isCurr;

                  let fill = "#18181c";
                  let stroke = "#3f3f46";
                  let textColor = "#e4e4e7";
                  if (isStuck) {
                    fill = `${tokens.danger}2a`;
                    stroke = tokens.danger;
                    textColor = "#fca5a5";
                  } else if (isCurr) {
                    fill = meta.color;
                    stroke = "#fff";
                    textColor = "#09090b";
                  } else if (isReachable) {
                    fill = `${tokens.accent3}20`;
                    stroke = tokens.accent3;
                    textColor = "#6ee7b7";
                  }

                  return (
                    <g key={idx}>
                      <rect
                        x={x}
                        y={y}
                        width={60}
                        height={54}
                        rx={8}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isCurr ? 2.4 : 1.6}
                      />
                      <text
                        x={x + 30}
                        y={y + 33}
                        textAnchor="middle"
                        fill={textColor}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="16"
                        fontWeight="700"
                      >
                        {jump}
                      </text>
                      <text
                        x={x + 30}
                        y={y - 10}
                        textAnchor="middle"
                        fill={tokens.muted}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="11"
                      >
                        i={idx}
                      </text>
                    </g>
                  );
                })}
                <text
                  x={44}
                  y={172}
                  fill={currentStep.status === "fail" ? tokens.danger : tokens.accent3}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="11.5"
                  fontWeight="600"
                >
                  maxReach = {currentStep.maxReach}
                </text>
              </svg>
            ) : currentStep.type === "knapsack" ? (
              <div style={{ width: "100%", overflowX: "auto" }}>
                <table className="ds-tbl" style={{ margin: 0, fontSize: 12.5 }}>
                  <thead>
                    <tr>
                      <th>Item (wt, val)</th>
                      {[0, 1, 2, 3, 4].map((w) => (
                        <th key={w} style={{ textAlign: "center" }}>w={w}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {currentStep.dp.map((row, rIdx) => (
                      <tr key={rIdx}>
                        <td style={{ fontFamily: "JetBrains Mono", fontSize: 11.5, color: tokens.muted }}>
                          {rIdx === 0 ? "0 (none)" : `${rIdx} (${currentStep.wt[rIdx - 1]}, $${currentStep.val[rIdx - 1]})`}
                        </td>
                        {row.map((cellVal, cIdx) => {
                          const isCur = currentStep.cur && currentStep.cur[0] === rIdx && currentStep.cur[1] === cIdx;
                          const isSkip = currentStep.skipCell && currentStep.skipCell[0] === rIdx && currentStep.skipCell[1] === cIdx;
                          const isTake = currentStep.takeCell && currentStep.takeCell[0] === rIdx && currentStep.takeCell[1] === cIdx;

                          let bg = "transparent";
                          let color = tokens.textSecondary;
                          let weight = 400;
                          if (isCur) {
                            bg = `${meta.color}2e`;
                            color = "#fff";
                            weight = 700;
                          } else if (isTake) {
                            bg = `${tokens.accent3}24`;
                            color = "#6ee7b7";
                            weight = 600;
                          } else if (isSkip) {
                            bg = `${tokens.accent2}24`;
                            color = "#93c5fd";
                            weight = 600;
                          }

                          return (
                            <td
                              key={cIdx}
                              style={{
                                textAlign: "center",
                                fontFamily: "JetBrains Mono",
                                background: bg,
                                color,
                                fontWeight: weight,
                                transition: "background 0.18s ease",
                              }}
                            >
                              {cellVal}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : currentStep.type === "monoStack" ? (
              <svg viewBox="0 0 480 230" width="100%" style={{ maxWidth: 520, height: "auto" }}>
                {currentStep.nums.map((val, idx) => {
                  const barW = 48;
                  const gap = 22;
                  const x = 42 + idx * (barW + gap);
                  const h = val * 25;
                  const y = 185 - h;
                  const isCurr = currentStep.i === idx;
                  const isPopped = currentStep.poppedIdx === idx;
                  const inStack = currentStep.stack.includes(idx);

                  let fill = "#1e1e26";
                  let stroke = "#3f3f46";
                  if (isCurr) {
                    fill = `${meta.color}44`;
                    stroke = meta.color;
                  } else if (isPopped) {
                    fill = `${tokens.accent3}44`;
                    stroke = tokens.accent3;
                  } else if (inStack) {
                    fill = `${tokens.accent}28`;
                    stroke = tokens.accent;
                  }

                  return (
                    <g key={idx}>
                      <rect
                        x={x}
                        y={y}
                        width={barW}
                        height={h}
                        rx={6}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isCurr || isPopped ? 2.2 : 1.5}
                        style={{ transition: "all 0.2s ease" }}
                      />
                      <text
                        x={x + barW / 2}
                        y={y - 8}
                        textAnchor="middle"
                        fill={isCurr ? meta.color : isPopped ? tokens.accent3 : tokens.text}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="13"
                        fontWeight="600"
                      >
                        {val}
                      </text>
                      <text
                        x={x + barW / 2}
                        y={208}
                        textAnchor="middle"
                        fill={tokens.muted}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="11"
                      >
                        i={idx}
                      </text>
                    </g>
                  );
                })}
              </svg>
            ) : currentStep.type === "trie" ? (
              <svg viewBox="0 0 480 245" width="100%" style={{ maxWidth: 520, height: "auto" }}>
                {TRIE_EDGES.map(([u, v]) => {
                  const from = TRIE_MAP[u];
                  const to = TRIE_MAP[v];
                  const inPath = currentStep.path.includes(u) && currentStep.path.includes(v);
                  return (
                    <line
                      key={`trie-e-${u}-${v}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={inPath ? meta.color : "#2e2e36"}
                      strokeWidth={inPath ? 2.5 : 1.8}
                      style={{ transition: "stroke 0.2s ease" }}
                    />
                  );
                })}

                {TRIE_NODES.map((node) => {
                  const isCurrent = currentStep.current === node.id;
                  const inPath = currentStep.path.includes(node.id);
                  const isFound = isCurrent && currentStep.result === "found";
                  const isFail =
                    isCurrent && (currentStep.result === "not_found" || currentStep.result === "prefix_only");

                  let fill = "#18181c";
                  let stroke = "#3f3f46";
                  let textColor = "#e4e4e7";
                  if (isFound) {
                    fill = tokens.accent3;
                    stroke = "#6ee7b7";
                    textColor = "#09090b";
                  } else if (isFail) {
                    fill = `${tokens.danger}28`;
                    stroke = tokens.danger;
                    textColor = "#fca5a5";
                  } else if (isCurrent) {
                    fill = meta.color;
                    stroke = "#fff";
                    textColor = "#09090b";
                  } else if (inPath) {
                    fill = `${meta.color}24`;
                    stroke = meta.color;
                  }

                  return (
                    <g key={`trie-n-${node.id}`}>
                      <circle cx={node.x} cy={node.y} r={19} fill={fill} stroke={stroke} strokeWidth={isCurrent ? 2.5 : 1.8} />
                      <text
                        x={node.x}
                        y={node.y + 4}
                        textAnchor="middle"
                        fill={textColor}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="12"
                        fontWeight="600"
                      >
                        {node.ch}
                      </text>
                    </g>
                  );
                })}
              </svg>
            ) : currentStep.type === "dijkstra" ? (
              <svg viewBox="0 0 480 250" width="100%" style={{ maxWidth: 520, height: "auto" }}>
                {DIJKSTRA_EDGES.map(({ u, v, w }) => {
                  const n1 = DIJKSTRA_NODES[u];
                  const n2 = DIJKSTRA_NODES[v];
                  const isRelaxing =
                    currentStep.activeEdge &&
                    ((currentStep.activeEdge[0] === u && currentStep.activeEdge[1] === v) ||
                      (currentStep.activeEdge[0] === v && currentStep.activeEdge[1] === u));
                  const mx = (n1.x + n2.x) / 2;
                  const my = (n1.y + n2.y) / 2;
                  return (
                    <g key={`dijk-e-${u}-${v}`}>
                      <line
                        x1={n1.x}
                        y1={n1.y}
                        x2={n2.x}
                        y2={n2.y}
                        stroke={isRelaxing ? tokens.accent : "#2e2e36"}
                        strokeWidth={isRelaxing ? 3 : 2}
                        style={{ transition: "stroke 0.2s ease" }}
                      />
                      <rect x={mx - 10} y={my - 9} width={20} height={18} rx={4} fill="#0c0c0f" stroke="#27272a" />
                      <text
                        x={mx}
                        y={my + 4}
                        textAnchor="middle"
                        fill={isRelaxing ? tokens.accent : tokens.muted}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="11"
                        fontWeight="600"
                      >
                        {w}
                      </text>
                    </g>
                  );
                })}

                {DIJKSTRA_NODES.map((node) => {
                  const isCurrent = currentStep.current === node.id;
                  const isSettled = currentStep.settled.includes(node.id);
                  const d = currentStep.dist[node.id];

                  let fill = "#18181c";
                  let stroke = "#3f3f46";
                  let textColor = "#e4e4e7";
                  if (isCurrent) {
                    fill = tokens.accent;
                    stroke = "#fff";
                    textColor = "#09090b";
                  } else if (isSettled) {
                    fill = `${tokens.accent3}24`;
                    stroke = tokens.accent3;
                    textColor = "#6ee7b7";
                  }

                  return (
                    <g key={`dijk-n-${node.id}`}>
                      <circle cx={node.x} cy={node.y} r={21} fill={fill} stroke={stroke} strokeWidth={isCurrent ? 2.5 : 1.8} />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        textAnchor="middle"
                        fill={textColor}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="13.5"
                        fontWeight="600"
                      >
                        {node.id}
                      </text>
                      <text
                        x={node.x}
                        y={node.y + 34}
                        textAnchor="middle"
                        fill={d === Infinity ? tokens.muted : tokens.accent}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="10.5"
                        fontWeight="600"
                      >
                        d={d === Infinity ? "∞" : d}
                      </text>
                    </g>
                  );
                })}
              </svg>
            ) : currentStep.type === "twoHeaps" ? (
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16, padding: "8px 4px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                  <span style={{ fontFamily: "JetBrains Mono", fontSize: 11, color: tokens.muted, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    Input Stream
                  </span>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {currentStep.stream.map((v, idx) => (
                      <span
                        key={idx}
                        className="ds-cell"
                        style={
                          idx === currentStep.streamIdx
                            ? { borderColor: meta.color, background: `${meta.color}24`, color: "#fff" }
                            : idx < currentStep.streamIdx
                              ? { opacity: 0.45 }
                              : undefined
                        }
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div className="ds-state-box" style={{ background: tokens.surface }}>
                    <div className="ds-state-label" style={{ color: tokens.accent }}>
                      small (Max-Heap) · peek = {currentStep.small[0] ?? "—"}
                    </div>
                    <div className="ds-state-cells">
                      {currentStep.small.length === 0 ? (
                        <span className="ds-state-empty">Empty</span>
                      ) : (
                        currentStep.small.map((v, i) => (
                          <span
                            key={`sm-${i}`}
                            className="ds-cell"
                            style={i === 0 ? { borderColor: tokens.accent, color: tokens.accent } : undefined}
                          >
                            {v}
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="ds-state-box" style={{ background: tokens.surface }}>
                    <div className="ds-state-label" style={{ color: tokens.accent2 }}>
                      large (Min-Heap) · peek = {currentStep.large[0] ?? "—"}
                    </div>
                    <div className="ds-state-cells">
                      {currentStep.large.length === 0 ? (
                        <span className="ds-state-empty">Empty</span>
                      ) : (
                        currentStep.large.map((v, i) => (
                          <span
                            key={`lg-${i}`}
                            className="ds-cell"
                            style={i === 0 ? { borderColor: tokens.accent2, color: tokens.accent2 } : undefined}
                          >
                            {v}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : currentStep.type === "avl" ? (
              <svg viewBox="0 0 480 250" width="100%" style={{ maxWidth: 520, height: "auto" }}>
                {currentStep.edges.map(([i, j]) => {
                  const from = currentStep.nodes[i];
                  const to = currentStep.nodes[j];
                  return (
                    <line
                      key={`avl-edge-${i}-${j}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke="#3f3f46"
                      strokeWidth={2}
                    />
                  );
                })}

                {currentStep.nodes.map((node, idx) => {
                  let fill = "#18181c";
                  let stroke = "#3f3f46";
                  let textColor = "#e4e4e7";
                  if (node.status === "bad") {
                    fill = `${tokens.danger}26`;
                    stroke = tokens.danger;
                    textColor = "#fca5a5";
                  } else if (node.status === "new") {
                    fill = tokens.accent;
                    stroke = "#fde68a";
                    textColor = "#09090b";
                  } else if (node.status === "balanced") {
                    fill = `${tokens.accent3}24`;
                    stroke = tokens.accent3;
                    textColor = "#6ee7b7";
                  }

                  return (
                    <g key={`avl-node-${idx}-${node.val}`}>
                      <circle cx={node.x} cy={node.y} r={21} fill={fill} stroke={stroke} strokeWidth={2} />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        textAnchor="middle"
                        fill={textColor}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="13.5"
                        fontWeight="600"
                      >
                        {node.val}
                      </text>
                      <text
                        x={node.x}
                        y={node.y + 34}
                        textAnchor="middle"
                        fill={node.status === "bad" ? tokens.danger : tokens.muted}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="10.5"
                        fontWeight="600"
                      >
                        BF={node.bf}
                      </text>
                    </g>
                  );
                })}
              </svg>
            ) : currentStep.type === "maxSumBst" ? (
              <svg viewBox="0 0 480 250" width="100%" style={{ maxWidth: 520, height: "auto" }}>
                {MAX_SUM_EDGES.map((edge) => {
                  const from = MAX_SUM_MAP[edge.from];
                  const to = MAX_SUM_MAP[edge.to];
                  const t = currentStep.tuples[edge.from];
                  const edgeColor = t ? (t.ok ? tokens.accent3 : tokens.danger) : "#2e2e36";
                  return (
                    <line
                      key={`${edge.from}-${edge.to}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={edgeColor}
                      strokeWidth={t ? 2.2 : 1.8}
                      style={{ transition: "stroke 0.25s ease" }}
                    />
                  );
                })}

                {MAX_SUM_NODES.map((node) => {
                  const isCurrent = currentStep.current === node.id;
                  const t = currentStep.tuples[node.id];

                  let fill = "#18181c";
                  let stroke = "#3f3f46";
                  let textColor = "#e4e4e7";

                  if (isCurrent) {
                    fill = meta.color;
                    stroke = "#fff";
                    textColor = "#09090b";
                  } else if (t) {
                    if (t.ok) {
                      fill = `${tokens.accent3}24`;
                      stroke = tokens.accent3;
                      textColor = "#6ee7b7";
                    } else {
                      fill = `${tokens.danger}24`;
                      stroke = tokens.danger;
                      textColor = "#fca5a5";
                    }
                  }

                  return (
                    <g key={node.id}>
                      <circle cx={node.x} cy={node.y} r={20} fill={fill} stroke={stroke} strokeWidth={isCurrent ? 2.5 : 1.8} />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        textAnchor="middle"
                        fill={textColor}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="13.5"
                        fontWeight="600"
                      >
                        {node.val}
                      </text>
                      {t && (
                        <text
                          x={node.x}
                          y={node.y + 33}
                          textAnchor="middle"
                          fill={t.ok ? tokens.accent3 : tokens.danger}
                          fontFamily="JetBrains Mono, monospace"
                          fontSize="10"
                        >
                          {t.ok ? `sum=${t.sum}` : "invalid"}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            ) : currentStep.type !== "heap" ? (
              <svg viewBox="0 0 480 250" width="100%" style={{ maxWidth: 520, height: "auto" }}>
                {TREE_EDGES.map((edge) => {
                  const from = NODE_MAP[edge.from];
                  const to = NODE_MAP[edge.to];
                  const inPath =
                    currentStep.type === "bst" &&
                    currentStep.path.includes(edge.from) &&
                    currentStep.path.includes(edge.to);
                  return (
                    <line
                      key={`${edge.from}-${edge.to}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={inPath ? meta.color : "#2e2e36"}
                      strokeWidth={inPath ? 2.5 : 1.8}
                      style={{ transition: "stroke 0.25s ease, stroke-width 0.25s ease" }}
                    />
                  );
                })}

                {TREE_NODES.map((node) => {
                  const isCurrent = currentStep.current === node.id;
                  const isFound = currentStep.type === "bst" && currentStep.found === node.id;
                  const isVisited =
                    currentStep.type === "tree" && currentStep.visited.includes(node.val);
                  const isFrontier =
                    currentStep.type === "tree" && currentStep.frontier.includes(node.id);
                  const inBstPath =
                    currentStep.type === "bst" && currentStep.path.includes(node.id);

                  let fill = "#18181c";
                  let stroke = "#3f3f46";
                  let textColor = "#e4e4e7";

                  if (isFound) {
                    fill = tokens.accent3;
                    stroke = "#6ee7b7";
                    textColor = "#09090b";
                  } else if (isCurrent) {
                    fill = meta.color;
                    stroke = "#fff";
                    textColor = "#09090b";
                  } else if (isVisited) {
                    fill = `${tokens.accent3}28`;
                    stroke = tokens.accent3;
                    textColor = "#6ee7b7";
                  } else if (isFrontier) {
                    fill = `${meta.color}26`;
                    stroke = meta.color;
                    textColor = "#fff";
                  } else if (inBstPath) {
                    fill = `${meta.color}20`;
                    stroke = meta.color;
                  }

                  return (
                    <g key={node.id} style={{ transition: "all 0.25s ease" }}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={21}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isCurrent || isFound ? 2.5 : 1.8}
                      />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        textAnchor="middle"
                        fill={textColor}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="13.5"
                        fontWeight="600"
                      >
                        {node.val}
                      </text>
                    </g>
                  );
                })}
              </svg>
            ) : (
              <svg viewBox="0 0 480 250" width="100%" style={{ maxWidth: 520, height: "auto" }}>
                {currentStep.heap.map((_, idx) => {
                  if (idx === 0) return null;
                  const p = (idx - 1) >> 1;
                  const from = heapNodePos(p);
                  const to = heapNodePos(idx);
                  const isActiveEdge =
                    (currentStep.compare.includes(idx) && currentStep.compare.includes(p)) ||
                    (currentStep.swapped.includes(idx) && currentStep.swapped.includes(p));
                  return (
                    <line
                      key={`heap-edge-${idx}`}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={isActiveEdge ? tokens.accent : "#2e2e36"}
                      strokeWidth={isActiveEdge ? 2.6 : 1.8}
                    />
                  );
                })}

                {currentStep.heap.map((val, idx) => {
                  const { x, y } = heapNodePos(idx);
                  const isSwapped = currentStep.swapped.includes(idx);
                  const isCompare = currentStep.compare.includes(idx);
                  const isHighlight = currentStep.highlight.includes(idx);

                  let fill = "#18181c";
                  let stroke = "#3f3f46";
                  let textColor = "#e4e4e7";

                  if (isSwapped) {
                    fill = tokens.accent3;
                    stroke = "#6ee7b7";
                    textColor = "#09090b";
                  } else if (isCompare || isHighlight) {
                    fill = tokens.accent;
                    stroke = "#fde68a";
                    textColor = "#09090b";
                  }

                  return (
                    <g key={`heap-node-${idx}`}>
                      <circle cx={x} cy={y} r={20} fill={fill} stroke={stroke} strokeWidth={2} />
                      <text
                        x={x}
                        y={y + 5}
                        textAnchor="middle"
                        fill={textColor}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="13.5"
                        fontWeight="600"
                      >
                        {val}
                      </text>
                      <text
                        x={x}
                        y={y + 33}
                        textAnchor="middle"
                        fill={tokens.muted}
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="10"
                      >
                        [{idx}]
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>

          {/* Live State Panels */}
          <div className="ds-lab-states">
            {currentStep.type === "tree" && (
              <>
                <div className="ds-state-box">
                  <div className="ds-state-label">{currentStep.frontierLabel}</div>
                  <div className="ds-state-cells">
                    {currentStep.frontier.length === 0 ? (
                      <span className="ds-state-empty">Empty</span>
                    ) : (
                      currentStep.frontier.map((id, i) => (
                        <span key={`${id}-${i}`} className="ds-cell" style={{ borderColor: `${meta.color}55`, color: tokens.text }}>
                          {id}
                        </span>
                      ))
                    )}
                  </div>
                </div>
                <div className="ds-state-box">
                  <div className="ds-state-label">Visited Output</div>
                  <div className="ds-state-cells">
                    {currentStep.visited.length === 0 ? (
                      <span className="ds-state-empty">Empty</span>
                    ) : (
                      currentStep.visited.map((v, i) => (
                        <span key={`${v}-${i}`} className="ds-cell visited">
                          {v}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              </>
            )}

            {currentStep.type === "bst" && (
              <div className="ds-state-box" style={{ gridColumn: "1 / -1" }}>
                <div className="ds-state-label">Comparison Path</div>
                <div className="ds-state-cells">
                  {currentStep.path.map((v, i) => (
                    <React.Fragment key={`${v}-${i}`}>
                      <span
                        className={`ds-cell${currentStep.found === v ? " visited" : ""}`}
                        style={currentStep.found === v ? undefined : { borderColor: `${meta.color}55` }}
                      >
                        {v}
                      </span>
                      {i < currentStep.path.length - 1 && <span style={{ color: tokens.muted }}>→</span>}
                    </React.Fragment>
                  ))}
                  {currentStep.notFound && (
                    <>
                      <span style={{ color: tokens.muted }}>→</span>
                      <span className="ds-cell" style={{ borderColor: tokens.danger, color: tokens.danger }}>
                        null
                      </span>
                    </>
                  )}
                </div>
              </div>
            )}

            {currentStep.type === "heap" && (
              <div className="ds-state-box" style={{ gridColumn: "1 / -1" }}>
                <div className="ds-state-label">Backing Array (0-indexed)</div>
                <div className="ds-state-cells">
                  {currentStep.heap.map((v, idx) => {
                    const isSwapped = currentStep.swapped.includes(idx);
                    const isCompare = currentStep.compare.includes(idx) || currentStep.highlight.includes(idx);
                    return (
                      <span
                        key={idx}
                        className={`ds-cell${isSwapped ? " visited" : ""}`}
                        style={
                          isCompare && !isSwapped
                            ? { borderColor: tokens.accent, background: `${tokens.accent}22`, color: "#fff" }
                            : undefined
                        }
                      >
                        <small style={{ color: tokens.muted, marginRight: 4 }}>{idx}:</small>
                        {v}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {currentStep.type === "maxSumBst" && (
              <>
                <div className="ds-state-box">
                  <div className="ds-state-label">Global Max Sum</div>
                  <div className="ds-state-cells">
                    <span className="ds-cell visited" style={{ fontSize: 15, padding: "4px 14px" }}>
                      {currentStep.maxSum}
                    </span>
                  </div>
                </div>
                <div className="ds-state-box">
                  <div className="ds-state-label">Current Subtree Tuple</div>
                  <div className="ds-state-cells">
                    {currentStep.current && currentStep.tuples[currentStep.current] ? (
                      <span className="ds-cell" style={{ borderColor: `${meta.color}55` }}>
                        {currentStep.tuples[currentStep.current].ok
                          ? `[T, min=${currentStep.tuples[currentStep.current].min}, max=${currentStep.tuples[currentStep.current].max}, sum=${currentStep.tuples[currentStep.current].sum}]`
                          : "[F, invalid BST]"}
                      </span>
                    ) : (
                      <span className="ds-state-empty">Recursing...</span>
                    )}
                  </div>
                </div>
              </>
            )}

            {currentStep.type === "avl" && (
              <>
                <div className="ds-state-box">
                  <div className="ds-state-label">Active Case</div>
                  <div className="ds-state-cells">
                    <span className="ds-cell" style={{ borderColor: `${meta.color}55` }}>
                      {avlCase} Imbalance
                    </span>
                  </div>
                </div>
                <div className="ds-state-box">
                  <div className="ds-state-label">Rotation Action</div>
                  <div className="ds-state-cells">
                    <span className={`ds-cell${currentStep.rotation.includes("Complete") ? " visited" : ""}`}>
                      {currentStep.rotation}
                    </span>
                  </div>
                </div>
              </>
            )}

            {currentStep.type === "twoHeaps" && (
              <>
                <div className="ds-state-box">
                  <div className="ds-state-label">Current Median</div>
                  <div className="ds-state-cells">
                    <span className="ds-cell visited" style={{ fontSize: 15, padding: "4px 14px" }}>
                      {currentStep.median}
                    </span>
                  </div>
                </div>
                <div className="ds-state-box">
                  <div className="ds-state-label">Invariant Check</div>
                  <div className="ds-state-cells">
                    <span className="ds-cell" style={{ borderColor: `${meta.color}55` }}>
                      small({currentStep.small.length}) / large({currentStep.large.length})
                    </span>
                  </div>
                </div>
              </>
            )}

            {currentStep.type === "dijkstra" && (
              <>
                <div className="ds-state-box">
                  <div className="ds-state-label">Min-Heap PQ (dist, node)</div>
                  <div className="ds-state-cells">
                    {currentStep.pq.length === 0 ? (
                      <span className="ds-state-empty">Empty</span>
                    ) : (
                      currentStep.pq.map((entry, idx) => (
                        <span
                          key={idx}
                          className="ds-cell"
                          style={idx === 0 ? { borderColor: tokens.accent, color: tokens.accent } : undefined}
                        >
                          {entry}
                        </span>
                      ))
                    )}
                  </div>
                </div>
                <div className="ds-state-box">
                  <div className="ds-state-label">dist[0..4]</div>
                  <div className="ds-state-cells">
                    {currentStep.dist.map((d, idx) => (
                      <span
                        key={idx}
                        className={`ds-cell${currentStep.settled.includes(idx) ? " visited" : ""}`}
                      >
                        <small style={{ color: tokens.muted, marginRight: 3 }}>{idx}:</small>
                        {d === Infinity ? "∞" : d}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}

            {currentStep.type === "trie" && (
              <>
                <div className="ds-state-box">
                  <div className="ds-state-label">Query Characters</div>
                  <div className="ds-state-cells">
                    {currentStep.word.split("").map((ch, idx) => (
                      <span
                        key={idx}
                        className={`ds-cell${idx < currentStep.charIdx ? " visited" : ""}`}
                        style={
                          idx === currentStep.charIdx
                            ? { borderColor: meta.color, background: `${meta.color}24`, color: "#fff" }
                            : undefined
                        }
                      >
                        {ch}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="ds-state-box">
                  <div className="ds-state-label">Result</div>
                  <div className="ds-state-cells">
                    <span
                      className={`ds-cell${currentStep.result === "found" ? " visited" : ""}`}
                      style={
                        currentStep.result === "not_found" || currentStep.result === "prefix_only"
                          ? { borderColor: tokens.danger, color: tokens.danger }
                          : undefined
                      }
                    >
                      {currentStep.result === "found"
                        ? "true (isEnd)"
                        : currentStep.result === "prefix_only"
                          ? "false (prefix only)"
                          : currentStep.result === "not_found"
                            ? "false (missing edge)"
                            : "Searching..."}
                    </span>
                  </div>
                </div>
              </>
            )}

            {currentStep.type === "monoStack" && (
              <>
                <div className="ds-state-box">
                  <div className="ds-state-label">Monotonic Stack (indices → vals)</div>
                  <div className="ds-state-cells">
                    {currentStep.stack.length === 0 ? (
                      <span className="ds-state-empty">Empty</span>
                    ) : (
                      currentStep.stack.map((idx) => (
                        <span key={idx} className="ds-cell" style={{ borderColor: `${tokens.accent}66`, color: tokens.accent }}>
                          {idx}:{currentStep.nums[idx]}
                        </span>
                      ))
                    )}
                  </div>
                </div>
                <div className="ds-state-box">
                  <div className="ds-state-label">NGE Result Array</div>
                  <div className="ds-state-cells">
                    {currentStep.res.map((val, idx) => (
                      <span key={idx} className={`ds-cell${val !== -1 ? " visited" : ""}`}>
                        <small style={{ color: tokens.muted, marginRight: 3 }}>{idx}:</small>
                        {val}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}

            {currentStep.type === "knapsack" && (
              <>
                <div className="ds-state-box">
                  <div className="ds-state-label">Transition (Skip vs Take)</div>
                  <div className="ds-state-cells">
                    <span className="ds-cell" style={{ borderColor: `${meta.color}55` }}>
                      {currentStep.choice}
                    </span>
                  </div>
                </div>
                <div className="ds-state-box">
                  <div className="ds-state-label">Legend</div>
                  <div className="ds-state-cells">
                    <span className="ds-cell" style={{ borderColor: tokens.accent2, color: "#93c5fd" }}>Blue = Skip</span>
                    <span className="ds-cell visited">Green = Take</span>
                  </div>
                </div>
              </>
            )}

            {currentStep.type === "jumpGame" && (
              <>
                <div className="ds-state-box">
                  <div className="ds-state-label">Farthest Reachable Index</div>
                  <div className="ds-state-cells">
                    <span className="ds-cell visited" style={{ fontSize: 15, padding: "4px 14px" }}>
                      {currentStep.maxReach} / {currentStep.nums.length - 1}
                    </span>
                  </div>
                </div>
                <div className="ds-state-box">
                  <div className="ds-state-label">Status</div>
                  <div className="ds-state-cells">
                    <span
                      className={`ds-cell${currentStep.status === "success" ? " visited" : ""}`}
                      style={
                        currentStep.status === "fail"
                          ? { borderColor: tokens.danger, color: tokens.danger }
                          : undefined
                      }
                    >
                      {currentStep.status === "success"
                        ? "true (End Reachable)"
                        : currentStep.status === "fail"
                          ? "false (Stuck)"
                          : "Scanning..."}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right: Synchronized Code Trace */}
        <div className="ds-lab-card">
          <div className="ds-lab-card-title">Live Code Trace</div>
          <div className="ds-code-trace">
            {meta.code.map((line, idx) => {
              const isActive = currentStep.activeLine === idx;
              return (
                <div
                  key={idx}
                  className={`ds-trace-line${isActive ? " active" : ""}`}
                  style={isActive ? { borderLeftColor: meta.color, background: `${meta.color}16` } : undefined}
                >
                  <span className="ds-trace-num">{idx + 1}</span>
                  <span className="ds-trace-text">{line}</span>
                </div>
              );
            })}
          </div>

          <div className="ds-lab-hints">
            <span><kbd className="ds-kbd">Space</kbd> Play/Pause</span>
            <span><kbd className="ds-kbd">←</kbd> <kbd className="ds-kbd">→</kbd> Step</span>
          </div>
        </div>
      </div>
    </div>
  );
}
