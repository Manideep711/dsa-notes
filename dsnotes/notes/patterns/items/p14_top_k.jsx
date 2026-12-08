import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const TOPK_PROBLEMS = [
  {
    pattern: "Top K Elements",
    summary:
      "Use a size-K Min-Heap to keep the Top K Largest (evicting the smallest), or a size-K Max-Heap to keep the Top K Smallest (evicting the largest).",
    problems: [
      {
        id: "pat-tk-1",
        title: "347. Top K Frequent Elements",
        url: "https://leetcode.com/problems/top-k-frequent-elements/",
        complexity: "O(N log K) time · O(N) space",
        hint: "Count frequencies in a HashMap, then maintain a Min-Heap of size K ordered by frequency.",
        approach:
          "Build freq map num -> count. Iterate map keys and push into a Min-Heap ordered by freq.get(a). Whenever pq.size() > k, poll the least frequent key. Extract remaining K keys.",
        code: `class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int n : nums) freq.put(n, freq.getOrDefault(n, 0) + 1);
        PriorityQueue<Integer> pq = new PriorityQueue<>((a, b) -> Integer.compare(freq.get(a), freq.get(b)));
        for (int key : freq.keySet()) {
            pq.offer(key);
            if (pq.size() > k) pq.poll();
        }
        int[] ans = new int[k];
        for (int i = 0; i < k; i++) ans[i] = pq.poll();
        return ans;
    }
}`,
      },
      {
        id: "pat-tk-2",
        title: "973. K Closest Points to Origin",
        url: "https://leetcode.com/problems/k-closest-points-to-origin/",
        complexity: "O(N log K) time · O(K) space",
        hint: "Use a Max-Heap of size K ordered by squared distance x^2 + y^2 so the farthest point is evicted whenever size > K.",
        approach:
          "Compare points by (p[0]*p[0] + p[1]*p[1]) in descending order. Push each point and poll when pq.size() > k. No sqrt needed since sqrt is monotonic.",
        code: `class Solution {
    public int[][] kClosest(int[][] points, int k) {
        PriorityQueue<int[]> pq = new PriorityQueue<>(
            (a, b) -> Integer.compare(b[0] * b[0] + b[1] * b[1], a[0] * a[0] + a[1] * a[1])
        );
        for (int[] p : points) {
            pq.offer(p);
            if (pq.size() > k) pq.poll();
        }
        int[][] ans = new int[k][2];
        for (int i = 0; i < k; i++) ans[i] = pq.poll();
        return ans;
    }
}`,
      },
      {
        id: "pat-tk-3",
        title: "703. Kth Largest Element in a Stream",
        url: "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
        complexity: "O(log K) per add · O(K) space",
        hint: "Keep a Min-Heap capped at size K; the root is always the Kth largest element seen so far.",
        approach:
          "In the constructor, add all initial numbers via add(). In add(val), offer val and if pq.size() > k poll(). Return pq.peek().",
        code: `class KthLargest {
    private final int k;
    private final PriorityQueue<Integer> pq = new PriorityQueue<>();

    public KthLargest(int k, int[] nums) {
        this.k = k;
        for (int n : nums) add(n);
    }

    public int add(int val) {
        pq.offer(val);
        if (pq.size() > k) pq.poll();
        return pq.peek();
    }
}`,
      },
      {
        id: "pat-tk-4",
        title: "692. Top K Frequent Words",
        url: "https://leetcode.com/problems/top-k-frequent-words/",
        complexity: "O(N log K) time · O(N) space",
        hint: "In the size-K Min-Heap, order by lowest frequency first, and on ties put lexicographically LARGER words first so they get evicted first.",
        approach:
          "Count word frequencies. Use a Min-Heap where a comes before b if freq(a) < freq(b), or on tie if b.compareTo(a) < 0. After keeping size K, poll and prepend (or reverse) to get highest frequency and smallest lexicographical order first.",
        code: `class Solution {
    public List<String> topKFrequent(String[] words, int k) {
        Map<String, Integer> freq = new HashMap<>();
        for (String w : words) freq.put(w, freq.getOrDefault(w, 0) + 1);
        PriorityQueue<String> pq = new PriorityQueue<>((a, b) -> {
            int cmp = Integer.compare(freq.get(a), freq.get(b));
            return cmp != 0 ? cmp : b.compareTo(a);
        });
        for (String w : freq.keySet()) {
            pq.offer(w);
            if (pq.size() > k) pq.poll();
        }
        LinkedList<String> res = new LinkedList<>();
        while (!pq.isEmpty()) res.addFirst(pq.poll());
        return res;
    }
}`,
      },
    ],
  },
];

export const topKPatternTab = {
  id: "topK",
  label: "Top K Elements",
  colorVar: tokens.accent5,
  sections: [
    {
      id: "topKMentalModel",
      labelText: "Pattern 14",
      labelColor: tokens.accent5,
      title: "Top K Elements — Mental Model & Heap Inversion",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            Whenever a problem asks for the <strong className="ds-strong">K largest</strong>,{" "}
            <strong className="ds-strong">K smallest</strong>,{" "}
            <strong className="ds-strong">K most frequent</strong>, or{" "}
            <strong className="ds-strong">K closest</strong> elements from a collection of size{" "}
            <code className="ds-code">N</code>, sorting the entire array costs{" "}
            <span className="tc tc-nlogn">O(N log N)</span> time and{" "}
            <span className="tc tc-n">O(N)</span> space — doing wasted work ordering the{" "}
            <code className="ds-code">N - K</code> elements you will throw away. By capping a{" "}
            <strong className="ds-strong">Priority Queue (Heap)</strong> at size{" "}
            <code className="ds-code">K</code>, each insertion and eviction only traverses a tree of
            height <code className="ds-code">log K</code>, dropping total time to{" "}
            <span className="tc tc-nlogn">O(N log K)</span> and heap space to{" "}
            <span className="tc tc-log">O(K)</span>.
          </p>

          <div className="callout info">
            <div className="callout-label">The Core Paradox: Why K-th Largest Uses a Min-Heap</div>
            <p className="ds-p">
              A heap only gives <span className="tc tc-1">O(1)</span> access (
              <code className="ds-code">peek()</code>) and{" "}
              <span className="tc tc-log">O(log K)</span> eviction (
              <code className="ds-code">poll()</code>) at its <strong className="ds-strong">root</strong>.
              To keep the <strong className="ds-strong">K largest</strong> elements inside a
              size-<code className="ds-code">K</code> window, the element you must immediately
              kick out whenever a <em>(K + 1)</em>-th candidate arrives is the{" "}
              <strong className="ds-strong">weakest (smallest)</strong> member of the current top{" "}
              <code className="ds-code">K</code>. Putting that weakest member at the root is the
              exact definition of a <strong className="ds-strong">Min-Heap</strong>! Once all{" "}
              <code className="ds-code">N</code> elements are processed, the{" "}
              <code className="ds-code">K</code> survivors are the top <code className="ds-code">K</code>{" "}
              largest, and the root <code className="ds-code">pq.peek()</code> is the{" "}
              <strong className="ds-strong">K-th largest</strong>.
            </p>
          </div>

          <h3 className="ds-h3">Heap Internals: Complete Binary Tree &amp; O(log K) Mechanics</h3>
          <p className="ds-p">
            Under the hood, Java&apos;s <code className="ds-code">PriorityQueue</code> is a{" "}
            <strong className="ds-strong">binary heap</strong> stored in a compact array. It obeys
            two invariants:
          </p>
          <div className="prop-grid">
            <div className="prop-card">
              <strong className="ds-strong">1. Shape Property</strong>
              <p className="ds-p">
                A <strong className="ds-strong">Complete Binary Tree</strong>: every level is
                completely filled except possibly the last, which is filled strictly from left to
                right. Height is always <code className="ds-code">⌊log₂ K⌋</code>.
              </p>
            </div>
            <div className="prop-card">
              <strong className="ds-strong">2. Order Property</strong>
              <p className="ds-p">
                In a <strong className="ds-strong">Min-Heap</strong>,{" "}
                <code className="ds-code">parent ≤ children</code> (root = minimum). In a{" "}
                <strong className="ds-strong">Max-Heap</strong>,{" "}
                <code className="ds-code">parent ≥ children</code> (root = maximum).
              </p>
            </div>
            <div className="prop-card">
              <strong className="ds-strong">3. Array Index Math</strong>
              <p className="ds-p">
                For node at index <code className="ds-code">i</code>: left child is{" "}
                <code className="ds-code">2i + 1</code>, right child is{" "}
                <code className="ds-code">2i + 2</code>, and parent is{" "}
                <code className="ds-code">(i - 1) / 2</code>.
              </p>
            </div>
            <div className="prop-card">
              <strong className="ds-strong">4. Heapify Up &amp; Down</strong>
              <p className="ds-p">
                <code className="ds-code">offer(x)</code> appends at the last leaf and{" "}
                <strong className="ds-strong">heapifies up</strong>;{" "}
                <code className="ds-code">poll()</code> swaps root with last leaf and{" "}
                <strong className="ds-strong">heapifies down</strong> — both{" "}
                <span className="tc tc-log">O(log K)</span>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">O(N log K) Size-K Gatekeeper vs O(N log N) Full Sort</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time</th>
                <th>Space</th>
                <th>When to Use</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Full Array Sort</td>
                <td><span className="tc tc-nlogn">O(N log N)</span></td>
                <td><span className="tc tc-1">O(1)</span> / <span className="tc tc-n">O(N)</span></td>
                <td>Need entire array sorted, or <code className="ds-code">K ≈ N</code></td>
              </tr>
              <tr>
                <td>Unbounded Heap (push all N)</td>
                <td><span className="tc tc-nlogn">O(N log N)</span></td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td>Suboptimal — never push all N if you only need K</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Size-K Heap (Gatekeeper)</strong></td>
                <td><span className="tc tc-nlogn">O(N log K)</span></td>
                <td><span className="tc tc-log">O(K)</span></td>
                <td>Default interview choice, streaming data, <code className="ds-code">K ≪ N</code></td>
              </tr>
              <tr>
                <td>Quickselect / Bucket Sort</td>
                <td><span className="tc tc-n">O(N)</span> avg</td>
                <td><span className="tc tc-1">O(1)</span> / <span className="tc tc-n">O(N)</span></td>
                <td>Static array, tightest offline bound (worst-case <span className="tc tc-bad">O(N²)</span> for Quickselect)</td>
              </tr>
            </tbody>
          </table>

          <div className="diagram-wrap">
            <svg viewBox="0 0 760 270" width="100%" height="auto" role="img" aria-label="Size-K Min-Heap Gatekeeper for Kth Largest">
              <defs>
                <marker id="tk-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent5} />
                </marker>
                <marker id="tk-arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
                </marker>
              </defs>

              <text x="380" y="24" textAnchor="middle" fill={tokens.text} fontSize="14" fontWeight="700">
                Size-K Min-Heap Gatekeeper (Example: K = 3, Stream = [3, 2, 1, 5, 6, 4])
              </text>

              {/* Left: Input Stream */}
              <rect x="20" y="55" width="175" height="175" rx="10" fill={tokens.surface} stroke={tokens.border} />
              <text x="107" y="78" textAnchor="middle" fill={tokens.muted} fontSize="11" fontWeight="600">
                INPUT STREAM (N items)
              </text>
              {[
                { val: "3", st: "kept" },
                { val: "2", st: "evict" },
                { val: "1", st: "evict" },
                { val: "5", st: "kept" },
                { val: "6", st: "kept" },
                { val: "4", st: "kept" },
              ].map((item, idx) => {
                const col = idx % 3;
                const row = Math.floor(idx / 3);
                const bx = 35 + col * 50;
                const by = 96 + row * 48;
                return (
                  <g key={item.val}>
                    <rect
                      x={bx}
                      y={by}
                      width="40"
                      height="34"
                      rx="6"
                      fill={tokens.card}
                      stroke={item.val === "4" ? tokens.accent5 : tokens.border}
                      strokeWidth={item.val === "4" ? "2" : "1"}
                    />
                    <text x={bx + 20} y={by + 21} textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="700">
                      {item.val}
                    </text>
                  </g>
                );
              })}
              <text x="107" y="212" textAnchor="middle" fill={tokens.muted} fontSize="11">
                Each item: offer O(log K)
              </text>

              {/* Arrow Stream -> Heap */}
              <line x1="202" y1="140" x2="255" y2="140" stroke={tokens.accent5} strokeWidth="2" markerEnd="url(#tk-arrow-1)" />
              <text x="228" y="130" textAnchor="middle" fill={tokens.accent5} fontSize="11" fontWeight="600">
                offer
              </text>

              {/* Center: Size-K Min-Heap Tree */}
              <rect x="262" y="45" width="245" height="195" rx="10" fill={tokens.surface} stroke={tokens.accent5} strokeWidth="1.5" />
              <text x="384" y="68" textAnchor="middle" fill={tokens.accent5} fontSize="12" fontWeight="700">
                MIN-HEAP (Max Size K = 3)
              </text>

              {/* Tree edges */}
              <line x1="384" y1="114" x2="326" y2="168" stroke={tokens.border} strokeWidth="2" />
              <line x1="384" y1="114" x2="442" y2="168" stroke={tokens.border} strokeWidth="2" />

              {/* Root Node (Kth largest = 4) */}
              <circle cx="384" cy="106" r="24" fill={tokens.card} stroke={tokens.accent5} strokeWidth="2.5" />
              <text x="384" y="104" textAnchor="middle" fill={tokens.text} fontSize="15" fontWeight="700">
                4
              </text>
              <text x="384" y="119" textAnchor="middle" fill={tokens.accent5} fontSize="9" fontWeight="700">
                ROOT (peek)
              </text>

              {/* Left Child (5) */}
              <circle cx="326" cy="176" r="22" fill={tokens.card} stroke={tokens.border} strokeWidth="1.5" />
              <text x="326" y="181" textAnchor="middle" fill={tokens.text} fontSize="14" fontWeight="700">
                5
              </text>

              {/* Right Child (6) */}
              <circle cx="442" cy="176" r="22" fill={tokens.card} stroke={tokens.border} strokeWidth="1.5" />
              <text x="442" y="181" textAnchor="middle" fill={tokens.text} fontSize="14" fontWeight="700">
                6
              </text>

              <text x="384" y="226" textAnchor="middle" fill={tokens.muted} fontSize="11">
                Survivors = Top 3 Largest [4, 5, 6]
              </text>

              {/* Right: Eviction Gate */}
              <line x1="514" y1="106" x2="565" y2="106" stroke="#f87171" strokeWidth="2" markerEnd="url(#tk-arrow-red)" />
              <text x="540" y="96" textAnchor="middle" fill="#f87171" fontSize="10" fontWeight="700">
                size &gt; K
              </text>

              <rect x="572" y="55" width="168" height="175" rx="10" fill={tokens.surface} stroke={tokens.border} />
              <text x="656" y="78" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="700">
                EVICTED (poll)
              </text>
              <rect x="592" y="95" width="128" height="32" rx="6" fill={tokens.card} stroke="#f87171" strokeDasharray="4 2" />
              <text x="656" y="115" textAnchor="middle" fill={tokens.muted} fontSize="12">
                1, 2, 3 (too small)
              </text>
              <rect x="592" y="144" width="128" height="68" rx="6" fill={tokens.card} stroke={tokens.accent5} />
              <text x="656" y="166" textAnchor="middle" fill={tokens.accent5} fontSize="11" fontWeight="700">
                3rd Largest = peek()
              </text>
              <text x="656" y="192" textAnchor="middle" fill={tokens.text} fontSize="18" fontWeight="700">
                4
              </text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "topKVariants",
      labelText: "Variants & Dry Run",
      labelColor: tokens.accent5,
      title: "Core Variants & Step-by-Step Dry Run",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <p className="ds-p">
            Every Top-K interview problem reduces to choosing{" "}
            <strong className="ds-strong">(1) what the heap stores</strong>,{" "}
            <strong className="ds-strong">(2) the eviction direction (Min vs Max)</strong>, and{" "}
            <strong className="ds-strong">(3) the tie-breaker</strong>.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Variant</th>
                <th>Heap Type (Size K)</th>
                <th>Heap Element &amp; Key</th>
                <th>Time / Space</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Kth Largest Element (LC 215)</strong></td>
                <td>Min-Heap</td>
                <td><code className="ds-code">Integer</code> (natural order)</td>
                <td><span className="tc tc-nlogn">O(N log K)</span> / <span className="tc tc-log">O(K)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Top K Frequent Elements (LC 347)</strong></td>
                <td>Min-Heap</td>
                <td>Map key <code className="ds-code">num</code>, ordered by <code className="ds-code">freq.get(num)</code></td>
                <td><span className="tc tc-nlogn">O(N log K)</span> / <span className="tc tc-n">O(N)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">K Closest Points (LC 973)</strong></td>
                <td>Max-Heap</td>
                <td><code className="ds-code">int[] point</code>, ordered by <code className="ds-code">x² + y²</code> desc</td>
                <td><span className="tc tc-nlogn">O(N log K)</span> / <span className="tc tc-log">O(K)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Kth Largest in Stream (LC 703)</strong></td>
                <td>Min-Heap</td>
                <td>Persistent <code className="ds-code">pq</code>; <code className="ds-code">add()</code> polls if <code className="ds-code">&gt; K</code></td>
                <td><span className="tc tc-log">O(log K)</span> / <span className="tc tc-log">O(K)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Kth Smallest in Matrix (LC 378)</strong></td>
                <td>Max-Heap (or K-Way Merge)</td>
                <td><code className="ds-code">matrix[i][j]</code>; evict largest when <code className="ds-code">size &gt; K</code></td>
                <td><span className="tc tc-nlogn">O(N² log K)</span> / <span className="tc tc-log">O(K)</span></td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">Dry Run: Top K Frequent Elements — nums = [1, 1, 1, 2, 2, 3], k = 2</h3>
          <p className="ds-p">
            First build the frequency <code className="ds-code">HashMap</code>:{" "}
            <code className="ds-code">1 &rarr; 3</code>,{" "}
            <code className="ds-code">2 &rarr; 2</code>,{" "}
            <code className="ds-code">3 &rarr; 1</code>. Next, iterate over{" "}
            <code className="ds-code">freq.keySet()</code> and push <strong className="ds-strong">keys only</strong>{" "}
            into a <strong className="ds-strong">Min-Heap</strong> ordered by{" "}
            <code className="ds-code">Integer.compare(freq.get(a), freq.get(b))</code>.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>Key Offered</th>
                <th>Frequency</th>
                <th>Heap After Offer (root first)</th>
                <th>Size &gt; K (2)?</th>
                <th>Heap After Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td><code className="ds-code">1</code></td>
                <td>3</td>
                <td><code className="ds-code">[1(f=3)]</code></td>
                <td>No (size = 1)</td>
                <td><code className="ds-code">[1(f=3)]</code></td>
              </tr>
              <tr>
                <td>2</td>
                <td><code className="ds-code">2</code></td>
                <td>2</td>
                <td><code className="ds-code">[2(f=2), 1(f=3)]</code></td>
                <td>No (size = 2)</td>
                <td><code className="ds-code">[2(f=2), 1(f=3)]</code></td>
              </tr>
              <tr>
                <td>3</td>
                <td><code className="ds-code">3</code></td>
                <td>1</td>
                <td><code className="ds-code">[3(f=1), 1(f=3), 2(f=2)]</code></td>
                <td><strong className="ds-strong">Yes (3 &gt; 2) &rarr; poll()</strong></td>
                <td><code className="ds-code">[2(f=2), 1(f=3)]</code> (3 evicted!)</td>
              </tr>
              <tr>
                <td>Extract</td>
                <td colSpan="3">Fill <code className="ds-code">res[i]</code> from <code className="ds-code">i = k - 1</code> down to <code className="ds-code">0</code></td>
                <td><code className="ds-code">res[1]=2, res[0]=1</code></td>
                <td><strong className="ds-strong">Output: [1, 2]</strong></td>
              </tr>
            </tbody>
          </table>

          <div className="diagram-wrap">
            <svg viewBox="0 0 760 250" width="100%" height="auto" role="img" aria-label="Top K Frequent Elements Dry Run Pipeline">
              <defs>
                <marker id="tk-arrow-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent5} />
                </marker>
              </defs>

              <text x="380" y="24" textAnchor="middle" fill={tokens.text} fontSize="14" fontWeight="700">
                Top K Frequent Elements: HashMap Keys Ordered by Value in Min-Heap (K = 2)
              </text>

              {/* Stage 1: HashMap */}
              <rect x="20" y="48" width="175" height="170" rx="10" fill={tokens.surface} stroke={tokens.border} />
              <text x="107" y="70" textAnchor="middle" fill={tokens.muted} fontSize="11" fontWeight="700">
                1. FREQUENCY MAP
              </text>
              {[
                { k: "1", f: "3" },
                { k: "2", f: "2" },
                { k: "3", f: "1" },
              ].map((row, idx) => (
                <g key={row.k}>
                  <rect x="36" y={84 + idx * 42} width="143" height="32" rx="6" fill={tokens.card} stroke={tokens.border} />
                  <text x="107" y={104 + idx * 42} textAnchor="middle" fill={tokens.text} fontSize="12" fontWeight="600">
                    key: {row.k} &rarr; freq: {row.f}
                  </text>
                </g>
              ))}

              {/* Arrow 1 -> 2 */}
              <line x1="200" y1="133" x2="245" y2="133" stroke={tokens.accent5} strokeWidth="2" markerEnd="url(#tk-arrow-2)" />

              {/* Stage 2: Size-K Min-Heap Overflow & Evict */}
              <rect x="252" y="48" width="265" height="170" rx="10" fill={tokens.surface} stroke={tokens.accent5} strokeWidth="1.5" />
              <text x="384" y="70" textAnchor="middle" fill={tokens.accent5} fontSize="11" fontWeight="700">
                2. MIN-HEAP ON freq.get(key)
              </text>

              {/* Root 3(f=1) getting evicted */}
              <circle cx="384" cy="108" r="22" fill={tokens.card} stroke="#f87171" strokeWidth="2" strokeDasharray="4 2" />
              <text x="384" y="106" textAnchor="middle" fill="#f87171" fontSize="12" fontWeight="700">3</text>
              <text x="384" y="119" textAnchor="middle" fill="#f87171" fontSize="9">f=1 (poll)</text>

              <line x1="366" y1="122" x2="325" y2="156" stroke={tokens.border} strokeWidth="1.5" />
              <line x1="402" y1="122" x2="443" y2="156" stroke={tokens.border} strokeWidth="1.5" />

              <circle cx="318" cy="172" r="22" fill={tokens.card} stroke={tokens.accent5} strokeWidth="2" />
              <text x="318" y="170" textAnchor="middle" fill={tokens.text} fontSize="12" fontWeight="700">1</text>
              <text x="318" y="183" textAnchor="middle" fill={tokens.accent5} fontSize="9">f=3</text>

              <circle cx="450" cy="172" r="22" fill={tokens.card} stroke={tokens.accent5} strokeWidth="2" />
              <text x="450" y="170" textAnchor="middle" fill={tokens.text} fontSize="12" fontWeight="700">2</text>
              <text x="450" y="183" textAnchor="middle" fill={tokens.accent5} fontSize="9">f=2</text>

              {/* Arrow 2 -> 3 */}
              <line x1="523" y1="133" x2="568" y2="133" stroke={tokens.accent5} strokeWidth="2" markerEnd="url(#tk-arrow-2)" />

              {/* Stage 3: Reverse Fill */}
              <rect x="575" y="48" width="165" height="170" rx="10" fill={tokens.surface} stroke={tokens.border} />
              <text x="657" y="70" textAnchor="middle" fill={tokens.muted} fontSize="11" fontWeight="700">
                3. REVERSE FILL (k-1..0)
              </text>
              <text x="657" y="96" textAnchor="middle" fill={tokens.muted} fontSize="11">
                poll() #1 &rarr; res[1] = 2
              </text>
              <text x="657" y="116" textAnchor="middle" fill={tokens.muted} fontSize="11">
                poll() #2 &rarr; res[0] = 1
              </text>
              <rect x="605" y="142" width="50" height="38" rx="6" fill={tokens.card} stroke={tokens.accent5} strokeWidth="2" />
              <text x="630" y="166" textAnchor="middle" fill={tokens.text} fontSize="15" fontWeight="700">1</text>
              <rect x="662" y="142" width="50" height="38" rx="6" fill={tokens.card} stroke={tokens.accent5} strokeWidth="2" />
              <text x="687" y="166" textAnchor="middle" fill={tokens.text} fontSize="15" fontWeight="700">2</text>
              <text x="657" y="202" textAnchor="middle" fill={tokens.accent5} fontSize="11" fontWeight="700">
                Most frequent first!
              </text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "topKTemplates",
      labelText: "Templates & Tricks",
      labelColor: tokens.accent5,
      title: "Production Java Templates & Pitfalls",
      navLabel: "Java Templates",
      render: () => (
        <>
          <h3 className="ds-h3">1. Kth Largest / Top K Largest (Size-K Min-Heap)</h3>
          <pre className="ds-pre">
            <code>{`public int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    for (int num : nums) {
        minHeap.offer(num);
        if (minHeap.size() > k) {
            minHeap.poll(); // evict smallest; K largest survive
        }
    }
    return minHeap.peek();
}`}</code>
          </pre>

          <h3 className="ds-h3">2. Top K Frequent Elements (Keys in Heap, Compare by Map Value)</h3>
          <pre className="ds-pre">
            <code>{`public int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int n : nums) {
        freq.put(n, freq.getOrDefault(n, 0) + 1);
    }

    // Store keys only; compare by frequency using Integer.compare
    PriorityQueue<Integer> pq = new PriorityQueue<>(
        (a, b) -> Integer.compare(freq.get(a), freq.get(b))
    );
    for (int key : freq.keySet()) {
        pq.offer(key);
        if (pq.size() > k) pq.poll(); // evict lowest frequency
    }

    int[] res = new int[k];
    for (int i = k - 1; i >= 0; i--) {
        res[i] = pq.poll(); // fill backwards: highest frequency first
    }
    return res;
}`}</code>
          </pre>

          <h3 className="ds-h3">3. K Closest Points / Top K Smallest (Size-K Max-Heap)</h3>
          <pre className="ds-pre">
            <code>{`public int[][] kClosest(int[][] points, int k) {
    // Max-Heap on squared distance: farthest point sits at root for eviction
    PriorityQueue<int[]> maxHeap = new PriorityQueue<>(
        (a, b) -> Integer.compare(b[0] * b[0] + b[1] * b[1],
                                  a[0] * a[0] + a[1] * a[1])
    );
    for (int[] p : points) {
        maxHeap.offer(p);
        if (maxHeap.size() > k) maxHeap.poll();
    }

    int[][] res = new int[k][2];
    for (int i = 0; i < k; i++) res[i] = maxHeap.poll();
    return res;
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">High-Leverage Tips &amp; Comparator Rules</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Invert the heap for eviction:</strong> Want{" "}
                <strong className="ds-strong">Top K Largest</strong>? Use a{" "}
                <strong className="ds-strong">Min-Heap</strong> so the smallest gets kicked out.
                Want <strong className="ds-strong">Top K Smallest</strong>? Use a{" "}
                <strong className="ds-strong">Max-Heap</strong> so the largest gets kicked out.
              </li>
              <li>
                <strong className="ds-strong">Decode Java&apos;s Comparator contract:</strong>{" "}
                <code className="ds-code">Integer.compare(x, y)</code> returns{" "}
                <code className="ds-code">-1</code> if <code className="ds-code">x &lt; y</code>{" "}
                (<code className="ds-code">a</code> gets higher priority / root),{" "}
                <code className="ds-code">+1</code> if <code className="ds-code">x &gt; y</code>{" "}
                (<code className="ds-code">b</code> gets higher priority), and{" "}
                <code className="ds-code">0</code> on ties. Swap <code className="ds-code">a</code>{" "}
                and <code className="ds-code">b</code> to flip Min-Heap into Max-Heap.
              </li>
              <li>
                <strong className="ds-strong">Store keys, compare values:</strong> Never push{" "}
                <code className="ds-code">int[]&#123;key, freq&#125;</code> pairs if you already
                have the <code className="ds-code">HashMap</code> — storing only{" "}
                <code className="ds-code">key</code> and comparing{" "}
                <code className="ds-code">freq.get(a)</code> vs{" "}
                <code className="ds-code">freq.get(b)</code> avoids wrapper object allocations.
              </li>
              <li>
                <strong className="ds-strong">Skip <code className="ds-code">Math.sqrt</code>:</strong>{" "}
                Since <code className="ds-code">√d</code> is strictly increasing for{" "}
                <code className="ds-code">d ≥ 0</code>, comparing{" "}
                <code className="ds-code">x*x + y*y</code> preserves exact distance ordering
                without floating-point error.
              </li>
              <li>
                <strong className="ds-strong">Reverse-fill from <code className="ds-code">k - 1</code>:</strong>{" "}
                Polling a size-<code className="ds-code">K</code> Min-Heap yields weakest-to-strongest,
                so writing into <code className="ds-code">res[k - 1 .. 0]</code> gives
                strongest-to-weakest in <span className="tc tc-1">O(1)</span> extra work.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Common Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Unbounded heap trap:</strong> Pushing all{" "}
                <code className="ds-code">N</code> elements into a Max-Heap and polling{" "}
                <code className="ds-code">K</code> times degrades time to{" "}
                <span className="tc tc-bad">O(N log N)</span> and space to{" "}
                <span className="tc tc-n">O(N)</span> instead of{" "}
                <span className="tc tc-nlogn">O(N log K)</span> /{" "}
                <span className="tc tc-log">O(K)</span>.
              </li>
              <li>
                <strong className="ds-strong">Integer subtraction overflow:</strong> Writing{" "}
                <code className="ds-code">(a, b) -&gt; a - b</code> can overflow on extreme
                values (e.g., <code className="ds-code">Integer.MIN_VALUE - 1</code>). Always use{" "}
                <code className="ds-code">Integer.compare(a, b)</code>.
              </li>
              <li>
                <strong className="ds-strong">Reversed tie-breaker in Top K Frequent Words:</strong>{" "}
                Because the Min-Heap evicts the root first, on equal frequencies the{" "}
                <em>lexicographically larger</em> word must be considered &quot;smaller&quot; (placed
                at the root via <code className="ds-code">b.compareTo(a)</code>) so it is evicted
                first!
              </li>
              <li>
                <strong className="ds-strong">Squared distance overflow:</strong> If coordinates can
                exceed <code className="ds-code">46,340</code>, cast to{" "}
                <code className="ds-code">long</code> before computing{" "}
                <code className="ds-code">x*x + y*y</code>.
              </li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "topKPractice",
      labelText: "Practice",
      labelColor: tokens.accent5,
      title: "Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={TOPK_PROBLEMS} accent={tokens.accent5} />,
    },
  ],
};
