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
                ["Plain BFS", "Unweighted / Unit (1)", "Single-Source", "O(V + E)"],
                ["0-1 BFS (Deque)", "0 or 1 only", "Single-Source", "O(V + E)"],
                ["Dijkstra (Min-Heap)", "Non-negative (w ≥ 0)", "Single-Source", "O((V + E) log V)"],
                ["Bellman-Ford", "Negative allowed + cycle check", "Single-Source", "O(V · E)"],
                ["Floyd-Warshall", "Negative allowed (no neg cycle)", "All-Pairs", "O(V³)"],
              ].map(([alg, w, sc, tc]) => (
                <tr key={alg}>
                  <td><strong className="ds-strong">{alg}</strong></td>
                  <td>{w}</td>
                  <td>{sc}</td>
                  <td><span className="tc tc-log">{tc}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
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
            Dijkstra greedily picks the <strong className="ds-strong">unsettled vertex with the smallest tentative distance</strong>{" "}
            using a Min-Heap <code className="ds-code">(dist, node)</code> and relaxes
            all outgoing edges: if <code className="ds-code">dist[u] + w &lt; dist[v]</code>,
            update <code className="ds-code">dist[v]</code> and push to the heap.
          </p>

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
              <span className="kw">int</span>[] dist = <span className="kw">new int</span>[V];{"\n"}
              <span className="type">Arrays</span>.<span className="fn">fill</span>(dist, <span className="type">Integer</span>.MAX_VALUE);{"\n"}
              dist[src] = <span className="num">0</span>;{"\n"}
              <span className="type">PriorityQueue</span>&lt;<span className="kw">int</span>[]&gt; pq = <span className="kw">new</span> <span className="type">PriorityQueue</span>&lt;&gt;((a, b) -&gt; a[<span className="num">0</span>] - b[<span className="num">0</span>]);{"\n"}
              pq.<span className="fn">offer</span>(<span className="kw">new int</span>[] {"{ "} <span className="num">0</span>, src {" }"});{"\n\n"}
              <span className="kw">while</span> (!pq.<span className="fn">isEmpty</span>()) {"{\n"}
              {"  "}<span className="kw">int</span>[] cur = pq.<span className="fn">poll</span>();{"\n"}
              {"  "}<span className="kw">int</span> d = cur[<span className="num">0</span>], u = cur[<span className="num">1</span>];{"\n"}
              {"  "}<span className="kw">if</span> (d &gt; dist[u]) <span className="kw">continue</span>; <span className="cm">// skip stale PQ entry</span>{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span>[] edge : adj.<span className="fn">get</span>(u)) {"{\n"}
              {"    "}<span className="kw">int</span> v = edge[<span className="num">0</span>], w = edge[<span className="num">1</span>];{"\n"}
              {"    "}<span className="kw">if</span> (dist[u] + w &lt; dist[v]) {"{\n"}
              {"      "}dist[v] = dist[u] + w;{"\n"}
              {"      "}pq.<span className="fn">offer</span>(<span className="kw">new int</span>[] {"{ "} dist[v], v {" }"});{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "gsp3",
      labelText: "Section 03",
      labelColor: tokens.accent,
      title: "Bellman-Ford & Floyd-Warshall",
      navLabel: "Bellman-Ford & Floyd",
      render: () => (
        <>
          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">BELLMAN-FORD — O(V · E)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Relax all <code className="ds-code">E</code> edges{" "}
                <strong className="ds-strong">V - 1 times</strong>. Run 1 extra{" "}
                <code className="ds-code">V</code>-th pass: if any distance still
                decreases, a <strong className="ds-strong">negative weight cycle</strong>{" "}
                exists.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>FLOYD-WARSHALL — O(V³)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                All-pairs DP via intermediate vertex <code className="ds-code">k</code>:{" "}
                <code className="ds-code">dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])</code>.
                Loop <code className="ds-code">k</code> MUST be the outermost loop.
              </p>
            </div>
          </div>
        </>
      ),
    },
  ],
};
