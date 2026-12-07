import React from "react";
import { tokens } from "../../../../tokens";

export const graphAdvancedQuestionsTab = {
  id: "graphAdvQuestions",
  label: "Advanced Graph Qs",
  colorVar: tokens.accent5,
  sections: [
    // ─── Question 01: Word Ladder (LC 127) ──────────────────────────────────
    {
      id: "gaq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "Word Ladder (LC 127)",
      navLabel: "Word Ladder",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given two words <code className="ds-code">beginWord</code> and{" "}
            <code className="ds-code">endWord</code>, and a dictionary{" "}
            <code className="ds-code">wordList</code>, return the{" "}
            <strong className="ds-strong">number of words</strong> in the shortest
            transformation sequence from <code className="ds-code">beginWord</code> to{" "}
            <code className="ds-code">endWord</code>, where each step changes{" "}
            <strong className="ds-strong">exactly one letter</strong> and every intermediate word
            must exist in <code className="ds-code">wordList</code>. Return{" "}
            <code className="ds-code">0</code> if no valid sequence exists. (Note:{" "}
            <code className="ds-code">beginWord</code> does not need to be in{" "}
            <code className="ds-code">wordList</code>, but{" "}
            <code className="ds-code">endWord</code> must be.)
          </div>

          <h3 className="ds-h3">Intuition — Modeling Words as an Unweighted Graph</h3>
          <p className="ds-p">
            Think of every word as a <strong className="ds-strong">node</strong> in a graph. Two
            words share an undirected edge if and only if they differ by{" "}
            <strong className="ds-strong">exactly 1 character</strong> (e.g.,{" "}
            <code className="ds-code">&quot;hit&quot; ↔ &quot;hot&quot;</code>,{" "}
            <code className="ds-code">&quot;hot&quot; ↔ &quot;dot&quot;</code>). Finding the
            shortest transformation sequence is identical to finding the{" "}
            <strong className="ds-strong">shortest path in an unweighted graph</strong>.
          </p>

          <div className="callout proof">
            <div className="callout-label">Why BFS Guarantees the Shortest Transformation</div>
            <strong className="ds-strong">DFS</strong> dives deep down one branch first — it might
            reach <code className="ds-code">endWord</code> via a 6-word detour before discovering a
            5-word path, forcing you to explore <em>all</em> paths to be sure of the minimum.{" "}
            <strong className="ds-strong">BFS</strong> explores{" "}
            <strong className="ds-strong">level by level</strong>: all words 1 edit away (Level 1),
            then all words 2 edits away (Level 2), and so on. Therefore, the{" "}
            <strong className="ds-strong">very first time</strong> BFS reaches{" "}
            <code className="ds-code">endWord</code> at level <code className="ds-code">d</code>,
            it is guaranteed to be the shortest possible path (<code className="ds-code">d + 1</code>{" "}
            words including <code className="ds-code">beginWord</code>).
          </div>

          <h3 className="ds-h3">Generating Neighbors: O(N · L · 26) vs O(N² · L)</h3>
          <p className="ds-p">
            The trickiest part of Word Ladder is not BFS itself — it is{" "}
            <strong className="ds-strong">building the edges efficiently</strong> without an
            explicit adjacency list:
          </p>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>Naive Pairwise Check — O(N² · L)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Compare every pair of words in <code className="ds-code">wordList</code> to see if
                they differ by 1 char. With <code className="ds-code">N = 5000</code>,{" "}
                <code className="ds-code">N² = 2.5 × 10⁷</code> comparisons — too slow when{" "}
                <code className="ds-code">N</code> is large.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Wildcard / Char-Swap — O(N · L · 26)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Store <code className="ds-code">wordList</code> in a{" "}
                <code className="ds-code">HashSet</code>. For a word of length{" "}
                <code className="ds-code">L ≤ 10</code>, mutate each position{" "}
                <code className="ds-code">0..L-1</code> through{" "}
                <code className="ds-code">&apos;a&apos;..&apos;z&apos;</code> (at most{" "}
                <code className="ds-code">26 · L ≤ 260</code> candidates) and check{" "}
                <code className="ds-code">set.contains(candidate)</code>.
              </p>
            </div>
          </div>

          <div className="callout warn">
            <div className="callout-label">Remove Visited Words From HashSet Immediately on Offer</div>
            We do not need a separate <code className="ds-code">visited</code> set. Deleting a
            word from <code className="ds-code">wordSet</code>{" "}
            <strong className="ds-strong">right when we push it into the queue</strong> (not when
            we poll it!) prevents multiple nodes on the same level from pushing the same
            next-level word multiple times. Also guard{" "}
            <code className="ds-code">beginWord</code>:{" "}
            <code className="ds-code">if (wordSet.contains(beginWord)) wordSet.remove(beginWord);</code>
          </div>

          <h3 className="ds-h3">Dry Run — &quot;hit&quot; → &quot;cog&quot;</h3>
          <p className="ds-p">
            <code className="ds-code">wordList = [&quot;hot&quot;, &quot;dot&quot;, &quot;dog&quot;, &quot;lot&quot;, &quot;log&quot;, &quot;cog&quot;]</code>
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 600 220" width="100%" style={{ maxWidth: 600 }}>
              <defs>
                <marker id="wl-arr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill={tokens.muted} />
                </marker>
                <marker id="wl-arr-hi" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill={tokens.accent5} />
                </marker>
              </defs>

              {/* Level labels */}
              {[
                { lvl: "Lvl 0", x: 55 },
                { lvl: "Lvl 1", x: 165 },
                { lvl: "Lvl 2", x: 285 },
                { lvl: "Lvl 3", x: 405 },
                { lvl: "Lvl 4", x: 525 },
              ].map((l) => (
                <text key={l.lvl} x={l.x} y="22" textAnchor="middle" fill={tokens.muted} fontSize="11" fontWeight="700">
                  {l.lvl}
                </text>
              ))}

              {/* Edges */}
              <line x1="83" y1="110" x2="135" y2="110" stroke={tokens.accent5} strokeWidth="2.2" markerEnd="url(#wl-arr-hi)" />
              <line x1="193" y1="100" x2="255" y2="68" stroke={tokens.accent5} strokeWidth="2.2" markerEnd="url(#wl-arr-hi)" />
              <line x1="193" y1="120" x2="255" y2="152" stroke={tokens.muted} strokeWidth="1.6" markerEnd="url(#wl-arr)" />
              <line x1="313" y1="62" x2="375" y2="62" stroke={tokens.accent5} strokeWidth="2.2" markerEnd="url(#wl-arr-hi)" />
              <line x1="313" y1="158" x2="375" y2="158" stroke={tokens.muted} strokeWidth="1.6" markerEnd="url(#wl-arr)" />
              <line x1="433" y1="70" x2="495" y2="102" stroke={tokens.accent5} strokeWidth="2.2" markerEnd="url(#wl-arr-hi)" />
              <line x1="433" y1="150" x2="495" y2="118" stroke={tokens.muted} strokeWidth="1.6" markerEnd="url(#wl-arr)" />

              {/* Nodes */}
              {[
                { w: "hit", x: 55, y: 110, hi: true },
                { w: "hot", x: 165, y: 110, hi: true },
                { w: "dot", x: 285, y: 62, hi: true },
                { w: "lot", x: 285, y: 158, hi: false },
                { w: "dog", x: 405, y: 62, hi: true },
                { w: "log", x: 405, y: 158, hi: false },
                { w: "cog", x: 525, y: 110, hi: true },
              ].map((n) => (
                <g key={n.w}>
                  <rect
                    x={n.x - 28}
                    y={n.y - 16}
                    width="56"
                    height="32"
                    rx="8"
                    fill={tokens.surface2}
                    stroke={n.hi ? tokens.accent5 : tokens.border}
                    strokeWidth={n.hi ? "2.2" : "1.5"}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    fill={n.hi ? tokens.text : tokens.textSecondary}
                    fontSize="12"
                    fontWeight="700"
                  >
                    {n.w}
                  </text>
                </g>
              ))}

              <text x="300" y="205" textAnchor="middle" fill={tokens.accent5} fontSize="12" fontWeight="700">
                Shortest path: hit → hot → dot → dog → cog (Level 4 + 1 = 5 words)
              </text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">BFS Level-by-Level Trace</div>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Queue Polled</th>
                  <th>Valid Unvisited Neighbors Offered</th>
                  <th>Remaining wordSet</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["0", "hit", "hot (removed from set)", "{dot, dog, lot, log, cog}"],
                  ["1", "hot", "dot, lot (both removed)", "{dog, log, cog}"],
                  ["2", "dot, lot", "dot → dog; lot → log", "{cog}"],
                  ["3", "dog, log", "dog → cog (log sees cog already removed!)", "{}"],
                  ["4", "cog", "Matches endWord → return 4 + 1 = 5 ✓", "{}"],
                ].map(([lvl, polled, off, rem]) => (
                  <tr key={lvl}>
                    <td><code className="ds-code">{lvl}</code></td>
                    <td style={{ color: "#c8d3e0" }}>{polled}</td>
                    <td style={{ color: tokens.accent5 }}>{off}</td>
                    <td style={{ color: "#64748b", fontSize: 12 }}>{rem}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span> <span class="fn">ladderLength</span>(<span class="type">String</span> beginWord, <span class="type">String</span> endWord, <span class="type">List</span>&lt;<span class="type">String</span>&gt; wordList) {
        <span class="type">Set</span>&lt;<span class="type">String</span>&gt; wordSet = <span class="kw">new</span> <span class="type">HashSet</span>&lt;&gt;(wordList);
        <span class="kw">if</span> (!wordSet.<span class="fn">contains</span>(endWord)) <span class="kw">return</span> <span class="num">0</span>;

        <span class="type">Queue</span>&lt;<span class="type">String</span>&gt; queue = <span class="kw">new</span> <span class="type">LinkedList</span>&lt;&gt;();
        queue.<span class="fn">offer</span>(beginWord);
        <span class="kw">if</span> (wordSet.<span class="fn">contains</span>(beginWord)) wordSet.<span class="fn">remove</span>(beginWord);

        <span class="kw">int</span> level = <span class="num">0</span>;
        <span class="kw">while</span> (!queue.<span class="fn">isEmpty</span>()) {
            <span class="kw">int</span> size = queue.<span class="fn">size</span>();
            <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; size; i++) {
                <span class="type">String</span> curr = queue.<span class="fn">poll</span>();
                <span class="kw">if</span> (curr.<span class="fn">equals</span>(endWord)) <span class="kw">return</span> level + <span class="num">1</span>;

                <span class="cm">// Generate all 1-letter mutations on the fly</span>
                <span class="kw">char</span>[] arr = curr.<span class="fn">toCharArray</span>();
                <span class="kw">for</span> (<span class="kw">int</span> pos = <span class="num">0</span>; pos &lt; arr.length; pos++) {
                    <span class="kw">char</span> orig = arr[pos];
                    <span class="kw">for</span> (<span class="kw">char</span> ch = <span class="str">'a'</span>; ch &lt;= <span class="str">'z'</span>; ch++) {
                        <span class="kw">if</span> (ch == orig) <span class="kw">continue</span>;
                        arr[pos] = ch;
                        <span class="type">String</span> next = <span class="kw">new</span> <span class="type">String</span>(arr);
                        <span class="kw">if</span> (wordSet.<span class="fn">contains</span>(next)) {
                            queue.<span class="fn">offer</span>(next);
                            wordSet.<span class="fn">remove</span>(next); <span class="cm">// mark visited immediately</span>
                        }
                    }
                    arr[pos] = orig; <span class="cm">// restore for next position</span>
                }
            }
            level++;
        }
        <span class="kw">return</span> <span class="num">0</span>;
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
                <td><span className="tc tc-nlogn">O(N · L² · 26)</span></td>
                <td>Each of up to N words tries L·26 swaps; building &amp; hashing each string takes O(L)</td>
              </tr>
              <tr>
                <td>Space</td>
                <td><span className="tc tc-n">O(N · L)</span></td>
                <td>HashSet + BFS Queue storing up to N words of length L</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 02: Cheapest Flights Within K Stops (LC 787) ───────────────
    {
      id: "gaq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Cheapest Flights Within K Stops (LC 787)",
      navLabel: "Cheapest Flights (K Stops)",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            There are <code className="ds-code">n</code> cities connected by directed flights{" "}
            <code className="ds-code">flights[i] = [from, to, price]</code>. Given{" "}
            <code className="ds-code">src</code>, <code className="ds-code">dst</code>, and{" "}
            <code className="ds-code">k</code>, return the{" "}
            <strong className="ds-strong">cheapest price</strong> from{" "}
            <code className="ds-code">src</code> to <code className="ds-code">dst</code> with{" "}
            <strong className="ds-strong">at most k intermediate stops</strong> (i.e. at most{" "}
            <code className="ds-code">k + 1</code> flights/edges). Return{" "}
            <code className="ds-code">-1</code> if no such route exists.
          </div>

          <h3 className="ds-h3">Why Greedy Dijkstra Fails With a K-Stops Constraint</h3>
          <p className="ds-p">
            Without the <code className="ds-code">k</code>-stops limit, this is classic Dijkstra.
            However, standard Dijkstra greedily locks in the{" "}
            <strong className="ds-strong">lowest-cost path</strong> to each node and skips any
            subsequent path that arrives at the same node with a higher cost. With a stop limit, a{" "}
            <strong className="ds-strong">cheaper path might use too many stops</strong> and hit a
            dead end, while a slightly more expensive path uses fewer stops and actually reaches{" "}
            <code className="ds-code">dst</code> within <code className="ds-code">k</code> stops!
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 580 185" width="100%" style={{ maxWidth: 580 }}>
              <defs>
                <marker id="cf-arr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill={tokens.muted} />
                </marker>
                <marker id="cf-arr-bad" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill={tokens.danger} />
                </marker>
                <marker id="cf-arr-ok" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill={tokens.accent3} />
                </marker>
              </defs>

              <text x="290" y="18" textAnchor="middle" fill={tokens.textSecondary} fontSize="11" fontWeight="700">
                Counterexample: src = 0, dst = 3, k = 1 (max 1 stop = max 2 flights)
              </text>

              {/* Edges */}
              {/* 0 -> 1 (10) */}
              <line x1="78" y1="88" x2="188" y2="52" stroke={tokens.danger} strokeWidth="2" markerEnd="url(#cf-arr-bad)" />
              <text x="128" y="60" textAnchor="middle" fill={tokens.danger} fontSize="11" fontWeight="700">10</text>

              {/* 1 -> 2 (10) */}
              <line x1="224" y1="52" x2="334" y2="88" stroke={tokens.danger} strokeWidth="2" markerEnd="url(#cf-arr-bad)" />
              <text x="284" y="60" textAnchor="middle" fill={tokens.danger} fontSize="11" fontWeight="700">10</text>

              {/* 0 -> 2 (100) */}
              <line x1="80" y1="98" x2="332" y2="98" stroke={tokens.accent3} strokeWidth="2.2" markerEnd="url(#cf-arr-ok)" />
              <text x="206" y="114" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontWeight="700">100</text>

              {/* 2 -> 3 (10) */}
              <line x1="370" y1="98" x2="488" y2="98" stroke={tokens.accent3} strokeWidth="2.2" markerEnd="url(#cf-arr-ok)" />
              <text x="429" y="88" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontWeight="700">10</text>

              {/* Nodes */}
              {[
                { id: "0 (src)", x: 60, y: 98, c: tokens.accent },
                { id: "1", x: 206, y: 46, c: tokens.danger },
                { id: "2", x: 352, y: 98, c: tokens.accent3 },
                { id: "3 (dst)", x: 508, y: 98, c: tokens.accent5 },
              ].map((n) => (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r="18" fill={tokens.surface2} stroke={n.c} strokeWidth="2.2" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">
                    {n.id}
                  </text>
                </g>
              ))}

              <text x="290" y="148" textAnchor="middle" fill={tokens.danger} fontSize="11">
                0 → 1 → 2 sets dist[2] = 20 (uses 1 stop). Cannot continue 2 → 3 (would need 2 stops &gt; k=1)!
              </text>
              <text x="290" y="168" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontWeight="700">
                Valid path: 0 → 2 → 3 (cost 110, 1 stop) — naive Dijkstra skips 0→2 because 100 &gt; 20!
              </text>
            </svg>
          </div>

          <h3 className="ds-h3">Approach 1 — Bellman-Ford With K + 1 Relaxations &amp; Temp Copy</h3>
          <p className="ds-p">
            Standard Bellman-Ford runs <code className="ds-code">V - 1</code> rounds of edge
            relaxations because a simple path has at most <code className="ds-code">V - 1</code>{" "}
            edges. Here, at most <code className="ds-code">k</code> stops means{" "}
            <strong className="ds-strong">at most k + 1 edges</strong>. So we simply cap
            Bellman-Ford at <code className="ds-code">k + 1</code> iterations!
          </p>
          <div className="callout warn">
            <div className="callout-label">Why a temp[] Copy Is Mandatory</div>
            If you update <code className="ds-code">price[v]</code> in-place during iteration{" "}
            <code className="ds-code">i</code>, a later edge <code className="ds-code">v → w</code>{" "}
            in the <em>same</em> iteration could use the freshly updated{" "}
            <code className="ds-code">price[v]</code> — effectively chaining 2 edges in 1 round!
            Cloning <code className="ds-code">temp = Arrays.copyOf(price, n)</code> at the start
            of each round ensures round <code className="ds-code">i</code> only builds on paths of
            length <code className="ds-code">≤ i - 1</code>.
          </div>

          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span> <span class="fn">findCheapestPrice</span>(<span class="kw">int</span> n, <span class="kw">int</span>[][] flights, <span class="kw">int</span> src, <span class="kw">int</span> dst, <span class="kw">int</span> k) {
        <span class="kw">int</span>[] price = <span class="kw">new int</span>[n];
        <span class="type">Arrays</span>.<span class="fn">fill</span>(price, <span class="type">Integer</span>.MAX_VALUE);
        price[src] = <span class="num">0</span>;

        <span class="cm">// At most k stops =&gt; at most k + 1 edges</span>
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; k + <span class="num">1</span>; i++) {
            <span class="kw">int</span>[] temp = <span class="type">Arrays</span>.<span class="fn">copyOf</span>(price, n);
            <span class="kw">for</span> (<span class="kw">int</span>[] flight : flights) {
                <span class="kw">int</span> u = flight[<span class="num">0</span>], v = flight[<span class="num">1</span>], w = flight[<span class="num">2</span>];
                <span class="kw">if</span> (price[u] != <span class="type">Integer</span>.MAX_VALUE &amp;&amp; price[u] + w &lt; temp[v]) {
                    temp[v] = price[u] + w;
                }
            }
            price = temp;
        }
        <span class="kw">return</span> price[dst] == <span class="type">Integer</span>.MAX_VALUE ? -<span class="num">1</span> : price[dst];
    }
}`,
              }}
            />
          </pre>

          <h3 className="ds-h3">Approach 2 — Level-by-Level BFS With dist[]</h3>
          <p className="ds-p">
            Alternatively, run a <strong className="ds-strong">level-by-level BFS</strong> where
            each level corresponds to <code className="ds-code">stops</code> used so far (from{" "}
            <code className="ds-code">0</code> up to <code className="ds-code">k</code>). Because
            BFS explores fewer-stop paths <em>before</em> more-stop paths, we can safely maintain a
            single <code className="ds-code">dist[]</code> array and only enqueue{" "}
            <code className="ds-code">(next, newCost)</code> when{" "}
            <code className="ds-code">newCost &lt; dist[next]</code>. A cheaper path with more
            stops will never prematurely block a valid fewer-stop path!
          </p>

          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">class</span> <span class="type">SolutionBFS</span> {
    <span class="kw">public int</span> <span class="fn">findCheapestPrice</span>(<span class="kw">int</span> n, <span class="kw">int</span>[][] flights, <span class="kw">int</span> src, <span class="kw">int</span> dst, <span class="kw">int</span> k) {
        <span class="type">List</span>&lt;<span class="kw">int</span>[]&gt;[] adj = <span class="kw">new</span> <span class="type">ArrayList</span>[n];
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n; i++) adj[i] = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
        <span class="kw">for</span> (<span class="kw">int</span>[] f : flights) adj[f[<span class="num">0</span>]].<span class="fn">add</span>(<span class="kw">new int</span>[]{f[<span class="num">1</span>], f[<span class="num">2</span>]});

        <span class="kw">int</span>[] dist = <span class="kw">new int</span>[n];
        <span class="type">Arrays</span>.<span class="fn">fill</span>(dist, <span class="type">Integer</span>.MAX_VALUE);
        dist[src] = <span class="num">0</span>;

        <span class="type">Queue</span>&lt;<span class="kw">int</span>[]&gt; q = <span class="kw">new</span> <span class="type">LinkedList</span>&lt;&gt;();
        q.<span class="fn">offer</span>(<span class="kw">new int</span>[]{src, <span class="num">0</span>}); <span class="cm">// {node, cost}</span>

        <span class="kw">int</span> stops = <span class="num">0</span>;
        <span class="kw">while</span> (!q.<span class="fn">isEmpty</span>() &amp;&amp; stops &lt;= k) {
            <span class="kw">int</span> size = q.<span class="fn">size</span>();
            <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; size; i++) {
                <span class="kw">int</span>[] curr = q.<span class="fn">poll</span>();
                <span class="kw">int</span> u = curr[<span class="num">0</span>], cost = curr[<span class="num">1</span>];
                <span class="kw">for</span> (<span class="kw">int</span>[] edge : adj[u]) {
                    <span class="kw">int</span> v = edge[<span class="num">0</span>], w = edge[<span class="num">1</span>];
                    <span class="kw">if</span> (cost + w &lt; dist[v]) {
                        dist[v] = cost + w;
                        q.<span class="fn">offer</span>(<span class="kw">new int</span>[]{v, dist[v]});
                    }
                }
            }
            stops++;
        }
        <span class="kw">return</span> dist[dst] == <span class="type">Integer</span>.MAX_VALUE ? -<span class="num">1</span> : dist[dst];
    }
}`,
              }}
            />
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time</th>
                <th>Space</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Bellman-Ford (k+1 rounds)</td>
                <td><span className="tc tc-nlogn">O((k + 1) · E)</span></td>
                <td><span className="tc tc-n">O(V)</span></td>
              </tr>
              <tr>
                <td>Level-by-Level BFS</td>
                <td><span className="tc tc-nlogn">O(k · E)</span></td>
                <td><span className="tc tc-n">O(V + E)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 03: Accounts Merge (LC 721) ────────────────────────────────
    {
      id: "gaq3",
      labelText: "Question 03",
      labelColor: tokens.accent5,
      title: "Accounts Merge (LC 721)",
      navLabel: "Accounts Merge",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given a list of <code className="ds-code">accounts</code> where{" "}
            <code className="ds-code">accounts[i] = [name, email₁, email₂, ...]</code>, merge
            accounts belonging to the same person. Two accounts belong to the same person if they
            share <strong className="ds-strong">at least one common email</strong> (two people can
            have the same name without being the same person). Return each merged account as{" "}
            <code className="ds-code">[name, sorted emails...]</code>.
          </div>

          <h3 className="ds-h3">Intuition — Union Account Indices via Shared Emails</h3>
          <p className="ds-p">
            Instead of building a messy graph of email strings, treat each{" "}
            <strong className="ds-strong">account index</strong>{" "}
            <code className="ds-code">0 .. n - 1</code> as a node in a{" "}
            <strong className="ds-strong">Disjoint Set Union (DSU)</strong>. Maintain a map{" "}
            <code className="ds-code">emailToAccIndex</code> that records the first account index
            where each email was seen:
          </p>
          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Union step:</strong> For each account{" "}
                <code className="ds-code">i</code> and each email <code className="ds-code">e</code>{" "}
                in it: if <code className="ds-code">e</code> is already in{" "}
                <code className="ds-code">emailToAccIndex</code> (at index{" "}
                <code className="ds-code">prev</code>), call{" "}
                <code className="ds-code">dsu.union(i, prev)</code>. Otherwise store{" "}
                <code className="ds-code">emailToAccIndex.put(e, i)</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Group by root:</strong> Iterate over every{" "}
                <code className="ds-code">(email, accIdx)</code> in{" "}
                <code className="ds-code">emailToAccIndex</code> (automatically deduplicated!).
                Find <code className="ds-code">root = dsu.find(accIdx)</code> and append{" "}
                <code className="ds-code">email</code> to <code className="ds-code">merged[root]</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Sort &amp; prepend name:</strong> For each{" "}
                <code className="ds-code">root</code>, sort its email list lexicographically and
                insert <code className="ds-code">accounts.get(root).get(0)</code> at index{" "}
                <code className="ds-code">0</code>.
              </div>
            </li>
          </ol>

          <div className="diagram-wrap">
            <svg viewBox="0 0 600 180" width="100%" style={{ maxWidth: 600 }}>
              <defs>
                <marker id="am-arr" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L7,3 z" fill={tokens.accent5} />
                </marker>
              </defs>

              {/* Component 1: Acc 0 & Acc 1 */}
              <rect x="20" y="18" width="320" height="145" rx="10" fill="none" stroke={tokens.accent5} strokeWidth="1.5" strokeDasharray="5,4" />
              <text x="180" y="36" textAnchor="middle" fill={tokens.accent5} fontSize="11" fontWeight="700">
                Merged Component (root = 0, name = &quot;John&quot;)
              </text>

              <rect x="38" y="54" width="115" height="44" rx="8" fill={tokens.surface2} stroke={tokens.accent5} strokeWidth="2" />
              <text x="95" y="72" textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">Acc 0 (John)</text>
              <text x="95" y="88" textAnchor="middle" fill={tokens.muted} fontSize="9.5">js@m, j_ny@m</text>

              <rect x="208" y="54" width="115" height="44" rx="8" fill={tokens.surface2} stroke={tokens.accent5} strokeWidth="2" />
              <text x="265" y="72" textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">Acc 1 (John)</text>
              <text x="265" y="88" textAnchor="middle" fill={tokens.muted} fontSize="9.5">js@m, j00@m</text>

              <line x1="208" y1="76" x2="155" y2="76" stroke={tokens.accent5} strokeWidth="2" markerEnd="url(#am-arr)" />
              <text x="181" y="68" textAnchor="middle" fill={tokens.accent3} fontSize="9.5" fontWeight="700">union(1,0)</text>

              <text x="180" y="128" textAnchor="middle" fill={tokens.textSecondary} fontSize="10.5">
                Shared &quot;js@m&quot; → sorted: [j00@m, j_ny@m, js@m]
              </text>
              <text x="180" y="146" textAnchor="middle" fill={tokens.muted} fontSize="9.5">
                (&apos;0&apos; &lt; &apos;_&apos; &lt; &apos;s&apos; in ASCII)
              </text>

              {/* Component 2: Acc 2 */}
              <rect x="365" y="24" width="215" height="58" rx="8" fill={tokens.surface2} stroke={tokens.accent3} strokeWidth="1.8" />
              <text x="472" y="46" textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">Acc 2 (Mary) — Root 2</text>
              <text x="472" y="64" textAnchor="middle" fill={tokens.muted} fontSize="10">[&quot;Mary&quot;, &quot;mary@mail.com&quot;]</text>

              {/* Component 3: Acc 3 */}
              <rect x="365" y="100" width="215" height="58" rx="8" fill={tokens.surface2} stroke={tokens.accent2} strokeWidth="1.8" />
              <text x="472" y="122" textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">Acc 3 (John) — Root 3</text>
              <text x="472" y="140" textAnchor="middle" fill={tokens.muted} fontSize="10">[&quot;John&quot;, &quot;johnnybravo@mail.com&quot;]</text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run — emailToAccIndex &amp; DSU</div>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>Acc</th>
                  <th>Email Seen</th>
                  <th>Map Action</th>
                  <th>DSU parent[]</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["0", "johnsmith@mail.com", "put(js, 0)", "[0, 1, 2, 3]"],
                  ["0", "john_newyork@mail.com", "put(j_ny, 0)", "[0, 1, 2, 3]"],
                  ["1", "johnsmith@mail.com", "already at 0 → union(1, 0)", "[0, 0, 2, 3]"],
                  ["1", "john00@mail.com", "put(j00, 1)", "[0, 0, 2, 3]"],
                  ["2", "mary@mail.com", "put(mary, 2)", "[0, 0, 2, 3]"],
                  ["3", "johnnybravo@mail.com", "put(jb, 3)", "[0, 0, 2, 3]"],
                ].map(([acc, em, act, par], idx) => (
                  <tr key={idx}>
                    <td><code className="ds-code">{acc}</code></td>
                    <td style={{ color: "#c8d3e0" }}>{em}</td>
                    <td style={{ color: tokens.accent5 }}>{act}</td>
                    <td><code className="ds-code">{par}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">class</span> <span class="type">DSU</span> {
    <span class="kw">int</span>[] parent, size;
    <span class="fn">DSU</span>(<span class="kw">int</span> n) {
        parent = <span class="kw">new int</span>[n];
        size = <span class="kw">new int</span>[n];
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n; i++) { parent[i] = i; size[i] = <span class="num">1</span>; }
    }
    <span class="kw">int</span> <span class="fn">find</span>(<span class="kw">int</span> x) {
        <span class="kw">if</span> (parent[x] != x) parent[x] = <span class="fn">find</span>(parent[x]); <span class="cm">// path compression</span>
        <span class="kw">return</span> parent[x];
    }
    <span class="kw">void</span> <span class="fn">union</span>(<span class="kw">int</span> a, <span class="kw">int</span> b) {
        <span class="kw">int</span> ra = <span class="fn">find</span>(a), rb = <span class="fn">find</span>(b);
        <span class="kw">if</span> (ra == rb) <span class="kw">return</span>;
        <span class="kw">if</span> (size[ra] &lt; size[rb]) { parent[ra] = rb; size[rb] += size[ra]; }
        <span class="kw">else</span> { parent[rb] = ra; size[ra] += size[rb]; }
    }
}

<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public</span> <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">String</span>&gt;&gt; <span class="fn">accountsMerge</span>(<span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">String</span>&gt;&gt; accounts) {
        <span class="kw">int</span> n = accounts.<span class="fn">size</span>();
        <span class="type">DSU</span> dsu = <span class="kw">new</span> <span class="type">DSU</span>(n);
        <span class="type">Map</span>&lt;<span class="type">String</span>, <span class="type">Integer</span>&gt; emailToAccIndex = <span class="kw">new</span> <span class="type">HashMap</span>&lt;&gt;();

        <span class="cm">// Step 1: Union account indices sharing any email</span>
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n; i++) {
            <span class="type">List</span>&lt;<span class="type">String</span>&gt; acc = accounts.<span class="fn">get</span>(i);
            <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">1</span>; j &lt; acc.<span class="fn">size</span>(); j++) {
                <span class="type">String</span> email = acc.<span class="fn">get</span>(j);
                <span class="kw">if</span> (!emailToAccIndex.<span class="fn">containsKey</span>(email)) {
                    emailToAccIndex.<span class="fn">put</span>(email, i);
                } <span class="kw">else</span> {
                    dsu.<span class="fn">union</span>(i, emailToAccIndex.<span class="fn">get</span>(email));
                }
            }
        }

        <span class="cm">// Step 2: Group unique emails by root parent</span>
        <span class="type">Map</span>&lt;<span class="type">Integer</span>, <span class="type">List</span>&lt;<span class="type">String</span>&gt;&gt; merged = <span class="kw">new</span> <span class="type">HashMap</span>&lt;&gt;();
        <span class="kw">for</span> (<span class="type">Map.Entry</span>&lt;<span class="type">String</span>, <span class="type">Integer</span>&gt; entry : emailToAccIndex.<span class="fn">entrySet</span>()) {
            <span class="kw">int</span> root = dsu.<span class="fn">find</span>(entry.<span class="fn">getValue</span>());
            merged.<span class="fn">computeIfAbsent</span>(root, k -&gt; <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;()).<span class="fn">add</span>(entry.<span class="fn">getKey</span>());
        }

        <span class="cm">// Step 3: Sort emails and prepend owner's name</span>
        <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">String</span>&gt;&gt; result = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
        <span class="kw">for</span> (<span class="type">Map.Entry</span>&lt;<span class="type">Integer</span>, <span class="type">List</span>&lt;<span class="type">String</span>&gt;&gt; entry : merged.<span class="fn">entrySet</span>()) {
            <span class="type">List</span>&lt;<span class="type">String</span>&gt; emails = entry.<span class="fn">getValue</span>();
            <span class="type">Collections</span>.<span class="fn">sort</span>(emails);
            emails.<span class="fn">add</span>(<span class="num">0</span>, accounts.<span class="fn">get</span>(entry.<span class="fn">getKey</span>()).<span class="fn">get</span>(<span class="num">0</span>));
            result.<span class="fn">add</span>(emails);
        }
        <span class="kw">return</span> result;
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
                <td><span className="tc tc-nlogn">O(M · α(N) + M log M)</span></td>
                <td>M = total emails across all accounts; sorting dominates</td>
              </tr>
              <tr>
                <td>Space</td>
                <td><span className="tc tc-n">O(M + N)</span></td>
                <td>emailToAccIndex + merged map (O(M)) and DSU arrays (O(N))</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
