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
      title: "Graph Fundamentals & Representations",
      navLabel: "Representations",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Graph</strong> <code className="ds-code">G = (V, E)</code>{" "}
            consists of vertices <code className="ds-code">V</code> and edges{" "}
            <code className="ds-code">E</code>. Unlike trees, graphs can contain cycles,
            disconnected components, and have no designated root.
          </p>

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

          <pre className="ds-pre">
            <code>
              <span className="cm">// Building an undirected adjacency list for V nodes (0..V-1)</span>{"\n"}
              <span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="type">Integer</span>&gt;&gt; adj = <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              <span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; V; i++) adj.<span className="fn">add</span>(<span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;());{"\n"}
              <span className="kw">for</span> (<span className="kw">int</span>[] e : edges) {"{\n"}
              {"  "}adj.<span className="fn">get</span>(e[<span className="num">0</span>]).<span className="fn">add</span>(e[<span className="num">1</span>]);{"\n"}
              {"  "}adj.<span className="fn">get</span>(e[<span className="num">1</span>]).<span className="fn">add</span>(e[<span className="num">0</span>]); <span className="cm">// omit for directed graph</span>{"\n"}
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
            maintain a <code className="ds-code">boolean[] vis</code> array and loop over
            every vertex <code className="ds-code">0..V-1</code>.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">BFS (QUEUE · LEVEL-BY-LEVEL)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Mark <code className="ds-code">vis[nbr] = true</code>{" "}
                <strong className="ds-strong">when enqueueing</strong> (not when polling)
                to prevent duplicate entries in the queue. Guarantees shortest path in
                unweighted graphs.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>DFS (RECURSION / STACK)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Explores one branch as deep as possible before backtracking. Ideal for
                connected components, cycle detection, and topological ordering.
              </p>
            </div>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">void</span> <span className="fn">bfs</span>(<span className="kw">int</span> start, <span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="type">Integer</span>&gt;&gt; adj, <span className="kw">boolean</span>[] vis) {"{\n"}
              {"  "}<span className="type">Queue</span>&lt;<span className="type">Integer</span>&gt; q = <span className="kw">new</span> <span className="type">LinkedList</span>&lt;&gt;();{"\n"}
              {"  "}q.<span className="fn">offer</span>(start); vis[start] = <span className="kw">true</span>;{"\n"}
              {"  "}<span className="kw">while</span> (!q.<span className="fn">isEmpty</span>()) {"{\n"}
              {"    "}<span className="kw">int</span> u = q.<span className="fn">poll</span>();{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> v : adj.<span className="fn">get</span>(u)) {"{\n"}
              {"      "}<span className="kw">if</span> (!vis[v]) {"{ "}vis[v] = <span className="kw">true</span>; q.<span className="fn">offer</span>(v); {"}\n"}
              {"    }\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          <div className="formula">
            <div className="formula-label">Traversal Complexity (Adjacency List)</div>
            Time: O(V + E) · Space: O(V) for visited + queue/recursion stack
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
            where each cell has 4 (or 8) neighbors using direction vectors{" "}
            <code className="ds-code">dirs = {`{{-1,0},{1,0},{0,-1},{0,1}}`}</code>.
          </p>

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
                ["Number of Islands", "DFS / BFS per unvisited '1'", "Sink visited land ('1' → '0') in-place to save O(mn) vis space"],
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
