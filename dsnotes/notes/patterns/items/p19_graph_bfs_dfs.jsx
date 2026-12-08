import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const GR_BFS_DFS_GROUPS = [
  {
    pattern: "Graph BFS & DFS",
    summary:
      "Represent graphs via Adjacency List (sparse) or Matrix (dense), and traverse grids/graphs with 4-directional DFS recursion or level-by-level BFS queues.",
    problems: [
      {
        id: "pat-gr-1",
        title: "Flood Fill (LC 733)",
        url: "https://leetcode.com/problems/flood-fill/",
        complexity: "O(M * N) time · O(M * N) space",
        hint: "Save oldColor = image[sr][sc]. If oldColor == color, return immediately to avoid infinite recursion; otherwise DFS/BFS 4-directionally.",
        approach:
          "Run DFS from (sr, sc). Any out-of-bounds cell or cell whose value != oldColor returns immediately. Recolor matching cells to new color and recurse up, down, left, right.",
        code: `class Solution {
    public int[][] floodFill(int[][] image, int sr, int sc, int color) {
        int oldColor = image[sr][sc];
        if (oldColor == color) return image;
        dfs(image, sr, sc, oldColor, color);
        return image;
    }

    private void dfs(int[][] image, int r, int c, int oldColor, int newColor) {
        if (r < 0 || c < 0 || r >= image.length || c >= image[0].length
                || image[r][c] != oldColor) {
            return;
        }
        image[r][c] = newColor;
        dfs(image, r - 1, c, oldColor, newColor);
        dfs(image, r + 1, c, oldColor, newColor);
        dfs(image, r, c + 1, oldColor, newColor);
        dfs(image, r, c - 1, oldColor, newColor);
    }
}`,
      },
      {
        id: "pat-gr-2",
        title: "Rotting Oranges (LC 994)",
        url: "https://leetcode.com/problems/rotting-oranges/",
        complexity: "O(M * N) time · O(M * N) space",
        hint: "Push ALL initially rotten oranges (value 2) into the Queue at minute 0 and count fresh oranges (value 1). Use multi-source BFS level by level.",
        approach:
          "Multi-source BFS spreads rot simultaneously from every rotten orange. Mark fresh neighbors as 2 as soon as they are enqueued (in-place visited) and decrement fresh count. Increment minutes after each BFS level while fresh > 0.",
        code: `class Solution {
    public int orangesRotting(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        Queue<int[]> q = new LinkedList<>();
        int fresh = 0;

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (grid[i][j] == 2) q.offer(new int[]{i, j});
                else if (grid[i][j] == 1) fresh++;
            }
        }
        if (fresh == 0) return 0;

        int[][] dirs = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}};
        int minutes = 0;

        while (!q.isEmpty() && fresh > 0) {
            int size = q.size();
            for (int s = 0; s < size; s++) {
                int[] cur = q.poll();
                for (int[] d : dirs) {
                    int nr = cur[0] + d[0], nc = cur[1] + d[1];
                    if (nr >= 0 && nc >= 0 && nr < m && nc < n && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2;
                        fresh--;
                        q.offer(new int[]{nr, nc});
                    }
                }
            }
            minutes++;
        }
        return fresh == 0 ? minutes : -1;
    }
}`,
      },
      {
        id: "pat-gr-3",
        title: "Number of Islands (LC 200)",
        url: "https://leetcode.com/problems/number-of-islands/",
        complexity: "O(M * N) time · O(M * N) space",
        hint: "Iterate every cell; whenever you see '1', increment island count and sink the entire connected component to '0' with DFS or BFS.",
        approach:
          "Each unvisited '1' starts a new connected component. Flood-filling it to '0' ensures each land cell is visited at most once.",
        code: `class Solution {
    public int numIslands(char[][] grid) {
        int count = 0;
        for (int i = 0; i < grid.length; i++) {
            for (int j = 0; j < grid[0].length; j++) {
                if (grid[i][j] == '1') {
                    count++;
                    dfs(grid, i, j);
                }
            }
        }
        return count;
    }

    private void dfs(char[][] grid, int r, int c) {
        if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length
                || grid[r][c] != '1') {
            return;
        }
        grid[r][c] = '0';
        dfs(grid, r - 1, c);
        dfs(grid, r + 1, c);
        dfs(grid, r, c + 1);
        dfs(grid, r, c - 1);
    }
}`,
      },
      {
        id: "pat-gr-4",
        title: "Clone Graph (LC 133)",
        url: "https://leetcode.com/problems/clone-graph/",
        complexity: "O(V + E) time · O(V) space",
        hint: "Use a HashMap<Node, Node> mapping each original node to its clone so cycles don't cause infinite recursion.",
        approach:
          "DFS (or BFS) with a map: if the node is already in the map, return its clone. Otherwise create the clone, store it in the map BEFORE recursing on neighbors, then append cloned neighbors.",
        code: `class Solution {
    private final Map<Node, Node> map = new HashMap<>();

    public Node cloneGraph(Node node) {
        if (node == null) return null;
        if (map.containsKey(node)) return map.get(node);

        Node copy = new Node(node.val);
        map.put(node, copy);
        for (Node nei : node.neighbors) {
            copy.neighbors.add(cloneGraph(nei));
        }
        return copy;
    }
}`,
      },
    ],
  },
];

export const graphBfsDfsPatternTab = {
  id: "grBfsDfs",
  label: "Graph BFS & DFS",
  colorVar: tokens.accent,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "grBfsDfsMentalModel",
      labelText: "Pattern 19 · Mental Model",
      labelColor: tokens.accent,
      title: "Graph BFS & DFS — Representations, Types & O(V + E)",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Graph</strong>{" "}
            <code className="ds-code">G = (V, E)</code> is a non-linear data structure consisting of
            a set of <strong className="ds-strong">vertices</strong> (nodes,{" "}
            <code className="ds-code">V</code>) and <strong className="ds-strong">edges</strong>{" "}
            (connections, <code className="ds-code">E</code>). Think of a city where sectors{" "}
            <code className="ds-code">1..6</code> are vertices and the roads connecting them are
            edges—whenever a problem models relationships, networks, dependencies, or grid
            connectivity, it is a graph problem.
          </p>

          <h3 className="ds-h3">Graph Taxonomy (4 Classification Axes)</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-card-title">1. Direction</div>
              <p className="ds-p">
                <strong className="ds-strong">Undirected:</strong> Edges have no arrow—movement
                works both ways (<code className="ds-code">A ↔ B</code>).{" "}
                <strong className="ds-strong">Directed (Digraph):</strong> One-way edges (
                <code className="ds-code">A → B</code> does not imply{" "}
                <code className="ds-code">B → A</code>).
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">2. Edge Weights</div>
              <p className="ds-p">
                <strong className="ds-strong">Unweighted:</strong> All edges have equal unit cost
                (BFS finds shortest path). <strong className="ds-strong">Weighted:</strong> Each
                edge carries a cost/distance (e.g., road toll{" "}
                <code className="ds-code">10, 11, 1</code> between cities).
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">3. Connectivity</div>
              <p className="ds-p">
                <strong className="ds-strong">Connected:</strong> Every node is reachable from every
                other node. <strong className="ds-strong">Disconnected:</strong> Multiple isolated
                components (e.g., <code className="ds-code">A—B</code> and{" "}
                <code className="ds-code">C—D</code>)—requires an outer loop over all{" "}
                <code className="ds-code">V</code> vertices.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">4. Cycles</div>
              <p className="ds-p">
                <strong className="ds-strong">Cyclic:</strong> Contains at least one closed loop (
                <code className="ds-code">A → B → C → A</code>), so traversal needs a{" "}
                <code className="ds-code">visited</code> guard.{" "}
                <strong className="ds-strong">Acyclic:</strong> No node can be revisited along a
                directed/simple path.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Adjacency Matrix vs. Adjacency List</h3>
          <p className="ds-p">
            Interview inputs typically give a raw edge list <code className="ds-code">edges[][]</code>{" "}
            or an implicit 2D grid. Before running BFS/DFS on an explicit graph, step 1 is building
            either an <strong className="ds-strong">Adjacency Matrix</strong> or an{" "}
            <strong className="ds-strong">Adjacency List</strong>:
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Dimension</th>
                <th>Adjacency Matrix (<code className="ds-code">int[V][V]</code>)</th>
                <th>Adjacency List (<code className="ds-code">List&lt;List&lt;Integer&gt;&gt;</code>)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Storage Rule</strong></td>
                <td>
                  <code className="ds-code">mat[i][j] = 1</code> if edge{" "}
                  <code className="ds-code">i → j</code> exists, else <code className="ds-code">0</code>
                </td>
                <td>
                  <code className="ds-code">adj.get(i)</code> stores only actual neighbors of{" "}
                  <code className="ds-code">i</code>
                </td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Space Complexity</strong></td>
                <td><span className="tc tc-bad">O(V²)</span> (allocates all pairs)</td>
                <td><span className="tc tc-n">O(V + E)</span> (stores only present edges)</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Check Edge (u, v)</strong></td>
                <td><span className="tc tc-1">O(1)</span> direct array lookup</td>
                <td><code className="ds-code">O(deg(u))</code> scan of u&apos;s neighbor list</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Full BFS / DFS</strong></td>
                <td><span className="tc tc-bad">O(V²)</span> (must scan entire row of length V)</td>
                <td><span className="tc tc-n">O(V + E)</span> (visits each node &amp; edge once)</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Best Use Case</strong></td>
                <td>Dense graphs (<code className="ds-code">E ≈ V²</code>) or small <code className="ds-code">V</code></td>
                <td>Sparse graphs (most coding interviews, <code className="ds-code">V ≤ 10⁵</code>)</td>
              </tr>
            </tbody>
          </table>

          <div className="callout info">
            <div className="callout-label">Why Graph BFS &amp; DFS Run in O(V + E)</div>
            <p className="ds-p">
              With an Adjacency List and a <code className="ds-code">visited</code> guard, every
              vertex enters the queue/recursion stack <strong className="ds-strong">at most once</strong>{" "}
              (<span className="tc tc-n">O(V)</span> total work). For each popped vertex{" "}
              <code className="ds-code">u</code>, we iterate only over its{" "}
              <code className="ds-code">deg(u)</code> outgoing edges—summing across all vertices
              gives <code className="ds-code">∑ deg(u) = E</code> (directed) or{" "}
              <code className="ds-code">2E</code> (undirected), yielding{" "}
              <span className="tc tc-n">O(V + E)</span> total time.
            </p>
          </div>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 210"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="20" y="24" fill="#8b949e" fontSize="12" fontWeight="600">
                Undirected Graph (V = 3, E = 3) — Adjacency Matrix O(V²) vs. Adjacency List O(V + E)
              </text>

              {/* Left: Graph */}
              <text x="95" y="48" fill="#58a6ff" fontSize="11" fontWeight="700" textAnchor="middle">
                Graph
              </text>
              <line x1="95" y1="74" x2="48" y2="146" stroke="#484f58" strokeWidth="2" />
              <line x1="95" y1="74" x2="142" y2="146" stroke="#484f58" strokeWidth="2" />
              <line x1="48" y1="146" x2="142" y2="146" stroke="#484f58" strokeWidth="2" />

              {[
                { id: "0", cx: 95, cy: 74 },
                { id: "1", cx: 48, cy: 146 },
                { id: "2", cx: 142, cy: 146 },
              ].map((n) => (
                <g key={n.id}>
                  <circle cx={n.cx} cy={n.cy} r="17" fill="#121d2f" stroke="#58a6ff" strokeWidth="2" />
                  <text
                    x={n.cx}
                    y={n.cy + 5}
                    fill="#e6edf3"
                    fontSize="13"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {n.id}
                  </text>
                </g>
              ))}

              {/* Middle: Adjacency Matrix */}
              <text x="295" y="48" fill="#d29922" fontSize="11" fontWeight="700" textAnchor="middle">
                Adjacency Matrix [3×3]
              </text>
              {["0", "1", "2"].map((col, j) => (
                <text
                  key={`c-${col}`}
                  x={248 + j * 42}
                  y="68"
                  fill="#8b949e"
                  fontSize="11"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  {col}
                </text>
              ))}
              {[
                [0, 1, 1],
                [1, 0, 1],
                [1, 1, 0],
              ].map((row, i) => (
                <g key={`r-${i}`}>
                  <text
                    x="216"
                    y={96 + i * 32}
                    fill="#8b949e"
                    fontSize="11"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {i}
                  </text>
                  {row.map((val, j) => (
                    <g key={`cell-${i}-${j}`}>
                      <rect
                        x={230 + j * 42}
                        y={76 + i * 32}
                        width="36"
                        height="26"
                        rx="4"
                        fill={val === 1 ? "#12261e" : "#161b22"}
                        stroke={val === 1 ? "#3fb950" : "#30363d"}
                        strokeWidth="1.4"
                      />
                      <text
                        x={248 + j * 42}
                        y={93 + i * 32}
                        fill={val === 1 ? "#3fb950" : "#6e7681"}
                        fontSize="12"
                        fontWeight="700"
                        textAnchor="middle"
                      >
                        {val}
                      </text>
                    </g>
                  ))}
                </g>
              ))}

              {/* Right: Adjacency List */}
              <text x="530" y="48" fill="#3fb950" fontSize="11" fontWeight="700" textAnchor="middle">
                Adjacency List
              </text>
              {[
                { node: "0", neis: ["1", "2"], y: 76 },
                { node: "1", neis: ["0", "2"], y: 112 },
                { node: "2", neis: ["0", "1"], y: 148 },
              ].map((row) => (
                <g key={`adj-${row.node}`}>
                  <rect
                    x="422"
                    y={row.y}
                    width="34"
                    height="26"
                    rx="4"
                    fill="#121d2f"
                    stroke="#58a6ff"
                    strokeWidth="1.5"
                  />
                  <text
                    x="439"
                    y={row.y + 17}
                    fill="#e6edf3"
                    fontSize="12"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {row.node}
                  </text>
                  <text x="470" y={row.y + 17} fill="#8b949e" fontSize="13" textAnchor="middle">
                    →
                  </text>
                  <rect
                    x="488"
                    y={row.y}
                    width="156"
                    height="26"
                    rx="4"
                    fill="#12261e"
                    stroke="#3fb950"
                    strokeWidth="1.4"
                  />
                  <text
                    x="566"
                    y={row.y + 17}
                    fill="#3fb950"
                    fontSize="12"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    [{row.neis.join(", ")}]
                  </text>
                </g>
              ))}

              <text x="340" y="196" fill="#8b949e" fontSize="11" textAnchor="middle">
                Symmetric mat[i][j] == mat[j][i] for undirected graphs · List stores only 2E entries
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
      id: "grBfsDfsDryRun",
      labelText: "Pattern 19 · Variants & Dry Run",
      labelColor: tokens.accent,
      title: "Graph BFS & DFS — Core Variants & Step-by-Step Trace",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <p className="ds-p">
            Grid and graph traversal problems fall into four recurring variants. Choosing between{" "}
            <strong className="ds-strong">DFS</strong> (recursion/stack) and{" "}
            <strong className="ds-strong">BFS</strong> (level-order queue) depends on whether you
            need <strong className="ds-strong">full component reachability</strong> or{" "}
            <strong className="ds-strong">minimum steps / shortest unweighted distance</strong>.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-card-title">1. Grid DFS (Flood Fill)</div>
              <p className="ds-p">
                Start at <code className="ds-code">(sr, sc)</code>, save{" "}
                <code className="ds-code">oldColor</code>, and guard{" "}
                <code className="ds-code">oldColor == newColor</code>. Base case returns on
                out-of-bounds or <code className="ds-code">image[r][c] != oldColor</code>; otherwise
                recolor and recurse in 4 directions.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">2. Multi-Source BFS (Rotting Oranges)</div>
              <p className="ds-p">
                Enqueue <strong className="ds-strong">all</strong> initial sources (value{" "}
                <code className="ds-code">2</code>) at <code className="ds-code">t = 0</code> and
                count <code className="ds-code">fresh</code> cells (<code className="ds-code">1</code>).
                Spread level-by-level in 4 directions, mutating <code className="ds-code">1 → 2</code>{" "}
                on enqueue as an <span className="tc tc-1">O(1)</span> in-place visited check.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">3. Connected Components (Islands)</div>
              <p className="ds-p">
                Scan every cell of the <code className="ds-code">M × N</code> grid. Each unvisited{" "}
                <code className="ds-code">&apos;1&apos;</code> increments{" "}
                <code className="ds-code">count</code> and runs DFS/BFS to sink the entire component
                to <code className="ds-code">&apos;0&apos;</code> so no cell is counted twice.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">4. Clone Graph (Cycle-Safe Map)</div>
              <p className="ds-p">
                Maintain <code className="ds-code">Map&lt;Node, Node&gt;</code> mapping each
                original node to its copy. Insert <code className="ds-code">map.put(node, copy)</code>{" "}
                <strong className="ds-strong">before</strong> recursing on neighbors so cycles return
                the existing clone instead of looping forever.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">
            Dry Run: Multi-Source BFS on Rotting Oranges{" "}
            <code className="ds-code">[[2,1,1],[1,1,0],[0,1,1]]</code>
          </h3>
          <p className="ds-p">
            Initial scan finds one rotten orange at <code className="ds-code">(0,0)</code> and{" "}
            <code className="ds-code">fresh = 6</code> fresh oranges. Each level processes{" "}
            <code className="ds-code">q.size()</code> nodes simultaneously:
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Minute (t)</th>
                <th>Popped from Queue</th>
                <th>Newly Rotted (1 → 2)</th>
                <th>Queue After Level</th>
                <th>Remaining <code className="ds-code">fresh</code></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">0 (init)</code></td>
                <td>—</td>
                <td>—</td>
                <td><code className="ds-code">[(0,0)]</code></td>
                <td><code className="ds-code">6</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">(0,0)</code></td>
                <td><code className="ds-code">(0,1), (1,0)</code></td>
                <td><code className="ds-code">[(0,1), (1,0)]</code></td>
                <td><code className="ds-code">4</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">2</code></td>
                <td><code className="ds-code">(0,1), (1,0)</code></td>
                <td><code className="ds-code">(0,2), (1,1)</code></td>
                <td><code className="ds-code">[(0,2), (1,1)]</code></td>
                <td><code className="ds-code">2</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">3</code></td>
                <td><code className="ds-code">(0,2), (1,1)</code></td>
                <td><code className="ds-code">(2,1)</code></td>
                <td><code className="ds-code">[(2,1)]</code></td>
                <td><code className="ds-code">1</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">4</code></td>
                <td><code className="ds-code">(2,1)</code></td>
                <td><code className="ds-code">(2,2)</code></td>
                <td><code className="ds-code">[(2,2)]</code></td>
                <td><code className="ds-code">0</code> (stop → return 4)</td>
              </tr>
            </tbody>
          </table>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 215"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="20" y="24" fill="#8b949e" fontSize="12" fontWeight="600">
                Multi-Source BFS Wave Propagation — Rotting Oranges (Answer = 4 minutes)
              </text>

              {[
                {
                  title: "t = 0 (Init)",
                  x: 24,
                  cells: [
                    ["2*", "1", "1"],
                    ["1", "1", "0"],
                    ["0", "1", "1"],
                  ],
                  hi: (r, c) => (r === 0 && c === 0 ? "#f85149" : null),
                },
                {
                  title: "t = 1",
                  x: 186,
                  cells: [
                    ["2", "2*", "1"],
                    ["2*", "1", "0"],
                    ["0", "1", "1"],
                  ],
                  hi: (r, c) =>
                    (r === 0 && c === 1) || (r === 1 && c === 0) ? "#d29922" : null,
                },
                {
                  title: "t = 2",
                  x: 348,
                  cells: [
                    ["2", "2", "2*"],
                    ["2", "2*", "0"],
                    ["0", "1", "1"],
                  ],
                  hi: (r, c) =>
                    (r === 0 && c === 2) || (r === 1 && c === 1) ? "#58a6ff" : null,
                },
                {
                  title: "t = 3 → 4",
                  x: 510,
                  cells: [
                    ["2", "2", "2"],
                    ["2", "2", "0"],
                    ["0", "2*", "2*"],
                  ],
                  hi: (r, c) => (r === 2 && (c === 1 || c === 2) ? "#3fb950" : null),
                },
              ].map((panel) => (
                <g key={panel.title}>
                  <text
                    x={panel.x + 69}
                    y="50"
                    fill="#e6edf3"
                    fontSize="11"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {panel.title}
                  </text>
                  {panel.cells.map((row, r) =>
                    row.map((val, c) => {
                      const cx = panel.x + c * 46;
                      const cy = 62 + r * 38;
                      const color = panel.hi(r, c);
                      const isEmpty = val === "0";
                      const stroke = color || (isEmpty ? "#30363d" : "#484f58");
                      const bg = color
                        ? `${color}22`
                        : isEmpty
                        ? "#0d1117"
                        : "#161b22";
                      return (
                        <g key={`${panel.title}-${r}-${c}`}>
                          <rect
                            x={cx}
                            y={cy}
                            width="42"
                            height="34"
                            rx="5"
                            fill={bg}
                            stroke={stroke}
                            strokeWidth={color ? "1.8" : "1.1"}
                          />
                          <text
                            x={cx + 21}
                            y={cy + 21}
                            fill={color || (isEmpty ? "#484f58" : "#8b949e")}
                            fontSize="12"
                            fontWeight={color ? "700" : "500"}
                            textAnchor="middle"
                          >
                            {val}
                          </text>
                        </g>
                      );
                    })
                  )}
                </g>
              ))}

              <text x="340" y="198" fill="#58a6ff" fontSize="11" fontWeight="600" textAnchor="middle">
                * = newly rotted in this BFS level · Loop stops immediately when fresh == 0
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
      id: "grBfsDfsTemplates",
      labelText: "Pattern 19 · Templates",
      labelColor: tokens.accent,
      title: "Graph BFS & DFS — Java Templates, Tricks & Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Graph Representation (Adjacency List &amp; Matrix)</h3>
          <pre className="ds-pre">
            <code>{`// Adjacency List (Preferred for sparse graphs: O(V + E) space)
List<List<Integer>> adj = new ArrayList<>();
for (int i = 0; i < V; i++) adj.add(new ArrayList<>());

for (int[] e : edges) {
    int u = e[0], v = e[1];
    adj.get(u).add(v);
    adj.get(v).add(u); // Omit this line for a directed graph
}

// Adjacency Matrix (O(V^2) space, O(1) edge lookup)
int[][] mat = new int[V][V];
for (int[] e : edges) {
    mat[e[0]][e[1]] = 1;
    mat[e[1]][e[0]] = 1; // Omit for directed
}`}</code>
          </pre>

          <h3 className="ds-h3">2. 4-Directional Grid DFS (Flood Fill / Connected Components)</h3>
          <pre className="ds-pre">
            <code>{`private static final int[][] DIRS = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}};

private void dfs(int[][] grid, int r, int c, int target, int replace) {
    if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length
            || grid[r][c] != target) {
        return;
    }
    grid[r][c] = replace; // Mark visited / recolor BEFORE recursing
    for (int[] d : DIRS) {
        dfs(grid, r + d[0], c + d[1], target, replace);
    }
}`}</code>
          </pre>

          <h3 className="ds-h3">3. Multi-Source Level-Order BFS (Shortest Unweighted Steps)</h3>
          <pre className="ds-pre">
            <code>{`Queue<int[]> q = new LinkedList<>();
int fresh = 0;
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        if (grid[i][j] == 2) q.offer(new int[]{i, j});
        else if (grid[i][j] == 1) fresh++;
    }
}
if (fresh == 0) return 0; // Nothing to rot

int[][] dirs = {{0, 1}, {0, -1}, {1, 0}, {-1, 0}};
int minutes = 0;
while (!q.isEmpty() && fresh > 0) {
    int size = q.size();
    for (int s = 0; s < size; s++) {
        int[] cur = q.poll();
        for (int[] d : dirs) {
            int nr = cur[0] + d[0], nc = cur[1] + d[1];
            if (nr >= 0 && nc >= 0 && nr < m && nc < n && grid[nr][nc] == 1) {
                grid[nr][nc] = 2; // Mark visited ON ENQUEUE
                fresh--;
                q.offer(new int[]{nr, nc});
            }
        }
    }
    minutes++;
}
return fresh == 0 ? minutes : -1;`}</code>
          </pre>

          <h3 className="ds-h3">4. Cycle-Safe Graph Clone (HashMap + DFS)</h3>
          <pre className="ds-pre">
            <code>{`private final Map<Node, Node> map = new HashMap<>();

public Node cloneGraph(Node node) {
    if (node == null) return null;
    if (map.containsKey(node)) return map.get(node);

    Node copy = new Node(node.val);
    map.put(node, copy); // Store BEFORE recursing to break cycles
    for (Node nei : node.neighbors) {
        copy.neighbors.add(cloneGraph(nei));
    }
    return copy;
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Insights</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Mark visited on enqueue, never on dequeue:</strong> In
                BFS, setting <code className="ds-code">grid[nr][nc] = 2</code> (or{" "}
                <code className="ds-code">vis[v] = true</code>) <em>before</em>{" "}
                <code className="ds-code">q.offer(...)</code> prevents multiple neighbors in the
                same wave from pushing duplicate copies of the same cell into the queue.
              </li>
              <li>
                <strong className="ds-strong">In-place visited saves O(M × N) space:</strong> When
                the grid can be mutated (e.g., flipping <code className="ds-code">1 → 2</code> in
                Rotting Oranges or <code className="ds-code">&apos;1&apos; → &apos;0&apos;</code> in
                Number of Islands), you eliminate the separate <code className="ds-code">boolean[][] visited</code>{" "}
                matrix.
              </li>
              <li>
                <strong className="ds-strong">Clean BFS wave counting:</strong> Looping with{" "}
                <code className="ds-code">while (!q.isEmpty() &amp;&amp; fresh &gt; 0)</code>{" "}
                starting at <code className="ds-code">minutes = 0</code> stops immediately after the
                final fresh orange rots—avoiding the off-by-one extra wave when starting at{" "}
                <code className="ds-code">-1</code>.
              </li>
              <li>
                <strong className="ds-strong">Direction array <code className="ds-code">dirs</code>:</strong>{" "}
                Using <code className="ds-code">{`{{0,1},{0,-1},{1,0},{-1,0}}`}</code> replaces four
                duplicated neighbor blocks with a single loop.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Flood Fill infinite recursion:</strong> If{" "}
                <code className="ds-code">oldColor == newColor</code>, recoloring leaves the cell
                equal to <code className="ds-code">oldColor</code>, causing immediate{" "}
                <code className="ds-code">StackOverflowError</code>. Always check{" "}
                <code className="ds-code">if (oldColor == color) return image;</code> first.
              </li>
              <li>
                <strong className="ds-strong">M vs. N bounds bug:</strong> Checking{" "}
                <code className="ds-code">nr &lt; m &amp;&amp; nc &lt; m</code> instead of{" "}
                <code className="ds-code">nc &lt; n</code> passes square examples and crashes on
                rectangular <code className="ds-code">M × N</code> grids.
              </li>
              <li>
                <strong className="ds-strong">Zero fresh oranges initially:</strong> If{" "}
                <code className="ds-code">fresh == 0</code> at the start of Rotting Oranges, return{" "}
                <code className="ds-code">0</code> immediately (even if the queue is empty).
              </li>
              <li>
                <strong className="ds-strong">Disconnected components:</strong> Starting DFS/BFS
                from vertex <code className="ds-code">0</code> alone misses isolated components;
                wrap traversal in <code className="ds-code">for (int i = 0; i &lt; V; i++)</code>{" "}
                when all vertices must be covered.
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
      id: "grBfsDfsProblems",
      labelText: "Pattern 19 · Canonical",
      labelColor: tokens.accent,
      title: "Graph BFS & DFS — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={GR_BFS_DFS_GROUPS} accent={tokens.accent} />,
    },
  ],
};
