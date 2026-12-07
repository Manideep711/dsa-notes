import React from "react";
import { tokens } from "../../../../tokens";

export const graphGridQuestionsTab = {
  id: "graphGridQuestions",
  label: "Grid & BFS Questions",
  colorVar: tokens.accent3,
  sections: [
    // ─── Question 01: Flood Fill ───────────────────────────────────────────
    {
      id: "ggq1",
      labelText: "Question 01",
      labelColor: tokens.accent3,
      title: "Flood Fill",
      navLabel: "Flood Fill",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an <code className="ds-code">m × n</code> integer grid{" "}
            <code className="ds-code">image</code>, starting coordinates{" "}
            <code className="ds-code">(sr, sc)</code>, and a target{" "}
            <code className="ds-code">color</code>, replace the color of{" "}
            <code className="ds-code">(sr, sc)</code> and every{" "}
            <strong className="ds-strong">4-directionally connected</strong>{" "}
            pixel sharing the same original color with{" "}
            <code className="ds-code">color</code>. Return the modified{" "}
            <code className="ds-code">image</code>.
          </div>

          <h3 className="ds-h3">Core Intuition — Grid as an Implicit Graph</h3>
          <p className="ds-p">
            Treat each cell <code className="ds-code">(r, c)</code> as a graph
            vertex. Unlike a standard adjacency list, a 2D grid gives us{" "}
            <strong className="ds-strong">4 implicit neighbors</strong> at
            every step: <strong className="ds-strong">Up</strong>{" "}
            <code className="ds-code">(r-1, c)</code>,{" "}
            <strong className="ds-strong">Right</strong>{" "}
            <code className="ds-code">(r, c+1)</code>,{" "}
            <strong className="ds-strong">Down</strong>{" "}
            <code className="ds-code">(r+1, c)</code>, and{" "}
            <strong className="ds-strong">Left</strong>{" "}
            <code className="ds-code">(r, c-1)</code>.
          </p>
          <p className="ds-p">
            Because we only need to reach and recolor all connected cells of{" "}
            <code className="ds-code">origColor</code> (there is no shortest-path
            or level-timing requirement),{" "}
            <strong className="ds-strong">both DFS and BFS</strong> work equally
            well. Cells that have <code className="ds-code">origColor</code> but
            are only reachable diagonally (like bottom-right{" "}
            <code className="ds-code">(2,2)</code> below) are{" "}
            <strong className="ds-strong">not</strong> recolored.
          </p>

          <figure className="diagram-wrap">
            <svg
              viewBox="0 0 560 190"
              width="100%"
              style={{ maxWidth: 560, height: "auto" }}
            >
              <defs>
                <marker
                  id="ff-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent3} />
                </marker>
              </defs>

              {/* Left Grid: Before */}
              <text
                x="110"
                y="20"
                textAnchor="middle"
                fill={tokens.muted}
                fontFamily="JetBrains Mono"
                fontSize="11"
              >
                Before (sr=1, sc=1, newColor=2)
              </text>
              {[
                [1, 1, 1],
                [1, 1, 0],
                [1, 0, 1],
              ].map((row, r) =>
                row.map((val, c) => {
                  const x = 44 + c * 44;
                  const y = 32 + r * 44;
                  const isStart = r === 1 && c === 1;
                  const isOne = val === 1;
                  return (
                    <g key={`b-${r}-${c}`}>
                      <rect
                        x={x}
                        y={y}
                        width="40"
                        height="40"
                        rx="6"
                        fill={
                          isStart
                            ? "rgba(245, 158, 11, 0.22)"
                            : isOne
                            ? "rgba(59, 130, 246, 0.16)"
                            : "#18181c"
                        }
                        stroke={
                          isStart
                            ? tokens.accent
                            : isOne
                            ? tokens.accent2
                            : "#3f3f46"
                        }
                        strokeWidth={isStart ? "2.2" : "1.4"}
                      />
                      <text
                        x={x + 20}
                        y={y + 25}
                        textAnchor="middle"
                        fill={isStart ? tokens.accent : "#e4e4e7"}
                        fontFamily="JetBrains Mono"
                        fontSize="14"
                        fontWeight="700"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })
              )}
              <text
                x="110"
                y="178"
                textAnchor="middle"
                fill={tokens.accent}
                fontFamily="JetBrains Mono"
                fontSize="10"
              >
                Start at (1,1), origColor = 1
              </text>

              {/* Middle Arrow */}
              <line
                x1="215"
                y1="96"
                x2="305"
                y2="96"
                stroke={tokens.accent3}
                strokeWidth="2.2"
                markerEnd="url(#ff-arrow)"
              />
              <text
                x="260"
                y="84"
                textAnchor="middle"
                fill={tokens.accent3}
                fontFamily="JetBrains Mono"
                fontSize="11"
                fontWeight="700"
              >
                4-dir DFS
              </text>

              {/* Right Grid: After */}
              <text
                x="420"
                y="20"
                textAnchor="middle"
                fill={tokens.muted}
                fontFamily="JetBrains Mono"
                fontSize="11"
              >
                After Flood Fill
              </text>
              {[
                [2, 2, 2],
                [2, 2, 0],
                [2, 0, 1],
              ].map((row, r) =>
                row.map((val, c) => {
                  const x = 354 + c * 44;
                  const y = 32 + r * 44;
                  const isFilled = val === 2;
                  const isUnreached = r === 2 && c === 2;
                  return (
                    <g key={`a-${r}-${c}`}>
                      <rect
                        x={x}
                        y={y}
                        width="40"
                        height="40"
                        rx="6"
                        fill={
                          isFilled
                            ? "rgba(16, 185, 129, 0.2)"
                            : isUnreached
                            ? "rgba(239, 68, 68, 0.14)"
                            : "#18181c"
                        }
                        stroke={
                          isFilled
                            ? tokens.accent3
                            : isUnreached
                            ? tokens.danger
                            : "#3f3f46"
                        }
                        strokeWidth="1.6"
                      />
                      <text
                        x={x + 20}
                        y={y + 25}
                        textAnchor="middle"
                        fill={
                          isFilled
                            ? tokens.accent3
                            : isUnreached
                            ? tokens.danger
                            : "#71717a"
                        }
                        fontFamily="JetBrains Mono"
                        fontSize="14"
                        fontWeight="700"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })
              )}
              <text
                x="420"
                y="178"
                textAnchor="middle"
                fill={tokens.danger}
                fontFamily="JetBrains Mono"
                fontSize="10"
              >
                (2,2) stays 1 (diagonal only)
              </text>
            </svg>
          </figure>

          <h3 className="ds-h3">Step-by-Step Dry Run (DFS from (1, 1))</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>Cell</th>
                <th>Check</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "1",
                  "(1, 1)",
                  "val == 1 (origColor)",
                  "Recolor to 2 → try Up (0,1), Right (1,2), Down (2,1), Left (1,0)",
                ],
                [
                  "2",
                  "(0, 1)",
                  "val == 1",
                  "Recolor to 2 → Up (-1,1) OOB; Right (0,2) is 1",
                ],
                [
                  "3",
                  "(0, 2)",
                  "val == 1",
                  "Recolor to 2 → Up/Right OOB, Down (1,2)=0, Left (0,1)=2 → backtrack",
                ],
                [
                  "4",
                  "(0, 0)",
                  "val == 1",
                  "Recolor to 2 → Up/Left OOB, Down (1,0) is 1",
                ],
                [
                  "5",
                  "(1, 0)",
                  "val == 1",
                  "Recolor to 2 → Down (2,0) is 1 → recolor (2,0) to 2",
                ],
                [
                  "6",
                  "(2, 2)",
                  "Never reached",
                  "Blocked by 0s at (1,2) and (2,1) → remains 1",
                ],
              ].map(([step, cell, chk, act]) => (
                <tr key={step}>
                  <td>
                    <code className="ds-code">{step}</code>
                  </td>
                  <td>
                    <code className="ds-code">{cell}</code>
                  </td>
                  <td style={{ color: "#c8d3e0" }}>{chk}</td>
                  <td style={{ color: "#94a3b8", fontSize: 12 }}>{act}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">
              Interview Tip — The origColor == newColor Infinite Loop Guard
            </div>
            <p className="ds-p" style={{ marginBottom: 8 }}>
              If you skip allocating a <code className="ds-code">visited[][]</code>{" "}
              matrix and instead recolor <code className="ds-code">image[r][c] = newColor</code>{" "}
              in-place, what happens when <code className="ds-code">origColor == newColor</code>?
              Recoloring a cell leaves its value equal to <code className="ds-code">origColor</code>,
              so neighbor calls keep seeing it as "unvisited" and bounce back and
              forth infinitely (<code className="ds-code">StackOverflowError</code>).
            </p>
            <p className="ds-p" style={{ marginBottom: 0, color: tokens.accent3 }}>
              Fix: Add{" "}
              <code className="ds-code">
                if (origColor == newColor) return image;
              </code>{" "}
              at the very top before starting DFS/BFS!
            </p>
          </div>

          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">private static final int</span>[][] DIRS = {{-1, 0}, {0, 1}, {1, 0}, {0, -1}};

    <span class="kw">public int</span>[][] <span class="fn">floodFill</span>(<span class="kw">int</span>[][] image, <span class="kw">int</span> sr, <span class="kw">int</span> sc, <span class="kw">int</span> color) {
        <span class="kw">int</span> origColor = image[sr][sc];
        <span class="kw">if</span> (origColor == color) <span class="kw">return</span> image; <span class="cm">// prevent infinite loop</span>

        <span class="fn">dfs</span>(image, sr, sc, origColor, color);
        <span class="kw">return</span> image;
    }

    <span class="kw">private void</span> <span class="fn">dfs</span>(<span class="kw">int</span>[][] image, <span class="kw">int</span> r, <span class="kw">int</span> c, <span class="kw">int</span> origColor, <span class="kw">int</span> newColor) {
        <span class="kw">int</span> rows = image.length, cols = image[0].length;
        <span class="cm">// Check bounds FIRST before indexing image[r][c]</span>
        <span class="kw">if</span> (r &lt; 0 || r &gt;= rows || c &lt; 0 || c &gt;= cols || image[r][c] != origColor) {
            <span class="kw">return</span>;
        }

        image[r][c] = newColor; <span class="cm">// recolor + mark visited in-place</span>

        <span class="kw">for</span> (<span class="kw">int</span>[] d : DIRS) {
            <span class="fn">dfs</span>(image, r + d[0], c + d[1], origColor, newColor);
        }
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
                <td>DFS (in-place)</td>
                <td>
                  <span className="tc tc-n">O(m × n)</span>
                </td>
                <td>
                  <span className="tc tc-n">O(m × n)</span> recursion stack
                </td>
              </tr>
              <tr>
                <td>BFS (in-place)</td>
                <td>
                  <span className="tc tc-n">O(m × n)</span>
                </td>
                <td>
                  <span className="tc tc-n">O(m × n)</span> queue
                </td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 02: Number of Islands ────────────────────────────────────
    {
      id: "ggq2",
      labelText: "Question 02",
      labelColor: tokens.accent3,
      title: "Number of Islands",
      navLabel: "Number of Islands",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an <code className="ds-code">m × n</code> 2D binary grid{" "}
            <code className="ds-code">grid</code> where{" "}
            <code className="ds-code">'1'</code> represents{" "}
            <strong className="ds-strong">land</strong> and{" "}
            <code className="ds-code">'0'</code> represents{" "}
            <strong className="ds-strong">water</strong>, return the{" "}
            <strong className="ds-strong">number of islands</strong>. An island
            is surrounded by water and formed by connecting adjacent lands
            horizontally or vertically (4-directionally).
          </div>

          <h3 className="ds-h3">
            Core Intuition — Counting Connected Components
          </h3>
          <p className="ds-p">
            In graph terms, every <code className="ds-code">'1'</code> is a
            node, and adjacent <code className="ds-code">'1'</code>s (Up, Right,
            Down, Left) share an undirected edge. Finding the number of islands
            is literally{" "}
            <strong className="ds-strong">
              counting connected components
            </strong>{" "}
            in this grid graph.
          </p>
          <ol className="ds-steps">
            <li>
              <div>
                Scan every cell <code className="ds-code">(r, c)</code> in the
                grid.
              </div>
            </li>
            <li>
              <div>
                Whenever you hit an unvisited{" "}
                <code className="ds-code">'1'</code>, you found a{" "}
                <strong className="ds-strong">new island</strong> → increment{" "}
                <code className="ds-code">islands++</code>.
              </div>
            </li>
            <li>
              <div>
                Run DFS (or BFS) from <code className="ds-code">(r, c)</code> to
                mark every <code className="ds-code">'1'</code> in that island
                as visited so it is never counted again.
              </div>
            </li>
          </ol>

          <figure className="diagram-wrap">
            <svg
              viewBox="0 0 560 205"
              width="100%"
              style={{ maxWidth: 560, height: "auto" }}
            >
              <text
                x="160"
                y="20"
                textAnchor="middle"
                fill={tokens.muted}
                fontFamily="JetBrains Mono"
                fontSize="11"
              >
                4 × 5 Grid → 3 Islands (diagonals do NOT connect)
              </text>
              {[
                ["1", "1", "0", "0", "0"],
                ["1", "1", "0", "0", "0"],
                ["0", "0", "1", "0", "0"],
                ["0", "0", "0", "1", "1"],
              ].map((row, r) =>
                row.map((val, c) => {
                  const x = 48 + c * 44;
                  const y = 32 + r * 40;
                  let fill = "#18181c";
                  let stroke = "#3f3f46";
                  let textFill = "#52525b";
                  if (val === "1") {
                    if (r <= 1) {
                      fill = "rgba(16, 185, 129, 0.2)";
                      stroke = tokens.accent3;
                      textFill = tokens.accent3;
                    } else if (r === 2) {
                      fill = "rgba(59, 130, 246, 0.2)";
                      stroke = tokens.accent2;
                      textFill = tokens.accent2;
                    } else {
                      fill = "rgba(245, 158, 11, 0.2)";
                      stroke = tokens.accent;
                      textFill = tokens.accent;
                    }
                  }
                  return (
                    <g key={`isl-${r}-${c}`}>
                      <rect
                        x={x}
                        y={y}
                        width="38"
                        height="34"
                        rx="5"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth="1.6"
                      />
                      <text
                        x={x + 19}
                        y={y + 22}
                        textAnchor="middle"
                        fill={textFill}
                        fontFamily="JetBrains Mono"
                        fontSize="13"
                        fontWeight="700"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })
              )}

              {/* Legend */}
              <rect
                x="310"
                y="38"
                width="225"
                height="136"
                rx="8"
                fill="#18181c"
                stroke="#27272a"
              />
              <text
                x="328"
                y="62"
                fill={tokens.accent3}
                fontFamily="JetBrains Mono"
                fontSize="12"
                fontWeight="700"
              >
                ■ Island #1: (0,0),(0,1),(1,0),(1,1)
              </text>
              <text
                x="328"
                y="90"
                fill={tokens.accent2}
                fontFamily="JetBrains Mono"
                fontSize="12"
                fontWeight="700"
              >
                ■ Island #2: (2,2) alone
              </text>
              <text
                x="328"
                y="118"
                fill={tokens.accent}
                fontFamily="JetBrains Mono"
                fontSize="12"
                fontWeight="700"
              >
                ■ Island #3: (3,3),(3,4)
              </text>
              <text
                x="328"
                y="148"
                fill={tokens.muted}
                fontFamily="JetBrains Mono"
                fontSize="10"
              >
                3 DFS/BFS triggers → Answer = 3
              </text>
            </svg>
          </figure>

          <h3 className="ds-h3">Step-by-Step Dry Run</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Outer Scan</th>
                <th>Condition</th>
                <th>DFS Traversal</th>
                <th>islands</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "(0, 0)",
                  "'1' & unvisited",
                  "Marks (0,0) → (0,1) → (1,1) → (1,0) visited",
                  "1",
                ],
                [
                  "(0, 1) .. (2, 1)",
                  "Water '0' or already visited",
                  "Skipped",
                  "1",
                ],
                [
                  "(2, 2)",
                  "'1' & unvisited",
                  "Marks (2,2) visited (all 4 neighbors are '0')",
                  "2",
                ],
                [
                  "(2, 3) .. (3, 2)",
                  "Water '0'",
                  "Skipped",
                  "2",
                ],
                [
                  "(3, 3)",
                  "'1' & unvisited",
                  "Marks (3,3) → (3,4) visited",
                  "3",
                ],
                [
                  "(3, 4)",
                  "Already visited",
                  "Skipped → loop finishes",
                  "3",
                ],
              ].map(([scan, cond, dfs, cnt]) => (
                <tr key={scan}>
                  <td>
                    <code className="ds-code">{scan}</code>
                  </td>
                  <td style={{ color: "#c8d3e0" }}>{cond}</td>
                  <td style={{ color: "#94a3b8", fontSize: 12 }}>{dfs}</td>
                  <td>
                    <code className="ds-code">{cnt}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">
              Pro Tip — Sinking '1' → '0' vs Separate visited[][]
            </div>
            <p className="ds-p" style={{ marginBottom: 8 }}>
              <strong className="ds-strong">In-place Sinking:</strong> Setting{" "}
              <code className="ds-code">grid[r][c] = '0'</code> inside DFS
              eliminates the <code className="ds-code">boolean[m][n]</code>{" "}
              matrix and avoids extra heap allocation.
            </p>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              <strong className="ds-strong">Interview Etiquette:</strong> Always{" "}
              <em>ask your interviewer</em> before mutating the input{" "}
              <code className="ds-code">grid</code>. Unlike Flood Fill, this
              problem only asks for an integer count — if the input must remain
              unmodified, use a separate{" "}
              <code className="ds-code">boolean[m][n] visited</code> matrix as
              shown below.
            </p>
          </div>

          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">private static final int</span>[][] DIRS = {{-1, 0}, {0, 1}, {1, 0}, {0, -1}};

    <span class="kw">public int</span> <span class="fn">numIslands</span>(<span class="kw">char</span>[][] grid) {
        <span class="kw">int</span> rows = grid.length, cols = grid[0].length;
        <span class="kw">boolean</span>[][] visited = <span class="kw">new boolean</span>[rows][cols];
        <span class="kw">int</span> islands = <span class="num">0</span>;

        <span class="kw">for</span> (<span class="kw">int</span> r = <span class="num">0</span>; r &lt; rows; r++) {
            <span class="kw">for</span> (<span class="kw">int</span> c = <span class="num">0</span>; c &lt; cols; c++) {
                <span class="kw">if</span> (grid[r][c] == <span class="str">'1'</span> &amp;&amp; !visited[r][c]) {
                    islands++;
                    <span class="fn">dfs</span>(grid, r, c, visited);
                }
            }
        }
        <span class="kw">return</span> islands;
    }

    <span class="kw">private void</span> <span class="fn">dfs</span>(<span class="kw">char</span>[][] grid, <span class="kw">int</span> r, <span class="kw">int</span> c, <span class="kw">boolean</span>[][] visited) {
        <span class="kw">int</span> rows = grid.length, cols = grid[0].length;
        <span class="kw">if</span> (r &lt; 0 || r &gt;= rows || c &lt; 0 || c &gt;= cols
                || grid[r][c] == <span class="str">'0'</span> || visited[r][c]) {
            <span class="kw">return</span>;
        }

        visited[r][c] = <span class="kw">true</span>; <span class="cm">// or grid[r][c] = '0' if mutation is allowed</span>

        <span class="kw">for</span> (<span class="kw">int</span>[] d : DIRS) {
            <span class="fn">dfs</span>(grid, r + d[0], c + d[1], visited);
        }
    }
}`,
              }}
            />
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Variant</th>
                <th>Time</th>
                <th>Space</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>With visited[][]</td>
                <td>
                  <span className="tc tc-n">O(m × n)</span>
                </td>
                <td>
                  <span className="tc tc-n">O(m × n)</span> visited + call stack
                </td>
              </tr>
              <tr>
                <td>In-place sinking ('1'→'0')</td>
                <td>
                  <span className="tc tc-n">O(m × n)</span>
                </td>
                <td>
                  <span className="tc tc-n">O(m × n)</span> call stack only
                </td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 03: Rotting Oranges ──────────────────────────────────────
    {
      id: "ggq3",
      labelText: "Question 03",
      labelColor: tokens.accent3,
      title: "Rotting Oranges",
      navLabel: "Rotting Oranges",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an <code className="ds-code">m × n</code> grid where{" "}
            <code className="ds-code">0</code> = empty cell,{" "}
            <code className="ds-code">1</code> = fresh orange, and{" "}
            <code className="ds-code">2</code> = rotten orange. Every minute,
            any fresh orange 4-directionally adjacent to a rotten orange becomes
            rotten. Return the{" "}
            <strong className="ds-strong">minimum number of minutes</strong>{" "}
            until no fresh orange remains, or{" "}
            <code className="ds-code">-1</code> if impossible.
          </div>

          <h3 className="ds-h3">Core Intuition — Why Multi-Source BFS?</h3>
          <p className="ds-p">
            Notice two critical requirements here: (1) we need the{" "}
            <strong className="ds-strong">minimum time</strong>, and (2){" "}
            <strong className="ds-strong">
              all initial rotten oranges spread rot simultaneously
            </strong>{" "}
            starting at <code className="ds-code">t = 0</code>.
          </p>
          <p className="ds-p">
            DFS cannot solve this cleanly because it explores one branch to the
            end and loses track of simultaneous wave-by-wave time. Instead, we
            use <strong className="ds-strong">Multi-Source BFS</strong>: push{" "}
            <em>every</em> initial rotten orange (<code className="ds-code">2</code>)
            into the queue at <code className="ds-code">t = 0</code>, then
            process the queue <strong className="ds-strong">level-by-level</strong>{" "}
            (<code className="ds-code">size = q.size()</code>) so each level
            corresponds to exactly 1 minute.
          </p>

          <figure className="diagram-wrap">
            <svg
              viewBox="0 0 560 185"
              width="100%"
              style={{ maxWidth: 560, height: "auto" }}
            >
              {[
                {
                  title: "t = 0 (fresh = 6)",
                  ox: 20,
                  cells: [
                    [2, 1, 1],
                    [1, 1, 0],
                    [0, 1, 1],
                  ],
                },
                {
                  title: "t = 1 (fresh = 4)",
                  ox: 200,
                  cells: [
                    [2, 2, 1],
                    [2, 1, 0],
                    [0, 1, 1],
                  ],
                },
                {
                  title: "t = 4 (fresh = 0)",
                  ox: 380,
                  cells: [
                    [2, 2, 2],
                    [2, 2, 0],
                    [0, 2, 2],
                  ],
                },
              ].map((stage) => (
                <g key={stage.title}>
                  <text
                    x={stage.ox + 64}
                    y="20"
                    textAnchor="middle"
                    fill={tokens.muted}
                    fontFamily="JetBrains Mono"
                    fontSize="11"
                  >
                    {stage.title}
                  </text>
                  {stage.cells.map((row, r) =>
                    row.map((val, c) => {
                      const x = stage.ox + c * 44;
                      const y = 32 + r * 44;
                      const isRotten = val === 2;
                      const isFresh = val === 1;
                      return (
                        <g key={`${stage.title}-${r}-${c}`}>
                          <rect
                            x={x}
                            y={y}
                            width="40"
                            height="40"
                            rx="6"
                            fill={
                              isRotten
                                ? "rgba(244, 63, 94, 0.2)"
                                : isFresh
                                ? "rgba(16, 185, 129, 0.18)"
                                : "#18181c"
                            }
                            stroke={
                              isRotten
                                ? tokens.accent5
                                : isFresh
                                ? tokens.accent3
                                : "#3f3f46"
                            }
                            strokeWidth="1.6"
                          />
                          <text
                            x={x + 20}
                            y={y + 25}
                            textAnchor="middle"
                            fill={
                              isRotten
                                ? tokens.accent5
                                : isFresh
                                ? tokens.accent3
                                : "#52525b"
                            }
                            fontFamily="JetBrains Mono"
                            fontSize="13"
                            fontWeight="700"
                          >
                            {val}
                          </text>
                        </g>
                      );
                    })
                  )}
                </g>
              ))}
              <text
                x="280"
                y="175"
                textAnchor="middle"
                fill={tokens.accent5}
                fontFamily="JetBrains Mono"
                fontSize="10"
              >
                2 = Rotten (Wavefront)  |  1 = Fresh  |  0 = Empty (Blocks spread)
              </text>
            </svg>
          </figure>

          <h3 className="ds-h3">Step-by-Step Dry Run (Level-by-Level BFS)</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Minute</th>
                <th>Polled (Current Wave)</th>
                <th>Newly Rotted (Enqueued)</th>
                <th>freshCount</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["t = 0", "Init scan", "Push (0,0) into Queue", "6"],
                ["t = 1", "(0,0)", "(0,1), (1,0)", "4"],
                ["t = 2", "(0,1), (1,0)", "(0,2), (1,1)", "2"],
                ["t = 3", "(0,2), (1,1)", "(2,1)", "1"],
                ["t = 4", "(2,1)", "(2,2) → freshCount hits 0!", "0 → return 4"],
              ].map(([t, polled, rotted, fc]) => (
                <tr key={t}>
                  <td>
                    <code className="ds-code">{t}</code>
                  </td>
                  <td style={{ color: "#c8d3e0" }}>{polled}</td>
                  <td style={{ color: "#94a3b8", fontSize: 12 }}>{rotted}</td>
                  <td>
                    <code className="ds-code">{fc}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">
              Pro Tip — Why Push All 2s at t=0 &amp; Track freshCount
            </div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Edge Case (freshCount == 0):</strong>{" "}
                If there are no fresh oranges at the start (even if the grid has
                no rotten oranges), immediately return{" "}
                <code className="ds-code">0</code>.
              </li>
              <li>
                <strong className="ds-strong">Unreachable Fresh Oranges:</strong>{" "}
                If a fresh orange is boxed in by <code className="ds-code">0</code>s,
                BFS ends with <code className="ds-code">freshCount &gt; 0</code>{" "}
                → return <code className="ds-code">-1</code>.
              </li>
              <li>
                <strong className="ds-strong">Mark Rotten on Enqueue:</strong>{" "}
                Always set <code className="ds-code">grid[nr][nc] = 2</code> and
                decrement <code className="ds-code">freshCount--</code>{" "}
                <em>before</em> pushing to the queue so two neighbors in the same
                wave never enqueue the same cell twice.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">private static final int</span>[][] DIRS = {{-1, 0}, {0, 1}, {1, 0}, {0, -1}};

    <span class="kw">public int</span> <span class="fn">orangesRotting</span>(<span class="kw">int</span>[][] grid) {
        <span class="kw">int</span> rows = grid.length, cols = grid[0].length;
        <span class="type">Queue</span>&lt;<span class="kw">int</span>[]&gt; q = <span class="kw">new</span> <span class="type">LinkedList</span>&lt;&gt;();
        <span class="kw">int</span> freshCount = <span class="num">0</span>;

        <span class="cm">// Step 1: Push ALL initial rotten oranges at t = 0 &amp; count fresh</span>
        <span class="kw">for</span> (<span class="kw">int</span> r = <span class="num">0</span>; r &lt; rows; r++) {
            <span class="kw">for</span> (<span class="kw">int</span> c = <span class="num">0</span>; c &lt; cols; c++) {
                <span class="kw">if</span> (grid[r][c] == <span class="num">2</span>) {
                    q.<span class="fn">offer</span>(<span class="kw">new int</span>[]{r, c});
                } <span class="kw">else if</span> (grid[r][c] == <span class="num">1</span>) {
                    freshCount++;
                }
            }
        }

        <span class="kw">if</span> (freshCount == <span class="num">0</span>) <span class="kw">return</span> <span class="num">0</span>; <span class="cm">// nothing to rot</span>

        <span class="kw">int</span> minutes = <span class="num">0</span>;
        <span class="cm">// Step 2: Level-by-level Multi-Source BFS</span>
        <span class="kw">while</span> (!q.<span class="fn">isEmpty</span>()) {
            <span class="kw">int</span> size = q.<span class="fn">size</span>();
            <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; size; i++) {
                <span class="kw">int</span>[] curr = q.<span class="fn">poll</span>();
                <span class="kw">for</span> (<span class="kw">int</span>[] d : DIRS) {
                    <span class="kw">int</span> nr = curr[<span class="num">0</span>] + d[<span class="num">0</span>];
                    <span class="kw">int</span> nc = curr[<span class="num">1</span>] + d[<span class="num">1</span>];

                    <span class="kw">if</span> (nr &lt; 0 || nr &gt;= rows || nc &lt; 0 || nc &gt;= cols || grid[nr][nc] != <span class="num">1</span>) {
                        <span class="kw">continue</span>;
                    }

                    grid[nr][nc] = <span class="num">2</span>; <span class="cm">// mark rotten immediately on enqueue</span>
                    freshCount--;
                    <span class="kw">if</span> (freshCount == <span class="num">0</span>) <span class="kw">return</span> minutes + <span class="num">1</span>; <span class="cm">// early exit</span>
                    q.<span class="fn">offer</span>(<span class="kw">new int</span>[]{nr, nc});
                }
            }
            minutes++;
        }

        <span class="kw">return</span> -<span class="num">1</span>; <span class="cm">// unreachable fresh oranges remain</span>
    }
}`,
              }}
            />
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Phase</th>
                <th>Time</th>
                <th>Space</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Initial grid scan</td>
                <td>
                  <span className="tc tc-n">O(m × n)</span>
                </td>
                <td>
                  <span className="tc tc-1">O(1)</span>
                </td>
              </tr>
              <tr>
                <td>Multi-Source BFS</td>
                <td>
                  <span className="tc tc-n">O(m × n)</span>
                </td>
                <td>
                  <span className="tc tc-n">O(m × n)</span> queue
                </td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
