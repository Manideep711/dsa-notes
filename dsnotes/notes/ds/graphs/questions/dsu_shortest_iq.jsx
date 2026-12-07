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
  ],
};
