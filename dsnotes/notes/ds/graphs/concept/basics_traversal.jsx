import React from "react";
import { tokens } from "../../../../tokens";

export const graphBasicsTab = {
  id: "graphBasics",
  label: "Basics & Traversal",
  colorVar: tokens.accent3,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "gb1",
      labelText: "Section 01",
      labelColor: tokens.accent3,
      title: "Graph Fundamentals, Degrees & Representations",
      navLabel: "Representations",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Graph</strong>{" "}
            <code className="ds-code">G = (V, E)</code> is a{" "}
            <strong className="ds-strong">non-linear data structure</strong> used to
            represent connections or relationships between entities: vertices{" "}
            <code className="ds-code">V</code> (nodes) and edges{" "}
            <code className="ds-code">E</code> (connections). Unlike trees, graphs can
            contain cycles, multiple disconnected components, and have no designated root.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">UNDIRECTED GRAPH (FACEBOOK FRIENDS)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Edges have <strong className="ds-strong">no direction</strong> —
                connections are bidirectional (<code className="ds-code">u — v</code>).
                Each edge adds <code className="ds-code">+1</code> to both{" "}
                <code className="ds-code">degree[u]</code> and{" "}
                <code className="ds-code">degree[v]</code>.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>DIRECTED GRAPH (INSTAGRAM FOLLOW)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Edges have direction (<code className="ds-code">u → v</code>):{" "}
                <strong className="ds-strong">In-degree</strong> counts incoming edges (
                <code className="ds-code">inDegree[to]++</code>),{" "}
                <strong className="ds-strong">Out-degree</strong> counts outgoing edges (
                <code className="ds-code">outDegree[from]++</code>).
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent }}>WEIGHTED VS UNWEIGHTED</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <strong className="ds-strong">Weighted</strong> edges carry cost/distance
                (e.g. Google Maps) stored as{" "}
                <code className="ds-code">Pair(node, weight)</code> or{" "}
                <code className="ds-code">adjMatrix[u][v] = w</code>;{" "}
                <strong className="ds-strong">Unweighted</strong> edges store{" "}
                <code className="ds-code">1</code> (only connectivity matters).
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>CONNECTED COMPONENTS</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                A <strong className="ds-strong">component</strong> is a connected
                subgraph where every vertex is reachable from every other. A graph can
                have <strong className="ds-strong">1 or more</strong> disconnected
                components.
              </p>
            </div>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 560 175" width="100%" style={{ maxWidth: 560, height: "auto" }}>
              <defs>
                <marker id="gb-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent2} />
                </marker>
              </defs>
              {/* Left: Graph */}
              <text x="16" y="20" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                Example Graph (edges: [0,2], [0,1], [1,3])
              </text>
              <line x1="80" y1="55" x2="155" y2="55" stroke={tokens.accent3} strokeWidth="2" />
              <line x1="80" y1="55" x2="80" y2="125" stroke={tokens.accent3} strokeWidth="2" />
              <line x1="155" y1="55" x2="155" y2="125" stroke={tokens.accent3} strokeWidth="2" />
              {[
                { id: 0, x: 80, y: 55 },
                { id: 1, x: 155, y: 55 },
                { id: 2, x: 80, y: 125 },
                { id: 3, x: 155, y: 125 },
              ].map((n) => (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r="17" fill="#18181c" stroke={tokens.accent3} strokeWidth="2" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="13" fontWeight="700">
                    {n.id}
                  </text>
                </g>
              ))}
              <text x="118" y="160" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10">
                deg(0)=2, deg(1)=2, deg(2)=1, deg(3)=1
              </text>

              {/* Middle: Adj Matrix */}
              <text x="230" y="20" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                Adj Matrix (V×V)
              </text>
              <rect x="230" y="34" width="128" height="106" rx="6" fill="#18181c" stroke="#3f3f46" />
              <text x="242" y="54" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">{"   0 1 2 3"}</text>
              <text x="242" y="74" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="11">{"0: 0 1 1 0"}</text>
              <text x="242" y="94" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="11">{"1: 1 0 0 1"}</text>
              <text x="242" y="114" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="11">{"2: 1 0 0 0"}</text>
              <text x="242" y="132" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="11">{"3: 0 1 0 0"}</text>

              {/* Right: Adj List */}
              <text x="385" y="20" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                Adj List (V + 2E)
              </text>
              <rect x="385" y="34" width="160" height="106" rx="6" fill="#18181c" stroke={tokens.accent3} strokeOpacity="0.6" />
              <text x="398" y="58" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="11">0 → [2, 1]</text>
              <text x="398" y="78" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="11">1 → [0, 3]</text>
              <text x="398" y="98" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="11">2 → [0]</text>
              <text x="398" y="118" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="11">3 → [1]</text>
            </svg>
          </figure>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Representation</th>
                <th>Space</th>
                <th>Check Edge (u, v)</th>
                <th>Iterate Neighbors</th>
                <th>When to Use</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Adjacency Matrix</strong></td>
                <td><span className="tc tc-bad">O(V²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-n">O(V)</span></td>
                <td>Dense graphs, Floyd-Warshall, small V ≤ 500</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Adjacency List</strong></td>
                <td><span className="tc tc-n">O(V + E)</span></td>
                <td>O(deg(u))</td>
                <td><span className="tc tc-1">O(deg(u))</span></td>
                <td>Sparse graphs (95% of interview problems)</td>
              </tr>
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">ShashCode Tip: Weighted Graph &amp; Degree from Edge List</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                For <strong className="ds-strong">weighted</strong> adjacency lists, define a{" "}
                <code className="ds-code">class Pair {"{ int node; int weight; }"}</code> and
                store <code className="ds-code">List&lt;List&lt;Pair&gt;&gt;</code>.
              </li>
              <li>
                To compute <strong className="ds-strong">degrees</strong> directly from{" "}
                <code className="ds-code">edges[][]</code> without building a full graph:
                undirected increments <code className="ds-code">degree[u]++</code> and{" "}
                <code className="ds-code">degree[v]++</code>; directed increments{" "}
                <code className="ds-code">outDegree[u]++</code> and{" "}
                <code className="ds-code">inDegree[v]++</code>.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Building Adjacency List (Unweighted &amp; Weighted) for V nodes (0..V-1)</span>{"\n"}
              <span className="kw">class</span> <span className="type">Pair</span> {"{ "}
              <span className="kw">int</span> node, weight;{" "}
              <span className="fn">Pair</span>(<span className="kw">int</span> n, <span className="kw">int</span> w) {"{ "}node = n; weight = w;{" } }\n\n"}
              <span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="type">Integer</span>&gt;&gt; adj = <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              <span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; V; i++) adj.<span className="fn">add</span>(<span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;());{"\n"}
              <span className="kw">for</span> (<span className="kw">int</span>[] e : edges) {"{\n"}
              {"  "}<span className="kw">int</span> u = e[<span className="num">0</span>], v = e[<span className="num">1</span>];{"\n"}
              {"  "}adj.<span className="fn">get</span>(u).<span className="fn">add</span>(v);{"\n"}
              {"  "}<span className="kw">if</span> (!isDirected) adj.<span className="fn">get</span>(v).<span className="fn">add</span>(u); <span className="cm">// omit for directed graph</span>{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "gb2",
      labelText: "Section 02",
      labelColor: tokens.accent3,
      title: "BFS & DFS (With Disconnected Components)",
      navLabel: "BFS & DFS",
      render: () => (
        <>
          <p className="ds-p">
            Because graphs can contain cycles and multiple disconnected components, always
            maintain a <code className="ds-code">boolean[] visited</code> array. For full
            graph traversal across disconnected components, wrap your traversal in a{" "}
            <code className="ds-code">for (int i = 0; i &lt; V; i++)</code> loop and
            launch only when <code className="ds-code">!visited[i]</code>.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">BFS (QUEUE · LEVEL-BY-LEVEL)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Mark <code className="ds-code">visited[nbr] = true</code>{" "}
                <strong className="ds-strong">when enqueueing</strong> (not when polling!)
                so the same node is never pushed twice. Guarantees{" "}
                <strong className="ds-strong">shortest path</strong> in unweighted graphs.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>DFS (RECURSION / CALL STACK)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Explores one branch as deep as possible before backtracking. Mark{" "}
                <code className="ds-code">visited[node] = true</code> on entry, record{" "}
                <code className="ds-code">res.add(node)</code>, then recurse on unvisited
                neighbors.
              </p>
            </div>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 165" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <text x="16" y="20" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                BFS (level-order) vs DFS (deep-first) starting from Node 0
              </text>
              {/* Edges */}
              <line x1="90" y1="55" x2="50" y2="105" stroke="#52525b" strokeWidth="2" />
              <line x1="90" y1="55" x2="130" y2="105" stroke="#52525b" strokeWidth="2" />
              <line x1="50" y1="105" x2="50" y2="148" stroke="#52525b" strokeWidth="2" />
              <line x1="130" y1="105" x2="130" y2="148" stroke="#52525b" strokeWidth="2" />
              {[
                { id: 0, x: 90, y: 55 },
                { id: 1, x: 50, y: 105 },
                { id: 2, x: 130, y: 105 },
                { id: 3, x: 50, y: 148 },
                { id: 4, x: 130, y: 148 },
              ].map((n) => (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r="14" fill="#18181c" stroke={tokens.accent3} strokeWidth="2" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="12" fontWeight="700">
                    {n.id}
                  </text>
                </g>
              ))}

              {/* Comparison boxes */}
              <rect x="200" y="36" width="320" height="50" rx="6" fill="#18181c" stroke={tokens.accent3} strokeOpacity="0.7" />
              <text x="214" y="56" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">
                BFS Order: 0 → 1 → 2 → 3 → 4
              </text>
              <text x="214" y="74" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10">
                Queue: [0] → [1,2] → [2,3] → [3,4] → []
              </text>

              <rect x="200" y="98" width="320" height="50" rx="6" fill="#18181c" stroke={tokens.accent2} strokeOpacity="0.7" />
              <text x="214" y="118" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">
                DFS Order: 0 → 1 → 3 → 2 → 4
              </text>
              <text x="214" y="136" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10">
                Stack: dfs(0) → dfs(1) → dfs(3) → backtrack → dfs(2)
              </text>
            </svg>
          </figure>

          <div className="callout warn">
            <div className="callout-label">Common BFS Bug: Marking Visited on Poll Instead of Offer</div>
            If you set <code className="ds-code">visited[v] = true</code> only after{" "}
            <code className="ds-code">q.poll()</code>, two neighbors of <code className="ds-code">v</code>{" "}
            both see <code className="ds-code">!visited[v]</code> and push <code className="ds-code">v</code>{" "}
            into the queue multiple times — causing TLE/MLE on dense graphs! Always mark{" "}
            <code className="ds-code">visited[neighbour] = true</code> immediately before{" "}
            <code className="ds-code">queue.offer(neighbour)</code>.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// BFS Traversal (ShashCode)</span>{"\n"}
              <span className="kw">public</span> <span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt; <span className="fn">bfsOfGraph</span>(<span className="kw">int</span> V, <span className="type">ArrayList</span>&lt;<span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt;&gt; adj) {"{\n"}
              {"  "}<span className="kw">boolean</span>[] visited = <span className="kw">new boolean</span>[V];{"\n"}
              {"  "}<span className="type">Queue</span>&lt;<span className="type">Integer</span>&gt; queue = <span className="kw">new</span> <span className="type">LinkedList</span>&lt;&gt;();{"\n"}
              {"  "}<span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt; res = <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              {"  "}visited[<span className="num">0</span>] = <span className="kw">true</span>; queue.<span className="fn">offer</span>(<span className="num">0</span>);{"\n"}
              {"  "}<span className="kw">while</span> (!queue.<span className="fn">isEmpty</span>()) {"{\n"}
              {"    "}<span className="kw">int</span> node = queue.<span className="fn">poll</span>();{"\n"}
              {"    "}res.<span className="fn">add</span>(node);{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> neighbour : adj.<span className="fn">get</span>(node)) {"{\n"}
              {"      "}<span className="kw">if</span> (!visited[neighbour]) {"{\n"}
              {"        "}visited[neighbour] = <span className="kw">true</span>;{"\n"}
              {"        "}queue.<span className="fn">offer</span>(neighbour);{"\n"}
              {"      }\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> res;{"\n"}
              {"}\n\n"}
              <span className="cm">// DFS Traversal with Disconnected Components (ShashCode)</span>{"\n"}
              <span className="kw">public</span> <span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt; <span className="fn">dfsOfGraph</span>(<span className="kw">int</span> V, <span className="type">ArrayList</span>&lt;<span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt;&gt; adj) {"{\n"}
              {"  "}<span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt; res = <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">boolean</span>[] visited = <span className="kw">new boolean</span>[V];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; V; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (!visited[i]) <span className="fn">dfs</span>(i, visited, adj, res);{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> res;{"\n"}
              {"}\n"}
              <span className="kw">public void</span> <span className="fn">dfs</span>(<span className="kw">int</span> node, <span className="kw">boolean</span>[] visited, <span className="type">ArrayList</span>&lt;<span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt;&gt; adj, <span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt; res) {"{\n"}
              {"  "}visited[node] = <span className="kw">true</span>;{"\n"}
              {"  "}res.<span className="fn">add</span>(node);{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> neighbour : adj.<span className="fn">get</span>(node)) {"{\n"}
              {"    "}<span className="kw">if</span> (!visited[neighbour]) <span className="fn">dfs</span>(neighbour, visited, adj, res);{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          <div className="formula">
            <div className="formula-label">Traversal Complexity (Adjacency List)</div>
            Time: O(V + E) · Space: O(V) for visited + queue / recursion stack
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "gb3",
      labelText: "Section 03",
      labelColor: tokens.accent3,
      title: "Grid Traversal Patterns (Islands, Flood Fill, Rotting Oranges)",
      navLabel: "Grid Patterns",
      render: () => (
        <>
          <p className="ds-p">
            A 2D matrix <code className="ds-code">grid[m][n]</code> is an implicit graph
            where each cell <code className="ds-code">(r, c)</code> has 4 (or 8) neighbors
            generated via direction vectors{" "}
            <code className="ds-code">dirs = {`{{-1,0},{1,0},{0,-1},{0,1}}`}</code>. No
            explicit adjacency list is needed!
          </p>

          <div className="trick-box">
            <div className="trick-title">Grid Graph Edge-Case Checklist</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Bounds Check First:</strong> Always verify{" "}
                <code className="ds-code">nr &gt;= 0 &amp;&amp; nr &lt; m &amp;&amp; nc &gt;= 0 &amp;&amp; nc &lt; n</code>{" "}
                before indexing <code className="ds-code">grid[nr][nc]</code>.
              </li>
              <li>
                <strong className="ds-strong">Flood Fill Infinite Loop Guard:</strong> If{" "}
                <code className="ds-code">grid[sr][sc] == newColor</code>, return
                immediately — otherwise DFS/BFS re-visits the same cells forever.
              </li>
              <li>
                <strong className="ds-strong">Multi-Source BFS (Rotting Oranges):</strong>{" "}
                Enqueue <strong className="ds-strong">all</strong> initial rotten oranges (
                <code className="ds-code">2</code>) at <code className="ds-code">t = 0</code>{" "}
                and process level-by-level using <code className="ds-code">int size = q.size()</code>.
              </li>
            </ul>
          </div>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Pattern</th>
                <th>Key Insight</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Number of Islands", "DFS / BFS per unvisited '1'", "Sink visited land ('1' → '0') in-place to save O(mn) visited space"],
                ["Flood Fill", "DFS / BFS from (sr, sc)", "Guard against origColor == newColor to avoid infinite loop"],
                ["Rotting Oranges", "Multi-Source BFS", "Push ALL initial rotten oranges (2) into queue at t=0 simultaneously"],
                ["Word Ladder", "Shortest-Path BFS", "Each word is a node; try 26 char mutations per position in O(L·26)"],
              ].map(([p, pat, ins]) => (
                <tr key={p}>
                  <td><strong className="ds-strong">{p}</strong></td>
                  <td><code className="ds-code">{pat}</code></td>
                  <td>{ins}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
