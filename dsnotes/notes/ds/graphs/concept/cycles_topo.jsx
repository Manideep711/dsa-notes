import React from "react";
import { tokens } from "../../../../tokens";

export const graphCyclesTopoTab = {
  id: "graphCyclesTopo",
  label: "Cycles & Topo Sort",
  colorVar: tokens.accent2,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "gct1",
      labelText: "Section 01",
      labelColor: tokens.accent2,
      title: "Cycle Detection in Undirected Graphs (DFS)",
      navLabel: "Undirected Cycles",
      render: () => (
        <>
          <p className="ds-p">
            In an undirected graph, every edge <code className="ds-code">(u, v)</code>{" "}
            is stored in <strong className="ds-strong">both</strong> adjacency lists{" "}
            <code className="ds-code">adj[u]</code> and{" "}
            <code className="ds-code">adj[v]</code>. So stepping from{" "}
            <code className="ds-code">parent</code> to <code className="ds-code">src</code>{" "}
            and seeing <code className="ds-code">parent</code> again is{" "}
            <strong className="ds-strong">not</strong> a cycle. A cycle exists only when
            we encounter an already-visited neighbor{" "}
            <code className="ds-code">neighbour != parent</code>.
          </p>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 155" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              {/* Left: No Cycle */}
              <text x="16" y="20" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                No Cycle (neighbour == parent skipped)
              </text>
              <line x1="65" y1="75" x2="135" y2="75" stroke={tokens.accent3} strokeWidth="2" />
              <line x1="135" y1="75" x2="205" y2="75" stroke={tokens.accent3} strokeWidth="2" />
              {[
                { id: 0, x: 65, y: 75 },
                { id: 1, x: 135, y: 75 },
                { id: 2, x: 205, y: 75 },
              ].map((n) => (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r="16" fill="#18181c" stroke={tokens.accent3} strokeWidth="2" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="12" fontWeight="700">
                    {n.id}
                  </text>
                </g>
              ))}
              <text x="135" y="116" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="10">
                1 sees 0 (visited), but 0 == parent → skip!
              </text>

              {/* Right: Cycle */}
              <text x="295" y="20" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                Cycle Found (visited &amp;&amp; nbr != parent)
              </text>
              <line x1="350" y1="52" x2="310" y2="108" stroke={tokens.accent2} strokeWidth="2" />
              <line x1="310" y1="108" x2="410" y2="108" stroke={tokens.accent2} strokeWidth="2" />
              <line x1="410" y1="108" x2="350" y2="52" stroke={tokens.accent} strokeWidth="2" strokeDasharray="5 3" />
              {[
                { id: 0, x: 350, y: 52 },
                { id: 1, x: 310, y: 108 },
                { id: 2, x: 410, y: 108 },
              ].map((n) => (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r="16" fill="#18181c" stroke={tokens.accent2} strokeWidth="2" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="12" fontWeight="700">
                    {n.id}
                  </text>
                </g>
              ))}
              <text x="415" y="138" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="10">
                2 (parent=1) sees 0 (visited, 0≠1) → CYCLE!
              </text>
            </svg>
          </figure>

          <div className="trick-box">
            <div className="trick-title">ShashCode Edge-Case Checklist (Undirected DFS)</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Disconnected Components:</strong> Never start
                DFS from node <code className="ds-code">0</code> alone! Loop{" "}
                <code className="ds-code">for (int i = 0; i &lt; V; i++)</code> and call{" "}
                <code className="ds-code">checkIfCycle(i, -1, adj, visited)</code> whenever{" "}
                <code className="ds-code">!visited[i]</code>.
              </li>
              <li>
                <strong className="ds-strong">Initial Parent:</strong> Pass{" "}
                <code className="ds-code">-1</code> as parent for the root of each
                component.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Undirected Cycle Detection using DFS (ShashCode)</span>{"\n"}
              <span className="kw">public boolean</span> <span className="fn">checkIfCycle</span>(<span className="kw">int</span> src, <span className="kw">int</span> parent, <span className="type">ArrayList</span>&lt;<span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt;&gt; adj, <span className="kw">boolean</span>[] visited) {"{\n"}
              {"  "}visited[src] = <span className="kw">true</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> neighbour : adj.<span className="fn">get</span>(src)) {"{\n"}
              {"    "}<span className="kw">if</span> (neighbour == parent) <span className="kw">continue</span>;{"\n"}
              {"    "}<span className="kw">if</span> (visited[neighbour]) <span className="kw">return true</span>;{"\n"}
              {"    "}<span className="kw">else if</span> (<span className="fn">checkIfCycle</span>(neighbour, src, adj, visited)) <span className="kw">return true</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return false</span>;{"\n"}
              {"}\n\n"}
              <span className="kw">public boolean</span> <span className="fn">isCycle</span>(<span className="kw">int</span> V, <span className="type">ArrayList</span>&lt;<span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt;&gt; adj) {"{\n"}
              {"  "}<span className="kw">boolean</span>[] visited = <span className="kw">new boolean</span>[V];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; V; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (!visited[i] &amp;&amp; <span className="fn">checkIfCycle</span>(i, -<span className="num">1</span>, adj, visited)) <span className="kw">return true</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return false</span>;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "gct2",
      labelText: "Section 02",
      labelColor: tokens.accent2,
      title: "Cycle Detection in Directed Graphs (visited + pathVisited)",
      navLabel: "Directed Cycles",
      render: () => (
        <>
          <div className="callout warn">
            <div className="callout-label">Why Undirected Logic Fails on Directed Graphs</div>
            In a directed graph (<code className="ds-code">0 → 1 → 2</code> and{" "}
            <code className="ds-code">0 → 2</code>), DFS visits{" "}
            <code className="ds-code">0 → 1 → 2</code>, backtracks out of{" "}
            <code className="ds-code">2</code> and <code className="ds-code">1</code>,
            and then explores <code className="ds-code">0 → 2</code>. Reaching already-visited{" "}
            <code className="ds-code">2</code> is <strong className="ds-strong">NOT</strong>{" "}
            a cycle! A directed cycle exists <strong className="ds-strong">only</strong> if{" "}
            <code className="ds-code">neighbour</code> is still on the{" "}
            <strong className="ds-strong">current recursion path</strong>.
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 155" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <defs>
                <marker id="gct-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent3} />
                </marker>
                <marker id="gct-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent} />
                </marker>
              </defs>

              {/* Left: Diamond DAG (No Cycle) */}
              <text x="16" y="20" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                DAG: vis[2]=T, pathVis[2]=F → NO Cycle
              </text>
              <line x1="65" y1="60" x2="120" y2="60" stroke={tokens.accent3} strokeWidth="2" markerEnd="url(#gct-arr)" />
              <line x1="150" y1="60" x2="205" y2="60" stroke={tokens.accent3} strokeWidth="2" markerEnd="url(#gct-arr)" />
              <path d="M 55 76 Q 135 128 212 76" fill="none" stroke={tokens.accent3} strokeWidth="2" markerEnd="url(#gct-arr)" />
              {[
                { id: 0, x: 50, y: 60 },
                { id: 1, x: 135, y: 60 },
                { id: 2, x: 220, y: 60 },
              ].map((n) => (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r="15" fill="#18181c" stroke={tokens.accent3} strokeWidth="2" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="12" fontWeight="700">
                    {n.id}
                  </text>
                </g>
              ))}
              <text x="135" y="138" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="10">
                0 → 2 sees vis[2]=T, pathVis[2]=F (safe!)
              </text>

              {/* Right: Directed Cycle */}
              <text x="295" y="20" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                Directed Cycle: pathVis[0]=T → CYCLE!
              </text>
              <line x1="340" y1="60" x2="395" y2="60" stroke={tokens.accent2} strokeWidth="2" markerEnd="url(#gct-arr)" />
              <line x1="425" y1="60" x2="480" y2="60" stroke={tokens.accent2} strokeWidth="2" markerEnd="url(#gct-arr)" />
              <path d="M 488 76 Q 410 128 332 76" fill="none" stroke={tokens.accent} strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#gct-arr-red)" />
              {[
                { id: 0, x: 325, y: 60 },
                { id: 1, x: 410, y: 60 },
                { id: 2, x: 495, y: 60 },
              ].map((n) => (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r="15" fill="#18181c" stroke={tokens.accent2} strokeWidth="2" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="12" fontWeight="700">
                    {n.id}
                  </text>
                </g>
              ))}
              <text x="410" y="138" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="10">
                2 → 0 sees pathVis[0]=T → return true!
              </text>
            </svg>
          </figure>

          <p className="ds-p">
            Maintain two boolean arrays: <code className="ds-code">visited[]</code> (ever
            visited across all DFS calls) and <code className="ds-code">pathVisited[]</code>{" "}
            (currently active in the recursion stack). Set{" "}
            <code className="ds-code">pathVisited[src] = false</code> when backtracking out
            of <code className="ds-code">src</code>.
          </p>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Directed Cycle Detection using DFS (ShashCode)</span>{"\n"}
              <span className="kw">public boolean</span> <span className="fn">dfs</span>(<span className="kw">int</span> src, <span className="kw">boolean</span>[] visited, <span className="type">ArrayList</span>&lt;<span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt;&gt; adj, <span className="kw">boolean</span>[] pathVisited) {"{\n"}
              {"  "}visited[src] = <span className="kw">true</span>;{"\n"}
              {"  "}pathVisited[src] = <span className="kw">true</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> neighbour : adj.<span className="fn">get</span>(src)) {"{\n"}
              {"    "}<span className="kw">if</span> (pathVisited[neighbour]) <span className="kw">return true</span>; <span className="cm">// back-edge in current path</span>{"\n"}
              {"    "}<span className="kw">else if</span> (visited[neighbour]) <span className="kw">continue</span>; <span className="cm">// already explored safely</span>{"\n"}
              {"    "}<span className="kw">else if</span> (<span className="fn">dfs</span>(neighbour, visited, adj, pathVisited)) <span className="kw">return true</span>;{"\n"}
              {"  }\n"}
              {"  "}pathVisited[src] = <span className="kw">false</span>; <span className="cm">// backtrack</span>{"\n"}
              {"  "}<span className="kw">return false</span>;{"\n"}
              {"}\n\n"}
              <span className="kw">public boolean</span> <span className="fn">isCyclic</span>(<span className="kw">int</span> V, <span className="type">ArrayList</span>&lt;<span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt;&gt; adj) {"{\n"}
              {"  "}<span className="kw">boolean</span>[] visited = <span className="kw">new boolean</span>[V];{"\n"}
              {"  "}<span className="kw">boolean</span>[] pathVisited = <span className="kw">new boolean</span>[V];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; V; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (!visited[i] &amp;&amp; <span className="fn">dfs</span>(i, visited, adj, pathVisited)) <span className="kw">return true</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return false</span>;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "gct3",
      labelText: "Section 03",
      labelColor: tokens.accent2,
      title: "Topological Sort — Kahn's Algorithm (BFS) & Cycle Check",
      navLabel: "Topological Sort",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Topological Ordering</strong> is a linear
            ordering of vertices in a <strong className="ds-strong">DAG</strong> (Directed
            Acyclic Graph) such that for every directed edge{" "}
            <code className="ds-code">u → v</code>, <code className="ds-code">u</code>{" "}
            appears before <code className="ds-code">v</code> (think: course
            prerequisites — finish <code className="ds-code">u</code> before taking{" "}
            <code className="ds-code">v</code>).
          </p>

          <ol className="ds-steps">
            <li><div>Compute <code className="ds-code">indegree[v]++</code> for every directed edge <code className="ds-code">u → v</code>.</div></li>
            <li><div>Enqueue all vertices with <code className="ds-code">indegree[i] == 0</code> (no prerequisites left).</div></li>
            <li><div>Poll <code className="ds-code">node</code>, append to <code className="ds-code">res</code>, and decrement <code className="ds-code">indegree[neighbour]--</code>. Whenever <code className="ds-code">indegree[neighbour] == 0</code>, enqueue it.</div></li>
          </ol>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 155" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <defs>
                <marker id="kahn-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent2} />
                </marker>
              </defs>
              <text x="16" y="20" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                Kahn&apos;s Algorithm Dry Run: 0→2, 1→2, 2→3 (indegree: [0, 0, 2, 1])
              </text>
              <line x1="65" y1="52" x2="145" y2="85" stroke={tokens.accent2} strokeWidth="2" markerEnd="url(#kahn-arr)" />
              <line x1="65" y1="118" x2="145" y2="85" stroke={tokens.accent2} strokeWidth="2" markerEnd="url(#kahn-arr)" />
              <line x1="175" y1="85" x2="245" y2="85" stroke={tokens.accent2} strokeWidth="2" markerEnd="url(#kahn-arr)" />
              {[
                { id: 0, x: 50, y: 52, indeg: 0 },
                { id: 1, x: 50, y: 118, indeg: 0 },
                { id: 2, x: 160, y: 85, indeg: 2 },
                { id: 3, x: 260, y: 85, indeg: 1 },
              ].map((n) => (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r="15" fill="#18181c" stroke={n.indeg === 0 ? tokens.accent3 : tokens.accent2} strokeWidth="2" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="12" fontWeight="700">
                    {n.id}
                  </text>
                  <text x={n.x} y={n.y + 27} textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="9">
                    in={n.indeg}
                  </text>
                </g>
              ))}

              {/* Dry-run summary */}
              <rect x="305" y="36" width="220" height="100" rx="6" fill="#18181c" stroke="#3f3f46" />
              <text x="318" y="56" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="10">
                Init Q = [0, 1] (indeg==0)
              </text>
              <text x="318" y="75" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="10">
                Poll 0 → in[2]=1, res=[0]
              </text>
              <text x="318" y="94" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="10">
                Poll 1 → in[2]=0 → Q=[2]
              </text>
              <text x="318" y="113" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="10">
                Poll 2 → in[3]=0 → Q=[3]
              </text>
              <text x="318" y="129" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">
                Final Topo: [0, 1, 2, 3]
              </text>
            </svg>
          </figure>

          <div className="callout proof">
            <div className="callout-label">Bonus: Cycle Detection via Kahn&apos;s (res.size() != V)</div>
            If a directed graph has a cycle, every node in the cycle has{" "}
            <code className="ds-code">indegree &gt;= 1</code>, so none of them can ever
            enter the queue. When the queue empties, if{" "}
            <code className="ds-code">res.size() != V</code>, the graph{" "}
            <strong className="ds-strong">contains a cycle</strong> (and no valid
            topological ordering exists — used directly in Course Schedule I &amp; II).
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Kahn&apos;s Algorithm — Topological Sort + Cycle Check (ShashCode)</span>{"\n"}
              <span className="kw">static int</span>[] <span className="fn">topoSort</span>(<span className="kw">int</span> V, <span className="type">ArrayList</span>&lt;<span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt;&gt; adj) {"{\n"}
              {"  "}<span className="kw">int</span>[] indegree = <span className="kw">new int</span>[V];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> u = <span className="num">0</span>; u &lt; adj.<span className="fn">size</span>(); u++) {"{\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> v : adj.<span className="fn">get</span>(u)) indegree[v]++;{"\n"}
              {"  }\n"}
              {"  "}<span className="type">Queue</span>&lt;<span className="type">Integer</span>&gt; queue = <span className="kw">new</span> <span className="type">LinkedList</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; V; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (indegree[i] == <span className="num">0</span>) queue.<span className="fn">offer</span>(i);{"\n"}
              {"  }\n\n"}
              {"  "}<span className="type">ArrayList</span>&lt;<span className="type">Integer</span>&gt; res = <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">while</span> (!queue.<span className="fn">isEmpty</span>()) {"{\n"}
              {"    "}<span className="kw">int</span> node = queue.<span className="fn">poll</span>();{"\n"}
              {"    "}res.<span className="fn">add</span>(node);{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> neighbour : adj.<span className="fn">get</span>(node)) {"{\n"}
              {"      "}indegree[neighbour]--;{"\n"}
              {"      "}<span className="kw">if</span> (indegree[neighbour] == <span className="num">0</span>) queue.<span className="fn">offer</span>(neighbour);{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">if</span> (res.<span className="fn">size</span>() != V) <span className="kw">return new int</span>[<span className="num">0</span>]; <span className="cm">// cycle detected!</span>{"\n"}
              {"  "}<span className="kw">int</span>[] ans = <span className="kw">new int</span>[V];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; V; i++) ans[i] = res.<span className="fn">get</span>(i);{"\n"}
              {"  "}<span className="kw">return</span> ans;{"\n"}
              {"}"}
            </code>
          </pre>

          <div className="formula">
            <div className="formula-label">Kahn&apos;s Algorithm Complexity</div>
            Time: O(V + E) · Space: O(V) for indegree[] + Queue + result list
          </div>
        </>
      ),
    },
  ],
};
