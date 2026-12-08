import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const GR_TOPO_GROUPS = [
  {
    pattern: "Topological Sort (Kahn's & DFS)",
    summary:
      "Linear ordering of vertices in a Directed Acyclic Graph (DAG) where u precedes v for every directed edge u -> v; also detects cycles when processed < V.",
    problems: [
      {
        id: "pat-gr-8",
        title: "Topological Sort (GFG)",
        url: "https://www.geeksforgeeks.org/problems/topological-sort/1",
        complexity: "O(V + E) time · O(V) space",
        hint: "Compute indegree[] for every vertex. Push all indegree == 0 vertices into a Queue, pop one by one, and decrement neighbor indegrees.",
        approach:
          "Kahn's BFS processes nodes with zero remaining prerequisites first. Each popped node appends to the result and reduces its outgoing neighbors' indegree by 1, enqueueing any neighbor that reaches 0.",
        code: `class Solution {
    public int[] topoSort(int V, List<List<Integer>> adj) {
        int[] indegree = new int[V];
        for (int u = 0; u < V; u++) {
            for (int v : adj.get(u)) indegree[v]++;
        }

        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < V; i++) {
            if (indegree[i] == 0) q.offer(i);
        }

        int[] res = new int[V];
        int idx = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            res[idx++] = u;
            for (int v : adj.get(u)) {
                if (--indegree[v] == 0) q.offer(v);
            }
        }
        return res;
    }
}`,
      },
      {
        id: "pat-gr-9",
        title: "Course Schedule (LC 207)",
        url: "https://leetcode.com/problems/course-schedule/",
        complexity: "O(V + E) time · O(V + E) space",
        hint: "Prerequisite [a, b] means edge b -> a (b must come before a). Run Kahn's BFS and check if processed == numCourses.",
        approach:
          "Build directed edges b -> a and track indegree[a]++. Process zero-indegree courses in a queue; if a cycle exists, nodes in the cycle never reach indegree 0 so processed < numCourses.",
        code: `class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
        int[] indegree = new int[numCourses];

        for (int[] p : prerequisites) {
            adj.get(p[1]).add(p[0]);
            indegree[p[0]]++;
        }

        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) {
            if (indegree[i] == 0) q.offer(i);
        }

        int processed = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            processed++;
            for (int v : adj.get(u)) {
                if (--indegree[v] == 0) q.offer(v);
            }
        }
        return processed == numCourses;
    }
}`,
      },
      {
        id: "pat-gr-10",
        title: "Course Schedule II (LC 210)",
        url: "https://leetcode.com/problems/course-schedule-ii/",
        complexity: "O(V + E) time · O(V + E) space",
        hint: "Same as Course Schedule, but record the popped order into an int[] array. If idx != numCourses, return new int[0].",
        approach:
          "Run Kahn's BFS on edges p[1] -> p[0] and store each popped course in order[idx++]. Return order if all courses were scheduled, otherwise an empty array.",
        code: `class Solution {
    public int[] findOrder(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
        int[] indegree = new int[numCourses];

        for (int[] p : prerequisites) {
            adj.get(p[1]).add(p[0]);
            indegree[p[0]]++;
        }

        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) {
            if (indegree[i] == 0) q.offer(i);
        }

        int[] order = new int[numCourses];
        int idx = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            order[idx++] = u;
            for (int v : adj.get(u)) {
                if (--indegree[v] == 0) q.offer(v);
            }
        }
        return idx == numCourses ? order : new int[0];
    }
}`,
      },
      {
        id: "pat-gr-11",
        title: "Find Eventual Safe States (LC 802)",
        url: "https://leetcode.com/problems/find-eventual-safe-states/",
        complexity: "O(V + E) time · O(V + E) space",
        hint: "Reverse all directed edges! Terminal nodes now have indegree 0; run Kahn's BFS and sort/collect all reached nodes.",
        approach:
          "A node is safe if every path from it leads to a terminal node (no cycles). Reversing edges turns outdegree into indegree, so Kahn's BFS peels off all safe nodes.",
        code: `class Solution {
    public List<Integer> eventualSafeNodes(int[][] graph) {
        int n = graph.length;
        List<List<Integer>> rev = new ArrayList<>();
        for (int i = 0; i < n; i++) rev.add(new ArrayList<>());
        int[] indegree = new int[n];

        for (int u = 0; u < n; u++) {
            for (int v : graph[u]) {
                rev.get(v).add(u);
                indegree[u]++;
            }
        }

        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) q.offer(i);
        }

        boolean[] safe = new boolean[n];
        while (!q.isEmpty()) {
            int u = q.poll();
            safe[u] = true;
            for (int prev : rev.get(u)) {
                if (--indegree[prev] == 0) q.offer(prev);
            }
        }

        List<Integer> res = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (safe[i]) res.add(i);
        }
        return res;
    }
}`,
      },
    ],
  },
];

export const topoSortPatternTab = {
  id: "grTopo",
  label: "Topological Sort (Kahn's)",
  colorVar: tokens.accent3,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "grTopoMentalModel",
      labelText: "Pattern 18 · Mental Model",
      labelColor: tokens.accent3,
      title: "Topological Sort — DAG Prerequisite Ordering",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            Topological Sort produces a <strong className="ds-strong">linear ordering of vertices</strong>{" "}
            in a <strong className="ds-strong">Directed Acyclic Graph (DAG)</strong> such that for
            every directed edge <code className="ds-code">u &rarr; v</code>, vertex{" "}
            <code className="ds-code">u</code> appears strictly before{" "}
            <code className="ds-code">v</code> in the ordering. Think of it as resolving a{" "}
            <strong className="ds-strong">prerequisite chain</strong>: you cannot take an advanced
            course, compile a dependent module, or execute a downstream task until every upstream
            dependency has finished.
          </p>

          <p className="ds-p">
            Both Kahn&apos;s BFS and DFS post-order run in{" "}
            <span className="tc tc-n">O(V + E)</span> time and{" "}
            <span className="tc tc-n">O(V + E)</span> space (including the adjacency list, or{" "}
            <span className="tc tc-n">O(V)</span> auxiliary space if the graph is already given).
          </p>

          <h3 className="ds-h3">Why Only DAGs? (Why Cycles &amp; Undirected Edges Break Ordering)</h3>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">Must be Directed:</strong> An undirected edge{" "}
              <code className="ds-code">A &mdash; B</code> implies both{" "}
              <code className="ds-code">A</code> before <code className="ds-code">B</code> and{" "}
              <code className="ds-code">B</code> before <code className="ds-code">A</code>, which is
              a contradiction.
            </li>
            <li>
              <strong className="ds-strong">Must be Acyclic:</strong> If{" "}
              <code className="ds-code">A &rarr; B &rarr; C &rarr; A</code> forms a cycle,{" "}
              <code className="ds-code">A</code> must precede <code className="ds-code">B</code>,{" "}
              <code className="ds-code">B</code> must precede <code className="ds-code">C</code>,
              and <code className="ds-code">C</code> must precede <code className="ds-code">A</code>.
              No vertex in the cycle ever has zero remaining prerequisites, so no valid linear
              ordering exists.
            </li>
            <li>
              <strong className="ds-strong">Ordering Is Not Unique:</strong> Whenever multiple
              vertices have zero remaining prerequisites simultaneously (e.g., both{" "}
              <code className="ds-code">5</code> and <code className="ds-code">4</code> in our
              6-node DAG), either can be scheduled first—yielding multiple valid topological orders.
            </li>
          </ol>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-card-title">In-Degree Meaning</div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <code className="ds-code">indegree[v]</code> counts the exact number of incoming
                edges to <code className="ds-code">v</code>—i.e., how many prerequisites must be
                completed before <code className="ds-code">v</code> becomes unlocked.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">Zero In-Degree = Ready</div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                When <code className="ds-code">indegree[v] == 0</code>, <code className="ds-code">v</code>{" "}
                has no remaining dependencies and can immediately enter the output sequence.
              </p>
            </div>
          </div>

          <div className="callout info">
            <div className="callout-label">When to Use Topological Sort</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Course / Task Scheduling:</strong> Determine whether all
                tasks can finish or output a valid execution sequence given prerequisite pairs.
              </li>
              <li>
                <strong className="ds-strong">Build &amp; Compilation Order:</strong> Order packages,
                libraries, or spreadsheet cells so every dependency builds before its consumers.
              </li>
              <li>
                <strong className="ds-strong">Directed Cycle Detection:</strong> Check if{" "}
                <code className="ds-code">processed &lt; V</code> after Kahn&apos;s BFS finishes.
              </li>
              <li>
                <strong className="ds-strong">DAG DP / Longest Path:</strong> Process vertices in
                topological order so every incoming state is finalized before relaxing outgoing edges.
              </li>
            </ul>
          </div>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 700 235"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <defs>
                <marker
                  id="arrowGreen"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="3.5"
                  orient="auto"
                >
                  <path d="M0,0 L8,3.5 L0,7 Z" fill="#3fb950" />
                </marker>
                <marker
                  id="arrowRed"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="3.5"
                  orient="auto"
                >
                  <path d="M0,0 L8,3.5 L0,7 Z" fill="#f85149" />
                </marker>
              </defs>

              <text x="20" y="24" fill="#3fb950" fontSize="12" fontWeight="700">
                Valid DAG (6 Nodes) — Topological Order Exists
              </text>
              <text x="415" y="24" fill="#f85149" fontSize="12" fontWeight="700">
                Cyclic Graph — Deadlock (No Topo Order)
              </text>

              <line x1="392" y1="14" x2="392" y2="220" stroke="#30363d" strokeDasharray="4 4" />

              {/* Left DAG edges */}
              <line x1="88" y1="68" x2="170" y2="68" stroke="#3fb950" strokeWidth="1.8" markerEnd="url(#arrowGreen)" />
              <line x1="82" y1="80" x2="174" y2="150" stroke="#3fb950" strokeWidth="1.8" markerEnd="url(#arrowGreen)" />
              <line x1="210" y1="68" x2="274" y2="68" stroke="#3fb950" strokeWidth="1.8" markerEnd="url(#arrowGreen)" />
              <line x1="312" y1="80" x2="338" y2="146" stroke="#3fb950" strokeWidth="1.8" markerEnd="url(#arrowGreen)" />
              <line x1="88" y1="164" x2="170" y2="164" stroke="#3fb950" strokeWidth="1.8" markerEnd="url(#arrowGreen)" />
              <line x1="88" y1="164" x2="322" y2="164" stroke="#3fb950" strokeWidth="1.8" markerEnd="url(#arrowGreen)" />

              {/* Left DAG nodes */}
              <circle cx="70" cy="68" r="18" fill="#161b22" stroke="#3fb950" strokeWidth="2" />
              <text x="70" y="73" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">5</text>
              <text x="70" y="43" fill="#8b949e" fontSize="10" textAnchor="middle">in=0</text>

              <circle cx="192" cy="68" r="18" fill="#161b22" stroke="#58a6ff" strokeWidth="2" />
              <text x="192" y="73" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">2</text>
              <text x="192" y="43" fill="#8b949e" fontSize="10" textAnchor="middle">in=1</text>

              <circle cx="298" cy="68" r="18" fill="#161b22" stroke="#58a6ff" strokeWidth="2" />
              <text x="298" y="73" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">3</text>
              <text x="298" y="43" fill="#8b949e" fontSize="10" textAnchor="middle">in=1</text>

              <circle cx="70" cy="164" r="18" fill="#161b22" stroke="#3fb950" strokeWidth="2" />
              <text x="70" y="169" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">4</text>
              <text x="70" y="196" fill="#8b949e" fontSize="10" textAnchor="middle">in=0</text>

              <circle cx="192" cy="164" r="18" fill="#161b22" stroke="#58a6ff" strokeWidth="2" />
              <text x="192" y="169" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">0</text>
              <text x="192" y="196" fill="#8b949e" fontSize="10" textAnchor="middle">in=2</text>

              <circle cx="344" cy="164" r="18" fill="#161b22" stroke="#58a6ff" strokeWidth="2" />
              <text x="344" y="169" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">1</text>
              <text x="344" y="196" fill="#8b949e" fontSize="10" textAnchor="middle">in=2</text>

              <text x="20" y="220" fill="#8b949e" fontSize="11">
                Output: [5, 4, 2, 0, 3, 1] (or [4, 5, 0, 2, 3, 1])
              </text>

              {/* Right Cyclic Graph */}
              <line x1="458" y1="114" x2="508" y2="114" stroke="#3fb950" strokeWidth="1.8" markerEnd="url(#arrowGreen)" />
              <line x1="548" y1="100" x2="594" y2="66" stroke="#f85149" strokeWidth="1.8" markerEnd="url(#arrowRed)" />
              <line x1="616" y1="74" x2="616" y2="142" stroke="#f85149" strokeWidth="1.8" markerEnd="url(#arrowRed)" />
              <line x1="598" y1="158" x2="550" y2="128" stroke="#f85149" strokeWidth="1.8" markerEnd="url(#arrowRed)" />

              <circle cx="440" cy="114" r="18" fill="#161b22" stroke="#3fb950" strokeWidth="2" />
              <text x="440" y="119" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">0</text>
              <text x="440" y="146" fill="#8b949e" fontSize="10" textAnchor="middle">in=0</text>

              <circle cx="532" cy="114" r="18" fill="#161b22" stroke="#f85149" strokeWidth="2" />
              <text x="532" y="119" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">1</text>
              <text x="532" y="146" fill="#f85149" fontSize="10" textAnchor="middle">in=2→1</text>

              <circle cx="616" cy="56" r="18" fill="#161b22" stroke="#f85149" strokeWidth="2" />
              <text x="616" y="61" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">2</text>
              <text x="650" y="60" fill="#f85149" fontSize="10">in=1</text>

              <circle cx="616" cy="164" r="18" fill="#161b22" stroke="#f85149" strokeWidth="2" />
              <text x="616" y="169" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">3</text>
              <text x="650" y="169" fill="#f85149" fontSize="10">in=1</text>

              <text x="415" y="220" fill="#f85149" fontSize="11">
                Only node 0 polls; processed = 1 &lt; 4 → Cycle!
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
      id: "grTopoVariants",
      labelText: "Pattern 18 · Mechanics & Dry Run",
      labelColor: tokens.accent3,
      title: "Four Topological Sort Variants & Step-by-Step Dry Run",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <p className="ds-p">
            Every interview problem built on Topological Sort reduces to one of four mechanics.
            Kahn&apos;s BFS is the default workhorse because it naturally handles cycle detection and
            dependency peeling without recursion overhead.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-card-title">1. Kahn&apos;s BFS (indegree[] + Queue)</div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Count <code className="ds-code">indegree[v]</code> for every edge{" "}
                <code className="ds-code">u &rarr; v</code>. Enqueue all vertices with{" "}
                <code className="ds-code">indegree == 0</code>. Repeatedly poll{" "}
                <code className="ds-code">u</code>, append to <code className="ds-code">topo</code>,
                and decrement <code className="ds-code">indegree[v]</code> for each neighbor{" "}
                <code className="ds-code">v</code>; enqueue <code className="ds-code">v</code> when
                it hits <code className="ds-code">0</code>.
              </p>
            </div>

            <div className="prop-card">
              <div className="prop-card-title">2. DFS Post-Order + Stack</div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Run DFS with <code className="ds-code">vis[]</code>. Recurse into all unvisited
                neighbors <code className="ds-code">v</code> first, and push{" "}
                <code className="ds-code">u</code> onto a stack{" "}
                <strong className="ds-strong">on return</strong> (after all descendants finish).
                Popping the stack yields a valid topological order.
              </p>
            </div>

            <div className="prop-card">
              <div className="prop-card-title">3. Cycle Detection (count == V)</div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                In Kahn&apos;s BFS, any node inside or downstream of a cycle never reaches{" "}
                <code className="ds-code">indegree == 0</code>. Simply increment{" "}
                <code className="ds-code">processed++</code> on each poll; if{" "}
                <code className="ds-code">processed != V</code> at the end, a directed cycle exists.
              </p>
            </div>

            <div className="prop-card">
              <div className="prop-card-title">4. Reverse-Edge Safe States (LC 802)</div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Terminal nodes have <code className="ds-code">outdegree == 0</code>. Reverse every
                edge <code className="ds-code">u &rarr; v</code> into{" "}
                <code className="ds-code">v &rarr; u</code> so terminal nodes become{" "}
                <code className="ds-code">indegree == 0</code> sources, then peel all safe nodes via
                Kahn&apos;s BFS.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">
            Kahn&apos;s BFS Dry Run — Edges: 5&rarr;2, 5&rarr;0, 4&rarr;0, 4&rarr;1, 2&rarr;3, 3&rarr;1
          </h3>
          <p className="ds-p">
            Initial in-degrees: <code className="ds-code">indegree = [2, 2, 1, 1, 0, 0]</code> for
            nodes <code className="ds-code">0..5</code>. Nodes <code className="ds-code">4</code> and{" "}
            <code className="ds-code">5</code> start with <code className="ds-code">indegree == 0</code>{" "}
            and enter the queue.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>Polled</th>
                <th>Neighbors Relaxed</th>
                <th>indegree [0,1,2,3,4,5]</th>
                <th>Queue After Step</th>
                <th>topo[] Output</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Init</td>
                <td>&mdash;</td>
                <td>&mdash;</td>
                <td>
                  <code className="ds-code">[2, 2, 1, 1, 0, 0]</code>
                </td>
                <td>
                  <code className="ds-code">[4, 5]</code>
                </td>
                <td>
                  <code className="ds-code">[]</code>
                </td>
              </tr>
              <tr>
                <td>1</td>
                <td>
                  <code className="ds-code">4</code>
                </td>
                <td>
                  <code className="ds-code">0 (2&rarr;1)</code>, <code className="ds-code">1 (2&rarr;1)</code>
                </td>
                <td>
                  <code className="ds-code">[1, 1, 1, 1, 0, 0]</code>
                </td>
                <td>
                  <code className="ds-code">[5]</code>
                </td>
                <td>
                  <code className="ds-code">[4]</code>
                </td>
              </tr>
              <tr>
                <td>2</td>
                <td>
                  <code className="ds-code">5</code>
                </td>
                <td>
                  <code className="ds-code">2 (1&rarr;0!)</code>, <code className="ds-code">0 (1&rarr;0!)</code>
                </td>
                <td>
                  <code className="ds-code">[0, 1, 0, 1, 0, 0]</code>
                </td>
                <td>
                  <code className="ds-code">[2, 0]</code>
                </td>
                <td>
                  <code className="ds-code">[4, 5]</code>
                </td>
              </tr>
              <tr>
                <td>3</td>
                <td>
                  <code className="ds-code">2</code>
                </td>
                <td>
                  <code className="ds-code">3 (1&rarr;0!)</code>
                </td>
                <td>
                  <code className="ds-code">[0, 1, 0, 0, 0, 0]</code>
                </td>
                <td>
                  <code className="ds-code">[0, 3]</code>
                </td>
                <td>
                  <code className="ds-code">[4, 5, 2]</code>
                </td>
              </tr>
              <tr>
                <td>4</td>
                <td>
                  <code className="ds-code">0</code>
                </td>
                <td>none</td>
                <td>
                  <code className="ds-code">[0, 1, 0, 0, 0, 0]</code>
                </td>
                <td>
                  <code className="ds-code">[3]</code>
                </td>
                <td>
                  <code className="ds-code">[4, 5, 2, 0]</code>
                </td>
              </tr>
              <tr>
                <td>5</td>
                <td>
                  <code className="ds-code">3</code>
                </td>
                <td>
                  <code className="ds-code">1 (1&rarr;0!)</code>
                </td>
                <td>
                  <code className="ds-code">[0, 0, 0, 0, 0, 0]</code>
                </td>
                <td>
                  <code className="ds-code">[1]</code>
                </td>
                <td>
                  <code className="ds-code">[4, 5, 2, 0, 3]</code>
                </td>
              </tr>
              <tr>
                <td>6</td>
                <td>
                  <code className="ds-code">1</code>
                </td>
                <td>none</td>
                <td>
                  <code className="ds-code">[0, 0, 0, 0, 0, 0]</code>
                </td>
                <td>
                  <code className="ds-code">[]</code>
                </td>
                <td>
                  <code className="ds-code">[4, 5, 2, 0, 3, 1]</code>
                </td>
              </tr>
            </tbody>
          </table>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 700 215"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="20" y="24" fill="#58a6ff" fontSize="12" fontWeight="700">
                Kahn&apos;s BFS: Peeling Zero-Indegree Waves
              </text>
              <text x="395" y="24" fill="#d2a8ff" fontSize="12" fontWeight="700">
                DFS Post-Order: Push on Return, Pop Stack
              </text>

              <line x1="370" y1="14" x2="370" y2="200" stroke="#30363d" strokeDasharray="4 4" />

              {/* Left: Kahn's Waves */}
              <rect x="22" y="44" width="94" height="118" rx="8" fill="#161b22" stroke="#3fb950" strokeWidth="1.5" />
              <text x="69" y="64" fill="#3fb950" fontSize="11" fontWeight="700" textAnchor="middle">Wave 1</text>
              <circle cx="69" cy="92" r="15" fill="#0d1117" stroke="#3fb950" strokeWidth="1.5" />
              <text x="69" y="97" fill="#e6edf3" fontSize="12" textAnchor="middle">4</text>
              <circle cx="69" cy="134" r="15" fill="#0d1117" stroke="#3fb950" strokeWidth="1.5" />
              <text x="69" y="139" fill="#e6edf3" fontSize="12" textAnchor="middle">5</text>

              <rect x="136" y="44" width="94" height="118" rx="8" fill="#161b22" stroke="#58a6ff" strokeWidth="1.5" />
              <text x="183" y="64" fill="#58a6ff" fontSize="11" fontWeight="700" textAnchor="middle">Wave 2</text>
              <circle cx="183" cy="92" r="15" fill="#0d1117" stroke="#58a6ff" strokeWidth="1.5" />
              <text x="183" y="97" fill="#e6edf3" fontSize="12" textAnchor="middle">2</text>
              <circle cx="183" cy="134" r="15" fill="#0d1117" stroke="#58a6ff" strokeWidth="1.5" />
              <text x="183" y="139" fill="#e6edf3" fontSize="12" textAnchor="middle">0</text>

              <rect x="250" y="44" width="94" height="118" rx="8" fill="#161b22" stroke="#ffa657" strokeWidth="1.5" />
              <text x="297" y="64" fill="#ffa657" fontSize="11" fontWeight="700" textAnchor="middle">Wave 3-4</text>
              <circle cx="297" cy="92" r="15" fill="#0d1117" stroke="#ffa657" strokeWidth="1.5" />
              <text x="297" y="97" fill="#e6edf3" fontSize="12" textAnchor="middle">3</text>
              <circle cx="297" cy="134" r="15" fill="#0d1117" stroke="#ffa657" strokeWidth="1.5" />
              <text x="297" y="139" fill="#e6edf3" fontSize="12" textAnchor="middle">1</text>

              <text x="22" y="188" fill="#8b949e" fontSize="11">
                Queue processes waves left &rarr; right; count == 6
              </text>

              {/* Right: DFS Stack */}
              <rect x="395" y="44" width="120" height="122" rx="8" fill="#161b22" stroke="#d2a8ff" strokeWidth="1.5" />
              <text x="455" y="63" fill="#d2a8ff" fontSize="11" fontWeight="700" textAnchor="middle">Stack (Top &rarr; Bot)</text>
              <text x="455" y="83" fill="#e6edf3" fontSize="11" textAnchor="middle">[4]  &larr; pop 1st</text>
              <text x="455" y="100" fill="#e6edf3" fontSize="11" textAnchor="middle">[5]</text>
              <text x="455" y="117" fill="#e6edf3" fontSize="11" textAnchor="middle">[2]</text>
              <text x="455" y="134" fill="#e6edf3" fontSize="11" textAnchor="middle">[3]</text>
              <text x="455" y="151" fill="#e6edf3" fontSize="11" textAnchor="middle">[1], [0]</text>

              <text x="530" y="68" fill="#8b949e" fontSize="11">Push order:</text>
              <text x="530" y="88" fill="#e6edf3" fontSize="11">0 (no out edges)</text>
              <text x="530" y="106" fill="#e6edf3" fontSize="11">1 &rarr; 3 &rarr; 2 &rarr; 5</text>
              <text x="530" y="124" fill="#e6edf3" fontSize="11">4 (all nbrs done)</text>
              <text x="530" y="148" fill="#3fb950" fontSize="11">Pop = 4,5,2,3,1,0</text>

              <text x="395" y="188" fill="#8b949e" fontSize="11">
                Dependents finish &amp; push before prerequisites
              </text>
            </svg>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 3: PRODUCTION JAVA TEMPLATES & TRICKS
       ================================================================ */
    {
      id: "grTopoTemplates",
      labelText: "Pattern 18 · Code & Pitfalls",
      labelColor: tokens.accent3,
      title: "Production Java Templates & Edge-Case Tricks",
      navLabel: "Java Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Kahn&apos;s BFS + Cycle Detection (Standard Template)</h3>
          <pre className="ds-pre">
            <code>{`List<Integer> kahnsTopoSort(int V, List<List<Integer>> adj) {
    int[] indegree = new int[V];
    for (int u = 0; u < V; u++) {
        for (int v : adj.get(u)) indegree[v]++;
    }

    Queue<Integer> q = new LinkedList<>();
    for (int i = 0; i < V; i++) {
        if (indegree[i] == 0) q.offer(i);
    }

    List<Integer> topo = new ArrayList<>();
    while (!q.isEmpty()) {
        int u = q.poll();
        topo.add(u);
        for (int v : adj.get(u)) {
            if (--indegree[v] == 0) q.offer(v);
        }
    }
    // If topo.size() != V, the graph contains a cycle!
    return topo.size() == V ? topo : Collections.emptyList();
}`}</code>
          </pre>

          <h3 className="ds-h3">2. DFS Post-Order Stack (DAG Ordering)</h3>
          <pre className="ds-pre">
            <code>{`int[] dfsTopoSort(int V, List<List<Integer>> adj) {
    boolean[] vis = new boolean[V];
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < V; i++) {
        if (!vis[i]) dfs(i, vis, adj, st);
    }
    int[] res = new int[V];
    int idx = 0;
    while (!st.isEmpty()) res[idx++] = st.pop();
    return res;
}

void dfs(int u, boolean[] vis, List<List<Integer>> adj, Deque<Integer> st) {
    vis[u] = true;
    for (int v : adj.get(u)) {
        if (!vis[v]) dfs(v, vis, adj, st);
    }
    st.push(u); // push AFTER all dependents have finished
}`}</code>
          </pre>

          <h3 className="ds-h3">3. Space-Optimized Cycle Check (Course Schedule I)</h3>
          <pre className="ds-pre">
            <code>{`boolean canFinishAll(int numCourses, int[][] prerequisites) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
    int[] indegree = new int[numCourses];

    for (int[] p : prerequisites) {
        adj.get(p[1]).add(p[0]); // p[1] -> p[0]: take p[1] before p[0]
        indegree[p[0]]++;
    }

    Queue<Integer> q = new LinkedList<>();
    for (int i = 0; i < numCourses; i++) {
        if (indegree[i] == 0) q.offer(i);
    }

    int processed = 0; // no need to allocate a result list
    while (!q.isEmpty()) {
        int u = q.poll();
        processed++;
        for (int v : adj.get(u)) {
            if (--indegree[v] == 0) q.offer(v);
        }
    }
    return processed == numCourses;
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Optimizations</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Save Space When Only Checking Feasibility:</strong>{" "}
                If a problem only asks whether a valid schedule exists (like Course Schedule I),
                maintain a scalar <code className="ds-code">int processed = 0</code> instead of
                allocating a <code className="ds-code">List&lt;Integer&gt;</code>, and return{" "}
                <code className="ds-code">processed == V</code>.
              </li>
              <li>
                <strong className="ds-strong">Reverse Edges for Terminal-Node Problems:</strong>{" "}
                In Find Eventual Safe States (LC 802), reverse every edge{" "}
                <code className="ds-code">u &rarr; v</code> into{" "}
                <code className="ds-code">v &rarr; u</code> so terminal nodes (
                <code className="ds-code">outdegree == 0</code>) become{" "}
                <code className="ds-code">indegree == 0</code> sources for Kahn&apos;s BFS.
              </li>
              <li>
                <strong className="ds-strong">Lexicographically Smallest Topological Order:</strong>{" "}
                Swap <code className="ds-code">Queue&lt;Integer&gt;</code> with{" "}
                <code className="ds-code">PriorityQueue&lt;Integer&gt;</code> in Kahn&apos;s
                algorithm to always unlock the smallest available vertex ID first.
              </li>
              <li>
                <strong className="ds-strong">Build Adjacency &amp; In-Degree in One Pass:</strong>{" "}
                When parsing edge lists like <code className="ds-code">prerequisites</code>,
                increment <code className="ds-code">indegree[target]++</code> inside the same loop
                that populates <code className="ds-code">adj</code>.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Common Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Reversed prerequisite direction:</strong>{" "}
                In Course Schedule, <code className="ds-code">[a, b]</code> means you must take{" "}
                <code className="ds-code">b</code> before <code className="ds-code">a</code>. The
                directed edge is <code className="ds-code">b &rarr; a</code>, so add{" "}
                <code className="ds-code">a</code> to <code className="ds-code">adj.get(b)</code> and
                increment <code className="ds-code">indegree[a]++</code>.
              </li>
              <li>
                <strong className="ds-strong">Assuming DFS alone detects cycles:</strong>{" "}
                The 2-state <code className="ds-code">vis[]</code> DFS template assumes the input is
                already a DAG. If cycles are possible, either use Kahn&apos;s BFS (
                <code className="ds-code">processed == V</code>) or 3-color DFS (unvisited /
                visiting / visited).
              </li>
              <li>
                <strong className="ds-strong">Disconnected components in DFS:</strong>{" "}
                Always loop <code className="ds-code">for (int i = 0; i &lt; V; i++)</code> and start
                DFS from every unvisited node—starting from a single source misses disconnected roots
                like node <code className="ds-code">4</code>.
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
      id: "grTopoPractice",
      labelText: "Practice",
      labelColor: tokens.accent3,
      title: "Canonical Problems — Topological Sort",
      navLabel: "Canonical Problems",
      render: () => (
        <PatternProblems groups={GR_TOPO_GROUPS} accent={tokens.accent3} />
      ),
    },
  ],
};
