import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const HEAP_PROBLEMS = [
  {
    pattern: "Min Heap, Max Heap & Two Heaps",
    summary:
      "Maintain running extrema in O(log N) per update. Pair a Max-Heap and a Min-Heap when you need dynamic median or balanced partitions.",
    problems: [
      {
        id: "pat-hp-1",
        title: "215. Kth Largest Element in an Array",
        url: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
        complexity: "O(N log K) time · O(K) space",
        hint: "Keep a Min-Heap of size K. Whenever the heap exceeds K, poll the smallest element so the K largest remain.",
        approach:
          "Push every element into a Min-Heap. If pq.size() > k, call pq.poll() to discard the smallest. After scanning all elements, pq.peek() is the Kth largest.",
        code: `class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int num : nums) {
            pq.offer(num);
            if (pq.size() > k) pq.poll();
        }
        return pq.peek();
    }
}`,
      },
      {
        id: "pat-hp-2",
        title: "378. Kth Smallest Element in a Sorted Matrix",
        url: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/",
        complexity: "O(K log N) time · O(N) space",
        hint: "Use a Max-Heap of size K, or better yet, treat the N sorted rows as N sorted lists and use a Min-Heap of size min(N, K).",
        approach:
          "Seed a Min-Heap with the first element of each row (up to min(n, k) rows) as {val, r, c}. Pop K - 1 times, each time pushing the right neighbor (r, c + 1) if c + 1 < n. The Kth pop is the answer.",
        code: `class Solution {
    public int kthSmallest(int[][] matrix, int k) {
        int n = matrix.length;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int r = 0; r < Math.min(n, k); r++) {
            pq.offer(new int[]{matrix[r][0], r, 0});
        }
        int ans = 0;
        for (int i = 0; i < k; i++) {
            int[] cur = pq.poll();
            ans = cur[0];
            int r = cur[1], c = cur[2];
            if (c + 1 < n) pq.offer(new int[]{matrix[r][c + 1], r, c + 1});
        }
        return ans;
    }
}`,
      },
      {
        id: "pat-hp-3",
        title: "1046. Last Stone Weight",
        url: "https://leetcode.com/problems/last-stone-weight/",
        complexity: "O(N log N) time · O(N) space",
        hint: "Put all stone weights in a Max-Heap and repeatedly smash the two heaviest stones until at most one remains.",
        approach:
          "Initialize a Max-Heap with Collections.reverseOrder(). While pq.size() > 1, poll y then x. If y != x, offer y - x back. Return pq.isEmpty() ? 0 : pq.peek().",
        code: `class Solution {
    public int lastStoneWeight(int[] stones) {
        PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());
        for (int s : stones) pq.offer(s);
        while (pq.size() > 1) {
            int y = pq.poll();
            int x = pq.poll();
            if (y != x) pq.offer(y - x);
        }
        return pq.isEmpty() ? 0 : pq.peek();
    }
}`,
      },
      {
        id: "pat-hp-4",
        title: "295. Find Median from Data Stream",
        url: "https://leetcode.com/problems/find-median-from-data-stream/",
        complexity: "O(log N) add · O(1) median",
        hint: "Split numbers into two balanced halves: a Max-Heap for the lower half and a Min-Heap for the upper half.",
        approach:
          "Always push to lower (Max-Heap), then move lower.poll() to upper (Min-Heap) to maintain ordering. If upper.size() > lower.size(), move upper.poll() back to lower so lower has either equal size or +1.",
        code: `class MedianFinder {
    private final PriorityQueue<Integer> lower = new PriorityQueue<>(Collections.reverseOrder());
    private final PriorityQueue<Integer> upper = new PriorityQueue<>();

    public void addNum(int num) {
        lower.offer(num);
        upper.offer(lower.poll());
        if (upper.size() > lower.size()) {
            lower.offer(upper.poll());
        }
    }

    public double findMedian() {
        if (lower.size() > upper.size()) return lower.peek();
        return (lower.peek() + upper.peek()) / 2.0;
    }
}`,
      },
    ],
  },
];

export const heapsPatternTab = {
  id: "heaps",
  label: "Min & Max Heaps",
  colorVar: tokens.accent3,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "heapsMentalModel",
      labelText: "Pattern 12 · Mental Model",
      labelColor: tokens.accent3,
      title: "Min & Max Heaps — Complete Binary Tree & Array Mapping",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Heap</strong> is a specialized{" "}
            <strong className="ds-strong">Complete Binary Tree</strong> that backs Java&apos;s{" "}
            <code className="ds-code">PriorityQueue</code>. It gives{" "}
            <span className="tc tc-1">O(1)</span> access to the global minimum or maximum and{" "}
            <span className="tc tc-log">O(log N)</span> insertion and deletion, making it the
            go-to structure whenever you need dynamic extrema without re-sorting on every update.
          </p>

          <h3 className="ds-h3">Two Core Invariants</h3>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">Shape Invariant (Complete Binary Tree):</strong> Every
              level is completely filled except possibly the last, and all nodes in the last level
              are packed as far left as possible. Because there are no gaps, a heap maps
              contiguously into a flat <code className="ds-code">0</code>-indexed array with zero
              pointer overhead.
            </li>
            <li>
              <strong className="ds-strong">Order Invariant (Heap Property):</strong> In a{" "}
              <strong className="ds-strong">Min-Heap</strong>, every parent is{" "}
              <code className="ds-code">&le;</code> its children (smallest element at index{" "}
              <code className="ds-code">0</code>). In a{" "}
              <strong className="ds-strong">Max-Heap</strong>, every parent is{" "}
              <code className="ds-code">&ge;</code> its children (largest element at index{" "}
              <code className="ds-code">0</code>). Note that siblings have{" "}
              <em>no</em> ordering constraint relative to each other.
            </li>
          </ol>

          <h3 className="ds-h3">0-Based Array Index Formulas</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <h4 style={{ color: tokens.accent3, margin: "0 0 6px" }}>Left Child</h4>
              <p className="ds-p" style={{ margin: 0 }}>
                <code className="ds-code">left(i) = 2 * i + 1</code>
                <br />
                For root <code className="ds-code">i = 0</code>, left child is at index{" "}
                <code className="ds-code">1</code>.
              </p>
            </div>
            <div className="prop-card">
              <h4 style={{ color: tokens.accent, margin: "0 0 6px" }}>Right Child</h4>
              <p className="ds-p" style={{ margin: 0 }}>
                <code className="ds-code">right(i) = 2 * i + 2</code>
                <br />
                For root <code className="ds-code">i = 0</code>, right child is at index{" "}
                <code className="ds-code">2</code>.
              </p>
            </div>
            <div className="prop-card">
              <h4 style={{ color: tokens.accent2, margin: "0 0 6px" }}>Parent Node</h4>
              <p className="ds-p" style={{ margin: 0 }}>
                <code className="ds-code">parent(i) = (i - 1) / 2</code>
                <br />
                Integer division maps both <code className="ds-code">1</code> and{" "}
                <code className="ds-code">2</code> back to <code className="ds-code">0</code>.
              </p>
            </div>
          </div>

          <div className="callout proof">
            <div className="callout-label">
              Why Bottom-Up buildHeap Is O(N) vs O(N log N) Top-Down
            </div>
            <p className="ds-p" style={{ marginBottom: 6 }}>
              Inserting <code className="ds-code">N</code> elements one by one using{" "}
              <code className="ds-code">heapifyUp</code> costs{" "}
              <span className="tc tc-nlogn">O(N log N)</span> because half the nodes sit at the
              bottom leaf level (depth <code className="ds-code">log N</code>) and may bubble all
              the way to the root.
            </p>
            <p className="ds-p" style={{ margin: 0 }}>
              In contrast, Floyd&apos;s bottom-up <code className="ds-code">buildHeap</code> starts
              at the last non-leaf node <code className="ds-code">(N / 2) - 1</code> and runs{" "}
              <code className="ds-code">heapifyDown</code> toward <code className="ds-code">0</code>.
              Leaves (50% of nodes) do <code className="ds-code">0</code> work; nodes at height{" "}
              <code className="ds-code">h</code> do at most <code className="ds-code">h</code>{" "}
              swaps, and there are at most <code className="ds-code">N / 2^(h+1)</code> nodes at
              height <code className="ds-code">h</code>. Summing{" "}
              <code className="ds-code">&Sigma; h &middot; N / 2^(h+1)</code> converges to{" "}
              <span className="tc tc-n">O(N)</span>.
            </p>
          </div>

          <div className="callout info">
            <div className="callout-label">When to Use a Heap (Signal Clues)</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Top K / Kth Largest or Smallest:</strong> Maintain a
                sliding heap of size <code className="ds-code">K</code> in{" "}
                <span className="tc tc-nlogn">O(N log K)</span> instead of sorting in{" "}
                <span className="tc tc-nlogn">O(N log N)</span>.
              </li>
              <li>
                <strong className="ds-strong">Dynamic Stream Extrema &amp; Median:</strong>{" "}
                Repeatedly insert and extract min/max (e.g., Last Stone Weight, Median of Data
                Stream with Two Heaps).
              </li>
              <li>
                <strong className="ds-strong">K-Way Merge &amp; Graph Shortest Paths:</strong>{" "}
                Merge K sorted arrays/lists, or power Dijkstra&apos;s algorithm to always expand the
                minimum-distance frontier node.
              </li>
              <li>
                <strong className="ds-strong">Priority-Based Scheduling:</strong> Task schedulers,
                meeting rooms, or CPU job queues where the highest-priority item runs next.
              </li>
            </ul>
          </div>

          {/* SVG #1: Complete Binary Tree <-> Array Mapping */}
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 260"
              style={{
                width: "100%",
                height: "auto",
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="20" y="24" fill="#94a3b8" fontSize="12" fontWeight="700">
                MIN-HEAP COMPLETE BINARY TREE &lt;-&gt; 0-INDEXED ARRAY
              </text>

              {/* Tree Edges */}
              <line x1="220" y1="62" x2="130" y2="112" stroke="#475569" strokeWidth="2" />
              <line x1="220" y1="62" x2="310" y2="112" stroke="#475569" strokeWidth="2" />
              <line x1="130" y1="112" x2="80" y2="164" stroke="#475569" strokeWidth="2" />
              <line x1="130" y1="112" x2="180" y2="164" stroke="#475569" strokeWidth="2" />
              <line x1="310" y1="112" x2="260" y2="164" stroke="#475569" strokeWidth="2" />

              {/* Formula labels on edges */}
              <text x="155" y="82" fill="#38bdf8" fontSize="10" textAnchor="middle">2i+1</text>
              <text x="285" y="82" fill="#a78bfa" fontSize="10" textAnchor="middle">2i+2</text>

              {/* Tree Nodes: [1, 3, 6, 5, 9, 8] */}
              {[
                { x: 220, y: 62, val: 1, idx: 0, fill: "#14532d", stroke: "#4ade80" },
                { x: 130, y: 112, val: 3, idx: 1, fill: "#1e293b", stroke: "#38bdf8" },
                { x: 310, y: 112, val: 6, idx: 2, fill: "#1e293b", stroke: "#a78bfa" },
                { x: 80, y: 164, val: 5, idx: 3, fill: "#1e293b", stroke: "#64748b" },
                { x: 180, y: 164, val: 9, idx: 4, fill: "#1e293b", stroke: "#64748b" },
                { x: 260, y: 164, val: 8, idx: 5, fill: "#1e293b", stroke: "#64748b" },
              ].map((n) => (
                <g key={n.idx}>
                  <circle cx={n.x} cy={n.y} r="18" fill={n.fill} stroke={n.stroke} strokeWidth="2" />
                  <text x={n.x} y={n.y + 4} fill="#f8fafc" fontSize="13" fontWeight="700" textAnchor="middle">
                    {n.val}
                  </text>
                  <text x={n.x + 24} y={n.y - 6} fill="#94a3b8" fontSize="10">
                    i={n.idx}
                  </text>
                </g>
              ))}

              {/* Formula Summary Card on Right */}
              <rect x="405" y="44" width="255" height="128" rx="8" fill="#161b22" stroke="#334155" strokeWidth="1.5" />
              <text x="420" y="68" fill="#f8fafc" fontSize="11" fontWeight="700">Index Formulas (i = 1, val = 3)</text>
              <text x="420" y="92" fill="#38bdf8" fontSize="11">left(1)   = 2(1)+1 = 3  (val 5)</text>
              <text x="420" y="114" fill="#a78bfa" fontSize="11">right(1)  = 2(1)+2 = 4  (val 9)</text>
              <text x="420" y="136" fill="#4ade80" fontSize="11">parent(1) = (1-1)/2 = 0 (val 1)</text>
              <text x="420" y="158" fill="#fbbf24" fontSize="10">Last non-leaf = (N/2)-1 = 2</text>

              {/* Flat Array Representation at Bottom */}
              <text x="20" y="210" fill="#94a3b8" fontSize="11" fontWeight="700">Flat Array:</text>
              {[1, 3, 6, 5, 9, 8].map((val, idx) => {
                const bx = 110 + idx * 62;
                return (
                  <g key={idx}>
                    <rect
                      x={bx}
                      y="192"
                      width="56"
                      height="32"
                      rx="5"
                      fill={idx === 0 ? "#14532d" : "#1e293b"}
                      stroke={idx === 0 ? "#4ade80" : "#475569"}
                      strokeWidth="1.5"
                    />
                    <text x={bx + 28} y="213" fill="#f8fafc" fontSize="13" fontWeight="700" textAnchor="middle">
                      {val}
                    </text>
                    <text x={bx + 28} y="240" fill="#64748b" fontSize="10" textAnchor="middle">
                      [{idx}]
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 2: VARIANTS & DRY RUN
       ================================================================ */
    {
      id: "heapsVariantsDryRun",
      labelText: "Pattern 12 · Variants & Trace",
      labelColor: tokens.accent3,
      title: "Heap Variants, Heapify-Up/Down & Dry Runs",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">4 Core Heap Configurations</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <h4 style={{ color: tokens.accent3, margin: "0 0 6px" }}>Min-Heap</h4>
              <p className="ds-p" style={{ margin: 0 }}>
                Java&apos;s default <code className="ds-code">new PriorityQueue&lt;&gt;()</code>.
                Root is the minimum element. Used for Kth Largest (size-K Min-Heap) and Dijkstra.
              </p>
            </div>
            <div className="prop-card">
              <h4 style={{ color: tokens.accent, margin: "0 0 6px" }}>Max-Heap</h4>
              <p className="ds-p" style={{ margin: 0 }}>
                Initialized with{" "}
                <code className="ds-code">Collections.reverseOrder()</code> or{" "}
                <code className="ds-code">(a, b) -&gt; Integer.compare(b, a)</code>. Used for Kth
                Smallest (size-K Max-Heap) and Last Stone Weight.
              </p>
            </div>
            <div className="prop-card">
              <h4 style={{ color: tokens.accent2, margin: "0 0 6px" }}>Two Heaps (Median)</h4>
              <p className="ds-p" style={{ margin: 0 }}>
                Pair a Max-Heap (<code className="ds-code">lower</code>) and a Min-Heap (
                <code className="ds-code">upper</code>) balanced within size 1 to query the running
                median in <span className="tc tc-1">O(1)</span>.
              </p>
            </div>
            <div className="prop-card">
              <h4 style={{ color: tokens.accent3, margin: "0 0 6px" }}>Custom Comparator Heap</h4>
              <p className="ds-p" style={{ margin: 0 }}>
                Store keys or tuples (e.g., <code className="ds-code">int[]{"{val, r, c}"}</code>{" "}
                or map keys) and compare by external frequency or coordinates.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Dry Run 1: Heapify-Up (Insert 2 into Min-Heap [1, 3, 6, 5])</h3>
          <p className="ds-p">
            Appending <code className="ds-code">2</code> places it at index{" "}
            <code className="ds-code">4</code> (leftmost open slot). We bubble it up while it is
            smaller than <code className="ds-code">parent(i) = (i - 1) / 2</code>.
          </p>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>Index <code className="ds-code">i</code></th>
                <th>Parent <code className="ds-code">(i-1)/2</code></th>
                <th>Comparison</th>
                <th>Heap Array</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1 (Append)</td>
                <td><code className="ds-code">4</code> (val <code className="ds-code">2</code>)</td>
                <td><code className="ds-code">1</code> (val <code className="ds-code">3</code>)</td>
                <td><code className="ds-code">2 &lt; 3</code> &rarr; swap(4, 1)</td>
                <td><code className="ds-code">[1, 2, 6, 5, 3]</code></td>
              </tr>
              <tr>
                <td>2 (Bubble)</td>
                <td><code className="ds-code">1</code> (val <code className="ds-code">2</code>)</td>
                <td><code className="ds-code">0</code> (val <code className="ds-code">1</code>)</td>
                <td><code className="ds-code">2 &gt; 1</code> &rarr; order satisfied, stop</td>
                <td><code className="ds-code">[1, 2, 6, 5, 3]</code></td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">Dry Run 2: Heapify-Down (Poll Min from [1, 2, 6, 5, 3])</h3>
          <p className="ds-p">
            Removing the root <code className="ds-code">1</code> leaves a hole at index{" "}
            <code className="ds-code">0</code>. Move the rightmost leaf{" "}
            <code className="ds-code">3</code> (index <code className="ds-code">4</code>) to index{" "}
            <code className="ds-code">0</code>, then sift it down by swapping with the smaller
            child.
          </p>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>Current <code className="ds-code">i</code></th>
                <th>Children</th>
                <th>Action</th>
                <th>Heap Array</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1 (Replace)</td>
                <td><code className="ds-code">0</code> (val <code className="ds-code">3</code>)</td>
                <td><code className="ds-code">L=2, R=6</code></td>
                <td>Smallest child is <code className="ds-code">2</code> (idx 1) &rarr; swap(0, 1)</td>
                <td><code className="ds-code">[2, 3, 6, 5]</code></td>
              </tr>
              <tr>
                <td>2 (Sift)</td>
                <td><code className="ds-code">1</code> (val <code className="ds-code">3</code>)</td>
                <td><code className="ds-code">L=5, R=none</code></td>
                <td><code className="ds-code">3 &lt; 5</code> &rarr; order satisfied, stop</td>
                <td><code className="ds-code">[2, 3, 6, 5]</code></td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">
            Dry Run 3: Top K Frequent Elements (<code className="ds-code">[1,1,1,2,2,3], k=2</code>)
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Key</th>
                <th>Freq</th>
                <th>Action on Size-2 Min-Heap (by freq)</th>
                <th>Heap Keys (top &rarr; bottom)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">3</code></td>
                <td><code className="ds-code">offer(1)</code></td>
                <td><code className="ds-code">[1 (f=3)]</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">2</code></td>
                <td><code className="ds-code">2</code></td>
                <td><code className="ds-code">offer(2)</code></td>
                <td><code className="ds-code">[2 (f=2), 1 (f=3)]</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">3</code></td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">offer(3)</code> &rarr; size &gt; 2 &rarr; <code className="ds-code">poll()</code> (evicts <code className="ds-code">3</code>)</td>
                <td><code className="ds-code">[2 (f=2), 1 (f=3)]</code></td>
              </tr>
            </tbody>
          </table>

          {/* SVG #2: Heapify-Up & Heapify-Down Trace */}
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 215"
              style={{
                width: "100%",
                height: "auto",
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {/* Left Panel: Heapify-Up */}
              <text x="20" y="24" fill="#38bdf8" fontSize="12" fontWeight="700">
                HEAPIFY-UP: INSERT 2
              </text>
              <line x1="150" y1="54" x2="90" y2="100" stroke="#475569" strokeWidth="2" />
              <line x1="150" y1="54" x2="210" y2="100" stroke="#475569" strokeWidth="2" />
              <line x1="90" y1="100" x2="55" y2="152" stroke="#475569" strokeWidth="2" />
              <line x1="90" y1="100" x2="125" y2="152" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 3" />

              <circle cx="150" cy="54" r="16" fill="#14532d" stroke="#4ade80" strokeWidth="2" />
              <text x="150" y="59" fill="#f8fafc" fontSize="12" fontWeight="700" textAnchor="middle">1</text>

              <circle cx="90" cy="100" r="16" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
              <text x="90" y="105" fill="#fcd34d" fontSize="12" fontWeight="700" textAnchor="middle">3</text>

              <circle cx="210" cy="100" r="16" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
              <text x="210" y="105" fill="#f8fafc" fontSize="12" textAnchor="middle">6</text>

              <circle cx="55" cy="152" r="16" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
              <text x="55" y="157" fill="#f8fafc" fontSize="12" textAnchor="middle">5</text>

              <circle cx="125" cy="152" r="16" fill="#7c2d12" stroke="#fb923c" strokeWidth="2" />
              <text x="125" y="157" fill="#ffedd5" fontSize="12" fontWeight="700" textAnchor="middle">2</text>

              <text x="165" y="140" fill="#fb923c" fontSize="10">2 &lt; 3: swap!</text>
              <text x="150" y="195" fill="#94a3b8" fontSize="10" textAnchor="middle">
                Result: [1, 2, 6, 5, 3]
              </text>

              {/* Divider */}
              <line x1="340" y1="14" x2="340" y2="202" stroke="#334155" strokeDasharray="4 4" />

              {/* Right Panel: Heapify-Down */}
              <text x="365" y="24" fill="#a78bfa" fontSize="12" fontWeight="700">
                HEAPIFY-DOWN: POLL 1
              </text>
              <line x1="510" y1="54" x2="450" y2="100" stroke="#a78bfa" strokeWidth="2.5" strokeDasharray="4 3" />
              <line x1="510" y1="54" x2="570" y2="100" stroke="#475569" strokeWidth="2" />
              <line x1="450" y1="100" x2="415" y2="152" stroke="#475569" strokeWidth="2" />

              <circle cx="510" cy="54" r="16" fill="#3b0764" stroke="#c084fc" strokeWidth="2" />
              <text x="510" y="59" fill="#f3e8ff" fontSize="12" fontWeight="700" textAnchor="middle">3</text>

              <circle cx="450" cy="100" r="16" fill="#14532d" stroke="#4ade80" strokeWidth="2" />
              <text x="450" y="105" fill="#dcfce7" fontSize="12" fontWeight="700" textAnchor="middle">2</text>

              <circle cx="570" cy="100" r="16" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
              <text x="570" y="105" fill="#f8fafc" fontSize="12" textAnchor="middle">6</text>

              <circle cx="415" cy="152" r="16" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
              <text x="415" y="157" fill="#f8fafc" fontSize="12" textAnchor="middle">5</text>

              <text x="545" y="140" fill="#c084fc" fontSize="10">min(2,6)=2 &lt; 3: swap!</text>
              <text x="510" y="195" fill="#94a3b8" fontSize="10" textAnchor="middle">
                Result: [2, 3, 6, 5]
              </text>
            </svg>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 3: TEMPLATES & TRICKS
       ================================================================ */
    {
      id: "heapsTemplatesTricks",
      labelText: "Pattern 12 · Templates",
      labelColor: tokens.accent3,
      title: "Production Java Templates, Tricks & Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Custom Min-Heap (Heapify-Up &amp; Heapify-Down)</h3>
          <pre className="ds-pre">
            <code>{`// 0-indexed array-backed Min-Heap primitives
void heapifyUp(int[] heap, int i) {
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (heap[i] >= heap[parent]) break;
        int tmp = heap[i]; heap[i] = heap[parent]; heap[parent] = tmp;
        i = parent;
    }
}

void heapifyDown(int[] heap, int size, int i) {
    while (true) {
        int smallest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;
        if (left < size && heap[left] < heap[smallest]) smallest = left;
        if (right < size && heap[right] < heap[smallest]) smallest = right;
        if (smallest == i) break;
        int tmp = heap[i]; heap[i] = heap[smallest]; heap[smallest] = tmp;
        i = smallest;
    }
}`}</code>
          </pre>

          <h3 className="ds-h3">2. Top K Frequent Elements (HashMap + Size-K Min-Heap)</h3>
          <pre className="ds-pre">
            <code>{`public int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> map = new HashMap<>();
    for (int num : nums) {
        map.put(num, map.getOrDefault(num, 0) + 1);
    }

    // Store keys only, compare by frequency in ascending order (Min-Heap)
    PriorityQueue<Integer> pq = new PriorityQueue<>(
        (a, b) -> Integer.compare(map.get(a), map.get(b))
    );

    for (int key : map.keySet()) {
        pq.offer(key);
        if (pq.size() > k) pq.poll(); // evict least frequent
    }

    int[] res = new int[k];
    for (int i = k - 1; i >= 0; i--) {
        res[i] = pq.poll();
    }
    return res;
}`}</code>
          </pre>

          <h3 className="ds-h3">3. Kth Smallest in Sorted Matrix (Size-K Max-Heap)</h3>
          <pre className="ds-pre">
            <code>{`public int kthSmallest(int[][] matrix, int k) {
    int n = matrix.length;
    PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            maxHeap.offer(matrix[i][j]);
            if (maxHeap.size() > k) maxHeap.poll(); // evict largest
        }
    }
    return maxHeap.peek();
}`}</code>
          </pre>

          <h3 className="ds-h3">4. Two Heaps Median Finder</h3>
          <pre className="ds-pre">
            <code>{`class MedianFinder {
    private final PriorityQueue<Integer> lower = new PriorityQueue<>(Collections.reverseOrder());
    private final PriorityQueue<Integer> upper = new PriorityQueue<>();

    public void addNum(int num) {
        lower.offer(num);
        upper.offer(lower.poll());
        if (upper.size() > lower.size()) {
            lower.offer(upper.poll());
        }
    }

    public double findMedian() {
        if (lower.size() > upper.size()) return lower.peek();
        return (lower.peek() + upper.peek()) / 2.0;
    }
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Insights</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Opposite Heap Rule for Top-K:</strong> To keep the{" "}
                <strong className="ds-strong">K Largest</strong> elements, use a{" "}
                <strong className="ds-strong">Min-Heap</strong> of size <code className="ds-code">K</code>{" "}
                (so the smallest outsider is evicted at the root). To keep the{" "}
                <strong className="ds-strong">K Smallest</strong> elements, use a{" "}
                <strong className="ds-strong">Max-Heap</strong> of size <code className="ds-code">K</code>{" "}
                (so the largest outsider is evicted).
              </li>
              <li>
                <strong className="ds-strong">Store Keys, Compare Values:</strong> In frequency or
                distance problems, store lightweight keys (e.g., <code className="ds-code">Integer</code>{" "}
                or <code className="ds-code">int[]</code> indices) in the{" "}
                <code className="ds-code">PriorityQueue</code> and pass a lambda comparing{" "}
                <code className="ds-code">Integer.compare(map.get(a), map.get(b))</code>.
              </li>
              <li>
                <strong className="ds-strong">Comparator Priority Semantics:</strong>{" "}
                <code className="ds-code">Integer.compare(a, b)</code> returns{" "}
                <code className="ds-code">-1</code> when <code className="ds-code">a &lt; b</code>{" "}
                (<code className="ds-code">a</code> gets higher priority &rarr; Min-Heap). Swapping
                to <code className="ds-code">Integer.compare(b, a)</code> reverses priority to a
                Max-Heap.
              </li>
              <li>
                <strong className="ds-strong">Two-Heap Rebalancing Trick:</strong> Always push new
                numbers through <code className="ds-code">lower &rarr; upper</code>, then pull back
                to <code className="ds-code">lower</code> if{" "}
                <code className="ds-code">upper.size() &gt; lower.size()</code>. This guarantees
                every element in <code className="ds-code">lower</code> is{" "}
                <code className="ds-code">&le;</code> every element in{" "}
                <code className="ds-code">upper</code> with zero messy <code className="ds-code">if/else</code>{" "}
                branches.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Subtraction Comparator Integer Overflow:</strong>{" "}
                Writing <code className="ds-code">(a, b) -&gt; b - a</code> overflows when{" "}
                <code className="ds-code">b = Integer.MAX_VALUE</code> and{" "}
                <code className="ds-code">a = Integer.MIN_VALUE</code>, silently inverting heap
                order. Always use <code className="ds-code">Integer.compare(b, a)</code> or{" "}
                <code className="ds-code">Collections.reverseOrder()</code>.
              </li>
              <li>
                <strong className="ds-strong">Auto-Unboxing <code className="ds-code">null</code> on Empty Heap:</strong>{" "}
                Calling <code className="ds-code">pq.peek()</code> or{" "}
                <code className="ds-code">pq.poll()</code> on an empty{" "}
                <code className="ds-code">PriorityQueue&lt;Integer&gt;</code> returns{" "}
                <code className="ds-code">null</code>, which throws a{" "}
                <code className="ds-code">NullPointerException</code> if assigned to a primitive{" "}
                <code className="ds-code">int</code>.
              </li>
              <li>
                <strong className="ds-strong">Iterating a Heap Is Not Sorted:</strong>{" "}
                <code className="ds-code">for (int x : pq)</code> or{" "}
                <code className="ds-code">pq.toArray()</code> traverses the underlying array in
                level-order, not sorted order. Only repeated <code className="ds-code">pq.poll()</code>{" "}
                extracts elements in sorted order.
              </li>
              <li>
                <strong className="ds-strong">Mutating Priority Keys In-Place:</strong> Modifying a
                node&apos;s map value or distance while it sits inside a{" "}
                <code className="ds-code">PriorityQueue</code> does not re-heapify it; always push
                a fresh entry or remove and re-insert.
              </li>
            </ul>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 4: CANONICAL PROBLEMS
       ================================================================ */
    {
      id: "heapsProblems",
      labelText: "Pattern 12 · Canonical",
      labelColor: tokens.accent3,
      title: "Min & Max Heaps — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={HEAP_PROBLEMS} accent={tokens.accent3} />,
    },
  ],
};
