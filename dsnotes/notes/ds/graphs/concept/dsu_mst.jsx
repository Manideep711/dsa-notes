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
            DSU tracks dynamic connected components in near-constant{" "}
            <span className="tc tc-1">O(α(n))</span> amortized time using two
            optimizations: <strong className="ds-strong">Path Compression</strong> in{" "}
            <code className="ds-code">find()</code> and{" "}
            <strong className="ds-strong">Union by Rank/Size</strong> in{" "}
            <code className="ds-code">union()</code>.
          </p>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">DSU</span> {"{\n"}
              {"  "}<span className="kw">int</span>[] parent, size;{"\n"}
              {"  "}<span className="fn">DSU</span>(<span className="kw">int</span> n) {"{\n"}
              {"    "}parent = <span className="kw">new int</span>[n]; size = <span className="kw">new int</span>[n];{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{ "}parent[i] = i; size[i] = <span className="num">1</span>; {"}\n"}
              {"  }\n"}
              {"  "}<span className="kw">int</span> <span className="fn">find</span>(<span className="kw">int</span> x) {"{\n"}
              {"    "}<span className="kw">if</span> (parent[x] != x) parent[x] = <span className="fn">find</span>(parent[x]); <span className="cm">// path compression</span>{"\n"}
              {"    "}<span className="kw">return</span> parent[x];{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">boolean</span> <span className="fn">union</span>(<span className="kw">int</span> a, <span className="kw">int</span> b) {"{\n"}
              {"    "}<span className="kw">int</span> pa = <span className="fn">find</span>(a), pb = <span className="fn">find</span>(b);{"\n"}
              {"    "}<span className="kw">if</span> (pa == pb) <span className="kw">return false</span>; <span className="cm">// already connected (cycle!)</span>{"\n"}
              {"    "}<span className="kw">if</span> (size[pa] &lt; size[pb]) {"{ "}parent[pa] = pb; size[pb] += size[pa]; {"}\n"}
              {"    "}<span className="kw">else</span> {"{ "}parent[pb] = pa; size[pa] += size[pb]; {"}\n"}
              {"    "}<span className="kw">return true</span>;{"\n"}
              {"  }\n"}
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
      title: "Bipartite Graphs & Kosaraju's SCC",
      navLabel: "Bipartite & SCC",
      render: () => (
        <>
          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">BIPARTITE GRAPH (2-COLORING)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Color vertices <code className="ds-code">0</code> and{" "}
                <code className="ds-code">1</code> via BFS/DFS. If any adjacent neighbor
                already has the same color, the graph has an{" "}
                <strong className="ds-strong">odd-length cycle</strong> and is NOT bipartite.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>KOSARAJU'S SCC — O(V + E)</h4>
              <ol className="ds-steps" style={{ marginBottom: 0 }}>
                <li><div>Sort vertices by finish time (DFS + Stack).</div></li>
                <li><div>Reverse all directed edges (transpose graph).</div></li>
                <li><div>Pop from stack &amp; DFS on reversed graph → each DFS tree is one SCC.</div></li>
              </ol>
            </div>
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "gdsu3",
      labelText: "Section 03",
      labelColor: tokens.accent4,
      title: "Minimum Spanning Tree — Prim's vs. Kruskal's",
      navLabel: "Prim's & Kruskal's",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Spanning Tree</strong> connects all{" "}
            <code className="ds-code">V</code> vertices using exactly{" "}
            <code className="ds-code">V - 1</code> edges with no cycles. An MST
            minimizes the total edge weight.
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
                <td><strong className="ds-strong">Prim's</strong></td>
                <td>Min-Heap <code className="ds-code">(weight, node)</code> + <code className="ds-code">vis[]</code></td>
                <td><span className="tc tc-nlogn">O(E log V)</span></td>
                <td>Dense graphs</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Kruskal's</strong></td>
                <td>Sort Edges + <code className="ds-code">DSU</code></td>
                <td><span className="tc tc-nlogn">O(E log E)</span></td>
                <td>Sparse graphs / edge-list input</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
