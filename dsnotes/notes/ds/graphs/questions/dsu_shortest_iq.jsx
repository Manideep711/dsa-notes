import React from "react";
import { tokens } from "../../../../tokens";

export const graphDsuQuestionsTab = {
  id: "graphDsuQuestions",
  label: "DSU & Hard Graph Qs",
  colorVar: tokens.accent4,
  sections: [
    // ─── Question 01: Word Ladder II (LC 126) ────────────────────────────────
    {
      id: "gdq1",
      labelText: "Question 01",
      labelColor: tokens.accent4,
      title: "Word Ladder II (LC 126 — Hard)",
      navLabel: "Word Ladder II",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given two words <code className="ds-code">beginWord</code> and{" "}
            <code className="ds-code">endWord</code>, and a dictionary{" "}
            <code className="ds-code">wordList</code>, return{" "}
            <strong className="ds-strong">all shortest transformation sequences</strong> from{" "}
            <code className="ds-code">beginWord</code> to{" "}
            <code className="ds-code">endWord</code>, where each step changes{" "}
            <strong className="ds-strong">exactly one letter</strong> and every intermediate word
            must exist in <code className="ds-code">wordList</code>. Return an empty list{" "}
            <code className="ds-code">[]</code> if no valid sequence exists.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>
                Brute Force: Plain DFS Over All Paths
              </h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Recursively try every 1-letter mutation from <code className="ds-code">beginWord</code>,
                collect all paths reaching <code className="ds-code">endWord</code>, and filter by
                minimum length. Explores exponentially many detours before knowing the shortest
                depth — causes TLE even on small dictionaries.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>
                Optimal: Level-Deferred BFS (Path Queue)
              </h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Store full paths <code className="ds-code">List&lt;String&gt;</code> in the BFS
                queue. Track words discovered during the current level in a temporary{" "}
                <code className="ds-code">usedWords</code> set, and{" "}
                <strong className="ds-strong">only delete them from wordSet after the entire level finishes</strong>.
                Stop as soon as we finish the first level that reaches{" "}
                <code className="ds-code">endWord</code>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — Why Immediate Removal Loses Sibling Paths</h3>
          <p className="ds-p">
            In <strong className="ds-strong">Word Ladder I</strong>, we only needed the{" "}
            <em>length</em> of the shortest path, so we removed a word from{" "}
            <code className="ds-code">wordSet</code> the instant we pushed it into the queue. In{" "}
            <strong className="ds-strong">Word Ladder II</strong>, that breaks! Consider{" "}
            <code className="ds-code">&quot;bat&quot; → &quot;hop&quot;</code> with{" "}
            <code className="ds-code">[&quot;cat&quot;, &quot;bot&quot;, &quot;cot&quot;, &quot;cop&quot;, &quot;hop&quot;]</code>:
          </p>

          <div className="callout warn">
            <div className="callout-label">The Golden Rule: Defer Deletion Until End of Level</div>
            At Level 1, both <code className="ds-code">&quot;cat&quot;</code> and{" "}
            <code className="ds-code">&quot;bot&quot;</code> can transition to{" "}
            <code className="ds-code">&quot;cot&quot;</code>.
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">If we remove &quot;cot&quot; immediately</strong> when{" "}
                <code className="ds-code">&quot;cat&quot;</code> visits it, then{" "}
                <code className="ds-code">&quot;bot&quot;</code> cannot see{" "}
                <code className="ds-code">&quot;cot&quot;</code> — we lose the valid shortest path{" "}
                <code className="ds-code">[bat, bot, cot, cop, hop]</code>!
              </li>
              <li>
                <strong className="ds-strong">If we never mark words visited</strong>, then at{" "}
                <code className="ds-code">&quot;cop&quot;</code> (Level 3), BFS would step backward
                into <code className="ds-code">&quot;cot&quot;</code> and loop forever.
              </li>
              <li>
                <strong className="ds-strong">Solution:</strong> Add{" "}
                <code className="ds-code">&quot;cot&quot;</code> to{" "}
                <code className="ds-code">usedWords</code> while expanding Level 1. Both{" "}
                <code className="ds-code">&quot;cat&quot;</code> and{" "}
                <code className="ds-code">&quot;bot&quot;</code> still find{" "}
                <code className="ds-code">&quot;cot&quot;</code> in{" "}
                <code className="ds-code">wordSet</code>. Once Level 1 finishes, remove every word
                in <code className="ds-code">usedWords</code> from{" "}
                <code className="ds-code">wordSet</code> so deeper levels cannot revisit{" "}
                <code className="ds-code">&quot;cot&quot;</code>.
              </li>
            </ul>
          </div>

          <div className="diagram-wrap">
            <svg viewBox="0 0 600 220" width="100%" style={{ maxWidth: 600 }}>
              <defs>
                <marker id="wl2-arr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill={tokens.accent4} />
                </marker>
              </defs>

              {[
                { lvl: "Lvl 0", x: 55 },
                { lvl: "Lvl 1", x: 170 },
                { lvl: "Lvl 2", x: 295 },
                { lvl: "Lvl 3", x: 420 },
                { lvl: "Lvl 4", x: 540 },
              ].map((l) => (
                <text key={l.lvl} x={l.x} y="22" textAnchor="middle" fill={tokens.muted} fontSize="11" fontWeight="700">
                  {l.lvl}
                </text>
              ))}

              {/* Edges */}
              <line x1="83" y1="100" x2="140" y2="68" stroke={tokens.accent4} strokeWidth="2" markerEnd="url(#wl2-arr)" />
              <line x1="83" y1="120" x2="140" y2="152" stroke={tokens.accent4} strokeWidth="2" markerEnd="url(#wl2-arr)" />
              <line x1="198" y1="68" x2="265" y2="100" stroke={tokens.accent4} strokeWidth="2" markerEnd="url(#wl2-arr)" />
              <line x1="198" y1="152" x2="265" y2="120" stroke={tokens.accent4} strokeWidth="2" markerEnd="url(#wl2-arr)" />
              <line x1="323" y1="110" x2="390" y2="110" stroke={tokens.accent4} strokeWidth="2" markerEnd="url(#wl2-arr)" />
              <line x1="448" y1="110" x2="510" y2="110" stroke={tokens.accent4} strokeWidth="2" markerEnd="url(#wl2-arr)" />

              {[
                { w: "bat", x: 55, y: 110, hi: true },
                { w: "cat", x: 170, y: 62, hi: false },
                { w: "bot", x: 170, y: 158, hi: false },
                { w: "cot", x: 295, y: 110, hi: true },
                { w: "cop", x: 420, y: 110, hi: false },
                { w: "hop", x: 540, y: 110, hi: true },
              ].map((n) => (
                <g key={n.w}>
                  <rect
                    x={n.x - 28}
                    y={n.y - 16}
                    width="56"
                    height="32"
                    rx="8"
                    fill={tokens.surface2}
                    stroke={n.hi ? tokens.accent4 : tokens.border}
                    strokeWidth={n.hi ? "2.2" : "1.5"}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    fill={tokens.text}
                    fontSize="12"
                    fontWeight="700"
                  >
                    {n.w}
                  </text>
                </g>
              ))}

              <text x="300" y="205" textAnchor="middle" fill={tokens.accent4} fontSize="12" fontWeight="700">
                Both cat and bot reach cot at Level 2 before cot is deleted from wordSet!
              </text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Word Ladder II</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Reuse the Path List via Backtracking:</strong>{" "}
                When expanding <code className="ds-code">nodeList</code> for multiple neighbors,
                do <code className="ds-code">nodeList.add(next); queue.offer(new ArrayList&lt;&gt;(nodeList)); nodeList.remove(nodeList.size() - 1);</code>{" "}
                instead of cloning before the loop.
              </li>
              <li>
                <strong className="ds-strong">Early Level Break:</strong> Set{" "}
                <code className="ds-code">resultLevel = level</code> on the first match with{" "}
                <code className="ds-code">endWord</code>. Once that entire level finishes (
                <code className="ds-code">level == resultLevel</code>),{" "}
                <code className="ds-code">break</code> immediately so longer paths are never
                explored.
              </li>
              <li>
                <strong className="ds-strong">Memory Optimization Note:</strong> Storing full{" "}
                <code className="ds-code">List&lt;String&gt;</code> in the queue can hit strict
                memory/time limits on huge branching factors. If an interviewer asks to optimize
                further, run BFS with a <code className="ds-code">Map&lt;String, List&lt;String&gt;&gt;</code>{" "}
                of reverse-parents (or word-to-level map) and reconstruct paths via DFS from{" "}
                <code className="ds-code">endWord</code> back to <code className="ds-code">beginWord</code>.
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry Run — &quot;bat&quot; → &quot;hop&quot;</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Level</th>
                <th>Polled Paths</th>
                <th>usedWords (Deleted After Level)</th>
                <th>Queue After Level</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["0", "[bat]", "{cat, bot}", "[bat,cat], [bat,bot]"],
                ["1", "[bat,cat], [bat,bot]", "{cot} (seen by both!)", "[bat,cat,cot], [bat,bot,cot]"],
                ["2", "[bat,cat,cot], [bat,bot,cot]", "{cop}", "[bat,cat,cot,cop], [bat,bot,cot,cop]"],
                ["3", "[bat,cat,cot,cop], [bat,bot,cot,cop]", "{hop}", "[...,cop,hop] × 2"],
                ["4", "Both end with hop (resultLevel = 4)", "—", "Break after Level 4 ✓"],
              ].map(([lvl, polled, used, q]) => (
                <tr key={lvl}>
                  <td><code className="ds-code">{lvl}</code></td>
                  <td style={{ color: "#c8d3e0", fontSize: 12 }}>{polled}</td>
                  <td style={{ color: tokens.accent4, fontSize: 12 }}>{used}</td>
                  <td style={{ color: "#94a3b8", fontSize: 12 }}>{q}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public</span> <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">String</span>&gt;&gt; <span class="fn">findLadders</span>(<span class="type">String</span> beginWord, <span class="type">String</span> endWord, <span class="type">List</span>&lt;<span class="type">String</span>&gt; wordList) {
        <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">String</span>&gt;&gt; result = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
        <span class="type">Set</span>&lt;<span class="type">String</span>&gt; wordSet = <span class="kw">new</span> <span class="type">HashSet</span>&lt;&gt;(wordList);
        <span class="kw">if</span> (!wordSet.<span class="fn">contains</span>(endWord)) <span class="kw">return</span> result;

        <span class="type">Queue</span>&lt;<span class="type">List</span>&lt;<span class="type">String</span>&gt;&gt; queue = <span class="kw">new</span> <span class="type">LinkedList</span>&lt;&gt;();
        <span class="type">List</span>&lt;<span class="type">String</span>&gt; start = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
        start.<span class="fn">add</span>(beginWord);
        queue.<span class="fn">offer</span>(start);
        wordSet.<span class="fn">remove</span>(beginWord);

        <span class="kw">int</span> level = <span class="num">0</span>, resultLevel = -<span class="num">1</span>;

        <span class="kw">while</span> (!queue.<span class="fn">isEmpty</span>()) {
            <span class="kw">int</span> size = queue.<span class="fn">size</span>();
            <span class="type">Set</span>&lt;<span class="type">String</span>&gt; usedWords = <span class="kw">new</span> <span class="type">HashSet</span>&lt;&gt;();

            <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; size; i++) {
                <span class="type">List</span>&lt;<span class="type">String</span>&gt; nodeList = queue.<span class="fn">poll</span>();
                <span class="type">String</span> curr = nodeList.<span class="fn">get</span>(nodeList.<span class="fn">size</span>() - <span class="num">1</span>);

                <span class="kw">if</span> (curr.<span class="fn">equals</span>(endWord)) {
                    result.<span class="fn">add</span>(nodeList);
                    resultLevel = level;
                    <span class="kw">continue</span>;
                }

                <span class="kw">for</span> (<span class="type">String</span> next : <span class="fn">getNeighbors</span>(curr, wordSet)) {
                    nodeList.<span class="fn">add</span>(next);
                    queue.<span class="fn">offer</span>(<span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;(nodeList));
                    nodeList.<span class="fn">remove</span>(nodeList.<span class="fn">size</span>() - <span class="num">1</span>); <span class="cm">// backtrack for sibling</span>
                    usedWords.<span class="fn">add</span>(next);
                }
            }

            <span class="cm">// Only remove words from wordSet AFTER the entire level finishes</span>
            <span class="kw">for</span> (<span class="type">String</span> w : usedWords) wordSet.<span class="fn">remove</span>(w);
            <span class="kw">if</span> (level == resultLevel) <span class="kw">break</span>;
            level++;
        }
        <span class="kw">return</span> result;
    }

    <span class="kw">private</span> <span class="type">List</span>&lt;<span class="type">String</span>&gt; <span class="fn">getNeighbors</span>(<span class="type">String</span> word, <span class="type">Set</span>&lt;<span class="type">String</span>&gt; wordSet) {
        <span class="type">List</span>&lt;<span class="type">String</span>&gt; res = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
        <span class="kw">char</span>[] arr = word.<span class="fn">toCharArray</span>();
        <span class="kw">for</span> (<span class="kw">int</span> p = <span class="num">0</span>; p &lt; arr.length; p++) {
            <span class="kw">char</span> orig = arr[p];
            <span class="kw">for</span> (<span class="kw">char</span> c = <span class="str">'a'</span>; c &lt;= <span class="str">'z'</span>; c++) {
                <span class="kw">if</span> (c == orig) <span class="kw">continue</span>;
                arr[p] = c;
                <span class="type">String</span> cand = <span class="kw">new</span> <span class="type">String</span>(arr);
                <span class="kw">if</span> (wordSet.<span class="fn">contains</span>(cand)) res.<span class="fn">add</span>(cand);
            }
            arr[p] = orig;
        }
        <span class="kw">return</span> res;
    }
}`,
              }}
            />
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Metric</th>
                <th>Complexity</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Time</td>
                <td><span className="tc tc-nlogn">O(N · L² · 26 + P · L)</span></td>
                <td>Neighbor generation across N words of length L plus copying P shortest paths</td>
              </tr>
              <tr>
                <td>Space</td>
                <td><span className="tc tc-n">O(N · L + P · L)</span></td>
                <td>Queue stores active partial paths up to shortest depth</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 02: Most Stones Removed with Same Row or Column (LC 947) ──
    {
      id: "gdq2",
      labelText: "Question 02",
      labelColor: tokens.accent4,
      title: "Most Stones Removed with Same Row or Column (LC 947)",
      navLabel: "Most Stones Removed",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            On a 2D plane, we place <code className="ds-code">n</code> stones at integer
            coordinates <code className="ds-code">stones[i] = [xi, yi]</code> (at most one stone
            per coordinate). A stone can be removed if it shares{" "}
            <strong className="ds-strong">either the same row or the same column</strong> with
            another stone that has not been removed. Return the{" "}
            <strong className="ds-strong">largest possible number of stones</strong> that can be
            removed.
          </div>

          <h3 className="ds-h3">Core Intuition — Connected Components Minus One</h3>
          <p className="ds-p">
            Suppose <code className="ds-code">k</code> stones are connected to each other through
            chains of shared rows and columns (a <strong className="ds-strong">connected component</strong>).
            Think of that component as a spanning tree: you can always peel off leaf stones one by
            one until <strong className="ds-strong">exactly 1 stone</strong> remains (the last
            stone has no partner left in its row or column).
          </p>
          <div className="callout proof">
            <div className="callout-label">Formula</div>
            If a component has <code className="ds-code">k</code> stones, we can remove{" "}
            <code className="ds-code">k - 1</code> stones. Summing across{" "}
            <code className="ds-code">C</code> connected components with{" "}
            <code className="ds-code">N</code> total stones:
            <div style={{ marginTop: 6, fontWeight: 700, color: tokens.accent4 }}>
              Max Stones Removed = (k₁ - 1) + (k₂ - 1) + ... + (k_C - 1) = N - C
            </div>
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>
                Brute Force: Stone-to-Stone Graph + DFS — O(N²)
              </h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Treat each stone <code className="ds-code">0..N-1</code> as a node. Loop over all
                pairs <code className="ds-code">(i, j)</code> and add an edge if{" "}
                <code className="ds-code">r[i] == r[j] || c[i] == c[j]</code>, then run DFS to
                count <code className="ds-code">C</code>. Building all pairs costs{" "}
                <code className="ds-code">O(N²)</code> time and space.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>
                Optimal: Rows &amp; Columns as DSU Nodes — O(N · α(R + C))
              </h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Treat every row <code className="ds-code">0..maxR</code> and every column{" "}
                <code className="ds-code">maxR+1 .. maxR+maxC+1</code> as DSU nodes. Each stone{" "}
                <code className="ds-code">(r, c)</code> simply unions{" "}
                <code className="ds-code">r</code> with{" "}
                <code className="ds-code">c + maxR + 1</code>! No pairwise loop needed.
              </p>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg viewBox="0 0 600 220" width="100%" style={{ maxWidth: 600 }}>
              {/* Left: 4x4 Grid with 5 stones in 2 components */}
              <text x="120" y="20" textAnchor="middle" fill={tokens.muted} fontSize="11" fontWeight="700">
                Grid (N = 5 stones, C = 2 components)
              </text>
              {[0, 1, 2, 3].map((r) =>
                [0, 1, 2, 3].map((c) => {
                  const x = 44 + c * 38;
                  const y = 34 + r * 38;
                  const comp1 = (r === 0 && c === 0) || (r === 0 && c === 1) || (r === 1 && c === 0);
                  const comp2 = (r === 2 && c === 2) || (r === 2 && c === 3);
                  return (
                    <g key={`${r}-${c}`}>
                      <rect
                        x={x}
                        y={y}
                        width="34"
                        height="34"
                        rx="6"
                        fill={comp1 ? "rgba(167,139,250,0.22)" : comp2 ? "rgba(52,211,153,0.22)" : tokens.surface2}
                        stroke={comp1 ? tokens.accent4 : comp2 ? tokens.accent3 : tokens.border}
                        strokeWidth={comp1 || comp2 ? "2" : "1"}
                      />
                      {(comp1 || comp2) && (
                        <circle
                          cx={x + 17}
                          cy={y + 17}
                          r="7"
                          fill={comp1 ? tokens.accent4 : tokens.accent3}
                        />
                      )}
                    </g>
                  );
                })
              )}

              {/* Right: DSU Row/Col Mapping */}
              <text x="430" y="20" textAnchor="middle" fill={tokens.muted} fontSize="11" fontWeight="700">
                DSU Nodes: Rows (0..maxR) ↔ Cols (shifted)
              </text>

              {/* Comp 1 links */}
              <line x1="340" y1="55" x2="500" y2="55" stroke={tokens.accent4} strokeWidth="2" />
              <line x1="340" y1="55" x2="500" y2="95" stroke={tokens.accent4} strokeWidth="2" />
              <line x1="340" y1="95" x2="500" y2="55" stroke={tokens.accent4} strokeWidth="2" />

              {/* Comp 2 links */}
              <line x1="340" y1="145" x2="500" y2="145" stroke={tokens.accent3} strokeWidth="2" />
              <line x1="340" y1="145" x2="500" y2="185" stroke={tokens.accent3} strokeWidth="2" />

              {[
                { label: "R0", x: 325, y: 55, c: tokens.accent4 },
                { label: "R1", x: 325, y: 95, c: tokens.accent4 },
                { label: "R2", x: 325, y: 145, c: tokens.accent3 },
                { label: "C0 (+4)", x: 525, y: 55, c: tokens.accent4 },
                { label: "C1 (+4)", x: 525, y: 95, c: tokens.accent4 },
                { label: "C2 (+4)", x: 525, y: 145, c: tokens.accent3 },
                { label: "C3 (+4)", x: 525, y: 185, c: tokens.accent3 },
              ].map((n) => (
                <g key={n.label}>
                  <rect x={n.x - 30} y={n.y - 13} width="60" height="26" rx="6" fill={tokens.surface2} stroke={n.c} strokeWidth="1.8" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">
                    {n.label}
                  </text>
                </g>
              ))}

              <text x="120" y="206" textAnchor="middle" fill={tokens.accent4} fontSize="12" fontWeight="700">
                Answer = 5 - 2 = 3 stones removed
              </text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Why Offset Columns by (maxR + 1)?</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Avoid Row/Column ID Collision:</strong> Row{" "}
                <code className="ds-code">0</code> and Column <code className="ds-code">0</code>{" "}
                are completely different entities! Shifting column <code className="ds-code">c</code>{" "}
                to <code className="ds-code">c + maxR + 1</code> maps rows to{" "}
                <code className="ds-code">[0 .. maxR]</code> and columns to{" "}
                <code className="ds-code">[maxR + 1 .. maxR + maxC + 1]</code> with zero overlap.
              </li>
              <li>
                <strong className="ds-strong">Only Count Active Nodes:</strong> Empty rows or
                columns that have no stones are not part of any stone&apos;s component. Track
                which row/column IDs actually appeared in a <code className="ds-code">HashSet</code>{" "}
                (or <code className="ds-code">Map</code>) and count{" "}
                <code className="ds-code">find(node) == node</code> only among those active nodes.
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry Run — Stones = [[0,0], [0,1], [1,0], [2,2], [2,3]]</h3>
          <p className="ds-p">
            Here <code className="ds-code">maxR = 2</code>, so column offset ={" "}
            <code className="ds-code">2 + 1 = 3</code> (columns <code className="ds-code">0,1,2,3</code>{" "}
            become <code className="ds-code">3,4,5,6</code>).
          </p>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Stone (r, c)</th>
                <th>DSU Union</th>
                <th>Active Roots After Union</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["(0, 0)", "union(0, 3)", "{0}"],
                ["(0, 1)", "union(0, 4)", "{0}"],
                ["(1, 0)", "union(1, 3)", "{0} (R1 merges into R0's tree)"],
                ["(2, 2)", "union(2, 5)", "{0, 2}"],
                ["(2, 3)", "union(2, 6)", "{0, 2} → C = 2 components, ans = 5 - 2 = 3"],
              ].map(([st, op, roots]) => (
                <tr key={st}>
                  <td><code className="ds-code">{st}</code></td>
                  <td style={{ color: tokens.accent4 }}>{op}</td>
                  <td style={{ color: "#c8d3e0" }}>{roots}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span> <span class="fn">removeStones</span>(<span class="kw">int</span>[][] stones) {
        <span class="kw">int</span> maxR = <span class="num">0</span>, maxC = <span class="num">0</span>;
        <span class="kw">for</span> (<span class="kw">int</span>[] s : stones) {
            maxR = <span class="type">Math</span>.<span class="fn">max</span>(maxR, s[<span class="num">0</span>]);
            maxC = <span class="type">Math</span>.<span class="fn">max</span>(maxC, s[<span class="num">1</span>]);
        }

        <span class="kw">int</span> offset = maxR + <span class="num">1</span>;
        <span class="type">DSU</span> dsu = <span class="kw">new</span> <span class="type">DSU</span>(maxR + maxC + <span class="num">2</span>);
        <span class="type">Set</span>&lt;<span class="type">Integer</span>&gt; activeNodes = <span class="kw">new</span> <span class="type">HashSet</span>&lt;&gt;();

        <span class="kw">for</span> (<span class="kw">int</span>[] s : stones) {
            <span class="kw">int</span> rowNode = s[<span class="num">0</span>];
            <span class="kw">int</span> colNode = s[<span class="num">1</span>] + offset;
            dsu.<span class="fn">union</span>(rowNode, colNode);
            activeNodes.<span class="fn">add</span>(rowNode);
            activeNodes.<span class="fn">add</span>(colNode);
        }

        <span class="kw">int</span> components = <span class="num">0</span>;
        <span class="kw">for</span> (<span class="kw">int</span> node : activeNodes) {
            <span class="kw">if</span> (dsu.<span class="fn">find</span>(node) == node) components++;
        }
        <span class="kw">return</span> stones.length - components;
    }

    <span class="kw">static class</span> <span class="type">DSU</span> {
        <span class="kw">int</span>[] parent, size;
        <span class="type">DSU</span>(<span class="kw">int</span> n) {
            parent = <span class="kw">new int</span>[n];
            size = <span class="kw">new int</span>[n];
            <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n; i++) { parent[i] = i; size[i] = <span class="num">1</span>; }
        }
        <span class="kw">int</span> <span class="fn">find</span>(<span class="kw">int</span> x) {
            <span class="kw">if</span> (parent[x] != x) parent[x] = <span class="fn">find</span>(parent[x]);
            <span class="kw">return</span> parent[x];
        }
        <span class="kw">void</span> <span class="fn">union</span>(<span class="kw">int</span> a, <span class="kw">int</span> b) {
            <span class="kw">int</span> ra = <span class="fn">find</span>(a), rb = <span class="fn">find</span>(b);
            <span class="kw">if</span> (ra == rb) <span class="kw">return</span>;
            <span class="kw">if</span> (size[ra] &lt; size[rb]) { parent[ra] = rb; size[rb] += size[ra]; }
            <span class="kw">else</span> { parent[rb] = ra; size[ra] += size[rb]; }
        }
    }
}`,
              }}
            />
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Metric</th>
                <th>Complexity</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Time</td>
                <td><span className="tc tc-n">O(N · α(R + C))</span></td>
                <td>Nearly constant O(1) per stone with path compression + union by size</td>
              </tr>
              <tr>
                <td>Space</td>
                <td><span className="tc tc-n">O(R + C)</span></td>
                <td>DSU arrays of size maxR + maxC + 2 and activeNodes set of size ≤ 2N</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 03: Redundant Connection (LC 684) & Network Delay Time (LC 743)
    {
      id: "gdq3",
      labelText: "Question 03",
      labelColor: tokens.accent4,
      title: "Redundant Connection (LC 684) & Network Delay Time (LC 743)",
      navLabel: "Redundant Conn & Network Delay",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problems</div>
            <strong className="ds-strong">Part A — Redundant Connection (LC 684):</strong> A tree
            with <code className="ds-code">n</code> nodes (<code className="ds-code">1..n</code>)
            had one extra undirected edge added, forming a cycle. Given{" "}
            <code className="ds-code">edges</code> of length <code className="ds-code">n</code>,
            return the edge that can be removed so the graph becomes a tree again (if multiple, return
            the one appearing last in <code className="ds-code">edges</code>).
            <br />
            <strong className="ds-strong">Part B — Network Delay Time (LC 743):</strong> Given{" "}
            <code className="ds-code">n</code> nodes (<code className="ds-code">1..n</code>) and
            directed weighted edges <code className="ds-code">times[i] = (u, v, w)</code> with{" "}
            <code className="ds-code">w ≥ 0</code>, send a signal from node{" "}
            <code className="ds-code">k</code>. Return the minimum time for{" "}
            <strong className="ds-strong">all</strong> nodes to receive the signal, or{" "}
            <code className="ds-code">-1</code> if any node is unreachable.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal (Both Problems)</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent4}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>
                LC 684: DSU Cycle Edge — O(N · α(N))
              </h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                <strong className="ds-strong">Brute Force:</strong> Before adding each edge{" "}
                <code className="ds-code">(u, v)</code>, run DFS from{" "}
                <code className="ds-code">u</code> to check if <code className="ds-code">v</code> is
                already reachable (<code className="ds-code">O(N²)</code>).
                <br />
                <strong className="ds-strong">Optimal (DSU):</strong> Process edges in order. If{" "}
                <code className="ds-code">find(u) == find(v)</code>, they are already in the same
                component — this edge closes the cycle, so return <code className="ds-code">[u, v]</code>!
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>
                LC 743: Dijkstra Max-of-Min-Distances — O((V+E) log V)
              </h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                <strong className="ds-strong">Brute Force:</strong> Bellman-Ford relaxes all edges{" "}
                <code className="ds-code">V - 1</code> times (<code className="ds-code">O(V · E)</code>).
                <br />
                <strong className="ds-strong">Optimal (Dijkstra):</strong> Since{" "}
                <code className="ds-code">w ≥ 0</code>, run Dijkstra from{" "}
                <code className="ds-code">k</code> to get shortest time{" "}
                <code className="ds-code">dist[v]</code> to every node. All nodes receive the
                signal when the <strong className="ds-strong">slowest</strong> node receives it:{" "}
                <code className="ds-code">max(dist[1..n])</code>.
              </p>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg viewBox="0 0 600 185" width="100%" style={{ maxWidth: 600 }}>
              <defs>
                <marker id="nd-arr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill={tokens.accent3} />
                </marker>
              </defs>

              {/* Left: LC 684 */}
              <text x="145" y="20" textAnchor="middle" fill={tokens.accent4} fontSize="11" fontWeight="700">
                LC 684: Undirected DSU Cycle Edge
              </text>
              <line x1="95" y1="60" x2="195" y2="60" stroke={tokens.border} strokeWidth="2" />
              <line x1="195" y1="60" x2="195" y2="135" stroke={tokens.border} strokeWidth="2" />
              <line x1="95" y1="60" x2="95" y2="135" stroke={tokens.border} strokeWidth="2" />
              <line x1="95" y1="135" x2="195" y2="135" stroke={tokens.danger} strokeWidth="2.4" strokeDasharray="5,4" />
              <text x="145" y="153" textAnchor="middle" fill={tokens.danger} fontSize="10" fontWeight="700">
                [3, 4] → find(3)==find(4)!
              </text>
              {[
                { id: "1", x: 95, y: 60 },
                { id: "2", x: 195, y: 60 },
                { id: "3", x: 195, y: 135 },
                { id: "4", x: 95, y: 135 },
              ].map((n) => (
                <g key={`rc-${n.id}`}>
                  <circle cx={n.x} cy={n.y} r="15" fill={tokens.surface2} stroke={tokens.accent4} strokeWidth="2" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill={tokens.text} fontSize="12" fontWeight="700">
                    {n.id}
                  </text>
                </g>
              ))}

              {/* Divider */}
              <line x1="300" y1="15" x2="300" y2="170" stroke={tokens.border} strokeWidth="1" strokeDasharray="4,4" />

              {/* Right: LC 743 */}
              <text x="455" y="20" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontWeight="700">
                LC 743: Directed Dijkstra (k = 2)
              </text>
              <line x1="455" y1="55" x2="388" y2="122" stroke={tokens.accent3} strokeWidth="2" markerEnd="url(#nd-arr)" />
              <line x1="455" y1="55" x2="522" y2="122" stroke={tokens.accent3} strokeWidth="2" markerEnd="url(#nd-arr)" />
              <line x1="522" y1="135" x2="405" y2="135" stroke={tokens.muted} strokeWidth="1.5" markerEnd="url(#nd-arr)" />
              <text x="408" y="84" fill={tokens.accent3} fontSize="10" fontWeight="700">w=1</text>
              <text x="498" y="84" fill={tokens.accent3} fontSize="10" fontWeight="700">w=1</text>
              <text x="455" y="152" textAnchor="middle" fill={tokens.muted} fontSize="10">w=1</text>
              {[
                { id: "2 (0)", x: 455, y: 55 },
                { id: "1 (1)", x: 380, y: 135 },
                { id: "3 (1)", x: 530, y: 135 },
              ].map((n) => (
                <g key={`nd-${n.id}`}>
                  <rect x={n.x - 24} y={n.y - 14} width="48" height="28" rx="8" fill={tokens.surface2} stroke={tokens.accent3} strokeWidth="2" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">
                    {n.id}
                  </text>
                </g>
              ))}
              <text x="455" y="175" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontWeight="700">
                max(0, 1, 1) = 1
              </text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — DSU vs Dijkstra Recognition</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Use DSU (LC 684)</strong> when edges are{" "}
                <em>undirected</em>, unweighted, and you only care about{" "}
                <em>connectivity or the exact edge that creates a cycle</em>. Note: DSU nodes are{" "}
                <code className="ds-code">1..n</code>, so allocate{" "}
                <code className="ds-code">new int[n + 1]</code>.
              </li>
              <li>
                <strong className="ds-strong">Use Dijkstra (LC 743)</strong> when edges are{" "}
                <em>directed and weighted</em> (<code className="ds-code">w ≥ 0</code>) and you need{" "}
                <em>minimum arrival times</em>. Always skip stale heap entries via{" "}
                <code className="ds-code">if (d &gt; dist[u]) continue;</code>.
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry Run — LC 684: edges = [[1,2], [1,3], [2,3]]</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Edge [u, v]</th>
                <th>find(u) vs find(v)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["[1, 2]", "find(1)=1, find(2)=2 (different)", "Union(1, 2) → parent[2] = 1"],
                ["[1, 3]", "find(1)=1, find(3)=3 (different)", "Union(1, 3) → parent[3] = 1"],
                ["[2, 3]", "find(2)=1, find(3)=1 (EQUAL!)", "Cycle detected → return [2, 3] ✓"],
              ].map(([e, f, a]) => (
                <tr key={e}>
                  <td><code className="ds-code">{e}</code></td>
                  <td style={{ color: "#c8d3e0" }}>{f}</td>
                  <td style={{ color: tokens.accent4 }}>{a}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="cm">// ── Part A: LC 684 — Redundant Connection (DSU) ─────────────────────────</span>
<span class="kw">class</span> <span class="type">RedundantConnection</span> {
    <span class="kw">public int</span>[] <span class="fn">findRedundantConnection</span>(<span class="kw">int</span>[][] edges) {
        <span class="kw">int</span> n = edges.length;
        <span class="kw">int</span>[] parent = <span class="kw">new int</span>[n + <span class="num">1</span>];
        <span class="kw">int</span>[] size = <span class="kw">new int</span>[n + <span class="num">1</span>];
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt;= n; i++) { parent[i] = i; size[i] = <span class="num">1</span>; }

        <span class="kw">for</span> (<span class="kw">int</span>[] e : edges) {
            <span class="kw">int</span> ru = <span class="fn">find</span>(parent, e[<span class="num">0</span>]);
            <span class="kw">int</span> rv = <span class="fn">find</span>(parent, e[<span class="num">1</span>]);
            <span class="kw">if</span> (ru == rv) <span class="kw">return</span> e; <span class="cm">// cycle edge!</span>
            <span class="kw">if</span> (size[ru] &lt; size[rv]) { parent[ru] = rv; size[rv] += size[ru]; }
            <span class="kw">else</span> { parent[rv] = ru; size[ru] += size[rv]; }
        }
        <span class="kw">return new int</span>[<span class="num">0</span>];
    }

    <span class="kw">private int</span> <span class="fn">find</span>(<span class="kw">int</span>[] parent, <span class="kw">int</span> x) {
        <span class="kw">if</span> (parent[x] != x) parent[x] = <span class="fn">find</span>(parent, parent[x]);
        <span class="kw">return</span> parent[x];
    }
}

<span class="cm">// ── Part B: LC 743 — Network Delay Time (Dijkstra) ──────────────────────</span>
<span class="kw">class</span> <span class="type">NetworkDelayTime</span> {
    <span class="kw">public int</span> <span class="fn">networkDelayTime</span>(<span class="kw">int</span>[][] times, <span class="kw">int</span> n, <span class="kw">int</span> k) {
        <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="kw">int</span>[]&gt;&gt; adj = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt;= n; i++) adj.<span class="fn">add</span>(<span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;());
        <span class="kw">for</span> (<span class="kw">int</span>[] t : times) adj.<span class="fn">get</span>(t[<span class="num">0</span>]).<span class="fn">add</span>(<span class="kw">new int</span>[]{t[<span class="num">1</span>], t[<span class="num">2</span>]});

        <span class="kw">int</span>[] dist = <span class="kw">new int</span>[n + <span class="num">1</span>];
        <span class="type">Arrays</span>.<span class="fn">fill</span>(dist, <span class="type">Integer</span>.MAX_VALUE);
        dist[k] = <span class="num">0</span>;

        <span class="type">PriorityQueue</span>&lt;<span class="kw">int</span>[]&gt; pq = <span class="kw">new</span> <span class="type">PriorityQueue</span>&lt;&gt;((a, b) -&gt; a[<span class="num">1</span>] - b[<span class="num">1</span>]);
        pq.<span class="fn">offer</span>(<span class="kw">new int</span>[]{k, <span class="num">0</span>});

        <span class="kw">while</span> (!pq.<span class="fn">isEmpty</span>()) {
            <span class="kw">int</span>[] curr = pq.<span class="fn">poll</span>();
            <span class="kw">int</span> u = curr[<span class="num">0</span>], d = curr[<span class="num">1</span>];
            <span class="kw">if</span> (d &gt; dist[u]) <span class="kw">continue</span>;
            <span class="kw">for</span> (<span class="kw">int</span>[] edge : adj.<span class="fn">get</span>(u)) {
                <span class="kw">int</span> v = edge[<span class="num">0</span>], w = edge[<span class="num">1</span>];
                <span class="kw">if</span> (dist[u] + w &lt; dist[v]) {
                    dist[v] = dist[u] + w;
                    pq.<span class="fn">offer</span>(<span class="kw">new int</span>[]{v, dist[v]});
                }
            }
        }

        <span class="kw">int</span> maxTime = <span class="num">0</span>;
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt;= n; i++) {
            <span class="kw">if</span> (dist[i] == <span class="type">Integer</span>.MAX_VALUE) <span class="kw">return</span> -<span class="num">1</span>;
            maxTime = <span class="type">Math</span>.<span class="fn">max</span>(maxTime, dist[i]);
        }
        <span class="kw">return</span> maxTime;
    }
}`,
              }}
            />
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Time</th>
                <th>Space</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>LC 684 (DSU)</td>
                <td><span className="tc tc-n">O(N · α(N))</span></td>
                <td><span className="tc tc-n">O(N)</span></td>
              </tr>
              <tr>
                <td>LC 743 (Dijkstra)</td>
                <td><span className="tc tc-nlogn">O((V + E) log V)</span></td>
                <td><span className="tc tc-n">O(V + E)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 04: Evaluate Division (LC 399) ───────────────────────────────
    {
      id: "gdq4",
      labelText: "Question 04",
      labelColor: tokens.accent4,
      title: "Evaluate Division (LC 399 — Medium)",
      navLabel: "Evaluate Division",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an array of variable pairs <code className="ds-code">equations</code> where{" "}
            <code className="ds-code">equations[i] = [a, b]</code> and real numbers{" "}
            <code className="ds-code">values[i]</code> representing{" "}
            <code className="ds-code">a / b = values[i]</code>, evaluate each query{" "}
            <code className="ds-code">queries[j] = [c, d]</code> by returning{" "}
            <code className="ds-code">c / d</code>. Return <code className="ds-code">-1.0</code> if an
            answer cannot be determined (e.g. an undefined variable or disconnected variables).
          </div>

          <h3 className="ds-h3">Intuition — Chain Multiplication as a Directed Weighted Graph</h3>
          <p className="ds-p">
            Why is this a graph problem? Suppose you know{" "}
            <code className="ds-code">a / b = 2.0</code> and{" "}
            <code className="ds-code">b / c = 3.0</code>. To find{" "}
            <code className="ds-code">a / c</code>, you chain-multiply:{" "}
            <code className="ds-code">(a / b) × (b / c) = 2.0 × 3.0 = 6.0</code> — the intermediate
            variable <code className="ds-code">b</code> cancels out!
          </p>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent4}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>Directed Weighted Edges</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Every equation <code className="ds-code">a / b = val</code> creates{" "}
                <strong className="ds-strong">two</strong> directed edges:
                <br />• <code className="ds-code">a → b</code> with weight <code className="ds-code">val</code>
                <br />• <code className="ds-code">b → a</code> with weight <code className="ds-code">1.0 / val</code>
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent2}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>Why Nested HashMap?</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Variables are strings, not <code className="ds-code">0..n-1</code> ints. Using{" "}
                <code className="ds-code">HashMap&lt;String, HashMap&lt;String, Double&gt;&gt;</code>{" "}
                gives <code className="ds-code">O(1)</code> existence checks for undefined variables
                and <code className="ds-code">O(1)</code> direct-neighbor lookups.
              </p>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg viewBox="0 0 640 205" style={{ width: "100%", maxWidth: 640, height: "auto" }}>
              <defs>
                <marker id="gd4-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 Z" fill={tokens.accent4} />
                </marker>
                <marker id="gd4-rev" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <path d="M0,0 L7,3.5 L0,7 Z" fill="#64748b" />
                </marker>
              </defs>

              {/* Component 1 */}
              <rect x="16" y="14" width="405" height="175" rx="10" fill="rgba(167,139,250,0.05)" stroke="rgba(167,139,250,0.25)" strokeDasharray="5 4" />
              <text x="30" y="34" fill={tokens.accent4} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">Component 1</text>

              {/* Edges in Component 1 */}
              {/* a -> b (2) and b -> a (1/2) */}
              <line x1="128" y1="88" x2="72" y2="140" stroke={tokens.accent4} strokeWidth="2" markerEnd="url(#gd4-arr)" />
              <text x="82" y="106" fill={tokens.accent4} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">2.0</text>
              <line x1="84" y1="152" x2="140" y2="100" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#gd4-rev)" />
              <text x="116" y="142" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">0.5</text>

              {/* a -> e (3) and e -> a (1/3) */}
              <line x1="176" y1="74" x2="246" y2="74" stroke={tokens.accent3} strokeWidth="2.2" markerEnd="url(#gd4-arr)" />
              <text x="211" y="66" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">×3.0</text>
              <line x1="246" y1="88" x2="176" y2="88" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#gd4-rev)" />
              <text x="211" y="103" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">1/3</text>

              {/* e -> m (6) and m -> e (1/6) */}
              <line x1="294" y1="74" x2="360" y2="74" stroke={tokens.accent3} strokeWidth="2.2" markerEnd="url(#gd4-arr)" />
              <text x="327" y="66" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">×6.0</text>
              <line x1="360" y1="88" x2="294" y2="88" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#gd4-rev)" />
              <text x="327" y="103" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">1/6</text>

              {/* Nodes Component 1 */}
              {[
                { x: 152, y: 80, lbl: "a", c: tokens.accent4 },
                { x: 56, y: 156, lbl: "b", c: "#94a3b8" },
                { x: 270, y: 80, lbl: "e", c: tokens.accent3 },
                { x: 384, y: 80, lbl: "m", c: tokens.accent3 },
              ].map((n) => (
                <g key={n.lbl}>
                  <circle cx={n.x} cy={n.y} r="20" fill="#0f172a" stroke={n.c} strokeWidth="2.2" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#f8fafc" fontSize="14" fontFamily="JetBrains Mono" fontWeight="700">{n.lbl}</text>
                </g>
              ))}
              <text x="235" y="162" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono">
                Query a/m: try b (dead end → backtrack), then a→e→m = 3×6 = 18.0 ✓
              </text>

              {/* Component 2 */}
              <rect x="444" y="14" width="180" height="175" rx="10" fill="rgba(248,113,113,0.05)" stroke="rgba(248,113,113,0.25)" strokeDasharray="5 4" />
              <text x="458" y="34" fill={tokens.danger} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">Component 2</text>

              <line x1="504" y1="84" x2="564" y2="84" stroke={tokens.accent2} strokeWidth="2" markerEnd="url(#gd4-arr)" />
              <text x="534" y="76" textAnchor="middle" fill={tokens.accent2} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">4.0</text>
              <line x1="564" y1="98" x2="504" y2="98" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 2" markerEnd="url(#gd4-rev)" />
              <text x="534" y="113" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">1/4</text>

              {[
                { x: 484, y: 90, lbl: "c" },
                { x: 586, y: 90, lbl: "q" },
              ].map((n) => (
                <g key={n.lbl}>
                  <circle cx={n.x} cy={n.y} r="20" fill="#0f172a" stroke={tokens.accent2} strokeWidth="2.2" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#f8fafc" fontSize="14" fontFamily="JetBrains Mono" fontWeight="700">{n.lbl}</text>
                </g>
              ))}
              <text x="534" y="162" textAnchor="middle" fill={tokens.danger} fontSize="11" fontFamily="JetBrains Mono">
                Query c/a → -1.0
              </text>
            </svg>
            <figcaption>
              Each equation builds forward (<code className="ds-code">val</code>) and reverse (<code className="ds-code">1/val</code>) edges.
              Disconnected components (<code className="ds-code">c</code> and <code className="ds-code">a</code>) return <code className="ds-code">-1.0</code>.
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Edge Cases &amp; Backtracking Trick</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Undefined variable check first:</strong> If{" "}
                <code className="ds-code">!map.containsKey(src) || !map.containsKey(dst)</code>, immediately
                store <code className="ds-code">-1.0</code>. This correctly handles queries like{" "}
                <code className="ds-code">["x", "x"]</code> when <code className="ds-code">"x"</code> is not in any equation!
              </li>
              <li>
                <strong className="ds-strong">Same variable shortcut:</strong> If both exist and{" "}
                <code className="ds-code">src.equals(dst)</code>, return <code className="ds-code">1.0</code>{" "}
                without running DFS.
              </li>
              <li>
                <strong className="ds-strong">Pass-by-value product in DFS:</strong> Passing{" "}
                <code className="ds-code">prod * weight</code> directly as a parameter to the recursive call
                automatically restores <code className="ds-code">prod</code> when a branch backtracks (no manual division needed).
                Still unmark <code className="ds-code">visited.remove(src)</code> and stop as soon as{" "}
                <code className="ds-code">retVal != -1.0</code>.
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry Run — Queries on Equations [a/b=2, a/e=3, e/m=6, c/q=4]</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Query</th>
                <th>DFS / Check</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["[a, e]", "Direct neighbor in map.get(\"a\")", "3.0"],
                ["[b, a]", "Reverse edge in map.get(\"b\")", "0.5"],
                ["[a, a]", "Both in map & equal", "1.0"],
                ["[x, x]", "\"x\" not in map → undefined", "-1.0"],
                ["[a, m]", "a→b (dead end, backtrack) → a→e (×3) → m (×6)", "18.0"],
                ["[c, a]", "c→q (visited c) → no path to a", "-1.0"],
              ].map(([q, d, r]) => (
                <tr key={q}>
                  <td><code className="ds-code">{q}</code></td>
                  <td style={{ color: "#c8d3e0" }}>{d}</td>
                  <td style={{ color: r === "-1.0" ? tokens.danger : tokens.accent3, fontWeight: 700 }}>{r}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">class</span> <span class="type">EvaluateDivision</span> {
    <span class="kw">public double</span>[] <span class="fn">calcEquation</span>(
            <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">String</span>&gt;&gt; equations, <span class="kw">double</span>[] values, <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">String</span>&gt;&gt; queries) {

        <span class="type">Map</span>&lt;<span class="type">String</span>, <span class="type">Map</span>&lt;<span class="type">String</span>, <span class="type">Double</span>&gt;&gt; map = <span class="kw">new</span> <span class="type">HashMap</span>&lt;&gt;();
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; equations.<span class="fn">size</span>(); i++) {
            <span class="type">String</span> u = equations.<span class="fn">get</span>(i).<span class="fn">get</span>(<span class="num">0</span>);
            <span class="type">String</span> v = equations.<span class="fn">get</span>(i).<span class="fn">get</span>(<span class="num">1</span>);
            <span class="kw">double</span> val = values[i];
            map.<span class="fn">computeIfAbsent</span>(u, k -&gt; <span class="kw">new</span> <span class="type">HashMap</span>&lt;&gt;()).<span class="fn">put</span>(v, val);
            map.<span class="fn">computeIfAbsent</span>(v, k -&gt; <span class="kw">new</span> <span class="type">HashMap</span>&lt;&gt;()).<span class="fn">put</span>(u, <span class="num">1.0</span> / val);
        }

        <span class="kw">double</span>[] res = <span class="kw">new double</span>[queries.<span class="fn">size</span>()];
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; queries.<span class="fn">size</span>(); i++) {
            <span class="type">String</span> src = queries.<span class="fn">get</span>(i).<span class="fn">get</span>(<span class="num">0</span>);
            <span class="type">String</span> dst = queries.<span class="fn">get</span>(i).<span class="fn">get</span>(<span class="num">1</span>);
            <span class="kw">if</span> (!map.<span class="fn">containsKey</span>(src) || !map.<span class="fn">containsKey</span>(dst)) {
                res[i] = -<span class="num">1.0</span>;
            } <span class="kw">else if</span> (src.<span class="fn">equals</span>(dst)) {
                res[i] = <span class="num">1.0</span>;
            } <span class="kw">else</span> {
                res[i] = <span class="fn">dfs</span>(src, dst, <span class="num">1.0</span>, <span class="kw">new</span> <span class="type">HashSet</span>&lt;&gt;(), map);
            }
        }
        <span class="kw">return</span> res;
    }

    <span class="kw">private double</span> <span class="fn">dfs</span>(<span class="type">String</span> src, <span class="type">String</span> target, <span class="kw">double</span> prod,
                       <span class="type">Set</span>&lt;<span class="type">String</span>&gt; visited, <span class="type">Map</span>&lt;<span class="type">String</span>, <span class="type">Map</span>&lt;<span class="type">String</span>, <span class="type">Double</span>&gt;&gt; map) {
        visited.<span class="fn">add</span>(src);
        <span class="kw">double</span> ret = -<span class="num">1.0</span>;
        <span class="type">Map</span>&lt;<span class="type">String</span>, <span class="type">Double</span>&gt; nbrs = map.<span class="fn">get</span>(src);
        <span class="kw">if</span> (nbrs.<span class="fn">containsKey</span>(target)) {
            ret = prod * nbrs.<span class="fn">get</span>(target);
        } <span class="kw">else</span> {
            <span class="kw">for</span> (<span class="type">String</span> next : nbrs.<span class="fn">keySet</span>()) {
                <span class="kw">if</span> (!visited.<span class="fn">contains</span>(next)) {
                    ret = <span class="fn">dfs</span>(next, target, prod * nbrs.<span class="fn">get</span>(next), visited, map);
                    <span class="kw">if</span> (ret != -<span class="num">1.0</span>) <span class="kw">break</span>;
                }
            }
        }
        visited.<span class="fn">remove</span>(src);
        <span class="kw">return</span> ret;
    }
}`,
              }}
            />
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Metric</th>
                <th>Complexity</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Time</td>
                <td><span className="tc tc-n">O(M + Q · (V + E))</span></td>
                <td><code className="ds-code">M</code> equations to build map; up to <code className="ds-code">V + E</code> per query</td>
              </tr>
              <tr>
                <td>Space</td>
                <td><span className="tc tc-n">O(V + E)</span></td>
                <td>Adjacency map + <code className="ds-code">O(V)</code> visited set &amp; recursion stack</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 05: Number of Operations to Make Network Connected (LC 1319)
    {
      id: "gdq5",
      labelText: "Question 05",
      labelColor: tokens.accent4,
      title: "Number of Operations to Make Network Connected (LC 1319)",
      navLabel: "Network Connected",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            You are given <code className="ds-code">n</code> computers numbered{" "}
            <code className="ds-code">0 .. n - 1</code> and an array{" "}
            <code className="ds-code">connections</code> where{" "}
            <code className="ds-code">connections[i] = [a, b]</code> is an Ethernet cable between{" "}
            <code className="ds-code">a</code> and <code className="ds-code">b</code>. You may extract
            any existing cable and reconnect any two disconnected computers. Return the{" "}
            <strong className="ds-strong">minimum operations</strong> needed to connect all computers,
            or <code className="ds-code">-1</code> if impossible.
          </div>

          <h3 className="ds-h3">Intuition — Spanning Tree Check + DSU Component Counting</h3>
          <p className="ds-p">
            Connecting <code className="ds-code">n</code> nodes into a single connected component
            requires at least <code className="ds-code">n - 1</code> edges (a spanning tree).
            That gives an instant <code className="ds-code">O(1)</code> feasibility check:
          </p>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>Early Check: cables &lt; n - 1</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                If <code className="ds-code">connections.length &lt; n - 1</code>, return{" "}
                <code className="ds-code">-1</code> immediately. Otherwise, enough cables exist
                (every cycle edge is a spare cable!).
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Minimum Moves = components - 1</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Union all edges via DSU. If <code className="ds-code">k</code> components remain
                (equivalently <code className="ds-code">usedWires = n - k</code> spanning edges), we need{" "}
                <code className="ds-code">k - 1 = (n - 1) - usedWires</code> moves.
              </p>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg viewBox="0 0 640 190" style={{ width: "100%", maxWidth: 640, height: "auto" }}>
              {/* Component 1 */}
              <rect x="20" y="16" width="290" height="156" rx="10" fill="rgba(167,139,250,0.06)" stroke="rgba(167,139,250,0.3)" strokeDasharray="5 4" />
              <text x="34" y="36" fill={tokens.accent4} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">Component 1 (2 spare cables)</text>

              {/* Spanning edges */}
              <line x1="80" y1="70" x2="210" y2="70" stroke={tokens.accent3} strokeWidth="2.2" />
              <line x1="80" y1="70" x2="80" y2="140" stroke={tokens.accent3} strokeWidth="2.2" />
              <line x1="80" y1="70" x2="210" y2="140" stroke={tokens.accent3} strokeWidth="2.2" />
              {/* Redundant cycle edges */}
              <line x1="210" y1="70" x2="80" y2="140" stroke={tokens.danger} strokeWidth="2" strokeDasharray="4 3" />
              <line x1="210" y1="70" x2="210" y2="140" stroke={tokens.danger} strokeWidth="2" strokeDasharray="4 3" />

              {[
                { x: 80, y: 70, lbl: "0" },
                { x: 210, y: 70, lbl: "1" },
                { x: 80, y: 140, lbl: "2" },
                { x: 210, y: 140, lbl: "3" },
              ].map((n) => (
                <g key={n.lbl}>
                  <circle cx={n.x} cy={n.y} r="17" fill="#0f172a" stroke={tokens.accent4} strokeWidth="2" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#f8fafc" fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">{n.lbl}</text>
                </g>
              ))}

              {/* Rewiring arrows */}
              <path d="M 320 75 Q 375 45 430 75" fill="none" stroke={tokens.accent2} strokeWidth="2" strokeDasharray="5 3" />
              <path d="M 320 135 Q 425 165 535 135" fill="none" stroke={tokens.accent2} strokeWidth="2" strokeDasharray="5 3" />
              <text x="375" y="50" textAnchor="middle" fill={tokens.accent2} fontSize="10" fontFamily="JetBrains Mono">move cable #1</text>
              <text x="425" y="168" textAnchor="middle" fill={tokens.accent2} fontSize="10" fontFamily="JetBrains Mono">move cable #2</text>

              {/* Isolated Components 4 & 5 */}
              <rect x="415" y="45" width="76" height="80" rx="10" fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.3)" strokeDasharray="4 3" />
              <circle cx="453" cy="85" r="17" fill="#0f172a" stroke={tokens.accent2} strokeWidth="2" />
              <text x="453" y="90" textAnchor="middle" fill="#f8fafc" fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">4</text>

              <rect x="520" y="45" width="76" height="80" rx="10" fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.3)" strokeDasharray="4 3" />
              <circle cx="558" cy="85" r="17" fill="#0f172a" stroke={tokens.accent2} strokeWidth="2" />
              <text x="558" y="90" textAnchor="middle" fill="#f8fafc" fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">5</text>
            </svg>
            <figcaption>
              <code className="ds-code">n = 6</code>, 5 cables (<code className="ds-code">&ge; 5</code>).
              3 components remain (<code className="ds-code">{`{0,1,2,3}`}</code>, <code className="ds-code">{`{4}`}</code>, <code className="ds-code">{`{5}`}</code>), so{" "}
              <code className="ds-code">components - 1 = 2</code> cables are moved from redundant cycles.
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Why Two Formulas Match</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Two equivalent ways to compute the answer:</strong>
                <br />• Start <code className="ds-code">components = n</code>, decrement on each successful{" "}
                <code className="ds-code">union(u, v)</code> → return <code className="ds-code">components - 1</code>.
                <br />• Count <code className="ds-code">usedWires</code> on each successful union → return{" "}
                <code className="ds-code">(n - 1) - usedWires</code>. Since <code className="ds-code">components = n - usedWires</code>, both are identical!
              </li>
              <li>
                <strong className="ds-strong">Skip redundant edges:</strong> When{" "}
                <code className="ds-code">find(u) == find(v)</code>, the nodes are already connected—do not
                decrement <code className="ds-code">components</code> (that cable is spare).
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry Run — n = 6, connections = [[0,1], [0,2], [0,3], [1,2], [1,3]]</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Edge</th>
                <th>find(u) vs find(v)</th>
                <th>Action</th>
                <th>Components</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Init", "0..5 self-parents", "—", "6"],
                ["[0, 1]", "0 ≠ 1", "Union(0, 1)", "5"],
                ["[0, 2]", "0 ≠ 2", "Union(0, 2)", "4"],
                ["[0, 3]", "0 ≠ 3", "Union(0, 3)", "3"],
                ["[1, 2]", "0 == 0", "Already connected (spare wire)", "3"],
                ["[1, 3]", "0 == 0", "Already connected (spare wire)", "3 → ans = 3 - 1 = 2"],
              ].map(([e, f, a, c]) => (
                <tr key={e}>
                  <td><code className="ds-code">{e}</code></td>
                  <td style={{ color: "#c8d3e0" }}>{f}</td>
                  <td style={{ color: a.includes("spare") ? tokens.danger : tokens.accent3 }}>{a}</td>
                  <td style={{ color: tokens.accent4, fontWeight: 700 }}>{c}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">class</span> <span class="type">NetworkConnected</span> {
    <span class="kw">public int</span> <span class="fn">makeConnected</span>(<span class="kw">int</span> n, <span class="kw">int</span>[][] connections) {
        <span class="kw">if</span> (connections.length &lt; n - <span class="num">1</span>) <span class="kw">return</span> -<span class="num">1</span>; <span class="cm">// need at least n - 1 cables</span>

        <span class="kw">int</span>[] parent = <span class="kw">new int</span>[n];
        <span class="kw">int</span>[] size = <span class="kw">new int</span>[n];
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n; i++) { parent[i] = i; size[i] = <span class="num">1</span>; }

        <span class="kw">int</span> components = n;
        <span class="kw">for</span> (<span class="kw">int</span>[] c : connections) {
            <span class="kw">if</span> (<span class="fn">union</span>(parent, size, c[<span class="num">0</span>], c[<span class="num">1</span>])) {
                components--;
            }
        }
        <span class="kw">return</span> components - <span class="num">1</span>;
    }

    <span class="kw">private int</span> <span class="fn">find</span>(<span class="kw">int</span>[] parent, <span class="kw">int</span> x) {
        <span class="kw">if</span> (parent[x] != x) parent[x] = <span class="fn">find</span>(parent, parent[x]);
        <span class="kw">return</span> parent[x];
    }

    <span class="kw">private boolean</span> <span class="fn">union</span>(<span class="kw">int</span>[] parent, <span class="kw">int</span>[] size, <span class="kw">int</span> u, <span class="kw">int</span> v) {
        <span class="kw">int</span> ru = <span class="fn">find</span>(parent, u), rv = <span class="fn">find</span>(parent, v);
        <span class="kw">if</span> (ru == rv) <span class="kw">return false</span>;
        <span class="kw">if</span> (size[ru] &lt; size[rv]) { parent[ru] = rv; size[rv] += size[ru]; }
        <span class="kw">else</span> { parent[rv] = ru; size[ru] += size[rv]; }
        <span class="kw">return true</span>;
    }
}`,
              }}
            />
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Metric</th>
                <th>Complexity</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Time</td>
                <td><span className="tc tc-n">O(N + E · α(N))</span></td>
                <td><code className="ds-code">N</code> nodes init + <code className="ds-code">E</code> DSU unions</td>
              </tr>
              <tr>
                <td>Space</td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td><code className="ds-code">parent[]</code> and <code className="ds-code">size[]</code> arrays</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
