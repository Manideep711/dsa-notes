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
      title: "Cycle Detection in Undirected Graphs",
      navLabel: "Undirected Cycles",
      render: () => (
        <>
          <p className="ds-p">
            In an undirected graph, every edge <code className="ds-code">(u, v)</code>{" "}
            appears in both adjacency lists. Visiting <code className="ds-code">u</code>{" "}
            from <code className="ds-code">parent</code> is{" "}
            <strong className="ds-strong">not</strong> a cycle. A cycle exists only if
            we reach an already-visited neighbor <code className="ds-code">v != parent</code>.
          </p>

          <pre className="ds-pre">
            <code>
              <span className="kw">boolean</span> <span className="fn">hasCycleDFS</span>(<span className="kw">int</span> u, <span className="kw">int</span> parent, <span className="kw">boolean</span>[] vis, <span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="type">Integer</span>&gt;&gt; adj) {"{\n"}
              {"  "}vis[u] = <span className="kw">true</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> v : adj.<span className="fn">get</span>(u)) {"{\n"}
              {"    "}<span className="kw">if</span> (!vis[v]) {"{\n"}
              {"      "}<span className="kw">if</span> (<span className="fn">hasCycleDFS</span>(v, u, vis, adj)) <span className="kw">return true</span>;{"\n"}
              {"    "}<span className="kw">{"}"} else if</span> (v != parent) {"{\n"}
              {"      "}<span className="kw">return true</span>; <span className="cm">// back-edge to a non-parent visited node</span>{"\n"}
              {"    }\n"}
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
      title: "Cycle Detection in Directed Graphs",
      navLabel: "Directed Cycles",
      render: () => (
        <>
          <div className="callout warn">
            <div className="callout-label">Why Undirected Logic Fails Here</div>
            In a directed graph (<code className="ds-code">0 → 1 → 2</code> and{" "}
            <code className="ds-code">0 → 2</code>), reaching visited node{" "}
            <code className="ds-code">2</code> from <code className="ds-code">0</code>{" "}
            is <strong className="ds-strong">not</strong> a cycle! A cycle exists only
            if <code className="ds-code">v</code> is on the{" "}
            <strong className="ds-strong">current recursion path</strong>.
          </div>

          <p className="ds-p">
            Use two boolean arrays: <code className="ds-code">vis[]</code> (ever
            visited) and <code className="ds-code">pathVis[]</code> (currently in the
            active DFS call stack). Set <code className="ds-code">pathVis[u] = false</code>{" "}
            on backtrack.
          </p>

          <pre className="ds-pre">
            <code>
              <span className="kw">boolean</span> <span className="fn">dfsDirected</span>(<span className="kw">int</span> u, <span className="kw">boolean</span>[] vis, <span className="kw">boolean</span>[] pathVis, <span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="type">Integer</span>&gt;&gt; adj) {"{\n"}
              {"  "}vis[u] = <span className="kw">true</span>; pathVis[u] = <span className="kw">true</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> v : adj.<span className="fn">get</span>(u)) {"{\n"}
              {"    "}<span className="kw">if</span> (!vis[v] &amp;&amp; <span className="fn">dfsDirected</span>(v, vis, pathVis, adj)) <span className="kw">return true</span>;{"\n"}
              {"    "}<span className="kw">else if</span> (pathVis[v]) <span className="kw">return true</span>;{"\n"}
              {"  }\n"}
              {"  "}pathVis[u] = <span className="kw">false</span>; <span className="cm">// backtrack</span>{"\n"}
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
      title: "Topological Sort — Kahn's Algorithm (BFS) & DFS",
      navLabel: "Topological Sort",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Topological Ordering</strong> is a linear
            ordering of vertices in a <strong className="ds-strong">DAG</strong> (Directed
            Acyclic Graph) such that for every directed edge{" "}
            <code className="ds-code">u → v</code>, <code className="ds-code">u</code>{" "}
            appears before <code className="ds-code">v</code>.
          </p>

          <ol className="ds-steps">
            <li><div>Compute <code className="ds-code">indegree[v]</code> for all vertices.</div></li>
            <li><div>Push all vertices with <code className="ds-code">indegree == 0</code> into a Queue.</div></li>
            <li><div>Poll <code className="ds-code">u</code>, append to <code className="ds-code">topo</code>, and decrement <code className="ds-code">indegree[v]</code> for each neighbor <code className="ds-code">v</code>. If <code className="ds-code">indegree[v] == 0</code>, enqueue <code className="ds-code">v</code>.</div></li>
          </ol>

          <div className="callout proof">
            <div className="callout-label">Bonus: Cycle Detection via Kahn's</div>
            If <code className="ds-code">topo.size() &lt; V</code> when the queue
            empties, the directed graph <strong className="ds-strong">contains a cycle</strong>{" "}
            (used in Course Schedule I &amp; II).
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">int</span>[] indeg = <span className="kw">new int</span>[V];{"\n"}
              <span className="kw">for</span> (<span className="kw">int</span> u = <span className="num">0</span>; u &lt; V; u++) <span className="kw">for</span> (<span className="kw">int</span> v : adj.<span className="fn">get</span>(u)) indeg[v]++;{"\n"}
              <span className="type">Queue</span>&lt;<span className="type">Integer</span>&gt; q = <span className="kw">new</span> <span className="type">LinkedList</span>&lt;&gt;();{"\n"}
              <span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; V; i++) <span className="kw">if</span> (indeg[i] == <span className="num">0</span>) q.<span className="fn">offer</span>(i);{"\n\n"}
              <span className="type">List</span>&lt;<span className="type">Integer</span>&gt; topo = <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              <span className="kw">while</span> (!q.<span className="fn">isEmpty</span>()) {"{\n"}
              {"  "}<span className="kw">int</span> u = q.<span className="fn">poll</span>(); topo.<span className="fn">add</span>(u);{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> v : adj.<span className="fn">get</span>(u)) {"{\n"}
              {"    "}<span className="kw">if</span> (--indeg[v] == <span className="num">0</span>) q.<span className="fn">offer</span>(v);{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
