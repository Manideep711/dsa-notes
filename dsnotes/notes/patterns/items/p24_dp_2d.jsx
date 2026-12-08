import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const DP_2D_GROUPS = [
  {
    pattern: "2D Grid DP",
    summary:
      "Each cell (i, j) depends only on its top (i - 1, j) and left (i, j - 1) neighbors, allowing compression from O(M * N) 2D table to O(N) 1D prev/curr rows.",
    problems: [
      {
        id: "pat-dp-9",
        title: "Minimum Path Sum (LC 64)",
        url: "https://leetcode.com/problems/minimum-path-sum/",
        complexity: "O(M * N) time · O(N) space",
        hint: "To reach (i, j), come from up (prev[j]) or left (curr[j - 1]). Use Integer.MAX_VALUE when out of bounds on the first row/column.",
        approach:
          "Space-optimized 2D DP: maintain prev[] for the previous row and curr[] for the current row. For each cell, curr[j] = grid[i][j] + min(up, left), then set prev = curr.",
        code: `class Solution {
    public int minPathSum(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        int[] prev = new int[n];

        for (int i = 0; i < m; i++) {
            int[] curr = new int[n];
            for (int j = 0; j < n; j++) {
                if (i == 0 && j == 0) {
                    curr[j] = grid[0][0];
                } else {
                    int up = (i > 0) ? prev[j] : Integer.MAX_VALUE;
                    int left = (j > 0) ? curr[j - 1] : Integer.MAX_VALUE;
                    curr[j] = grid[i][j] + Math.min(up, left);
                }
            }
            prev = curr;
        }
        return prev[n - 1];
    }
}`,
      },
      {
        id: "pat-dp-10",
        title: "Unique Paths (LC 62)",
        url: "https://leetcode.com/problems/unique-paths/",
        complexity: "O(M * N) time · O(N) space",
        hint: "Every cell (i, j) can be entered from above or from the left, so ways[i][j] = ways[i-1][j] + ways[i][j-1].",
        approach:
          "Initialize a 1D dp[] of size n to 1 (representing row 0). For each subsequent row, update dp[j] += dp[j - 1] left to right.",
        code: `class Solution {
    public int uniquePaths(int m, int n) {
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[j] += dp[j - 1];
            }
        }
        return dp[n - 1];
    }
}`,
      },
      {
        id: "pat-dp-11",
        title: "Unique Paths II (LC 63)",
        url: "https://leetcode.com/problems/unique-paths-ii/",
        complexity: "O(M * N) time · O(N) space",
        hint: "If obstacleGrid[i][j] == 1, set dp[j] = 0 immediately; otherwise add dp[j - 1] (when j > 0).",
        approach:
          "Space-optimized 1D row DP with obstacle handling: dp[0] starts at 1 (unless (0,0) is blocked), and any blocked cell resets dp[j] = 0.",
        code: `class Solution {
    public int uniquePathsWithObstacles(int[][] obstacleGrid) {
        int m = obstacleGrid.length, n = obstacleGrid[0].length;
        int[] dp = new int[n];
        dp[0] = obstacleGrid[0][0] == 1 ? 0 : 1;

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (obstacleGrid[i][j] == 1) {
                    dp[j] = 0;
                } else if (j > 0) {
                    dp[j] += dp[j - 1];
                }
            }
        }
        return dp[n - 1];
    }
}`,
      },
      {
        id: "pat-dp-12",
        title: "Triangle (LC 120)",
        url: "https://leetcode.com/problems/triangle/",
        complexity: "O(N^2) time · O(N) space",
        hint: "Work bottom-up from the last row to row 0: dp[j] = triangle.get(i).get(j) + min(dp[j], dp[j + 1]).",
        approach:
          "Starting from the bottom row avoids boundary checks at row edges. Each cell picks the smaller of its two children directly below it.",
        code: `class Solution {
    public int minimumTotal(List<List<Integer>> triangle) {
        int n = triangle.size();
        int[] dp = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            List<Integer> row = triangle.get(i);
            for (int j = 0; j < row.size(); j++) {
                dp[j] = row.get(j) + Math.min(dp[j], dp[j + 1]);
            }
        }
        return dp[0];
    }
}`,
      },
    ],
  },
];

export const dp2dPatternTab = {
  id: "dp2d",
  label: "2D Grid DP",
  colorVar: tokens.accent3,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "dp2dMentalModel",
      labelText: "Mental Model",
      labelColor: tokens.accent3,
      title: "2D Grid DP — Grid DAG, Transitions & O(N) Compression",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            Dynamic Programming eliminates redundant work by{" "}
            <strong className="ds-strong">saving subproblem results</strong> in a{" "}
            <code className="ds-code">dp</code> structure so the same{" "}
            <code className="ds-code">(i, j)</code> state is never recomputed. On an{" "}
            <code className="ds-code">M × N</code> matrix where movement is restricted to{" "}
            <strong className="ds-strong">Down</strong> or{" "}
            <strong className="ds-strong">Right</strong>, the grid forms a{" "}
            <strong className="ds-strong">Directed Acyclic Graph (DAG)</strong>: every cell{" "}
            <code className="ds-code">(i, j)</code> can only be entered from two predecessors:
          </p>

          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Top predecessor:</strong>{" "}
              <code className="ds-code">(i - 1, j)</code> — previous row, same column.
            </li>
            <li>
              <strong className="ds-strong">Left predecessor:</strong>{" "}
              <code className="ds-code">(i, j - 1)</code> — same row, previous column.
            </li>
          </ul>

          <div className="callout info">
            <div className="callout-label">Core Recurrence (Minimum Path Sum)</div>
            <p className="ds-p">
              To reach <code className="ds-code">(i, j)</code> with minimum total cost, pick the
              cheaper of the two incoming paths and add the current cell value:{" "}
              <code className="ds-code">
                dp[i][j] = grid[i][j] + Math.min(dp[i - 1][j], dp[i][j - 1])
              </code>
              , anchored at <code className="ds-code">dp[0][0] = grid[0][0]</code>.
            </p>
          </div>

          <h3 className="ds-h3">The Three DP Approaches — Systematic Progression</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-title">Type 1 · Top-Down (Memoization)</div>
              <p className="ds-p">
                Start at the destination <code className="ds-code">(m - 1, n - 1)</code> and
                recurse toward <code className="ds-code">(0, 0)</code>. If{" "}
                <code className="ds-code">i &lt; 0 || j &lt; 0</code>, return{" "}
                <code className="ds-code">Integer.MAX_VALUE</code>. Cache each computed cell in{" "}
                <code className="ds-code">dp[i][j]</code> (initialized to{" "}
                <code className="ds-code">-1</code>).
              </p>
              <p className="ds-p">
                <span className="tc tc-n">O(M × N)</span> time ·{" "}
                <span className="tc tc-bad">O(M × N) + O(M + N)</span> table + stack space
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">Type 2 · Bottom-Up (2D Tabulation)</div>
              <p className="ds-p">
                Flip the direction: start from the smallest subproblem{" "}
                <code className="ds-code">dp[0][0] = grid[0][0]</code> and fill row-by-row up to{" "}
                <code className="ds-code">dp[m - 1][n - 1]</code>. Out-of-bounds top/left edges
                default to <code className="ds-code">Integer.MAX_VALUE</code> so{" "}
                <code className="ds-code">Math.min</code> automatically selects the valid side.
              </p>
              <p className="ds-p">
                <span className="tc tc-n">O(M × N)</span> time ·{" "}
                <span className="tc tc-n">O(M × N)</span> table space (no recursion stack)
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">Type 3 · O(N) Row Compression</div>
              <p className="ds-p">
                Row <code className="ds-code">i</code> only ever reads{" "}
                <code className="ds-code">dp[i - 1][j]</code> (previous row, same col) and{" "}
                <code className="ds-code">dp[i][j - 1]</code> (current row, previous col). Replace
                the full 2D matrix with <code className="ds-code">prev[n]</code> and{" "}
                <code className="ds-code">curr[n]</code>, then set{" "}
                <code className="ds-code">prev = curr</code> after each row.
              </p>
              <p className="ds-p">
                <span className="tc tc-n">O(M × N)</span> time ·{" "}
                <span className="tc tc-log">O(N)</span> space
              </p>
            </div>
          </div>

          {/* SVG #1: Grid DAG Dependency & O(N) Row Compression */}
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 720 240"
              width="100%"
              style={{ maxWidth: "720px", display: "block", margin: "0 auto" }}
              role="img"
              aria-label="Grid DAG dependency from top and left predecessors and O(N) row compression"
            >
              <rect x="0" y="0" width="720" height="240" rx="10" fill="#0d1117" stroke="#30363d" />

              {/* Left Panel: Grid DAG */}
              <text x="175" y="26" fill="#e6edf3" fontSize="13" fontWeight="700" textAnchor="middle">
                Grid DAG: Two Incoming Edges
              </text>

              {/* Top Cell (i-1, j) */}
              <rect x="165" y="48" width="96" height="44" rx="7" fill="#161b22" stroke="#58a6ff" strokeWidth="1.6" />
              <text x="213" y="68" fill="#58a6ff" fontSize="12" fontWeight="700" textAnchor="middle">
                (i - 1, j)
              </text>
              <text x="213" y="84" fill="#8b949e" fontSize="10.5" textAnchor="middle">
                Top: prev[j]
              </text>

              {/* Left Cell (i, j-1) */}
              <rect x="30" y="132" width="96" height="44" rx="7" fill="#161b22" stroke="#d29922" strokeWidth="1.6" />
              <text x="78" y="152" fill="#d29922" fontSize="12" fontWeight="700" textAnchor="middle">
                (i, j - 1)
              </text>
              <text x="78" y="168" fill="#8b949e" fontSize="10.5" textAnchor="middle">
                Left: curr[j - 1]
              </text>

              {/* Target Cell (i, j) */}
              <rect x="165" y="132" width="112" height="44" rx="7" fill="#12261e" stroke="#3fb950" strokeWidth="2" />
              <text x="221" y="152" fill="#3fb950" fontSize="12" fontWeight="700" textAnchor="middle">
                (i, j) → curr[j]
              </text>
              <text x="221" y="168" fill="#e6edf3" fontSize="10" textAnchor="middle">
                grid + min(up, left)
              </text>

              {/* Arrows */}
              <line x1="213" y1="92" x2="213" y2="128" stroke="#58a6ff" strokeWidth="1.8" />
              <polygon points="213,132 208,123 218,123" fill="#58a6ff" />
              <line x1="126" y1="154" x2="161" y2="154" stroke="#d29922" strokeWidth="1.8" />
              <polygon points="165,154 156,149 156,159" fill="#d29922" />

              <text x="165" y="212" fill="#8b949e" fontSize="11" textAnchor="middle">
                No cycles → row-major order is a valid topological sort
              </text>

              {/* Divider */}
              <line x1="336" y1="24" x2="336" y2="216" stroke="#30363d" strokeDasharray="4 4" />

              {/* Right Panel: O(N) Row Compression */}
              <text x="528" y="26" fill="#e6edf3" fontSize="13" fontWeight="700" textAnchor="middle">
                O(N) Space Optimization (prev[] &amp; curr[])
              </text>

              {/* prev[] label & cells */}
              <text x="364" y="80" fill="#58a6ff" fontSize="12" fontWeight="700">
                prev[]
              </text>
              {[0, 1, 2, 3].map((col) => {
                const x = 420 + col * 62;
                const isUp = col === 2;
                return (
                  <g key={`prev-${col}`}>
                    <rect
                      x={x}
                      y="54"
                      width="56"
                      height="38"
                      rx="6"
                      fill={isUp ? "#132238" : "#161b22"}
                      stroke={isUp ? "#58a6ff" : "#30363d"}
                      strokeWidth={isUp ? "2" : "1.2"}
                    />
                    <text
                      x={x + 28}
                      y="77"
                      fill={isUp ? "#58a6ff" : "#8b949e"}
                      fontSize="11"
                      fontWeight={isUp ? "700" : "400"}
                      textAnchor="middle"
                    >
                      {isUp ? "prev[j]" : `c${col}`}
                    </text>
                  </g>
                );
              })}

              {/* curr[] label & cells */}
              <text x="364" y="156" fill="#3fb950" fontSize="12" fontWeight="700">
                curr[]
              </text>
              {[0, 1, 2, 3].map((col) => {
                const x = 420 + col * 62;
                const isLeft = col === 1;
                const isTarget = col === 2;
                return (
                  <g key={`curr-${col}`}>
                    <rect
                      x={x}
                      y="130"
                      width="56"
                      height="38"
                      rx="6"
                      fill={isTarget ? "#12261e" : isLeft ? "#2b2111" : "#161b22"}
                      stroke={isTarget ? "#3fb950" : isLeft ? "#d29922" : "#30363d"}
                      strokeWidth={isTarget || isLeft ? "2" : "1.2"}
                    />
                    <text
                      x={x + 28}
                      y="153"
                      fill={isTarget ? "#3fb950" : isLeft ? "#d29922" : "#6e7681"}
                      fontSize="11"
                      fontWeight={isTarget || isLeft ? "700" : "400"}
                      textAnchor="middle"
                    >
                      {isTarget ? "curr[j]" : isLeft ? "curr[j-1]" : col === 0 ? "done" : "..."}
                    </text>
                  </g>
                );
              })}

              {/* Arrows inside O(N) compression */}
              <line x1="572" y1="92" x2="572" y2="126" stroke="#58a6ff" strokeWidth="1.8" />
              <polygon points="572,130 567,121 577,121" fill="#58a6ff" />
              <line x1="538" y1="149" x2="542" y2="149" stroke="#d29922" strokeWidth="1.8" />
              <polygon points="544,149 537,145 537,153" fill="#d29922" />

              <text x="528" y="212" fill="#8b949e" fontSize="11" textAnchor="middle">
                After finishing row i: prev = curr (discard older rows)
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
      id: "dp2dVariantsDryRun",
      labelText: "Pattern 24 · Execution",
      labelColor: tokens.accent3,
      title: "2D Grid DP — Variants & Step-by-Step Dry Runs",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">Four Core 2D Grid DP Variants</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Variant</th>
                <th>State Meaning</th>
                <th>Transition Formula</th>
                <th>Base / Edge Rule</th>
                <th>Space</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong className="ds-strong">Minimum Path Sum</strong> (LC 64)
                </td>
                <td>Min cost from (0,0) to (i,j)</td>
                <td>
                  <code className="ds-code">grid[i][j] + min(prev[j], curr[j-1])</code>
                </td>
                <td>
                  <code className="ds-code">(0,0) = grid[0][0]</code>; out-of-bounds ={" "}
                  <code className="ds-code">MAX_VALUE</code>
                </td>
                <td>
                  <span className="tc tc-log">O(N)</span>
                </td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">Unique Paths</strong> (LC 62)
                </td>
                <td># of paths from (0,0) to (i,j)</td>
                <td>
                  <code className="ds-code">dp[j] += dp[j - 1]</code>
                </td>
                <td>
                  Row 0 &amp; Col 0 initialized to <code className="ds-code">1</code>
                </td>
                <td>
                  <span className="tc tc-log">O(N)</span>
                </td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">Unique Paths II</strong> (LC 63)
                </td>
                <td># of obstacle-free paths to (i,j)</td>
                <td>
                  <code className="ds-code">blocked ? 0 : dp[j] + dp[j - 1]</code>
                </td>
                <td>
                  <code className="ds-code">dp[0] = grid[0][0] == 1 ? 0 : 1</code>
                </td>
                <td>
                  <span className="tc tc-log">O(N)</span>
                </td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">Triangle</strong> (LC 120)
                </td>
                <td>Min path sum from (i,j) to bottom</td>
                <td>
                  <code className="ds-code">row.get(j) + min(dp[j], dp[j + 1])</code>
                </td>
                <td>
                  Start at row <code className="ds-code">n - 1</code> up to{" "}
                  <code className="ds-code">0</code>; return <code className="ds-code">dp[0]</code>
                </td>
                <td>
                  <span className="tc tc-log">O(N)</span>
                </td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">
            Step-by-Step Dry Run: <code className="ds-code">grid = [[1,3,1],[1,5,1],[4,2,1]]</code>
          </h3>
          <p className="ds-p">
            Tracing the <code className="ds-code">O(N)</code> space-optimized loop cell by cell.
            Notice how <code className="ds-code">prev[j]</code> supplies the Top value and{" "}
            <code className="ds-code">curr[j - 1]</code> supplies the Left value:
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Cell (i, j)</th>
                <th>grid[i][j]</th>
                <th>up = (i &gt; 0) ? prev[j] : ∞</th>
                <th>left = (j &gt; 0) ? curr[j-1] : ∞</th>
                <th>curr[j]</th>
                <th>Row State (curr)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>(0, 0)</td>
                <td>1</td>
                <td>— (base case)</td>
                <td>— (base case)</td>
                <td>
                  <strong className="ds-strong">1</strong>
                </td>
                <td>[1, _, _]</td>
              </tr>
              <tr>
                <td>(0, 1)</td>
                <td>3</td>
                <td>∞</td>
                <td>1</td>
                <td>
                  3 + 1 = <strong className="ds-strong">4</strong>
                </td>
                <td>[1, 4, _]</td>
              </tr>
              <tr>
                <td>(0, 2)</td>
                <td>1</td>
                <td>∞</td>
                <td>4</td>
                <td>
                  1 + 4 = <strong className="ds-strong">5</strong>
                </td>
                <td>[1, 4, 5] → prev = [1, 4, 5]</td>
              </tr>
              <tr>
                <td>(1, 0)</td>
                <td>1</td>
                <td>1 (prev[0])</td>
                <td>∞</td>
                <td>
                  1 + 1 = <strong className="ds-strong">2</strong>
                </td>
                <td>[2, _, _]</td>
              </tr>
              <tr>
                <td>(1, 1)</td>
                <td>5</td>
                <td>4 (prev[1])</td>
                <td>2 (curr[0])</td>
                <td>
                  5 + min(4, 2) = <strong className="ds-strong">7</strong>
                </td>
                <td>[2, 7, _]</td>
              </tr>
              <tr>
                <td>(1, 2)</td>
                <td>1</td>
                <td>5 (prev[2])</td>
                <td>7 (curr[1])</td>
                <td>
                  1 + min(5, 7) = <strong className="ds-strong">6</strong>
                </td>
                <td>[2, 7, 6] → prev = [2, 7, 6]</td>
              </tr>
              <tr>
                <td>(2, 0)</td>
                <td>4</td>
                <td>2 (prev[0])</td>
                <td>∞</td>
                <td>
                  4 + 2 = <strong className="ds-strong">6</strong>
                </td>
                <td>[6, _, _]</td>
              </tr>
              <tr>
                <td>(2, 1)</td>
                <td>2</td>
                <td>7 (prev[1])</td>
                <td>6 (curr[0])</td>
                <td>
                  2 + min(7, 6) = <strong className="ds-strong">8</strong>
                </td>
                <td>[6, 8, _]</td>
              </tr>
              <tr>
                <td>(2, 2)</td>
                <td>1</td>
                <td>6 (prev[2])</td>
                <td>8 (curr[1])</td>
                <td>
                  1 + min(6, 8) = <strong className="ds-strong">7</strong>
                </td>
                <td>[6, 8, 7] → ans = prev[2] = 7</td>
              </tr>
            </tbody>
          </table>

          {/* SVG #2: 3x3 Input Grid -> DP Table with Optimal Path */}
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 220"
              width="100%"
              style={{ maxWidth: "680px", display: "block", margin: "0 auto" }}
              role="img"
              aria-label="3x3 Minimum Path Sum dry run from input grid to DP table"
            >
              <rect x="0" y="0" width="680" height="220" rx="10" fill="#0d1117" stroke="#30363d" />

              {/* Left: Input Grid */}
              <text x="155" y="26" fill="#e6edf3" fontSize="13" fontWeight="700" textAnchor="middle">
                Input grid[i][j]
              </text>
              {[
                [1, 3, 1],
                [1, 5, 1],
                [4, 2, 1],
              ].map((row, r) =>
                row.map((val, c) => {
                  const onPath =
                    (r === 0 && c <= 2) || (r === 1 && c === 2) || (r === 2 && c === 2);
                  const x = 65 + c * 62;
                  const y = 44 + r * 48;
                  return (
                    <g key={`in-${r}-${c}`}>
                      <rect
                        x={x}
                        y={y}
                        width="54"
                        height="40"
                        rx="6"
                        fill={onPath ? "#12261e" : "#161b22"}
                        stroke={onPath ? "#3fb950" : "#30363d"}
                        strokeWidth={onPath ? "1.8" : "1.2"}
                      />
                      <text
                        x={x + 27}
                        y={y + 25}
                        fill={onPath ? "#3fb950" : "#e6edf3"}
                        fontSize="14"
                        fontWeight="700"
                        textAnchor="middle"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })
              )}

              {/* Middle Arrow */}
              <line x1="276" y1="112" x2="364" y2="112" stroke="#58a6ff" strokeWidth="2" />
              <polygon points="370,112 360,106 360,118" fill="#58a6ff" />
              <text x="320" y="100" fill="#58a6ff" fontSize="11" fontWeight="600" textAnchor="middle">
                DP Table
              </text>

              {/* Right: DP Table */}
              <text x="495" y="26" fill="#e6edf3" fontSize="13" fontWeight="700" textAnchor="middle">
                Computed dp[i][j]
              </text>
              {[
                [1, 4, 5],
                [2, 7, 6],
                [6, 8, 7],
              ].map((row, r) =>
                row.map((val, c) => {
                  const onPath =
                    (r === 0 && c <= 2) || (r === 1 && c === 2) || (r === 2 && c === 2);
                  const x = 405 + c * 62;
                  const y = 44 + r * 48;
                  return (
                    <g key={`dp-${r}-${c}`}>
                      <rect
                        x={x}
                        y={y}
                        width="54"
                        height="40"
                        rx="6"
                        fill={onPath ? "#12261e" : "#161b22"}
                        stroke={onPath ? "#3fb950" : "#30363d"}
                        strokeWidth={onPath ? "2" : "1.2"}
                      />
                      <text
                        x={x + 27}
                        y={y + 25}
                        fill={onPath ? "#3fb950" : "#8b949e"}
                        fontSize="14"
                        fontWeight="700"
                        textAnchor="middle"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })
              )}

              {/* Caption */}
              <text x="340" y="204" fill="#3fb950" fontSize="12" fontWeight="600" textAnchor="middle">
                Optimal Path: 1 → 3 → 1 → 1 → 1 = 7 (dp[2][2])
              </text>
            </svg>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 3: TEMPLATES & TRICKS
       ================================================================ */
    {
      id: "dp2dTemplatesTricks",
      labelText: "Pattern 24 · Templates",
      labelColor: tokens.accent3,
      title: "2D Grid DP — Production Java Templates & Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Type 1 — Top-Down Recursion + Memoization (LC 64)</h3>
          <pre className="ds-pre">
            <code>{`public int minPathSumMemo(int[][] grid) {
    int m = grid.length, n = grid[0].length;
    int[][] dp = new int[m][n];
    for (int[] row : dp) Arrays.fill(row, -1);
    return helper(m - 1, n - 1, grid, dp);
}

private int helper(int i, int j, int[][] grid, int[][] dp) {
    if (i < 0 || j < 0) return Integer.MAX_VALUE; // out-of-bounds sentinel
    if (i == 0 && j == 0) return grid[0][0];       // base case
    if (dp[i][j] != -1) return dp[i][j];           // memo hit

    int top = helper(i - 1, j, grid, dp);
    int left = helper(i, j - 1, grid, dp);
    return dp[i][j] = grid[i][j] + Math.min(top, left);
}`}</code>
          </pre>

          <h3 className="ds-h3">2. Type 2 — Bottom-Up 2D Tabulation (LC 64)</h3>
          <pre className="ds-pre">
            <code>{`public int minPathSumTab(int[][] grid) {
    int m = grid.length, n = grid[0].length;
    int[][] dp = new int[m][n];

    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if (i == 0 && j == 0) {
                dp[i][j] = grid[0][0];
            } else {
                int up = (i > 0) ? dp[i - 1][j] : Integer.MAX_VALUE;
                int left = (j > 0) ? dp[i][j - 1] : Integer.MAX_VALUE;
                dp[i][j] = grid[i][j] + Math.min(up, left);
            }
        }
    }
    return dp[m - 1][n - 1];
}`}</code>
          </pre>

          <h3 className="ds-h3">3. Type 3 — O(N) Space-Optimized Row Compression (LC 64)</h3>
          <pre className="ds-pre">
            <code>{`public int minPathSum(int[][] grid) {
    int m = grid.length, n = grid[0].length;
    int[] prev = new int[n];

    for (int i = 0; i < m; i++) {
        int[] curr = new int[n];
        for (int j = 0; j < n; j++) {
            if (i == 0 && j == 0) {
                curr[j] = grid[0][0];
            } else {
                int up = (i > 0) ? prev[j] : Integer.MAX_VALUE;     // prev row, same col
                int left = (j > 0) ? curr[j - 1] : Integer.MAX_VALUE; // curr row, prev col
                curr[j] = grid[i][j] + Math.min(up, left);
            }
        }
        prev = curr;
    }
    return prev[n - 1];
}`}</code>
          </pre>

          <h3 className="ds-h3">4. Single-Array Counting &amp; Bottom-Up Triangle Templates</h3>
          <pre className="ds-pre">
            <code>{`// Unique Paths II (with obstacles) — single 1D dp[n]
int[] dp = new int[n];
dp[0] = obstacleGrid[0][0] == 1 ? 0 : 1;
for (int i = 0; i < m; i++) {
    for (int j = 0; j < n; j++) {
        if (obstacleGrid[i][j] == 1) dp[j] = 0;
        else if (j > 0) dp[j] += dp[j - 1];
    }
}

// Triangle (LC 120) — bottom-up from last row to row 0
int[] tri = new int[n + 1];
for (int i = n - 1; i >= 0; i--) {
    List<Integer> row = triangle.get(i);
    for (int j = 0; j < row.size(); j++) {
        tri[j] = row.get(j) + Math.min(tri[j], tri[j + 1]);
    }
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Insights</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Mechanical 2D → 1D index translation:</strong>{" "}
                Whenever your recurrence only accesses <code className="ds-code">dp[i - 1][j]</code>{" "}
                and <code className="ds-code">dp[i][j - 1]</code>, replace{" "}
                <code className="ds-code">dp[i - 1][j]</code> with{" "}
                <code className="ds-code">prev[j]</code> and{" "}
                <code className="ds-code">dp[i][j - 1]</code> with{" "}
                <code className="ds-code">curr[j - 1]</code>.
              </li>
              <li>
                <strong className="ds-strong">Sentinel <code className="ds-code">Integer.MAX_VALUE</code>:</strong>{" "}
                Returning <code className="ds-code">Integer.MAX_VALUE</code> for out-of-bounds
                top/left cells lets one unified <code className="ds-code">Math.min(up, left)</code>{" "}
                handle row 0 and column 0 without separate initialization loops.
              </li>
              <li>
                <strong className="ds-strong">Single-array in-place update:</strong> In Unique
                Paths (and Obstacles), scanning <code className="ds-code">j</code> left-to-right
                reads <code className="ds-code">dp[j]</code> (still holding the previous row) and{" "}
                <code className="ds-code">dp[j - 1]</code> (already updated for the current row),
                collapsing <code className="ds-code">prev</code> and{" "}
                <code className="ds-code">curr</code> into one array.
              </li>
              <li>
                <strong className="ds-strong">Bottom-up Triangle eliminates edge checks:</strong>{" "}
                Iterating from row <code className="ds-code">n - 1</code> up to{" "}
                <code className="ds-code">0</code> guarantees both children{" "}
                <code className="ds-code">dp[j]</code> and{" "}
                <code className="ds-code">dp[j + 1]</code> exist, shrinking code to 6 lines.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Integer overflow with <code className="ds-code">MAX_VALUE</code>:</strong>{" "}
                Always handle <code className="ds-code">(0, 0)</code> separately before computing{" "}
                <code className="ds-code">Math.min(up, left)</code>, and never add{" "}
                <code className="ds-code">grid[i][j]</code> directly to{" "}
                <code className="ds-code">Integer.MAX_VALUE</code>—if both directions were{" "}
                <code className="ds-code">MAX_VALUE</code>, addition would overflow negative.
              </li>
              <li>
                <strong className="ds-strong">Bounds check before memo lookup:</strong> In Top-Down
                memoization, check <code className="ds-code">i &lt; 0 || j &lt; 0</code>{" "}
                <em>before</em> reading <code className="ds-code">dp[i][j]</code> to avoid{" "}
                <code className="ds-code">ArrayIndexOutOfBoundsException</code>.
              </li>
              <li>
                <strong className="ds-strong">Forgetting <code className="ds-code">prev = curr</code>:</strong>{" "}
                In <code className="ds-code">O(N)</code> two-row compression, omitting{" "}
                <code className="ds-code">prev = curr</code> at the end of the outer loop causes
                every row to read stale zeros from row 0.
              </li>
              <li>
                <strong className="ds-strong">Blocked start or col-0 in Unique Paths II:</strong>{" "}
                Initialize <code className="ds-code">dp[0] = obstacleGrid[0][0] == 1 ? 0 : 1</code>{" "}
                and always reset <code className="ds-code">dp[j] = 0</code> on any obstacle, even
                at <code className="ds-code">j == 0</code>.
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
      id: "dp2dProblems",
      labelText: "Pattern 24 · Canonical",
      labelColor: tokens.accent3,
      title: "2D Grid DP — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={DP_2D_GROUPS} accent={tokens.accent3} />,
    },
  ],
};
