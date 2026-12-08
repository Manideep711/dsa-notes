import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const GR_DIJKSTRA_GROUPS = [
  {
    pattern: "Dijkstra Shortest Path",
    summary:
      "Single-source shortest path on weighted graphs with non-negative edge weights using a Min-Heap (PriorityQueue) and greedy distance relaxation.",
    problems: [
      {
        id: "pat-gr-5",
        title: "Dijkstra Algorithm (Source to All Nodes)",
        url: "https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1",
        complexity: "O((V + E) log V) time · O(V + E) space",
        hint: "Initialize dist[] to INF and dist[src] = 0. Push {0, src} into a Min-Heap ordered by distance, and relax edges when dist[u] + w < dist[v].",
        approach:
          "Pop the node u with the smallest tentative distance. Skip stale heap entries where d > dist[u]. For each neighbor (v, w), if d + w < dist[v], update dist[v] and push {dist[v], v}.",
        code: `class Solution {
    public int[] dijkstra(int V, List<List<int[]>> adj, int src) {
        int[] dist = new int[V];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[src] = 0;

        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.offer(new int[]{0, src});

        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d > dist[u]) continue;

            for (int[] edge : adj.get(u)) {
                int v = edge[0], w = edge[1];
                if (d + w < dist[v]) {
                    dist[v] = d + w;
                    pq.offer(new int[]{dist[v], v});
                }
            }
        }
        return dist;
    }
}`,
      },
      {
        id: "pat-gr-6",
        title: "Network Delay Time (LC 743)",
        url: "https://leetcode.com/problems/network-delay-time/",
        complexity: "O((V + E) log V) time · O(V + E) space",
        hint: "Build a directed weighted adjacency list, run Dijkstra from node k, and return the maximum distance among nodes 1..n (or -1 if any is unreachable).",
        approach:
          "All nodes receive the signal when the farthest node receives it. Run standard Dijkstra from k; if any node remains at INF, return -1, otherwise return the max of dist[1..n].",
        code: `class Solution {
    public int networkDelayTime(int[][] times, int n, int k) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] t : times) adj.get(t[0]).add(new int[]{t[1], t[2]});

        int[] dist = new int[n + 1];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[k] = 0;

        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.offer(new int[]{0, k});

        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d > dist[u]) continue;
            for (int[] e : adj.get(u)) {
                if (d + e[1] < dist[e[0]]) {
                    dist[e[0]] = d + e[1];
                    pq.offer(new int[]{dist[e[0]], e[0]});
                }
            }
        }

        int ans = 0;
        for (int i = 1; i <= n; i++) {
            if (dist[i] == Integer.MAX_VALUE) return -1;
            ans = Math.max(ans, dist[i]);
        }
        return ans;
    }
}`,
      },
      {
        id: "pat-gr-7",
        title: "Path With Minimum Effort (LC 1631)",
        url: "https://leetcode.com/problems/path-with-minimum-effort/",
        complexity: "O(M*N log(M*N)) time · O(M*N) space",
        hint: "Treat each cell as a graph node. Moving to neighbor (nr, nc) has edge cost abs(h[r][c] - h[nr][nc]), and path effort is max(curEffort, edgeCost).",
        approach:
          "Run Dijkstra on the 2D grid with effort[r][c] initialized to INF and effort[0][0] = 0. The first time (m-1, n-1) is popped from the Min-Heap, its effort is guaranteed optimal.",
        code: `class Solution {
    public int minimumEffortPath(int[][] heights) {
        int m = heights.length, n = heights[0].length;
        int[][] effort = new int[m][n];
        for (int[] row : effort) Arrays.fill(row, Integer.MAX_VALUE);
        effort[0][0] = 0;

        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.offer(new int[]{0, 0, 0});
        int[][] dirs = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}};

        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int e = cur[0], r = cur[1], c = cur[2];
            if (r == m - 1 && c == n - 1) return e;
            if (e > effort[r][c]) continue;

            for (int[] d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nc >= 0 && nr < m && nc < n) {
                    int nextEffort = Math.max(e, Math.abs(heights[r][c] - heights[nr][nc]));
                    if (nextEffort < effort[nr][nc]) {
                        effort[nr][nc] = nextEffort;
                        pq.offer(new int[]{nextEffort, nr, nc});
                    }
                }
            }
        }
        return 0;
    }
}`,
      },
    ],
  },
];

export const dijkstraPatternTab = {
  id: "grDijkstra",
  label: "Dijkstra Shortest Path",
  colorVar: tokens.accent2,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "grDijkstraMentalModel",
      labelText: "Pattern 20 · Mental Model",
      labelColor: tokens.accent2,
      title: "Dijkstra Shortest Path — Mental Model & Relaxation",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Dijkstra&apos;s Algorithm</strong> solves the{" "}
            <strong className="ds-strong">Single-Source Shortest Path (SSSP)</strong> problem on a
            weighted graph with <strong className="ds-strong">non-negative edge weights</strong>{" "}
            (<code className="ds-code">w &ge; 0</code>). Starting from a source node{" "}
            <code className="ds-code">src</code>, it computes the minimum total weight to reach
            every other node <code className="ds-code">0 .. V - 1</code> in{" "}
            <span className="tc tc-nlogn">O((V + E) log V)</span> time using a{" "}
            <strong className="ds-strong">Min-Heap (PriorityQueue)</strong> and greedy edge
            relaxation.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-title">Core Relaxation Invariant</div>
              <div className="prop-desc">
                For every edge <code className="ds-code">u &rarr; v</code> with weight{" "}
                <code className="ds-code">w</code>: if{" "}
                <code className="ds-code">dist[u] + w &lt; dist[v]</code>, update{" "}
                <code className="ds-code">dist[v] = dist[u] + w</code> and push{" "}
                <code className="ds-code">{"{dist[v], v}"}</code> to the Min-Heap.
              </div>
            </div>
            <div className="prop-card">
              <div className="prop-title">Greedy Finalization</div>
              <div className="prop-desc">
                Popping the smallest tentative pair <code className="ds-code">{"{d, u}"}</code>{" "}
                guarantees <code className="ds-code">d</code> is final when all weights are{" "}
                <code className="ds-code">&ge; 0</code>, because any future path through unpopped
                nodes already starts at <code className="ds-code">&ge; d</code>.
              </div>
            </div>
            <div className="prop-card">
              <div className="prop-title">Time &amp; Space Complexity</div>
              <div className="prop-desc">
                <span className="tc tc-nlogn">O((V + E) log V)</span> time (<code className="ds-code">V</code>{" "}
                heap pops + up to <code className="ds-code">E</code> relaxations) and{" "}
                <span className="tc tc-n">O(V + E)</span> space for the adjacency list,{" "}
                <code className="ds-code">dist[]</code>, and heap.
              </div>
            </div>
          </div>

          <h3 className="ds-h3">The 5-Step Execution Loop</h3>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">Initialize Distances:</strong> Allocate{" "}
              <code className="ds-code">dist[V]</code> filled with{" "}
              <code className="ds-code">Integer.MAX_VALUE</code> (<code className="ds-code">&infin;</code>
              ), and set the base case <code className="ds-code">dist[src] = 0</code>.
            </li>
            <li>
              <strong className="ds-strong">Seed the Min-Heap:</strong> Push the pair{" "}
              <code className="ds-code">{"{0, src}"}</code> (distance from source to current node,
              node ID) into a Min-Heap ordered by distance.
            </li>
            <li>
              <strong className="ds-strong">Pop Minimum &amp; Skip Stale Entries:</strong> Poll the
              top pair <code className="ds-code">{"{d, u}"}</code>. If{" "}
              <code className="ds-code">d &gt; dist[u]</code> (or <code className="ds-code">u</code>{" "}
              was already finalized), discard it immediately—a shorter path to{" "}
              <code className="ds-code">u</code> was already processed.
            </li>
            <li>
              <strong className="ds-strong">Relax All Neighbors:</strong> For each adjacent neighbor{" "}
              <code className="ds-code">(v, w)</code> of <code className="ds-code">u</code>, compute{" "}
              <code className="ds-code">cand = d + w</code>. If{" "}
              <code className="ds-code">cand &lt; dist[v]</code>, update{" "}
              <code className="ds-code">dist[v] = cand</code> and push{" "}
              <code className="ds-code">{"{cand, v}"}</code> into the Min-Heap.
            </li>
            <li>
              <strong className="ds-strong">Terminate on Empty Heap:</strong> Repeat steps 3–4 until
              the PriorityQueue is empty; <code className="ds-code">dist[]</code> now holds the
              exact shortest distance from <code className="ds-code">src</code> to every reachable
              node.
            </li>
          </ol>

          <div className="callout info">
            <div className="callout-label">Why Greedy Choice Works (Non-Negative Weights)</div>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              When <code className="ds-code">u</code> is popped with minimum distance{" "}
              <code className="ds-code">d</code>, every other entry remaining in the heap has
              distance <code className="ds-code">&ge; d</code>. Since every edge weight{" "}
              <code className="ds-code">w &ge; 0</code>, extending any other path can only{" "}
              <strong className="ds-strong">increase or maintain</strong> its total cost—it can
              never dip below <code className="ds-code">d</code>. Thus{" "}
              <code className="ds-code">dist[u]</code> is permanently optimal the moment{" "}
              <code className="ds-code">u</code> is popped.
            </p>
          </div>

          <div className="callout warn">
            <div className="callout-label">Why Negative Edge Weights Break Dijkstra</div>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              If even one edge has <code className="ds-code">w &lt; 0</code> (e.g.,{" "}
              <code className="ds-code">-2</code> or <code className="ds-code">-4</code>), adding
              edges later can <strong className="ds-strong">decrease</strong> path length. For
              instance, with <code className="ds-code">0 &rarr; 2 (w=2)</code>,{" "}
              <code className="ds-code">0 &rarr; 1 (w=5)</code>, and{" "}
              <code className="ds-code">1 &rarr; 2 (w=-4)</code>: Dijkstra pops{" "}
              <code className="ds-code">{"{2, 2}"}</code> first and finalizes{" "}
              <code className="ds-code">dist[2] = 2</code>, missing the cheaper route{" "}
              <code className="ds-code">0 &rarr; 1 &rarr; 2 = 5 + (-4) = 1</code>. For negative
              weights, use <strong className="ds-strong">Bellman-Ford</strong> (
              <span className="tc tc-bad">O(V · E)</span>).
            </p>
          </div>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 720 265"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <defs>
                <marker
                  id="arrow-neg"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L0,6 L7,3 z" fill="#f85149" />
                </marker>
                <marker
                  id="arrow-ok"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L0,6 L7,3 z" fill="#8b949e" />
                </marker>
              </defs>

              {/* Left Panel: 5-Node Weighted Graph */}
              <text x="20" y="24" fill="#8b949e" fontSize="11.5" fontWeight="700">
                5-Node Weighted Graph (src = 0) · Shortest-Path Tree Highlighted
              </text>

              {/* Non-tree edges (dashed) */}
              <line x1="85" y1="115" x2="225" y2="165" stroke="#484f58" strokeWidth="1.8" strokeDasharray="5,4" />
              <text x="142" y="155" fill="#8b949e" fontSize="11">w=4</text>

              <line x1="225" y1="165" x2="375" y2="165" stroke="#484f58" strokeWidth="1.8" strokeDasharray="5,4" />
              <text x="292" y="182" fill="#8b949e" fontSize="11">w=7</text>

              {/* Shortest-Path Tree edges (solid green) */}
              {/* 0 - 1 (w=2) */}
              <line x1="85" y1="115" x2="185" y2="68" stroke="#3fb950" strokeWidth="2.6" />
              <text x="122" y="82" fill="#3fb950" fontSize="11" fontWeight="700">w=2</text>

              {/* 1 - 2 (w=1) */}
              <line x1="185" y1="68" x2="225" y2="165" stroke="#3fb950" strokeWidth="2.6" />
              <text x="215" y="114" fill="#3fb950" fontSize="11" fontWeight="700">w=1</text>

              {/* 2 - 4 (w=3) */}
              <line x1="225" y1="165" x2="310" y2="74" stroke="#3fb950" strokeWidth="2.6" />
              <text x="275" y="128" fill="#3fb950" fontSize="11" fontWeight="700">w=3</text>

              {/* 4 - 3 (w=1) */}
              <line x1="310" y1="74" x2="375" y2="165" stroke="#3fb950" strokeWidth="2.6" />
              <text x="354" y="114" fill="#3fb950" fontSize="11" fontWeight="700">w=1</text>

              {/* Nodes */}
              {[
                { id: 0, x: 85, y: 115, d: 0, src: true },
                { id: 1, x: 185, y: 68, d: 2 },
                { id: 2, x: 225, y: 165, d: 3 },
                { id: 4, x: 310, y: 74, d: 6 },
                { id: 3, x: 375, y: 165, d: 7 },
              ].map((n) => (
                <g key={n.id}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="20"
                    fill={n.src ? "#1c2d42" : "#12261e"}
                    stroke={n.src ? "#58a6ff" : "#3fb950"}
                    strokeWidth="2.2"
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    fill="#e6edf3"
                    fontSize="13"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {n.id}
                  </text>
                  <rect
                    x={n.x - 18}
                    y={n.y + 23}
                    width="36"
                    height="16"
                    rx="4"
                    fill="#161b22"
                    stroke="#30363d"
                  />
                  <text
                    x={n.x}
                    y={n.y + 34}
                    fill={n.src ? "#58a6ff" : "#3fb950"}
                    fontSize="10"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    d={n.d}
                  </text>
                </g>
              ))}

              {/* Final dist[] bar */}
              <text x="20" y="232" fill="#8b949e" fontSize="11" fontWeight="600">
                Final dist[]:
              </text>
              {[0, 2, 3, 7, 6].map((val, idx) => (
                <g key={idx}>
                  <rect
                    x={115 + idx * 54}
                    y="214"
                    width="48"
                    height="26"
                    rx="5"
                    fill="#161b22"
                    stroke="#3fb950"
                    strokeWidth="1.2"
                  />
                  <text
                    x={139 + idx * 54}
                    y="231"
                    fill="#e6edf3"
                    fontSize="11.5"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {idx}:{val}
                  </text>
                </g>
              ))}

              {/* Divider */}
              <line x1="435" y1="16" x2="435" y2="250" stroke="#30363d" strokeWidth="1.2" />

              {/* Right Panel: Negative Weight Counterexample */}
              <text x="455" y="24" fill="#f85149" fontSize="11.5" fontWeight="700">
                Why Negative Weights Fail
              </text>

              {/* Directed edges */}
              <line x1="490" y1="85" x2="640" y2="85" stroke="#8b949e" strokeWidth="1.8" markerEnd="url(#arrow-ok)" />
              <text x="565" y="76" fill="#8b949e" fontSize="11" textAnchor="middle">+2</text>

              <line x1="478" y1="102" x2="550" y2="162" stroke="#8b949e" strokeWidth="1.8" markerEnd="url(#arrow-ok)" />
              <text x="500" y="142" fill="#8b949e" fontSize="11">+5</text>

              <line x1="578" y1="164" x2="646" y2="103" stroke="#f85149" strokeWidth="2.2" markerEnd="url(#arrow-neg)" />
              <text x="624" y="145" fill="#f85149" fontSize="11.5" fontWeight="700">-4</text>

              {/* Nodes 0, 1, 2 */}
              <circle cx="472" cy="85" r="17" fill="#1c2d42" stroke="#58a6ff" strokeWidth="2" />
              <text x="472" y="90" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">0</text>

              <circle cx="564" cy="172" r="17" fill="#161b22" stroke="#8b949e" strokeWidth="1.8" />
              <text x="564" y="177" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">1</text>

              <circle cx="658" cy="85" r="17" fill="#2d1619" stroke="#f85149" strokeWidth="2" />
              <text x="658" y="90" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">2</text>

              <text x="455" y="216" fill="#f0883e" fontSize="10.5" fontWeight="600">
                1. Pops {"{2, 2}"} first &rarr; locks dist[2]=2
              </text>
              <text x="455" y="234" fill="#f85149" fontSize="10.5" fontWeight="600">
                2. Misses 0&rarr;1&rarr;2 = 5 + (-4) = 1!
              </text>
            </svg>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 2: VARIANTS & DRY RUN
       ================================================================ */
    {
      id: "grDijkstraVariants",
      labelText: "Pattern 20 · Variants & Trace",
      labelColor: tokens.accent2,
      title: "Variants, Dry Run & Grid Min-Max",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <p className="ds-p">
            While the core relaxation loop stays identical, interview problems vary{" "}
            <strong className="ds-strong">what a state represents</strong>,{" "}
            <strong className="ds-strong">how edge cost combines</strong>, and{" "}
            <strong className="ds-strong">when the search terminates</strong>.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Variant</th>
                <th>Heap Tuple</th>
                <th>Relaxation Formula</th>
                <th>Termination / Answer</th>
                <th>Canonical Problem</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Standard SSSP</td>
                <td><code className="ds-code">{"{dist, u}"}</code></td>
                <td><code className="ds-code">d + w &lt; dist[v]</code></td>
                <td>Empty heap &rarr; return <code className="ds-code">dist[]</code></td>
                <td>Dijkstra (Source to All)</td>
              </tr>
              <tr>
                <td>Single-Target Early Exit</td>
                <td><code className="ds-code">{"{dist, u}"}</code></td>
                <td><code className="ds-code">d + w &lt; dist[v]</code></td>
                <td><code className="ds-code">if (u == target) return d;</code></td>
                <td>Shortest Path A &rarr; B</td>
              </tr>
              <tr>
                <td>All-Nodes Broadcast</td>
                <td><code className="ds-code">{"{time, u}"}</code></td>
                <td><code className="ds-code">t + w &lt; dist[v]</code></td>
                <td><code className="ds-code">max(dist[1..n])</code> or <code className="ds-code">-1</code></td>
                <td>Network Delay Time (LC 743)</td>
              </tr>
              <tr>
                <td>2D Grid Min-Max Effort</td>
                <td><code className="ds-code">{"{effort, r, c}"}</code></td>
                <td><code className="ds-code">max(e, |h[r][c]-h[nr][nc]|) &lt; effort[nr][nc]</code></td>
                <td>First pop of <code className="ds-code">(m-1, n-1)</code></td>
                <td>Path With Minimum Effort (LC 1631)</td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">
            Step-by-Step Dry Run — 5-Node Graph (<code className="ds-code">src = 0</code>)
          </h3>
          <p className="ds-p">
            Edges: <code className="ds-code">(0-1, 2)</code>,{" "}
            <code className="ds-code">(0-2, 4)</code>, <code className="ds-code">(1-2, 1)</code>,{" "}
            <code className="ds-code">(2-3, 7)</code>, <code className="ds-code">(2-4, 3)</code>,{" "}
            <code className="ds-code">(4-3, 1)</code>. Initial{" "}
            <code className="ds-code">dist = [0, &infin;, &infin;, &infin;, &infin;]</code>.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>Polled <code className="ds-code">{"{d, u}"}</code></th>
                <th>Action / Relaxations</th>
                <th><code className="ds-code">dist[]</code> After Step</th>
                <th>Min-Heap After Step</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td><code className="ds-code">{"{0, 0}"}</code></td>
                <td>
                  Relax <code className="ds-code">1</code> (<code className="ds-code">0+2=2 &lt; &infin;</code>),{" "}
                  <code className="ds-code">2</code> (<code className="ds-code">0+4=4 &lt; &infin;</code>)
                </td>
                <td><code className="ds-code">[0, 2, 4, &infin;, &infin;]</code></td>
                <td><code className="ds-code">{"{2,1}, {4,2}"}</code></td>
              </tr>
              <tr>
                <td>2</td>
                <td><code className="ds-code">{"{2, 1}"}</code></td>
                <td>
                  <code className="ds-code">0</code>: <code className="ds-code">2+2=4 &gt; 0</code> (skip);{" "}
                  <code className="ds-code">2</code>: <code className="ds-code">2+1=3 &lt; 4</code> &rarr; update{" "}
                  <code className="ds-code">dist[2]=3</code>
                </td>
                <td><code className="ds-code">[0, 2, 3, &infin;, &infin;]</code></td>
                <td><code className="ds-code">{"{3,2}, {4,2}"}</code></td>
              </tr>
              <tr>
                <td>3</td>
                <td><code className="ds-code">{"{3, 2}"}</code></td>
                <td>
                  <code className="ds-code">3</code>: <code className="ds-code">3+7=10 &lt; &infin;</code>;{" "}
                  <code className="ds-code">4</code>: <code className="ds-code">3+3=6 &lt; &infin;</code>
                </td>
                <td><code className="ds-code">[0, 2, 3, 10, 6]</code></td>
                <td><code className="ds-code">{"{4,2}, {6,4}, {10,3}"}</code></td>
              </tr>
              <tr>
                <td>4</td>
                <td><code className="ds-code">{"{4, 2}"}</code></td>
                <td>
                  <strong className="ds-strong">Stale entry!</strong>{" "}
                  <code className="ds-code">4 &gt; dist[2] (3)</code> &rarr; <code className="ds-code">continue</code>
                </td>
                <td><code className="ds-code">[0, 2, 3, 10, 6]</code></td>
                <td><code className="ds-code">{"{6,4}, {10,3}"}</code></td>
              </tr>
              <tr>
                <td>5</td>
                <td><code className="ds-code">{"{6, 4}"}</code></td>
                <td>
                  <code className="ds-code">2</code>: <code className="ds-code">6+3=9 &gt; 3</code> (skip);{" "}
                  <code className="ds-code">3</code>: <code className="ds-code">6+1=7 &lt; 10</code> &rarr; update{" "}
                  <code className="ds-code">dist[3]=7</code>
                </td>
                <td><code className="ds-code">[0, 2, 3, 7, 6]</code></td>
                <td><code className="ds-code">{"{7,3}, {10,3}"}</code></td>
              </tr>
              <tr>
                <td>6</td>
                <td><code className="ds-code">{"{7, 3}"}</code></td>
                <td>Neighbors <code className="ds-code">2, 4</code> cannot improve</td>
                <td><code className="ds-code">[0, 2, 3, 7, 6]</code></td>
                <td><code className="ds-code">{"{10,3}"}</code></td>
              </tr>
              <tr>
                <td>7</td>
                <td><code className="ds-code">{"{10, 3}"}</code></td>
                <td>
                  <strong className="ds-strong">Stale entry!</strong>{" "}
                  <code className="ds-code">10 &gt; dist[3] (7)</code> &rarr; <code className="ds-code">continue</code>
                </td>
                <td><strong className="ds-strong">[0, 2, 3, 7, 6]</strong></td>
                <td><code className="ds-code">[]</code> (Done)</td>
              </tr>
            </tbody>
          </table>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 720 215"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="20" y="24" fill="#8b949e" fontSize="11.5" fontWeight="700">
                Lazy Deletion in PriorityQueue &amp; Relaxation Timeline
              </text>

              {/* Timeline columns */}
              {[
                { step: "Poll {0,0}", heap: ["{2,1}", "{4,2}"], note: "Init relax", color: "#58a6ff" },
                { step: "Poll {2,1}", heap: ["{3,2}", "{4,2}"], note: "dist[2]: 4->3", color: "#3fb950" },
                { step: "Poll {3,2}", heap: ["{4,2}", "{6,4}", "{10,3}"], note: "Push 4 & 3", color: "#3fb950" },
                { step: "Poll {4,2}", heap: ["{6,4}", "{10,3}"], note: "4 > 3 SKIP", color: "#f0883e" },
                { step: "Poll {6,4}", heap: ["{7,3}", "{10,3}"], note: "dist[3]: 10->7", color: "#3fb950" },
              ].map((col, idx) => {
                const x = 18 + idx * 139;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="40"
                      width="127"
                      height="156"
                      rx="8"
                      fill="#161b22"
                      stroke={col.color}
                      strokeWidth="1.4"
                    />
                    <text
                      x={x + 63}
                      y="60"
                      fill={col.color}
                      fontSize="11"
                      fontWeight="700"
                      textAnchor="middle"
                    >
                      {col.step}
                    </text>
                    <line x1={x + 10} y1="68" x2={x + 117} y2="68" stroke="#30363d" />
                    <text x={x + 63} y="84" fill="#8b949e" fontSize="9.5" textAnchor="middle">
                      Min-Heap:
                    </text>
                    {col.heap.map((item, j) => {
                      const isStale = item === "{4,2}" && idx >= 1 && idx <= 2;
                      return (
                        <g key={j}>
                          <rect
                            x={x + 18}
                            y={92 + j * 25}
                            width="91"
                            height="20"
                            rx="4"
                            fill={isStale ? "#2d1f14" : "#0d1117"}
                            stroke={isStale ? "#f0883e" : "#30363d"}
                          />
                          <text
                            x={x + 63}
                            y={106 + j * 25}
                            fill={isStale ? "#f0883e" : "#e6edf3"}
                            fontSize="10.5"
                            fontWeight="600"
                            textAnchor="middle"
                          >
                            {item}
                          </text>
                        </g>
                      );
                    })}
                    <text
                      x={x + 63}
                      y="184"
                      fill={col.color}
                      fontSize="10"
                      fontWeight="700"
                      textAnchor="middle"
                    >
                      {col.note}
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
       SECTION 3: PRODUCTION JAVA TEMPLATES & TRANSCRIPT TRICKS
       ================================================================ */
    {
      id: "grDijkstraTemplates",
      labelText: "Pattern 20 · Java Templates",
      labelColor: tokens.accent2,
      title: "Production Java Templates & Pitfalls",
      navLabel: "Java Templates",
      render: () => (
        <>
          <h3 className="ds-h3">1. Standard Adjacency-List Dijkstra (SSSP)</h3>
          <pre className="ds-pre">
            <code>{`// adj.get(u) contains {v, weight} pairs
public int[] dijkstra(int V, List<List<int[]>> adj, int src) {
    int[] dist = new int[V];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;

    // Min-Heap ordered by tentative distance d
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    pq.offer(new int[]{0, src});

    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        int d = cur[0], u = cur[1];
        if (d > dist[u]) continue; // lazy deletion of stale heap entries

        for (int[] edge : adj.get(u)) {
            int v = edge[0], w = edge[1];
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.offer(new int[]{dist[v], v});
            }
        }
    }
    return dist;
}`}</code>
          </pre>

          <h3 className="ds-h3">2. 2D Grid Min-Max Effort Dijkstra (LC 1631)</h3>
          <pre className="ds-pre">
            <code>{`public int minimumEffortPath(int[][] heights) {
    int m = heights.length, n = heights[0].length;
    int[][] effort = new int[m][n];
    for (int[] row : effort) Arrays.fill(row, Integer.MAX_VALUE);
    effort[0][0] = 0;

    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    pq.offer(new int[]{0, 0, 0}); // {effort, r, c}
    int[][] dirs = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}};

    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        int e = cur[0], r = cur[1], c = cur[2];
        if (r == m - 1 && c == n - 1) return e; // early exit on target pop
        if (e > effort[r][c]) continue;

        for (int[] d : dirs) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nc >= 0 && nr < m && nc < n) {
                int nextEffort = Math.max(e, Math.abs(heights[r][c] - heights[nr][nc]));
                if (nextEffort < effort[nr][nc]) {
                    effort[nr][nc] = nextEffort;
                    pq.offer(new int[]{nextEffort, nr, nc});
                }
            }
        }
    }
    return 0;
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Optimizations</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">
                  Lazy Deletion (<code className="ds-code">if (d &gt; dist[u]) continue;</code>):
                </strong>{" "}
                Java&apos;s <code className="ds-code">PriorityQueue.remove()</code> takes{" "}
                <span className="tc tc-n">O(N)</span>. Instead of deleting outdated pairs when a
                shorter path is found, simply push the improved{" "}
                <code className="ds-code">{"{dist[v], v}"}</code> and discard stale entries on pop.
              </li>
              <li>
                <strong className="ds-strong">
                  <code className="ds-code">d &gt; dist[u]</code> vs{" "}
                  <code className="ds-code">visited[]</code>:
                </strong>{" "}
                Checking <code className="ds-code">if (d &gt; dist[u]) continue;</code> achieves the
                same pruning as a <code className="ds-code">boolean[] visited</code> array without
                extra memory—once <code className="ds-code">u</code> is popped with{" "}
                <code className="ds-code">d == dist[u]</code>, any older entry has{" "}
                <code className="ds-code">d &gt; dist[u]</code>.
              </li>
              <li>
                <strong className="ds-strong">Early Exit for Single Destination:</strong> When only
                one target <code className="ds-code">t</code> matters (e.g., LC 1631), add{" "}
                <code className="ds-code">if (u == t) return d;</code> right after popping from the
                Min-Heap.
              </li>
              <li>
                <strong className="ds-strong">
                  Comparator Safety (<code className="ds-code">Integer.compare</code>):
                </strong>{" "}
                Always write <code className="ds-code">(a, b) -&gt; Integer.compare(a[0], b[0])</code>{" "}
                instead of <code className="ds-code">a[0] - b[0]</code> to prevent signed integer
                overflow on large weights.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Common Pitfalls</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Negative edge weights:</strong> Dijkstra silently
                returns wrong answers on negative weights because finalized nodes are never
                re-evaluated—switch to Bellman-Ford.
              </li>
              <li>
                <strong className="ds-strong">Forgetting the stale-entry check:</strong> Omitting{" "}
                <code className="ds-code">if (d &gt; dist[u]) continue;</code> causes outdated heap
                entries to re-scan all outgoing edges, degrading dense graphs.
              </li>
              <li>
                <strong className="ds-strong">Integer overflow on relaxation:</strong> Never
                compute <code className="ds-code">dist[u] + w</code> without ensuring{" "}
                <code className="ds-code">dist[u] != Integer.MAX_VALUE</code> (or using popped{" "}
                <code className="ds-code">d</code>); use <code className="ds-code">long[]</code> if
                path sums can exceed <code className="ds-code">2 × 10^9</code>.
              </li>
              <li>
                <strong className="ds-strong">Undirected vs. directed adjacency lists:</strong>{" "}
                Undirected edges must be added in both directions (<code className="ds-code">u &rarr; v</code>{" "}
                and <code className="ds-code">v &rarr; u</code>), whereas directed graphs (like LC
                743) add only <code className="ds-code">u &rarr; v</code>.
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
      id: "grDijkstraProblems",
      labelText: "Pattern 20 · Canonical",
      labelColor: tokens.accent2,
      title: "Canonical Problems — Dijkstra Shortest Path",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={GR_DIJKSTRA_GROUPS} accent={tokens.accent2} />,
    },
  ],
};
