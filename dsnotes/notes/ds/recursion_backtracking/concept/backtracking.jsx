import React from "react";
import { tokens } from "../../../../tokens";

export const backtrackingTab = {
  id: "backtracking",
  label: "Backtracking",
  colorVar: tokens.accent,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "bt1",
      labelText: "Section 01",
      labelColor: tokens.accent,
      title: "The Backtracking Template (Choose → Explore → Unchoose)",
      navLabel: "Backtracking Template",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Backtracking</strong> is controlled
            recursion over a decision tree where we mutate a{" "}
            <strong className="ds-strong">shared state</strong> (a board, a{" "}
            <code className="ds-code">List</code>, a{" "}
            <code className="ds-code">visited[][]</code> matrix, or a{" "}
            <code className="ds-code">StringBuilder</code>), explore all valid
            continuations, and{" "}
            <strong className="ds-strong">undo the mutation</strong> before
            trying the next branch.
          </p>

          <div className="callout info">
            <div className="callout-label">ShashCode Intuition — Why Unchoose (Undo) Is Mandatory</div>
            Unlike passing a brand-new <code className="ds-code">String</code>{" "}
            by value, objects like <code className="ds-code">char[][] board</code>{" "}
            or <code className="ds-code">boolean[][] visited</code> live on the
            heap and are shared by reference across every stack frame. If you
            forget to <strong className="ds-strong">unchoose</strong>, a dead
            branch leaves dirty state behind and poisons sibling branches!
          </div>

          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">1. Base Case (Goal / Dead-End):</strong>{" "}
                If the target is reached, <em>deep-copy</em> the current state
                into <code className="ds-code">ans</code> (e.g.,{" "}
                <code className="ds-code">new ArrayList&lt;&gt;(cur)</code>) and{" "}
                <code className="ds-code">return</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">2. Prune (Validity Check):</strong>{" "}
                Skip any choice that violates problem constraints (e.g.,{" "}
                <code className="ds-code">isSafe()</code> in N-Queens,{" "}
                <code className="ds-code">visited[r][c]</code> in Rat in a Maze).
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">3. Choose → Explore → Unchoose:</strong>{" "}
                Apply the move, recurse deeper, and revert the exact move on
                return.
              </div>
            </li>
          </ol>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Universal Backtracking Skeleton</span>{"\n"}
              <span className="kw">void</span> <span className="fn">backtrack</span>(State state, Choice[] choices, Result ans) {"{\n"}
              {"  "}<span className="kw">if</span> (<span className="fn">isGoal</span>(state)) {"{\n"}
              {"    "}ans.<span className="fn">add</span>(<span className="fn">snapshot</span>(state)); <span className="cm">// deep copy!</span>{"\n"}
              {"    "}<span className="kw">return</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">for</span> (Choice c : choices) {"{\n"}
              {"    "}<span className="kw">if</span> (!<span className="fn">isValid</span>(state, c)) <span className="kw">continue</span>; <span className="cm">// prune</span>{"\n"}
              {"    "}<span className="fn">choose</span>(state, c);{"\n"}
              {"    "}<span className="fn">backtrack</span>(state, choices, ans); <span className="cm">// explore</span>{"\n"}
              {"    "}<span className="fn">unchoose</span>(state, c); <span className="cm">// backtrack</span>{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "bt2",
      labelText: "Section 02",
      labelColor: tokens.accent,
      title: "N-Queens (Row & Diagonal Checks + O(1) Pruning)",
      navLabel: "N-Queens",
      render: () => (
        <>
          <p className="ds-p">
            Place <code className="ds-code">N</code> queens on an{" "}
            <code className="ds-code">N × N</code> chessboard so no two queens
            attack each other (same row, column, or diagonal). By placing{" "}
            <strong className="ds-strong">exactly 1 queen per column</strong>{" "}
            (from <code className="ds-code">col = 0</code> to{" "}
            <code className="ds-code">n - 1</code>), column conflicts are
            impossible by construction!
          </p>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 520 205">
              {/* 4x4 board at x=30, y=18, cell=40 */}
              {[0, 1, 2, 3].map((r) =>
                [0, 1, 2, 3].map((c) => {
                  const isDark = (r + c) % 2 === 1;
                  const isQueen =
                    (r === 1 && c === 0) ||
                    (r === 3 && c === 1) ||
                    (r === 0 && c === 2) ||
                    (r === 2 && c === 3);
                  return (
                    <g key={`${r}-${c}`}>
                      <rect
                        x={30 + c * 40}
                        y={18 + r * 40}
                        width="40"
                        height="40"
                        fill={isQueen ? "#2a2012" : isDark ? "#141824" : "#1c2233"}
                        stroke={isQueen ? tokens.accent : "#252b3d"}
                        strokeWidth={isQueen ? "1.6" : "1"}
                      />
                      {isQueen && (
                        <text
                          x={30 + c * 40 + 20}
                          y={18 + r * 40 + 26}
                          textAnchor="middle"
                          fill={tokens.accent}
                          fontSize="18"
                          fontFamily="JetBrains Mono"
                          fontWeight="700"
                        >
                          Q
                        </text>
                      )}
                    </g>
                  );
                })
              )}

              {/* Check directions explanation */}
              <rect x="225" y="18" width="270" height="160" rx="8" fill="#0f131d" stroke="#252b3d" strokeWidth="1.4" />
              <text x="360" y="42" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                3 LEFTWARD CHECKS AT (r, c)
              </text>
              <text x="242" y="70" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono">
                1. Upper-Left Diag: (r--, c--)
              </text>
              <text x="242" y="96" fill={tokens.accent2} fontSize="11" fontFamily="JetBrains Mono">
                2. Left Row:        (r,   c--)
              </text>
              <text x="242" y="122" fill={tokens.accent5} fontSize="11" fontFamily="JetBrains Mono">
                3. Lower-Left Diag: (r++, c--)
              </text>
              <text x="242" y="156" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">
                Right side is empty so far!
              </text>
            </svg>
            <figcaption>
              Valid 4-Queens solution (<code className="ds-code">[1, 3, 0, 2]</code>).
              When filling columns left-to-right, <code className="ds-code">isSafe</code>{" "}
              only needs to scan the 3 leftward directions.
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">
              ShashCode Optimization — O(1) Diagonal Hashing
            </div>
            Scanning 3 directions takes <code className="ds-code">O(n)</code> per
            placement. You can make <code className="ds-code">isSafe</code>{" "}
            <strong className="ds-strong">O(1)</strong> using three boolean arrays:
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li><code className="ds-code">rowUsed[r]</code> — tracks occupied rows</li>
              <li><code className="ds-code">antiDiag[r + c]</code> — constant sum on <code className="ds-code">/</code> diagonals (size <code className="ds-code">2n - 1</code>)</li>
              <li><code className="ds-code">mainDiag[r - c + n - 1]</code> — constant diff on <code className="ds-code">\</code> diagonals (size <code className="ds-code">2n - 1</code>)</li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// LeetCode 51: N-Queens — O(N!) time, O(N^2) board space</span>{"\n"}
              <span className="kw">void</span> <span className="fn">solve</span>(<span className="kw">int</span> col, <span className="kw">char</span>[][] board, <span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="type">String</span>&gt;&gt; res) {"{\n"}
              {"  "}<span className="kw">if</span> (col == board.length) {"{ res."}
              <span className="fn">add</span>(<span className="fn">construct</span>(board)); <span className="kw">return</span>; {"}\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> row = <span className="num">0</span>; row &lt; board.length; row++) {"{\n"}
              {"    "}<span className="kw">if</span> (<span className="fn">isSafe</span>(board, row, col)) {"{\n"}
              {"      "}board[row][col] = <span className="str">'Q'</span>;        <span className="cm">// choose</span>{"\n"}
              {"      "}<span className="fn">solve</span>(col + <span className="num">1</span>, board, res); <span className="cm">// explore</span>{"\n"}
              {"      "}board[row][col] = <span className="str">'.'</span>;        <span className="cm">// unchoose</span>{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"}\n\n"}
              <span className="kw">boolean</span> <span className="fn">isSafe</span>(<span className="kw">char</span>[][] b, <span className="kw">int</span> r, <span className="kw">int</span> c) {"{\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = r, j = c; i &gt;= <span className="num">0</span> &amp;&amp; j &gt;= <span className="num">0</span>; i--, j--) <span className="kw">if</span> (b[i][j] == <span className="str">'Q'</span>) <span className="kw">return false</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> j = c; j &gt;= <span className="num">0</span>; j--) <span className="kw">if</span> (b[r][j] == <span className="str">'Q'</span>) <span className="kw">return false</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = r, j = c; i &lt; b.length &amp;&amp; j &gt;= <span className="num">0</span>; i++, j--) <span className="kw">if</span> (b[i][j] == <span className="str">'Q'</span>) <span className="kw">return false</span>;{"\n"}
              {"  "}<span className="kw">return true</span>;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "bt3",
      labelText: "Section 03",
      labelColor: tokens.accent,
      title: "Rat in a Maze (DLRU Lexicographical Order & Visited Backtrack)",
      navLabel: "Rat in a Maze",
      render: () => (
        <>
          <p className="ds-p">
            Given an <code className="ds-code">N × N</code> binary matrix{" "}
            <code className="ds-code">mat</code> (<code className="ds-code">1</code>{" "}
            = open, <code className="ds-code">0</code> = blocked), find all
            paths from <code className="ds-code">(0, 0)</code> to{" "}
            <code className="ds-code">(n-1, n-1)</code> in{" "}
            <strong className="ds-strong">lexicographically sorted order</strong>.
          </p>

          <div className="trick-box">
            <div className="trick-title">
              ShashCode Trick — Why &quot;DLRU&quot; Order Gives Sorted Output Free
            </div>
            Since ASCII order is <code className="ds-code">&apos;D&apos; &lt; &apos;L&apos; &lt; &apos;R&apos; &lt; &apos;U&apos;</code>,
            exploring neighbors in the exact sequence{" "}
            <code className="ds-code">Down, Left, Right, Up</code> using:
            <div className="formula" style={{ marginTop: 6, marginBottom: 0, fontSize: 12 }}>
              dr = {"{1, 0, 0, -1}"}, dc = {"{0, -1, 1, 0}"}, dir = &quot;DLRU&quot;
            </div>
            automatically produces every path in lexicographical order without
            calling <code className="ds-code">Collections.sort()</code>!
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 520 195">
              {/* 4x4 Maze at x=30, y=16, cell=40 */}
              {[
                [1, 0, 0, 0],
                [1, 1, 0, 1],
                [1, 1, 0, 0],
                [0, 1, 1, 1],
              ].map((row, r) =>
                row.map((val, c) => {
                  const onPath =
                    (r === 0 && c === 0) ||
                    (r === 1 && c === 0) ||
                    (r === 2 && c === 0) ||
                    (r === 2 && c === 1) ||
                    (r === 3 && c === 1) ||
                    (r === 3 && c === 2) ||
                    (r === 3 && c === 3);
                  return (
                    <g key={`${r}-${c}`}>
                      <rect
                        x={30 + c * 40}
                        y={16 + r * 40}
                        width="40"
                        height="40"
                        fill={val === 0 ? "#0c0f17" : onPath ? "#122922" : "#1a1f2e"}
                        stroke={onPath ? tokens.accent3 : "#252b3d"}
                        strokeWidth={onPath ? "1.6" : "1"}
                      />
                      <text
                        x={30 + c * 40 + 20}
                        y={16 + r * 40 + 25}
                        textAnchor="middle"
                        fill={val === 0 ? "#475569" : onPath ? tokens.accent3 : "#cbd5e1"}
                        fontSize="13"
                        fontFamily="JetBrains Mono"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })
              )}

              {/* Path annotation */}
              <rect x="225" y="16" width="270" height="160" rx="8" fill="#0f131d" stroke="#252b3d" strokeWidth="1.4" />
              <text x="360" y="42" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                SORTED PATHS FOUND
              </text>
              <text x="244" y="72" fill={tokens.text} fontSize="11" fontFamily="JetBrains Mono">
                Path 1: &quot;DDRDRR&quot;
              </text>
              <text x="244" y="96" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">
                Path 2: &quot;DRDDRR&quot;
              </text>
              <text x="244" y="132" fill={tokens.accent5} fontSize="10" fontFamily="JetBrains Mono">
                visited[r][c] = true before loop,
              </text>
              <text x="244" y="150" fill={tokens.accent5} fontSize="10" fontFamily="JetBrains Mono">
                visited[r][c] = false on return!
              </text>
            </svg>
            <figcaption>
              Rat in a Maze: marking <code className="ds-code">visited[r][c] = true</code>{" "}
              prevents infinite cycles (e.g. <code className="ds-code">D → U → D</code>),
              and resetting it to <code className="ds-code">false</code> allows other
              paths to reuse the cell.
            </figcaption>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge Case — Blocked Start or Destination</div>
            Always guard <code className="ds-code">if (mat[0][0] == 0 || mat[n - 1][n - 1] == 0) return ans;</code>{" "}
            before starting DFS! Complexity is{" "}
            <code className="ds-code">O(4^(N²))</code> worst-case time (practically
            bounded by <code className="ds-code">O(3^(N²))</code> since you never
            immediately step back to your parent) and{" "}
            <code className="ds-code">O(N²)</code> space.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Rat in a Maze — DLRU lexicographical DFS</span>{"\n"}
              <span className="kw">void</span> <span className="fn">solveMaze</span>(<span className="kw">int</span>[][] mat, <span className="kw">int</span> r, <span className="kw">int</span> c, <span className="type">StringBuilder</span> sb, <span className="kw">boolean</span>[][] vis, <span className="type">ArrayList</span>&lt;<span className="type">String</span>&gt; ans) {"{\n"}
              {"  "}<span className="kw">int</span> n = mat.length;{"\n"}
              {"  "}<span className="kw">if</span> (r == n - <span className="num">1</span> &amp;&amp; c == n - <span className="num">1</span>) {"{ ans."}
              <span className="fn">add</span>(sb.<span className="fn">toString</span>()); <span className="kw">return</span>; {"}\n"}
              {"  "}<span className="type">String</span> dirs = <span className="str">"DLRU"</span>;{"\n"}
              {"  "}<span className="kw">int</span>[] dr = {"{1, 0, 0, -1}"};{"\n"}
              {"  "}<span className="kw">int</span>[] dc = {"{0, -1, 1, 0}"};{"\n\n"}
              {"  "}vis[r][c] = <span className="kw">true</span>; <span className="cm">// mark visited</span>{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> d = <span className="num">0</span>; d &lt; <span className="num">4</span>; d++) {"{\n"}
              {"    "}<span className="kw">int</span> nr = r + dr[d], nc = c + dc[d];{"\n"}
              {"    "}<span className="kw">if</span> (nr &gt;= <span className="num">0</span> &amp;&amp; nr &lt; n &amp;&amp; nc &gt;= <span className="num">0</span> &amp;&amp; nc &lt; n &amp;&amp; mat[nr][nc] == <span className="num">1</span> &amp;&amp; !vis[nr][nc]) {"{\n"}
              {"      "}sb.<span className="fn">append</span>(dirs.<span className="fn">charAt</span>(d));{"\n"}
              {"      "}<span className="fn">solveMaze</span>(mat, nr, nc, sb, vis, ans);{"\n"}
              {"      "}sb.<span className="fn">deleteCharAt</span>(sb.<span className="fn">length</span>() - <span className="num">1</span>); <span className="cm">// backtrack path</span>{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}vis[r][c] = <span className="kw">false</span>; <span className="cm">// backtrack visited</span>{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "bt4",
      labelText: "Section 04",
      labelColor: tokens.accent,
      title: "Word Search (In-Place Grid Marking)",
      navLabel: "Word Search",
      render: () => (
        <>
          <p className="ds-p">
            In <strong className="ds-strong">Word Search (LeetCode 79)</strong>,
            you are given an <code className="ds-code">M × N</code> character
            grid and a target <code className="ds-code">word</code>. Starting
            from every cell matching <code className="ds-code">word.charAt(0)</code>,
            explore 4-directionally to match <code className="ds-code">idx + 1</code>{" "}
            without reusing any cell on the current path.
          </p>

          <div className="trick-box">
            <div className="trick-title">
              In-Place Visited Marker (Zero Extra Matrix Space)
            </div>
            Instead of allocating a <code className="ds-code">boolean[M][N]</code>{" "}
            visited array, temporarily overwrite{" "}
            <code className="ds-code">board[r][c] = &apos;*&apos;</code> after saving{" "}
            <code className="ds-code">char ch = board[r][c]</code>, explore all
            4 directions with short-circuit <code className="ds-code">||</code>,
            and restore <code className="ds-code">board[r][c] = ch</code> on
            return. Space drops to <code className="ds-code">O(L)</code>{" "}
            recursion stack only (where <code className="ds-code">L = word.length()</code>),
            and time is <code className="ds-code">O(M · N · 3^L)</code>.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// LeetCode 79: Word Search — O(M * N * 3^L) time, O(L) stack</span>{"\n"}
              <span className="kw">public boolean</span> <span className="fn">exist</span>(<span className="kw">char</span>[][] board, <span className="type">String</span> word) {"{\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> r = <span className="num">0</span>; r &lt; board.length; r++) {"{\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> c = <span className="num">0</span>; c &lt; board[<span className="num">0</span>].length; c++) {"{\n"}
              {"      "}<span className="kw">if</span> (board[r][c] == word.<span className="fn">charAt</span>(<span className="num">0</span>) &amp;&amp; <span className="fn">dfs</span>(board, word, r, c, <span className="num">0</span>)) <span className="kw">return true</span>;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return false</span>;{"\n"}
              {"}\n\n"}
              <span className="kw">boolean</span> <span className="fn">dfs</span>(<span className="kw">char</span>[][] b, <span className="type">String</span> w, <span className="kw">int</span> r, <span className="kw">int</span> c, <span className="kw">int</span> idx) {"{\n"}
              {"  "}<span className="kw">if</span> (idx == w.<span className="fn">length</span>()) <span className="kw">return true</span>;{"\n"}
              {"  "}<span className="kw">if</span> (r &lt; <span className="num">0</span> || c &lt; <span className="num">0</span> || r &gt;= b.length || c &gt;= b[<span className="num">0</span>].length || b[r][c] != w.<span className="fn">charAt</span>(idx)){"\n"}
              {"    "}<span className="kw">return false</span>;{"\n\n"}
              {"  "}<span className="kw">char</span> temp = b[r][c];{"\n"}
              {"  "}b[r][c] = <span className="str">'*'</span>; <span className="cm">// choose (mark visited)</span>{"\n"}
              {"  "}<span className="kw">boolean</span> found = <span className="fn">dfs</span>(b, w, r + <span className="num">1</span>, c, idx + <span className="num">1</span>) ||{"\n"}
              {"                  "}<span className="fn">dfs</span>(b, w, r - <span className="num">1</span>, c, idx + <span className="num">1</span>) ||{"\n"}
              {"                  "}<span className="fn">dfs</span>(b, w, r, c + <span className="num">1</span>, idx + <span className="num">1</span>) ||{"\n"}
              {"                  "}<span className="fn">dfs</span>(b, w, r, c - <span className="num">1</span>, idx + <span className="num">1</span>);{"\n"}
              {"  "}b[r][c] = temp; <span className="cm">// unchoose (restore)</span>{"\n"}
              {"  "}<span className="kw">return</span> found;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
