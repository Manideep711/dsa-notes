import React from "react";
import { tokens } from "../../../../tokens";

export const graphShortestPathTab = {
  id: "graphShortestPath",
  label: "Shortest Paths",
  colorVar: tokens.accent,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "gsp1",
      labelText: "Section 01",
      labelColor: tokens.accent,
      title: "Choosing the Right Shortest Path Algorithm",
      navLabel: "Algorithm Matrix",
      render: () => (
        <>
          <p className="ds-p">
            Not every shortest-path problem needs Dijkstra or Bellman-Ford. Pick the
            lightest algorithm whose invariants match the graph&apos;s{" "}
            <strong className="ds-strong">edge weights</strong>,{" "}
            <strong className="ds-strong">structure</strong>, and{" "}
            <strong className="ds-strong">query scope</strong>.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Weights</th>
                <th>Scope</th>
                <th>Time Complexity</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Plain BFS", "Unweighted / Unit (1)", "Single-Source", "O(V + E)", "tc-n"],
                ["0-1 BFS (Deque)", "0 or 1 only", "Single-Source", "O(V + E)", "tc-n"],
                ["DAG Topo + Relax", "Any (acyclic only)", "Single-Source", "O(V + E)", "tc-n"],
                ["Dijkstra (Min-Heap)", "Non-negative (w ≥ 0)", "Single-Source", "O((V + E) log V)", "tc-log"],
                ["Bellman-Ford", "Negative allowed + cycle check", "Single-Source", "O(V · E)", "tc-nlogn"],
                ["Floyd-Warshall", "Negative allowed (no neg cycle)", "All-Pairs", "O(V³)", "tc-bad"],
              ].map(([alg, w, sc, tc, cls]) => (
                <tr key={alg}>
                  <td><strong className="ds-strong">{alg}</strong></td>
                  <td>{w}</td>
                  <td>{sc}</td>
                  <td><span className={`tc ${cls}`}>{tc}</span></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">Quick Selection Rule</div>
            Unweighted → <strong className="ds-strong">BFS</strong>. Weights only{" "}
            <code className="ds-code">{"{0, 1}"}</code> →{" "}
            <strong className="ds-strong">0-1 BFS</strong> (push 0-edges to front, 1-edges to back of Deque).
            All <code className="ds-code">w ≥ 0</code> →{" "}
            <strong className="ds-strong">Dijkstra</strong>. Negative edges or cycle detection →{" "}
            <strong className="ds-strong">Bellman-Ford</strong>. All-pairs with small{" "}
            <code className="ds-code">V ≤ 400</code> →{" "}
            <strong className="ds-strong">Floyd-Warshall</strong>.
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "gsp2",
      labelText: "Section 02",
      labelColor: tokens.accent,
      title: "Dijkstra's Algorithm (Min-Heap)",
      navLabel: "Dijkstra",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Intuition (Greedy GPS):</strong> Imagine finding the
            fastest route from your home (<code className="ds-code">src</code>) to every city.
            If all roads have <strong className="ds-strong">non-negative</strong> travel times, the
            closest unsettled city in your priority queue cannot possibly get any shorter by
            detouring through a farther city. So we greedily lock in the minimum-distance
            vertex <code className="ds-code">u</code> and relax its neighbors: if{" "}
            <code className="ds-code">dist[u] + w &lt; dist[v]</code>, update{" "}
            <code className="ds-code">dist[v]</code> and push{" "}
            <code className="ds-code">(dist[v], v)</code> into the Min-Heap.
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 560 190" width="100%" style={{ maxWidth: 560 }}>
              <defs>
                <marker id="dijk-arr" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill={tokens.muted} />
                </marker>
                <marker id="dijk-arr-hi" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill={tokens.accent} />
                </marker>
              </defs>

              {/* Edges */}
              <line x1="76" y1="95" x2="188" y2="46" stroke={tokens.accent} strokeWidth="2.5" markerEnd="url(#dijk-arr-hi)" />
              <text x="122" y="58" fill={tokens.accent} fontSize="12" fontWeight="700">2</text>

              <line x1="76" y1="95" x2="188" y2="144" stroke={tokens.muted} strokeWidth="1.8" strokeDasharray="5,4" markerEnd="url(#dijk-arr)" />
              <text x="120" y="138" fill={tokens.muted} fontSize="12">6</text>

              <line x1="210" y1="62" x2="210" y2="128" stroke={tokens.accent} strokeWidth="2.5" markerEnd="url(#dijk-arr-hi)" />
              <text x="220" y="100" fill={tokens.accent} fontSize="12" fontWeight="700">3 (relax 6→5)</text>

              <line x1="230" y1="44" x2="368" y2="88" stroke={tokens.muted} strokeWidth="1.8" strokeDasharray="5,4" markerEnd="url(#dijk-arr)" />
              <text x="305" y="54" fill={tokens.muted} fontSize="12">5</text>

              <line x1="230" y1="148" x2="368" y2="104" stroke={tokens.accent} strokeWidth="2.5" markerEnd="url(#dijk-arr-hi)" />
              <text x="305" y="146" fill={tokens.accent} fontSize="12" fontWeight="700">1 (relax 7→6)</text>

              {/* Nodes */}
              {[
                { id: 0, x: 56, y: 95, d: "0", col: tokens.accent },
                { id: 1, x: 210, y: 40, d: "2", col: tokens.accent3 },
                { id: 2, x: 210, y: 150, d: "5", col: tokens.accent3 },
                { id: 3, x: 390, y: 95, d: "6", col: tokens.accent2 },
              ].map((n) => (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r="22" fill={tokens.surface2} stroke={n.col} strokeWidth="2.2" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="700">
                    {n.id}
                  </text>
                  <text x={n.x} y={n.y + 36} textAnchor="middle" fill={n.col} fontSize="11" fontWeight="600">
                    dist={n.d}
                  </text>
                </g>
              ))}

              <text x="445" y="74" fill={tokens.textSecondary} fontSize="11">Shortest Tree:</text>
              <text x="445" y="92" fill={tokens.accent} fontSize="11" fontWeight="600">0 → 1 (2)</text>
              <text x="445" y="109" fill={tokens.accent} fontSize="11" fontWeight="600">0 → 1 → 2 (5)</text>
              <text x="445" y="126" fill={tokens.accent} fontSize="11" fontWeight="600">0 → 1 → 2 → 3 (6)</text>
            </svg>
          </div>

          <h3 className="ds-h3">Dry Run (Source = 0)</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Popped (d, u)</th>
                <th>Action / Relaxations</th>
                <th>dist[0..3]</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["(0, 0)", "Relax 0→1 (2), 0→2 (6)", "[0, 2, 6, ∞]"],
                ["(2, 1)", "Relax 1→2 (2+3=5 < 6!), 1→3 (2+5=7)", "[0, 2, 5, 7]"],
                ["(5, 2)", "Relax 2→3 (5+1=6 < 7!)", "[0, 2, 5, 6]"],
                ["(6, 2)", "d=6 > dist[2]=5 → stale entry, skip!", "[0, 2, 5, 6]"],
                ["(6, 3)", "No outgoing edges; (7, 3) skipped next", "[0, 2, 5, 6]"],
              ].map(([pop, act, d], idx) => (
                <tr key={idx}>
                  <td><code className="ds-code">{pop}</code></td>
                  <td>{act}</td>
                  <td><code className="ds-code">{d}</code></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">Stale PQ Entry Trick</div>
            Because Java&apos;s <code className="ds-code">PriorityQueue</code> has no{" "}
            <code className="ds-code">decreaseKey()</code>, we push a new{" "}
            <code className="ds-code">(dist[v], v)</code> pair whenever a shorter path is found.
            When the older, larger pair is eventually popped,{" "}
            <code className="ds-code">if (d &gt; dist[u]) continue;</code> discards it in{" "}
            <strong className="ds-strong">O(1)</strong>.
          </div>

          <div className="callout warn">
            <div className="callout-label">Why Dijkstra Fails on Negative Weights</div>
            Dijkstra assumes that once a node is popped with the minimum distance, no
            future path can make it shorter. A negative edge later in the graph violates
            that greedy invariant (use Bellman-Ford instead).
          </div>

          <div className="callout info">
            <div className="callout-label">Try It Live</div>
            Open <strong>Algorithm Lab → Dijkstra Shortest Path</strong> in the topbar to watch edge relaxations and <code className="ds-code">dist[]</code> updates step by step!
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">int</span>[] <span className="fn">dijkstra</span>(<span className="kw">int</span> V, <span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="kw">int</span>[]&gt;&gt; adj, <span className="kw">int</span> src) {"{\n"}
              {"  "}<span className="kw">int</span>[] dist = <span className="kw">new int</span>[V];{"\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">fill</span>(dist, <span className="type">Integer</span>.MAX_VALUE);{"\n"}
              {"  "}dist[src] = <span className="num">0</span>;{"\n\n"}
              {"  "}<span className="type">PriorityQueue</span>&lt;<span className="kw">int</span>[]&gt; pq = <span className="kw">new</span> <span className="type">PriorityQueue</span>&lt;&gt;((a, b) -&gt; a[<span className="num">0</span>] - b[<span className="num">0</span>]);{"\n"}
              {"  "}pq.<span className="fn">offer</span>(<span className="kw">new int</span>[] {"{"} <span className="num">0</span>, src {"}"});{"\n\n"}
              {"  "}<span className="kw">while</span> (!pq.<span className="fn">isEmpty</span>()) {"{\n"}
              {"    "}<span className="kw">int</span>[] cur = pq.<span className="fn">poll</span>();{"\n"}
              {"    "}<span className="kw">int</span> d = cur[<span className="num">0</span>], u = cur[<span className="num">1</span>];{"\n"}
              {"    "}<span className="kw">if</span> (d &gt; dist[u]) <span className="kw">continue</span>; <span className="cm">// skip stale PQ entry</span>{"\n\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span>[] edge : adj.<span className="fn">get</span>(u)) {"{\n"}
              {"      "}<span className="kw">int</span> v = edge[<span className="num">0</span>], w = edge[<span className="num">1</span>];{"\n"}
              {"      "}<span className="kw">if</span> (dist[u] + w &lt; dist[v]) {"{\n"}
              {"        "}dist[v] = dist[u] + w;{"\n"}
              {"        "}pq.<span className="fn">offer</span>(<span className="kw">new int</span>[] {"{"} dist[v], v {"}"});{"\n"}
              {"      "}{"}\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">return</span> dist;{"\n"}
              {"}"}
            </code>
          </pre>

          <p className="ds-p">
            <strong className="ds-strong">Complexity:</strong> Time{" "}
            <span className="tc tc-log">O((V + E) log V)</span> (at most <code className="ds-code">E</code>{" "}
            relaxations push to the heap); Space <span className="tc tc-n">O(V + E)</span> for adjacency list,{" "}
            <code className="ds-code">dist[]</code>, and heap.
          </p>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "gsp3",
      labelText: "Section 03",
      labelColor: tokens.accent,
      title: "Bellman-Ford Algorithm (Negative Weights & Cycles)",
      navLabel: "Bellman-Ford",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Intuition (Hop-by-Hop Ripple):</strong> Any simple
            shortest path in a graph of <code className="ds-code">V</code> vertices can have
            at most <code className="ds-code">V - 1</code> edges. Unlike Dijkstra, Bellman-Ford
            does not greedily lock nodes; instead, it relaxes <strong className="ds-strong">all E edges</strong>{" "}
            in <strong className="ds-strong">V - 1</strong> full passes, propagating shortest
            distances even when negative edge weights exist.
          </p>

          <div className="trick-box">
            <div className="trick-title">Why V - 1 Passes + The V-th Pass Check</div>
            After <code className="ds-code">k</code> passes, every shortest path using at most{" "}
            <code className="ds-code">k</code> edges is guaranteed to be found. Therefore, after{" "}
            <code className="ds-code">V - 1</code> passes, all simple shortest paths are final.
            If a <strong className="ds-strong">V-th pass</strong> still reduces any{" "}
            <code className="ds-code">dist[v]</code>, a{" "}
            <strong className="ds-strong">negative-weight cycle</strong> exists!
          </div>

          <h3 className="ds-h3">Dry Run (V = 4, Edges: 0→1 (4), 0→2 (5), 2→1 (-3), 1→3 (2))</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Pass</th>
                <th>Relaxations Applied</th>
                <th>dist[0..3]</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Init", "Source = 0", "[0, ∞, ∞, ∞]"],
                ["Pass 1", "0→1 (4), 0→2 (5), 2→1 (5-3=2), 1→3 (2+2=4)", "[0, 2, 5, 4]"],
                ["Pass 2", "No distance decreases (converged early)", "[0, 2, 5, 4]"],
                ["Pass 3", "No distance decreases", "[0, 2, 5, 4]"],
                ["V-th Check", "No edge relaxes → No negative cycle", "Return [0, 2, 5, 4]"],
              ].map(([p, act, d]) => (
                <tr key={p}>
                  <td><strong className="ds-strong">{p}</strong></td>
                  <td>{act}</td>
                  <td><code className="ds-code">{d}</code></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="callout warn">
            <div className="callout-label">Two Classic Pitfalls</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                Always guard with <code className="ds-code">if (dist[u] != INF &amp;&amp; dist[u] + wt &lt; dist[v])</code>{" "}
                so unreachable nodes (<code className="ds-code">INF</code>) don&apos;t overflow or relax neighbors via negative weights.
              </li>
              <li>
                Designed for <strong className="ds-strong">directed</strong> graphs. In an undirected graph, a single negative edge{" "}
                <code className="ds-code">(u, v)</code> immediately creates a negative cycle (<code className="ds-code">u → v → u</code>).
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">int</span>[] <span className="fn">bellmanFord</span>(<span className="kw">int</span> V, <span className="kw">int</span>[][] edges, <span className="kw">int</span> src) {"{\n"}
              {"  "}<span className="kw">final int</span> INF = (<span className="kw">int</span>) <span className="num">1e8</span>;{"\n"}
              {"  "}<span className="kw">int</span>[] dist = <span className="kw">new int</span>[V];{"\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">fill</span>(dist, INF);{"\n"}
              {"  "}dist[src] = <span className="num">0</span>;{"\n\n"}
              {"  "}<span className="cm">// Relax all edges V - 1 times</span>{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; V - <span className="num">1</span>; i++) {"{\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span>[] e : edges) {"{\n"}
              {"      "}<span className="kw">int</span> u = e[<span className="num">0</span>], v = e[<span className="num">1</span>], wt = e[<span className="num">2</span>];{"\n"}
              {"      "}<span className="kw">if</span> (dist[u] != INF &amp;&amp; dist[u] + wt &lt; dist[v]) {"{\n"}
              {"        "}dist[v] = dist[u] + wt;{"\n"}
              {"      "}{"}\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n\n"}
              {"  "}<span className="cm">// V-th pass: check for negative weight cycle</span>{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span>[] e : edges) {"{\n"}
              {"    "}<span className="kw">int</span> u = e[<span className="num">0</span>], v = e[<span className="num">1</span>], wt = e[<span className="num">2</span>];{"\n"}
              {"    "}<span className="kw">if</span> (dist[u] != INF &amp;&amp; dist[u] + wt &lt; dist[v]) {"{\n"}
              {"      "}<span className="kw">return new int</span>[] {"{"} -<span className="num">1</span> {"}"}; <span className="cm">// negative cycle detected</span>{"\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">return</span> dist;{"\n"}
              {"}"}
            </code>
          </pre>

          <p className="ds-p">
            <strong className="ds-strong">Complexity:</strong> Time{" "}
            <span className="tc tc-nlogn">O(V · E)</span>; Space{" "}
            <span className="tc tc-n">O(V)</span>.
          </p>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "gsp4",
      labelText: "Section 04",
      labelColor: tokens.accent,
      title: "Floyd-Warshall Algorithm (All-Pairs Shortest Path)",
      navLabel: "Floyd-Warshall",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Intuition (Via-City DP):</strong> Instead of running
            Dijkstra from every node, Floyd-Warshall builds an{" "}
            <code className="ds-code">n × n</code> distance matrix by asking for every
            intermediate stopover <code className="ds-code">k</code>:{" "}
            <em>&ldquo;Is going <code className="ds-code">i → k → j</code> cheaper than my current best <code className="ds-code">i → j</code>?&rdquo;</em>
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 460 140" width="100%" style={{ maxWidth: 460 }}>
              <defs>
                <marker id="fw-arr" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill={tokens.accent2} />
                </marker>
                <marker id="fw-arr-d" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill={tokens.muted} />
                </marker>
              </defs>

              <line x1="78" y1="100" x2="210" y2="34" stroke={tokens.accent2} strokeWidth="2.2" markerEnd="url(#fw-arr)" />
              <text x="124" y="56" fill={tokens.accent2} fontSize="11" fontWeight="700">dist[i][k]</text>

              <line x1="248" y1="34" x2="380" y2="100" stroke={tokens.accent2} strokeWidth="2.2" markerEnd="url(#fw-arr)" />
              <text x="295" y="56" fill={tokens.accent2} fontSize="11" fontWeight="700">dist[k][j]</text>

              <line x1="82" y1="108" x2="378" y2="108" stroke={tokens.muted} strokeWidth="1.8" strokeDasharray="5,4" markerEnd="url(#fw-arr-d)" />
              <text x="230" y="128" textAnchor="middle" fill={tokens.muted} fontSize="11">
                dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
              </text>

              {[
                { label: "i", x: 60, y: 108, col: tokens.text },
                { label: "k", x: 230, y: 26, col: tokens.accent2 },
                { label: "j", x: 400, y: 108, col: tokens.text },
              ].map((n) => (
                <g key={n.label}>
                  <circle cx={n.x} cy={n.y} r="18" fill={tokens.surface2} stroke={n.col} strokeWidth="2" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="700">
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Why k MUST Be the Outermost Loop + Cycle Check</div>
            <code className="ds-code">k</code> represents the DP phase:{" "}
            <em>&ldquo;shortest paths using only intermediate nodes from {"{0..k}"}&rdquo;</em>.
            Putting <code className="ds-code">k</code> inside <code className="ds-code">i, j</code>{" "}
            breaks the DP state transition and gives wrong answers. After all phases finish, if{" "}
            <code className="ds-code">dist[i][i] &lt; 0</code> for any vertex{" "}
            <code className="ds-code">i</code>, a <strong className="ds-strong">negative cycle</strong> exists!
          </div>

          <div className="callout warn">
            <div className="callout-label">Overflow &amp; Sentinel Guard</div>
            If a problem represents missing edges as <code className="ds-code">-1</code>, convert{" "}
            <code className="ds-code">-1 → INF (1e9)</code> (and set{" "}
            <code className="ds-code">matrix[i][i] = 0</code>) before the triple loop, and check{" "}
            <code className="ds-code">matrix[i][k] != INF &amp;&amp; matrix[k][j] != INF</code>{" "}
            before adding so negative edges can&apos;t relax <code className="ds-code">INF</code>.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">void</span> <span className="fn">floydWarshall</span>(<span className="kw">int</span>[][] matrix) {"{\n"}
              {"  "}<span className="kw">int</span> n = matrix.length, INF = (<span className="kw">int</span>) <span className="num">1e9</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> j = <span className="num">0</span>; j &lt; n; j++) {"{\n"}
              {"      "}<span className="kw">if</span> (matrix[i][j] == -<span className="num">1</span>) matrix[i][j] = INF;{"\n"}
              {"      "}<span className="kw">if</span> (i == j) matrix[i][j] = <span className="num">0</span>;{"\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> k = <span className="num">0</span>; k &lt; n; k++) {"{\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{\n"}
              {"      "}<span className="kw">for</span> (<span className="kw">int</span> j = <span className="num">0</span>; j &lt; n; j++) {"{\n"}
              {"        "}<span className="kw">if</span> (matrix[i][k] != INF &amp;&amp; matrix[k][j] != INF) {"{\n"}
              {"          "}matrix[i][j] = <span className="type">Math</span>.<span className="fn">min</span>(matrix[i][j], matrix[i][k] + matrix[k][j]);{"\n"}
              {"        "}{"}\n"}
              {"      "}{"}\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n\n"}
              {"  "}<span className="cm">// Optional: check matrix[i][i] &lt; 0 for negative cycle</span>{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> j = <span className="num">0</span>; j &lt; n; j++) {"{\n"}
              {"      "}<span className="kw">if</span> (matrix[i][j] == INF) matrix[i][j] = -<span className="num">1</span>;{"\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n"}
              {"}"}
            </code>
          </pre>

          <p className="ds-p">
            <strong className="ds-strong">Complexity:</strong> Time{" "}
            <span className="tc tc-bad">O(V³)</span>; Space{" "}
            <span className="tc tc-nlogn">O(V²)</span> (in-place on the adjacency matrix).
          </p>
        </>
      ),
    },
  ],
};
