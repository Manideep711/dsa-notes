import React from "react";
import { tokens } from "../../../../tokens";

export const graphDsuMstTab = {
  id: "graphDsuMst",
  label: "DSU & MST",
  colorVar: tokens.accent4,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "gdsu1",
      labelText: "Section 01",
      labelColor: tokens.accent4,
      title: "Disjoint Set Union (Union-Find)",
      navLabel: "DSU (Union-Find)",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Intuition (Friendship Circles / Family Leader):</strong>{" "}
            Imagine <code className="ds-code">n</code> people, each initially in their own separate
            group (<code className="ds-code">parent[i] = i</code>). DSU answers two dynamic
            queries in near-constant <span className="tc tc-1">O(α(n))</span> amortized time:{" "}
            <code className="ds-code">find(x)</code> (who is the ultimate leader of{" "}
            <code className="ds-code">x</code>&apos;s group?) and{" "}
            <code className="ds-code">union(a, b)</code> (merge the groups of{" "}
            <code className="ds-code">a</code> and <code className="ds-code">b</code>).
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 560 155" width="100%" style={{ maxWidth: 560 }}>
              <defs>
                <marker id="dsu-arr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill={tokens.muted} />
                </marker>
                <marker id="dsu-arr-hi" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill={tokens.accent4} />
                </marker>
              </defs>

              {/* Left: Before Path Compression */}
              <text x="120" y="18" textAnchor="middle" fill={tokens.textSecondary} fontSize="11" fontWeight="700">
                Before find(3) — Chain O(N)
              </text>
              {[
                { id: 0, x: 120, y: 42 },
                { id: 1, x: 120, y: 76 },
                { id: 2, x: 120, y: 110 },
                { id: 3, x: 120, y: 142 },
              ].map((n, i, arr) => (
                <g key={n.id}>
                  {i > 0 && (
                    <line
                      x1={n.x}
                      y1={n.y - 12}
                      x2={arr[i - 1].x}
                      y2={arr[i - 1].y + 13}
                      stroke={tokens.muted}
                      strokeWidth="1.8"
                      markerEnd="url(#dsu-arr)"
                    />
                  )}
                  <circle cx={n.x} cy={n.y} r="12" fill={tokens.surface2} stroke={i === 0 ? tokens.accent4 : tokens.border} strokeWidth="2" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">{n.id}</text>
                </g>
              ))}

              {/* Middle Arrow */}
              <text x="275" y="78" textAnchor="middle" fill={tokens.accent4} fontSize="12" fontWeight="700">find(3)</text>
              <line x1="235" y1="88" x2="315" y2="88" stroke={tokens.accent4} strokeWidth="2" markerEnd="url(#dsu-arr-hi)" />
              <text x="275" y="106" textAnchor="middle" fill={tokens.muted} fontSize="10">compresses path</text>

              {/* Right: After Path Compression */}
              <text x="440" y="18" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontWeight="700">
                After find(3) — Flat Star O(1)
              </text>
              <circle cx="440" cy="48" r="14" fill={tokens.surface2} stroke={tokens.accent4} strokeWidth="2.2" />
              <text x="440" y="52" textAnchor="middle" fill={tokens.text} fontSize="12" fontWeight="700">0</text>

              {[
                { id: 1, x: 375, y: 122 },
                { id: 2, x: 440, y: 122 },
                { id: 3, x: 505, y: 122 },
              ].map((n) => (
                <g key={n.id}>
                  <line x1={n.x} y1={n.y - 13} x2={440} y2={64} stroke={tokens.accent4} strokeWidth="1.8" markerEnd="url(#dsu-arr-hi)" />
                  <circle cx={n.x} cy={n.y} r="12" fill={tokens.surface2} stroke={tokens.accent3} strokeWidth="2" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">{n.id}</text>
                </g>
              ))}
            </svg>
          </div>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">1. PATH COMPRESSION — find()</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                On the way back from recursion, rewire every visited node directly to the root:{" "}
                <code className="ds-code">parent[x] = find(parent[x])</code>. Future lookups
                become instant <strong className="ds-strong">O(1)</strong>.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>2. UNION BY SIZE / RANK — union()</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Always attach the <strong className="ds-strong">smaller tree</strong> under the{" "}
                <strong className="ds-strong">larger tree&apos;s root</strong> so tree height
                never balloons into a skewed chain.
              </p>
            </div>
          </div>

          <div className="trick-box">
            <div className="trick-title">When to Spot DSU in Interviews</div>
            Any time edges are added dynamically and you need:{" "}
            <strong className="ds-strong">(1)</strong> &ldquo;Are <code className="ds-code">u</code> and{" "}
            <code className="ds-code">v</code> connected?&rdquo;,{" "}
            <strong className="ds-strong">(2)</strong> Undirected cycle detection (if{" "}
            <code className="ds-code">find(u) == find(v)</code> before adding edge{" "}
            <code className="ds-code">(u, v)</code> → cycle!), or{" "}
            <strong className="ds-strong">(3)</strong> Counting connected components (start with{" "}
            <code className="ds-code">components = n</code>, decrement on every successful{" "}
            <code className="ds-code">union()</code>).
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">DSU</span> {"{\n"}
              {"  "}<span className="kw">int</span>[] parent, size;{"\n"}
              {"  "}<span className="kw">int</span> components;{"\n\n"}
              {"  "}<span className="fn">DSU</span>(<span className="kw">int</span> n) {"{\n"}
              {"    "}parent = <span className="kw">new int</span>[n]; size = <span className="kw">new int</span>[n];{"\n"}
              {"    "}components = n;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{ "}parent[i] = i; size[i] = <span className="num">1</span>; {"}\n"}
              {"  "}{"}\n\n"}
              {"  "}<span className="kw">int</span> <span className="fn">find</span>(<span className="kw">int</span> x) {"{\n"}
              {"    "}<span className="kw">if</span> (parent[x] != x) parent[x] = <span className="fn">find</span>(parent[x]); <span className="cm">// path compression</span>{"\n"}
              {"    "}<span className="kw">return</span> parent[x];{"\n"}
              {"  "}{"}\n\n"}
              {"  "}<span className="kw">boolean</span> <span className="fn">union</span>(<span className="kw">int</span> a, <span className="kw">int</span> b) {"{\n"}
              {"    "}<span className="kw">int</span> pa = <span className="fn">find</span>(a), pb = <span className="fn">find</span>(b);{"\n"}
              {"    "}<span className="kw">if</span> (pa == pb) <span className="kw">return false</span>; <span className="cm">// already connected (cycle!)</span>{"\n"}
              {"    "}<span className="kw">if</span> (size[pa] &lt; size[pb]) {"{ "}parent[pa] = pb; size[pb] += size[pa]; {"}\n"}
              {"    "}<span className="kw">else</span> {"{ "}parent[pb] = pa; size[pa] += size[pb]; {"}\n"}
              {"    "}components--;{"\n"}
              {"    "}<span className="kw">return true</span>;{"\n"}
              {"  "}{"}\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "gdsu2",
      labelText: "Section 02",
      labelColor: tokens.accent4,
      title: "Minimum Spanning Tree — Prim's vs. Kruskal's",
      navLabel: "Prim's & Kruskal's",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Spanning Tree</strong> connects all{" "}
            <code className="ds-code">V</code> vertices using exactly{" "}
            <code className="ds-code">V - 1</code> edges with no cycles. A{" "}
            <strong className="ds-strong">Minimum Spanning Tree (MST)</strong> minimizes the
            sum of edge weights.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Core Data Structure</th>
                <th>Time Complexity</th>
                <th>Best For</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Prim&apos;s</strong></td>
                <td>Min-Heap <code className="ds-code">(wt, node)</code> + <code className="ds-code">vis[]</code></td>
                <td><span className="tc tc-nlogn">O(E log V)</span></td>
                <td>Dense graphs / adjacency list</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Kruskal&apos;s</strong></td>
                <td>Sort Edges + <code className="ds-code">DSU</code></td>
                <td><span className="tc tc-nlogn">O(E log E)</span></td>
                <td>Sparse graphs / edge-list input</td>
              </tr>
            </tbody>
          </table>

          <div className="diagram-wrap">
            <svg viewBox="0 0 460 150" width="100%" style={{ maxWidth: 460 }}>
              {/* MST edges */}
              <line x1="70" y1="45" x2="195" y2="45" stroke={tokens.accent4} strokeWidth="3" />
              <text x="132" y="34" textAnchor="middle" fill={tokens.accent4} fontSize="12" fontWeight="700">1 ✓</text>

              <line x1="195" y1="45" x2="195" y2="120" stroke={tokens.accent4} strokeWidth="3" />
              <text x="214" y="88" fill={tokens.accent4} fontSize="12" fontWeight="700">2 ✓</text>

              <line x1="195" y1="120" x2="320" y2="120" stroke={tokens.accent4} strokeWidth="3" />
              <text x="258" y="138" textAnchor="middle" fill={tokens.accent4} fontSize="12" fontWeight="700">3 ✓</text>

              {/* Skipped cycle edges */}
              <line x1="70" y1="45" x2="195" y2="120" stroke={tokens.muted} strokeWidth="1.6" strokeDasharray="5,4" />
              <text x="112" y="96" fill={tokens.muted} fontSize="11">4 (cycle)</text>

              <line x1="195" y1="45" x2="320" y2="120" stroke={tokens.muted} strokeWidth="1.6" strokeDasharray="5,4" />
              <text x="278" y="72" fill={tokens.muted} fontSize="11">5 (cycle)</text>

              {[
                { id: 0, x: 70, y: 45 },
                { id: 1, x: 195, y: 45 },
                { id: 2, x: 195, y: 120 },
                { id: 3, x: 320, y: 120 },
              ].map((n) => (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r="17" fill={tokens.surface2} stroke={tokens.accent4} strokeWidth="2" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill={tokens.text} fontSize="12" fontWeight="700">{n.id}</text>
                </g>
              ))}

              <text x="395" y="70" textAnchor="middle" fill={tokens.textSecondary} fontSize="11">MST Weight</text>
              <text x="395" y="90" textAnchor="middle" fill={tokens.accent4} fontSize="14" fontWeight="700">1 + 2 + 3 = 6</text>
            </svg>
          </div>

          <h3 className="ds-h3">1. Prim&apos;s Algorithm (Grow from One Node)</h3>
          <p className="ds-p">
            <strong className="ds-strong">Analogy (Spreading Vine):</strong> Start at node{" "}
            <code className="ds-code">0</code>. Always pick the cheapest edge connecting your
            already-visited tree to an <strong className="ds-strong">unvisited</strong> vertex.
          </p>

          <div className="trick-box">
            <div className="trick-title">Mark vis[u] = true on POP, Not on Push!</div>
            A node <code className="ds-code">v</code> can be pushed to the Min-Heap multiple
            times via different edges. Only mark <code className="ds-code">vis[u] = true</code>{" "}
            and add <code className="ds-code">wt</code> to <code className="ds-code">mstSum</code>{" "}
            when <code className="ds-code">u</code> is <strong className="ds-strong">popped</strong>{" "}
            (if <code className="ds-code">vis[u]</code> is already true, skip it).
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">int</span> <span className="fn">primMST</span>(<span className="kw">int</span> V, <span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="kw">int</span>[]&gt;&gt; adj) {"{\n"}
              {"  "}<span className="kw">boolean</span>[] vis = <span className="kw">new boolean</span>[V];{"\n"}
              {"  "}<span className="type">PriorityQueue</span>&lt;<span className="kw">int</span>[]&gt; pq = <span className="kw">new</span> <span className="type">PriorityQueue</span>&lt;&gt;((a, b) -&gt; a[<span className="num">0</span>] - b[<span className="num">0</span>]);{"\n"}
              {"  "}pq.<span className="fn">offer</span>(<span className="kw">new int</span>[] {"{"} <span className="num">0</span>, <span className="num">0</span> {"}"}); <span className="cm">// {"{wt, node}"}</span>{"\n"}
              {"  "}<span className="kw">int</span> mstSum = <span className="num">0</span>;{"\n\n"}
              {"  "}<span className="kw">while</span> (!pq.<span className="fn">isEmpty</span>()) {"{\n"}
              {"    "}<span className="kw">int</span>[] cur = pq.<span className="fn">poll</span>();{"\n"}
              {"    "}<span className="kw">int</span> wt = cur[<span className="num">0</span>], u = cur[<span className="num">1</span>];{"\n"}
              {"    "}<span className="kw">if</span> (vis[u]) <span className="kw">continue</span>;{"\n"}
              {"    "}vis[u] = <span className="kw">true</span>;{"\n"}
              {"    "}mstSum += wt;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span>[] e : adj.<span className="fn">get</span>(u)) {"{\n"}
              {"      "}<span className="kw">if</span> (!vis[e[<span className="num">0</span>]]) pq.<span className="fn">offer</span>(<span className="kw">new int</span>[] {"{"} e[<span className="num">1</span>], e[<span className="num">0</span>] {"}"});{"\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">return</span> mstSum;{"\n"}
              {"}"}
            </code>
          </pre>

          <h3 className="ds-h3">2. Kruskal&apos;s Algorithm (Sort Edges + DSU)</h3>
          <p className="ds-p">
            <strong className="ds-strong">Analogy (Penny-Pincher Contractor):</strong> Sort all
            edges from cheapest to most expensive. Pick each edge <code className="ds-code">(u, v, wt)</code>{" "}
            if <code className="ds-code">dsu.union(u, v)</code> returns{" "}
            <code className="ds-code">true</code> (meaning they aren&apos;t already connected, so
            no cycle is formed). Stop early once <code className="ds-code">edgesUsed == V - 1</code>.
          </p>

          <pre className="ds-pre">
            <code>
              <span className="kw">int</span> <span className="fn">kruskalMST</span>(<span className="kw">int</span> V, <span className="kw">int</span>[][] edges) {"{\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">sort</span>(edges, (a, b) -&gt; <span className="type">Integer</span>.<span className="fn">compare</span>(a[<span className="num">2</span>], b[<span className="num">2</span>]));{"\n"}
              {"  "}<span className="type">DSU</span> dsu = <span className="kw">new</span> <span className="type">DSU</span>(V);{"\n"}
              {"  "}<span className="kw">int</span> mstSum = <span className="num">0</span>, edgesUsed = <span className="num">0</span>;{"\n\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span>[] e : edges) {"{\n"}
              {"    "}<span className="kw">if</span> (dsu.<span className="fn">union</span>(e[<span className="num">0</span>], e[<span className="num">1</span>])) {"{\n"}
              {"      "}mstSum += e[<span className="num">2</span>];{"\n"}
              {"      "}<span className="kw">if</span> (++edgesUsed == V - <span className="num">1</span>) <span className="kw">break</span>;{"\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">return</span> edgesUsed == V - <span className="num">1</span> ? mstSum : -<span className="num">1</span>; <span className="cm">// -1 if disconnected</span>{"\n"}
              {"}"}
            </code>
          </pre>

          <div className="callout warn">
            <div className="callout-label">Edge Case: Disconnected Graphs</div>
            An MST only exists if the graph is connected. If{" "}
            <code className="ds-code">edgesUsed &lt; V - 1</code> (Kruskal) or some node has{" "}
            <code className="ds-code">!vis[i]</code> (Prim), the graph has multiple components
            (a Minimum Spanning Forest).
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "gdsu3",
      labelText: "Section 03",
      labelColor: tokens.accent4,
      title: "Bipartite Graphs & Kosaraju's SCC",
      navLabel: "Bipartite & SCC",
      render: () => (
        <>
          <h3 className="ds-h3">Bipartite Graph (2-Coloring)</h3>
          <p className="ds-p">
            Can you split all vertices into two teams (<code className="ds-code">0</code> and{" "}
            <code className="ds-code">1</code>) so every edge connects two{" "}
            <strong className="ds-strong">opposite-colored</strong> nodes? Run BFS/DFS from
            every uncolored component and assign <code className="ds-code">1 - color[u]</code>{" "}
            to neighbors. If any neighbor already has <code className="ds-code">color[v] == color[u]</code>,
            return <code className="ds-code">false</code>.
          </p>

          <div className="callout proof">
            <div className="callout-label">Odd-Cycle Theorem</div>
            A graph is <strong className="ds-strong">Bipartite</strong> if and only if it
            contains <strong className="ds-strong">no odd-length cycle</strong>. Trees and
            even-length cycles are always bipartite.
          </div>

          <h3 className="ds-h3">Kosaraju&apos;s Strongly Connected Components (SCC) — O(V + E)</h3>
          <p className="ds-p">
            <strong className="ds-strong">Intuition (One-Way City Traffic):</strong> In a{" "}
            <strong className="ds-strong">directed</strong> graph, an SCC is a maximal group of
            vertices where every vertex can reach every other vertex. If we run DFS naively from
            the wrong node, we might leak across a one-way bridge into another SCC!
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 540 135" width="100%" style={{ maxWidth: 540 }}>
              <defs>
                <marker id="scc-arr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill={tokens.accent4} />
                </marker>
                <marker id="scc-arr-r" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill={tokens.accent3} />
                </marker>
              </defs>

              {/* Original */}
              <text x="125" y="18" textAnchor="middle" fill={tokens.textSecondary} fontSize="11" fontWeight="700">
                1. Original: SCC₁ → SCC₂
              </text>
              <rect x="20" y="32" width="90" height="75" rx="10" fill="none" stroke={tokens.accent4} strokeDasharray="4,3" />
              <text x="65" y="73" textAnchor="middle" fill={tokens.accent4} fontSize="12" fontWeight="700">SCC₁ (0,1,2)</text>

              <line x1="112" y1="69" x2="146" y2="69" stroke={tokens.accent4} strokeWidth="2.2" markerEnd="url(#scc-arr)" />

              <rect x="150" y="32" width="85" height="75" rx="10" fill="none" stroke={tokens.accent2} strokeDasharray="4,3" />
              <text x="192" y="73" textAnchor="middle" fill={tokens.accent2} fontSize="12" fontWeight="700">SCC₂ (3,4)</text>

              {/* Reversed */}
              <text x="405" y="18" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontWeight="700">
                2. Transpose: SCC₁ ← SCC₂ (No Leak!)
              </text>
              <rect x="295" y="32" width="90" height="75" rx="10" fill="none" stroke={tokens.accent4} strokeDasharray="4,3" />
              <text x="340" y="73" textAnchor="middle" fill={tokens.accent4} fontSize="12" fontWeight="700">SCC₁ (0,1,2)</text>

              <line x1="422" y1="69" x2="388" y2="69" stroke={tokens.accent3} strokeWidth="2.2" markerEnd="url(#scc-arr-r)" />

              <rect x="425" y="32" width="85" height="75" rx="10" fill="none" stroke={tokens.accent2} strokeDasharray="4,3" />
              <text x="467" y="73" textAnchor="middle" fill={tokens.accent2} fontSize="12" fontWeight="700">SCC₂ (3,4)</text>
            </svg>
          </div>

          <ol className="ds-steps">
            <li><div><strong className="ds-strong">DFS + Stack:</strong> Run DFS on the original graph and push each node onto a <code className="ds-code">Stack</code> <em>after</em> all its neighbors finish (finish-time order).</div></li>
            <li><div><strong className="ds-strong">Transpose Graph:</strong> Reverse every directed edge <code className="ds-code">u → v</code> to <code className="ds-code">v → u</code>.</div></li>
            <li><div><strong className="ds-strong">DFS on Reversed Graph:</strong> Pop nodes from the stack; each unvisited node starts a DFS that carves out <strong className="ds-strong">one complete SCC</strong>.</div></li>
          </ol>

          <div className="trick-box">
            <div className="trick-title">Why Reversing Edges Works</div>
            The top of the finish-time stack is guaranteed to be in a{" "}
            <strong className="ds-strong">source SCC</strong> in the original graph (it can
            reach other SCCs, nothing reaches it). Reversing all edges turns it into a{" "}
            <strong className="ds-strong">sink SCC</strong> — so when Step 3 runs DFS from it,
            it stays trapped inside its own SCC!
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">int</span> <span className="fn">kosarajuSCC</span>(<span className="kw">int</span> V, <span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="type">Integer</span>&gt;&gt; adj) {"{\n"}
              {"  "}<span className="kw">boolean</span>[] vis = <span className="kw">new boolean</span>[V];{"\n"}
              {"  "}<span className="type">Stack</span>&lt;<span className="type">Integer</span>&gt; st = <span className="kw">new</span> <span className="type">Stack</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; V; i++) <span className="kw">if</span> (!vis[i]) <span className="fn">dfs1</span>(i, vis, adj, st);{"\n\n"}
              {"  "}<span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="type">Integer</span>&gt;&gt; rev = <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; V; i++) rev.<span className="fn">add</span>(<span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;());{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> u = <span className="num">0</span>; u &lt; V; u++) {"{\n"}
              {"    "}vis[u] = <span className="kw">false</span>;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> v : adj.<span className="fn">get</span>(u)) rev.<span className="fn">get</span>(v).<span className="fn">add</span>(u);{"\n"}
              {"  "}{"}\n\n"}
              {"  "}<span className="kw">int</span> sccCount = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">while</span> (!st.<span className="fn">isEmpty</span>()) {"{\n"}
              {"    "}<span className="kw">int</span> u = st.<span className="fn">pop</span>();{"\n"}
              {"    "}<span className="kw">if</span> (!vis[u]) {"{ "}sccCount++; <span className="fn">dfs2</span>(u, vis, rev); {"}\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">return</span> sccCount;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
