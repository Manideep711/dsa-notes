import React from "react";
import { tokens } from "../../../../tokens";

export const dpQuestionsTab = {
  id: "dpQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    {
      id: "dpiq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "Unique Paths & Minimum Path Sum (Grid DP)",
      navLabel: "Unique Paths & Min Sum",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            You are given an <code className="ds-code">m × n</code> grid. Starting at the top-left cell{" "}
            <code className="ds-code">(0, 0)</code>, you can only move <strong className="ds-strong">Right</strong> or{" "}
            <strong className="ds-strong">Down</strong> to reach the bottom-right cell{" "}
            <code className="ds-code">(m - 1, n - 1)</code>:
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li><strong className="ds-strong">Unique Paths (LC 62):</strong> Count the total number of distinct valid paths. (Variant: <em>Unique Paths II</em> adds blocked cells <code className="ds-code">grid[r][c] == 1</code>.)</li>
              <li><strong className="ds-strong">Minimum Path Sum (LC 64):</strong> Each cell has a non-negative cost; find the path with the minimum total sum.</li>
            </ul>
          </div>

          <h3 className="ds-h3">Core Intuition — 2D DP on Grids</h3>
          <p className="ds-p">
            Grid problems are naturally 2D DP because every subproblem is uniquely identified by two coordinates:{" "}
            <code className="ds-code">(r, c)</code>. If we think backwards from the destination{" "}
            <code className="ds-code">(m - 1, n - 1)</code> toward the origin <code className="ds-code">(0, 0)</code>,
            the robot could only have arrived at <code className="ds-code">(r, c)</code> from{" "}
            <strong className="ds-strong">Up</strong> <code className="ds-code">(r - 1, c)</code> or from{" "}
            <strong className="ds-strong">Left</strong> <code className="ds-code">(r, c - 1)</code>.
          </p>

          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent2}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>Success Base Case</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                At <code className="ds-code">(0, 0)</code> we have reached the start: return{" "}
                <strong className="ds-strong">1</strong> (for Unique Paths) or{" "}
                <strong className="ds-strong">grid[0][0]</strong> (for Minimum Path Sum).
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent}` }}>
              <h4 className="ds-h4">Invalid / Out-of-Bounds Base Case</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                If <code className="ds-code">r &lt; 0</code> or <code className="ds-code">c &lt; 0</code> (or{" "}
                <code className="ds-code">grid[r][c] == 1</code> in the obstacle variant), return{" "}
                <strong className="ds-strong">0</strong> (for counting) or{" "}
                <strong className="ds-strong">∞</strong> (for min-sum) so this branch never wins.
              </p>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 520 195">
              {/* Grid 3x4 */}
              {[0, 1, 2].map((r) =>
                [0, 1, 2, 3].map((c) => {
                  const vals = [
                    [1, 1, 1, 1],
                    [1, 2, 3, 4],
                    [1, 3, 6, 10],
                  ];
                  const x = 60 + c * 95;
                  const y = 24 + r * 52;
                  const isStart = r === 0 && c === 0;
                  const isEnd = r === 2 && c === 3;
                  const stroke = isStart ? "#10b981" : isEnd ? "#f43f5e" : "#334155";
                  const fill = isStart ? "#0f2922" : isEnd ? "#2a121b" : "#151926";
                  return (
                    <g key={`${r}-${c}`}>
                      <rect x={x} y={y} width="74" height="40" rx="6" fill={fill} stroke={stroke} strokeWidth="1.6" />
                      <text x={x + 37} y={y + 24} textAnchor="middle" fill="#e2e8f0" fontSize="14" fontFamily="JetBrains Mono" fontWeight="600">
                        {vals[r][c]}
                      </text>
                      <text x={x + 6} y={y + 12} fill="#64748b" fontSize="9" fontFamily="JetBrains Mono">
                        ({r},{c})
                      </text>
                    </g>
                  );
                })
              )}
              {/* Arrows showing dp[2][3] = dp[1][3] + dp[2][2] */}
              <line x1="382" y1="116" x2="382" y2="128" stroke="#3b82f6" strokeWidth="2" markerEnd="url(#arr)" />
              <line x1="324" y1="148" x2="345" y2="148" stroke="#3b82f6" strokeWidth="2" />
              <text x="435" y="48" fill="#10b981" fontSize="11" fontFamily="JetBrains Mono">Start (0,0)</text>
              <text x="435" y="152" fill="#f43f5e" fontSize="11" fontFamily="JetBrains Mono">Target = 10</text>
            </svg>
            <figcaption>Unique Paths on a 3 × 4 grid: every cell = Top + Left. Target (2,3) = 4 + 6 = 10.</figcaption>
          </div>

          <h3 className="ds-h3">Progression: Recursion → Memoization → Tabulation → Space-Optimized</h3>
          <ol className="ds-steps">
            <li><div><strong className="ds-strong">Brute-Force Recursion:</strong> At <code className="ds-code">(r, c)</code>, branch into <code className="ds-code">(r - 1, c)</code> and <code className="ds-code">(r, c - 1)</code>. Recomputes overlapping cells exponentially in <code className="ds-code">O(2^(m+n))</code>.</div></li>
            <li><div><strong className="ds-strong">Memoization (Top-Down):</strong> Cache results in <code className="ds-code">dp[r][c]</code> initialized to <code className="ds-code">-1</code>. Each cell is solved once → <code className="ds-code">O(m · n)</code> time, <code className="ds-code">O(m · n) + O(m + n)</code> stack space.</div></li>
            <li><div><strong className="ds-strong">Tabulation (Bottom-Up):</strong> Fill <code className="ds-code">dp[r][c]</code> row by row from <code className="ds-code">(0, 0)</code> to <code className="ds-code">(m - 1, n - 1)</code>. Eliminates recursion stack overhead.</div></li>
            <li><div><strong className="ds-strong">Space Optimization:</strong> Row <code className="ds-code">r</code> only depends on row <code className="ds-code">r - 1</code> (<code className="ds-code">prev[c]</code>) and the previous column in the same row (<code className="ds-code">cur[c - 1]</code>). Reduce space from <code className="ds-code">O(m · n)</code> to <code className="ds-code">O(n)</code>!</div></li>
          </ol>

          <div className="trick-box">
            <div className="trick-title">Interview Tip — Index Shifting & Obstacle Variant</div>
            <p className="ds-p" style={{ marginBottom: 8 }}>
              To avoid writing separate negative-index checks in Tabulation, shift indices by <code className="ds-code">+1</code> (allocate{" "}
              <code className="ds-code">dp[m + 1][n + 1]</code>): row <code className="ds-code">0</code> and column{" "}
              <code className="ds-code">0</code> act as automatic out-of-bounds padding (<code className="ds-code">0</code>), and{" "}
              <code className="ds-code">dp[1][1] = 1</code> is the start cell.
            </p>
            <p className="ds-p" style={{ marginBottom: 0, color: "#c8d3e0" }}>
              For <strong className="ds-strong">Unique Paths II (with Obstacles)</strong>, add just one line inside the loop:{" "}
              <code className="ds-code">if (obstacleGrid[r][c] == 1) cur[c] = 0;</code> — everything else stays identical!
            </p>
          </div>

          <h3 className="ds-h3">Dry Run — Minimum Path Sum on 3 × 3 Grid</h3>
          <table className="ds-tbl">
            <thead>
              <tr><th>Row \ Col</th><th>c = 0</th><th>c = 1</th><th>c = 2</th><th>Formula Used</th></tr>
            </thead>
            <tbody>
              {[
                ["Grid Input", "1, 1, 4", "3, 5, 2", "1, 1, 1", "Given costs"],
                ["r = 0 (DP)", "1", "1 + 3 = 4", "4 + 1 = 5", "Only from Left (first row)"],
                ["r = 1 (DP)", "1 + 1 = 2", "5 + min(4, 2) = 7", "1 + min(5, 7) = 6", "grid[r][c] + min(Top, Left)"],
                ["r = 2 (DP)", "4 + 2 = 6", "2 + min(7, 6) = 8", "1 + min(6, 8) = 7 ✓", "Optimal path: 1→3→1→1→1 = 7"],
              ].map(([row, c0, c1, c2, note]) => (
                <tr key={row}>
                  <td><strong className="ds-strong">{row}</strong></td>
                  <td><code className="ds-code">{c0}</code></td>
                  <td><code className="ds-code">{c1}</code></td>
                  <td style={{ color: tokens.accent3 }}><code className="ds-code">{c2}</code></td>
                  <td style={{ color: "#94a3b8", fontSize: 12 }}>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="cm">// Unique Paths — Space-Optimized O(n) Tabulation (with 1-based shifting)</span>
<span class="kw">public int</span> <span class="fn">uniquePaths</span>(<span class="kw">int</span> m, <span class="kw">int</span> n) {
    <span class="kw">int</span>[] prev = <span class="kw">new int</span>[n + <span class="num">1</span>];
    <span class="kw">for</span> (<span class="kw">int</span> r = <span class="num">1</span>; r &lt;= m; r++) {
        <span class="kw">int</span>[] cur = <span class="kw">new int</span>[n + <span class="num">1</span>];
        <span class="kw">for</span> (<span class="kw">int</span> c = <span class="num">1</span>; c &lt;= n; c++) {
            <span class="kw">if</span> (r == <span class="num">1</span> &amp;&amp; c == <span class="num">1</span>) cur[c] = <span class="num">1</span>; <span class="cm">// start cell</span>
            <span class="kw">else</span> cur[c] = prev[c] + cur[c - <span class="num">1</span>]; <span class="cm">// top + left</span>
        }
        prev = cur;
    }
    <span class="kw">return</span> prev[n];
}

<span class="cm">// Minimum Path Sum — Space-Optimized O(n) Tabulation</span>
<span class="kw">public int</span> <span class="fn">minPathSum</span>(<span class="kw">int</span>[][] grid) {
    <span class="kw">int</span> m = grid.length, n = grid[<span class="num">0</span>].length;
    <span class="kw">int</span>[] prev = <span class="kw">new int</span>[n];
    <span class="kw">for</span> (<span class="kw">int</span> r = <span class="num">0</span>; r &lt; m; r++) {
        <span class="kw">int</span>[] cur = <span class="kw">new int</span>[n];
        <span class="kw">for</span> (<span class="kw">int</span> c = <span class="num">0</span>; c &lt; n; c++) {
            <span class="kw">if</span> (r == <span class="num">0</span> &amp;&amp; c == <span class="num">0</span>) {
                cur[c] = grid[<span class="num">0</span>][<span class="num">0</span>];
            } <span class="kw">else</span> {
                <span class="kw">int</span> up   = (r &gt; <span class="num">0</span>) ? prev[c] : Integer.MAX_VALUE;
                <span class="kw">int</span> left = (c &gt; <span class="num">0</span>) ? cur[c - <span class="num">1</span>] : Integer.MAX_VALUE;
                cur[c] = grid[r][c] + Math.<span class="fn">min</span>(up, left);
            }
        }
        prev = cur;
    }
    <span class="kw">return</span> prev[n - <span class="num">1</span>];
}`}}/></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time Complexity</th><th>Space Complexity</th></tr>
            </thead>
            <tbody>
              <tr><td>Brute-Force Recursion</td><td><span className="tc tc-bad">O(2^(m+n))</span></td><td><span className="tc tc-n">O(m + n)</span> stack</td></tr>
              <tr><td>Memoization (Top-Down)</td><td><span className="tc tc-nlogn">O(m · n)</span></td><td><span className="tc tc-nlogn">O(m · n) + O(m + n)</span></td></tr>
              <tr><td>Tabulation (Bottom-Up)</td><td><span className="tc tc-nlogn">O(m · n)</span></td><td><span className="tc tc-nlogn">O(m · n)</span></td></tr>
              <tr><td>Space-Optimized</td><td><span className="tc tc-nlogn">O(m · n)</span></td><td><span className="tc tc-n">O(n)</span></td></tr>
            </tbody>
          </table>
        </>
      ),
    },
    {
      id: "dpiq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Partition Equal Subset Sum (LC 416 — Subset Sum Reduction)",
      navLabel: "Partition Equal Subset",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an integer array <code className="ds-code">nums</code> of positive integers, return{" "}
            <code className="ds-code">true</code> if you can partition the array into{" "}
            <strong className="ds-strong">two subsets</strong> such that the sum of the elements in both subsets is equal.
          </div>

          <h3 className="ds-h3">Core Intuition — Reducing to Subset Sum</h3>
          <p className="ds-p">
            Let <code className="ds-code">totalSum</code> be the sum of all elements in <code className="ds-code">nums</code>.
            If we split the array into two subsets with equal sum <code className="ds-code">S</code>, then{" "}
            <code className="ds-code">S + S = totalSum</code>:
          </p>
          <ul className="ds-ul">
            <li>If <code className="ds-code">totalSum</code> is <strong className="ds-strong">odd</strong>, two equal integers can never sum to an odd number → immediately return <code className="ds-code">false</code>.</li>
            <li>If <code className="ds-code">totalSum</code> is <strong className="ds-strong">even</strong>, we only need to check: <em>&ldquo;Does any subset of <code className="ds-code">nums</code> sum to <code className="ds-code">target = totalSum / 2</code>?&rdquo;</em> (The remaining elements automatically sum to <code className="ds-code">totalSum / 2</code>!)</li>
          </ul>
          <p className="ds-p">
            For every element <code className="ds-code">nums[i]</code>, we have two choices —{" "}
            <strong className="ds-strong">Pick</strong> or <strong className="ds-strong">No-Pick</strong>:
          </p>
          <div className="callout proof">
            <div className="callout-label">Recurrence (0/1 Knapsack Pattern)</div>
            <code className="ds-code">dp[i][t] = dp[i - 1][t]</code> (No-Pick){" "}
            <code className="ds-code">|| (t &gt;= nums[i] &amp;&amp; dp[i - 1][t - nums[i]])</code> (Pick)
          </div>

          <h3 className="ds-h3">Progression: Recursion → Memoization → Tabulation → 1D Space-Optimized</h3>
          <ol className="ds-steps">
            <li><div><strong className="ds-strong">Brute-Force Recursion:</strong> At index <code className="ds-code">i</code> with remaining target <code className="ds-code">t</code>, branch into Pick (<code className="ds-code">t - nums[i]</code>) and No-Pick (<code className="ds-code">t</code>). Base cases: <code className="ds-code">t == 0 → true</code>; <code className="ds-code">i == 0 → nums[0] == t</code>.</div></li>
            <li><div><strong className="ds-strong">Memoization:</strong> Cache in <code className="ds-code">Boolean[n][target + 1]</code> (using <code className="ds-code">Boolean</code> wrapper or <code className="ds-code">int[][]</code> with <code className="ds-code">-1</code> for unvisited, <code className="ds-code">0</code> for false, <code className="ds-code">1</code> for true).</div></li>
            <li><div><strong className="ds-strong">Tabulation:</strong> Build <code className="ds-code">boolean[n][target + 1]</code> bottom-up: set <code className="ds-code">dp[i][0] = true</code> for all <code className="ds-code">i</code>, and if <code className="ds-code">nums[0] &lt;= target</code> set <code className="ds-code">dp[0][nums[0]] = true</code>.</div></li>
            <li><div><strong className="ds-strong">1D Space Optimization:</strong> Keep a single <code className="ds-code">boolean[target + 1]</code> array and iterate <code className="ds-code">t</code> <strong className="ds-strong">backwards</strong> from <code className="ds-code">target</code> down to <code className="ds-code">nums[i]</code>.</div></li>
          </ol>

          <div className="trick-box">
            <div className="trick-title">Dry Run — nums = [1, 5, 11, 5] (totalSum = 22, target = 11)</div>
            <table className="ds-tbl" style={{ marginTop: 10 }}>
              <thead>
                <tr><th>i / nums[i]</th><th>t=0</th><th>t=1</th><th>t=5</th><th>t=6</th><th>t=10</th><th>t=11</th></tr>
              </thead>
              <tbody>
                {[
                  ["i=0 (1)", "T", "T", "F", "F", "F", "F"],
                  ["i=1 (5)", "T", "T", "T", "T", "F", "F"],
                  ["i=2 (11)", "T", "T", "T", "T", "F", "T ✓"],
                  ["i=3 (5)", "T", "T", "T", "T", "T", "T ✓"],
                ].map(([row, ...cols]) => (
                  <tr key={row}>
                    <td><strong className="ds-strong">{row}</strong></td>
                    {cols.map((v, idx) => (
                      <td key={idx} style={{ color: v.includes("T") ? tokens.accent3 : "#64748b", fontWeight: v.includes("✓") ? 700 : 400 }}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="ds-p" style={{ marginTop: 10, marginBottom: 0, color: "#c8d3e0" }}>
              <strong className="ds-strong">Why loop backwards in 1D DP?</strong> Looping <code className="ds-code">t</code> from{" "}
              <code className="ds-code">target</code> down to <code className="ds-code">nums[i]</code> ensures{" "}
              <code className="ds-code">dp[t - nums[i]]</code> still holds the value from row <code className="ds-code">i - 1</code>{" "}
              (preventing the same element from being picked multiple times like in Unbounded Knapsack). Also, if counting subsets when{" "}
              <code className="ds-code">0</code>s exist in the array, handle <code className="ds-code">i == 0</code> carefully:{" "}
              <code className="ds-code">if (t == 0 &amp;&amp; nums[0] == 0) return 2;</code> (pick or skip the zero).
            </p>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="cm">// Memoization (Top-Down) + Space-Optimized 1D Tabulation</span>
<span class="kw">public boolean</span> <span class="fn">canPartition</span>(<span class="kw">int</span>[] nums) {
    <span class="kw">int</span> total = <span class="num">0</span>;
    <span class="kw">for</span> (<span class="kw">int</span> x : nums) total += x;
    <span class="kw">if</span> ((total &amp; <span class="num">1</span>) == <span class="num">1</span>) <span class="kw">return false</span>; <span class="cm">// odd sum cannot split equally</span>

    <span class="kw">int</span> target = total / <span class="num">2</span>;
    <span class="kw">boolean</span>[] dp = <span class="kw">new boolean</span>[target + <span class="num">1</span>];
    dp[<span class="num">0</span>] = <span class="kw">true</span>; <span class="cm">// sum 0 is always achievable (empty subset)</span>

    <span class="kw">for</span> (<span class="kw">int</span> num : nums) {
        <span class="cm">// Iterate backwards so each element is used at most once</span>
        <span class="kw">for</span> (<span class="kw">int</span> t = target; t &gt;= num; t--) {
            dp[t] = dp[t] || dp[t - num];
        }
        <span class="kw">if</span> (dp[target]) <span class="kw">return true</span>; <span class="cm">// early exit</span>
    }
    <span class="kw">return</span> dp[target];
}`}}/></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time Complexity</th><th>Space Complexity</th></tr>
            </thead>
            <tbody>
              <tr><td>Brute-Force Recursion</td><td><span className="tc tc-bad">O(2^n)</span></td><td><span className="tc tc-n">O(n)</span> stack</td></tr>
              <tr><td>Memoization (Top-Down)</td><td><span className="tc tc-nlogn">O(n · target)</span></td><td><span className="tc tc-nlogn">O(n · target) + O(n)</span></td></tr>
              <tr><td>Tabulation (2D)</td><td><span className="tc tc-nlogn">O(n · target)</span></td><td><span className="tc tc-nlogn">O(n · target)</span></td></tr>
              <tr><td>1D Space-Optimized</td><td><span className="tc tc-nlogn">O(n · target)</span></td><td><span className="tc tc-n">O(target)</span></td></tr>
            </tbody>
          </table>
        </>
      ),
    },
    {
      id: "dpiq3",
      labelText: "Question 03",
      labelColor: tokens.accent5,
      title: "Edit Distance (LC 72 — Insert / Delete / Replace)",
      navLabel: "Edit Distance (LC 72)",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given two strings <code className="ds-code">word1</code> (length <code className="ds-code">m</code>) and{" "}
            <code className="ds-code">word2</code> (length <code className="ds-code">n</code>), return the{" "}
            <strong className="ds-strong">minimum number of operations</strong> required to convert{" "}
            <code className="ds-code">word1</code> into <code className="ds-code">word2</code>. Allowed operations:{" "}
            <strong className="ds-strong">Insert</strong>, <strong className="ds-strong">Delete</strong>, or{" "}
            <strong className="ds-strong">Replace</strong> a single character.
          </div>

          <h3 className="ds-h3">Core Intuition — Matching Prefixes from the End</h3>
          <p className="ds-p">
            Define <code className="ds-code">dp[i][j]</code> as the minimum operations to convert the first{" "}
            <code className="ds-code">i</code> characters of <code className="ds-code">word1</code> into the first{" "}
            <code className="ds-code">j</code> characters of <code className="ds-code">word2</code>. Compare the last characters{" "}
            <code className="ds-code">word1[i - 1]</code> and <code className="ds-code">word2[j - 1]</code>:
          </p>
          <ul className="ds-ul">
            <li><strong className="ds-strong">Characters Match:</strong> No operation needed! Simply inherit <code className="ds-code">dp[i - 1][j - 1]</code>.</li>
            <li>
              <strong className="ds-strong">Characters Mismatch:</strong> Pay <code className="ds-code">1</code> operation and take the minimum of the three transitions:
              <ul className="ds-ul" style={{ marginTop: 4 }}>
                <li><strong className="ds-strong">Insert</strong> <code className="ds-code">word2[j - 1]</code> into <code className="ds-code">word1</code> → <code className="ds-code">1 + dp[i][j - 1]</code> (matches <code className="ds-code">j - 1</code>, <code className="ds-code">i</code> stays)</li>
                <li><strong className="ds-strong">Delete</strong> <code className="ds-code">word1[i - 1]</code> from <code className="ds-code">word1</code> → <code className="ds-code">1 + dp[i - 1][j]</code> (drops <code className="ds-code">i - 1</code>, <code className="ds-code">j</code> stays)</li>
                <li><strong className="ds-strong">Replace</strong> <code className="ds-code">word1[i - 1]</code> with <code className="ds-code">word2[j - 1]</code> → <code className="ds-code">1 + dp[i - 1][j - 1]</code> (both advance)</li>
              </ul>
            </li>
          </ul>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 480 155">
              {/* Top-left cell (i-1, j-1) */}
              <rect x="40" y="16" width="130" height="44" rx="6" fill="#151926" stroke="#10b981" strokeWidth="1.5" />
              <text x="105" y="36" textAnchor="middle" fill="#10b981" fontSize="12" fontFamily="JetBrains Mono">dp[i-1][j-1]</text>
              <text x="105" y="52" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">Match (0) / Replace (+1)</text>

              {/* Top-right cell (i-1, j) */}
              <rect x="270" y="16" width="130" height="44" rx="6" fill="#151926" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="335" y="36" textAnchor="middle" fill="#3b82f6" fontSize="12" fontFamily="JetBrains Mono">dp[i-1][j]</text>
              <text x="335" y="52" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">Delete (+1)</text>

              {/* Bottom-left cell (i, j-1) */}
              <rect x="40" y="96" width="130" height="44" rx="6" fill="#151926" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="105" y="116" textAnchor="middle" fill="#f59e0b" fontSize="12" fontFamily="JetBrains Mono">dp[i][j-1]</text>
              <text x="105" y="132" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">Insert (+1)</text>

              {/* Target cell (i, j) */}
              <rect x="270" y="96" width="130" height="44" rx="6" fill="#2a121b" stroke="#f43f5e" strokeWidth="2" />
              <text x="335" y="122" textAnchor="middle" fill="#f43f5e" fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">dp[i][j]</text>

              {/* Transition lines */}
              <line x1="170" y1="54" x2="270" y2="104" stroke="#10b981" strokeWidth="1.8" />
              <line x1="335" y1="60" x2="335" y2="96" stroke="#3b82f6" strokeWidth="1.8" />
              <line x1="170" y1="118" x2="270" y2="118" stroke="#f59e0b" strokeWidth="1.8" />
            </svg>
            <figcaption>Each cell dp[i][j] depends only on three neighbors: diagonal (i-1,j-1), top (i-1,j), and left (i,j-1).</figcaption>
          </div>

          <h3 className="ds-h3">Dry Run — word1 = &ldquo;horse&rdquo;, word2 = &ldquo;ros&rdquo;</h3>
          <table className="ds-tbl">
            <thead>
              <tr><th>i \ j</th><th>&quot;&quot; (0)</th><th>r (1)</th><th>o (2)</th><th>s (3)</th></tr>
            </thead>
            <tbody>
              {[
                ["\"\" (0)", "0", "1", "2", "3"],
                ["h (1)", "1", "1", "2", "3"],
                ["o (2)", "2", "2", "1", "2"],
                ["r (3)", "3", "2", "2", "2"],
                ["s (4)", "4", "3", "3", "2"],
                ["e (5)", "5", "4", "4", "3 ✓"],
              ].map(([row, ...cols]) => (
                <tr key={row}>
                  <td><strong className="ds-strong">{row}</strong></td>
                  {cols.map((v, idx) => (
                    <td key={idx} style={{ color: v.includes("✓") ? tokens.accent3 : "#c8d3e0", fontWeight: v.includes("✓") ? 700 : 400 }}>
                      <code className="ds-code">{v}</code>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">Interview Tip — Never Confuse Insert vs Delete</div>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              Think of <code className="ds-code">i</code> as the pointer in <code className="ds-code">word1</code> (source) and{" "}
              <code className="ds-code">j</code> as the pointer in <code className="ds-code">word2</code> (target):
              <br />• <strong className="ds-strong">Delete</strong> shrinks <code className="ds-code">word1</code> → <code className="ds-code">i - 1, j</code>.
              <br />• <strong className="ds-strong">Insert</strong> appends <code className="ds-code">word2[j - 1]</code> to <code className="ds-code">word1</code>, satisfying <code className="ds-code">j - 1</code> while <code className="ds-code">i</code> remains → <code className="ds-code">i, j - 1</code>.
              <br />• <strong className="ds-strong">Replace</strong> fixes both → <code className="ds-code">i - 1, j - 1</code>.
            </p>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="cm">// Edit Distance — Tabulation + O(n) Space-Optimized</span>
<span class="kw">public int</span> <span class="fn">minDistance</span>(<span class="type">String</span> word1, <span class="type">String</span> word2) {
    <span class="kw">int</span> m = word1.<span class="fn">length</span>(), n = word2.<span class="fn">length</span>();
    <span class="kw">int</span>[] prev = <span class="kw">new int</span>[n + <span class="num">1</span>];
    <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt;= n; j++) prev[j] = j; <span class="cm">// base: insert j chars</span>

    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt;= m; i++) {
        <span class="kw">int</span>[] cur = <span class="kw">new int</span>[n + <span class="num">1</span>];
        cur[<span class="num">0</span>] = i; <span class="cm">// base: delete i chars</span>
        <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">1</span>; j &lt;= n; j++) {
            <span class="kw">if</span> (word1.<span class="fn">charAt</span>(i - <span class="num">1</span>) == word2.<span class="fn">charAt</span>(j - <span class="num">1</span>)) {
                cur[j] = prev[j - <span class="num">1</span>]; <span class="cm">// match: 0 cost</span>
            } <span class="kw">else</span> {
                <span class="kw">int</span> ins = cur[j - <span class="num">1</span>];
                <span className="kw">int</span> del = prev[j];
                <span className="kw">int</span> rep = prev[j - <span class="num">1</span>];
                cur[j] = <span class="num">1</span> + Math.<span class="fn">min</span>(ins, Math.<span class="fn">min</span>(del, rep));
            }
        }
        prev = cur;
    }
    <span className="kw">return</span> prev[n];
}`}}/></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time Complexity</th><th>Space Complexity</th></tr>
            </thead>
            <tbody>
              <tr><td>Brute-Force Recursion</td><td><span className="tc tc-bad">O(3^(m+n))</span></td><td><span className="tc tc-n">O(m + n)</span> stack</td></tr>
              <tr><td>Memoization (Top-Down)</td><td><span className="tc tc-nlogn">O(m · n)</span></td><td><span className="tc tc-nlogn">O(m · n) + O(m + n)</span></td></tr>
              <tr><td>Tabulation (2D)</td><td><span className="tc tc-nlogn">O(m · n)</span></td><td><span className="tc tc-nlogn">O(m · n)</span></td></tr>
              <tr><td>Space-Optimized</td><td><span className="tc tc-nlogn">O(m · n)</span></td><td><span className="tc tc-n">O(min(m, n))</span></td></tr>
            </tbody>
          </table>
        </>
      ),
    },
    {
      id: "dpiq4",
      labelText: "Question 04",
      labelColor: tokens.accent5,
      title: "Best Time to Buy & Sell Stock II / with Cooldown (State Machine)",
      navLabel: "Buy & Sell Stock DP",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an array <code className="ds-code">prices</code> where <code className="ds-code">prices[i]</code> is the stock price on day <code className="ds-code">i</code>, find the <strong className="ds-strong">maximum profit</strong> with unlimited transactions (at most 1 stock held at any time):
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li><strong className="ds-strong">Stock II (LC 122):</strong> You may buy immediately on the day after selling.</li>
              <li><strong className="ds-strong">With Cooldown (LC 309):</strong> After you sell on day <code className="ds-code">i</code>, you must wait 1 day (<code className="ds-code">i + 1</code>) before buying again.</li>
            </ul>
          </div>

          <h3 className="ds-h3">Core Intuition — State Machine DP</h3>
          <p className="ds-p">
            On any day <code className="ds-code">i</code>, our decision depends only on whether we currently{" "}
            <strong className="ds-strong">can buy</strong> (<code className="ds-code">canBuy = 1</code>) or{" "}
            <strong className="ds-strong">are holding a stock</strong> (<code className="ds-code">canBuy = 0</code>):
          </p>
          <ul className="ds-ul">
            <li><strong className="ds-strong">State <code className="ds-code">canBuy == 1</code> (Ready):</strong> Either <em>Buy</em> today (<code className="ds-code">-prices[i] + f(i + 1, 0)</code>) or <em>Skip</em> (<code className="ds-code">f(i + 1, 1)</code>).</li>
            <li><strong className="ds-strong">State <code className="ds-code">canBuy == 0</code> (Holding):</strong> Either <em>Sell</em> today (<code className="ds-code">+prices[i] + f(i + 1, 1)</code> for Stock II, or <code className="ds-code">+prices[i] + f(i + 2, 1)</code> for Cooldown!) or <em>Hold</em> (<code className="ds-code">f(i + 1, 0)</code>).</li>
          </ul>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 500 155">
              {/* READY */}
              <rect x="26" y="48" width="120" height="54" rx="8" fill="#0f2922" stroke="#10b981" strokeWidth="1.8" />
              <text x="86" y="72" textAnchor="middle" fill="#10b981" fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">READY</text>
              <text x="86" y="90" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">canBuy = 1</text>

              {/* HOLDING */}
              <rect x="200" y="48" width="120" height="54" rx="8" fill="#1e2438" stroke="#3b82f6" strokeWidth="1.8" />
              <text x="260" y="72" textAnchor="middle" fill="#3b82f6" fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">HOLDING</text>
              <text x="260" y="90" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">canBuy = 0</text>

              {/* COOLDOWN */}
              <rect x="364" y="48" width="116" height="54" rx="8" fill="#2a121b" stroke="#f43f5e" strokeWidth="1.8" />
              <text x="422" y="72" textAnchor="middle" fill="#f43f5e" fontSize="13" fontFamily="JetBrains Mono" fontWeight="700">COOLDOWN</text>
              <text x="422" y="90" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">just sold</text>

              {/* Transitions */}
              <line x1="146" y1="68" x2="200" y2="68" stroke="#10b981" strokeWidth="1.8" />
              <text x="173" y="60" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">Buy (-p)</text>

              <line x1="320" y1="68" x2="364" y2="68" stroke="#f43f5e" strokeWidth="1.8" />
              <text x="342" y="60" textAnchor="middle" fill="#f43f5e" fontSize="10" fontFamily="JetBrains Mono">Sell (+p)</text>

              <path d="M 422 102 Q 254 148 86 102" fill="none" stroke="#f59e0b" strokeWidth="1.6" strokeDasharray="4 3" />
              <text x="254" y="142" textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono">1-day rest (+0)</text>
            </svg>
            <figcaption>3-State Machine for Stock with Cooldown: READY → HOLDING → COOLDOWN → READY.</figcaption>
          </div>

          <h3 className="ds-h3">Dry Run — Stock with Cooldown: prices = [1, 2, 3, 0, 2]</h3>
          <table className="ds-tbl">
            <thead>
              <tr><th>Day (i)</th><th>Price</th><th>hold = max(hold, rest - p)</th><th>sold = hold + p</th><th>rest = max(rest, prevSold)</th></tr>
            </thead>
            <tbody>
              {[
                ["Init", "—", "-∞", "0", "0"],
                ["0", "1", "max(-∞, 0-1) = -1", "-∞", "0"],
                ["1", "2", "max(-1, 0-2) = -1", "-1 + 2 = 1", "0"],
                ["2", "3", "max(-1, 0-3) = -1", "-1 + 3 = 2", "max(0, 1) = 1"],
                ["3", "0", "max(-1, 1-0) = 1", "-1 + 0 = -1", "max(1, 2) = 2"],
                ["4", "2", "max(1, 2-2) = 1", "1 + 2 = 3 ✓", "max(2, -1) = 2"],
              ].map(([d, p, h, s, r]) => (
                <tr key={d}>
                  <td><strong className="ds-strong">{d}</strong></td>
                  <td><code className="ds-code">{p}</code></td>
                  <td><code className="ds-code">{h}</code></td>
                  <td style={{ color: s.includes("✓") ? tokens.accent3 : "#c8d3e0", fontWeight: s.includes("✓") ? 700 : 400 }}><code className="ds-code">{s}</code></td>
                  <td><code className="ds-code">{r}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="ds-p" style={{ color: tokens.accent3, marginTop: 8 }}>
            Max profit = <code className="ds-code">max(sold, rest) = max(3, 2) = 3</code> (Buy@1 → Sell@2 → Cooldown@3 → Buy@0 → Sell@2) ✓
          </p>

          <div className="trick-box">
            <div className="trick-title">Interview Tip — i + 1 vs i + 2 is the Only Difference!</div>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              In the <code className="ds-code">dp[n + 2][2]</code> bottom-up template, <strong className="ds-strong">Stock II</strong> jumps to{" "}
              <code className="ds-code">dp[i + 1][1]</code> when selling, whereas <strong className="ds-strong">Stock with Cooldown</strong> jumps to{" "}
              <code className="ds-code">dp[i + 2][1]</code>! Allocating <code className="ds-code">n + 2</code> rows guarantees{" "}
              <code className="ds-code">dp[n]</code> and <code className="ds-code">dp[n + 1]</code> are safely initialized to <code className="ds-code">0</code>.
            </p>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="cm">// 1) Bottom-Up Tabulation for Stock with Cooldown (change i+2 to i+1 for Stock II)</span>
<span class="kw">public int</span> <span class="fn">maxProfitCooldown</span>(<span class="kw">int</span>[] prices) {
    <span class="kw">int</span> n = prices.length;
    <span class="kw">int</span>[][] dp = <span class="kw">new int</span>[n + <span class="num">2</span>][<span class="num">2</span>];

    <span class="kw">for</span> (<span class="kw">int</span> i = n - <span class="num">1</span>; i &gt;= <span class="num">0</span>; i--) {
        <span class="cm">// canBuy = 1: Buy today OR Skip</span>
        dp[i][<span class="num">1</span>] = Math.<span class="fn">max</span>(-prices[i] + dp[i + <span class="num">1</span>][<span class="num">0</span>], dp[i + <span class="num">1</span>][<span class="num">1</span>]);
        <span class="cm">// canBuy = 0: Sell today (+ cooldown i+2) OR Hold</span>
        dp[i][<span class="num">0</span>] = Math.<span class="fn">max</span>(+prices[i] + dp[i + <span class="num">2</span>][<span class="num">1</span>], dp[i + <span class="num">1</span>][<span class="num">0</span>]);
    }
    <span class="kw">return</span> dp[<span class="num">0</span>][<span class="num">1</span>];
}

<span class="cm">// 2) O(1) Space-Optimized State Machine (Cooldown)</span>
<span class="kw">public int</span> <span class="fn">maxProfitOptimal</span>(<span class="kw">int</span>[] prices) {
    <span class="kw">int</span> hold = Integer.MIN_VALUE, sold = <span class="num">0</span>, rest = <span class="num">0</span>;
    <span class="kw">for</span> (<span class="kw">int</span> p : prices) {
        <span class="kw">int</span> prevSold = sold;
        sold = hold + p;                  <span class="cm">// sell today</span>
        hold = Math.<span class="fn">max</span>(hold, rest - p);  <span class="cm">// keep holding or buy after rest</span>
        rest = Math.<span class="fn">max</span>(rest, prevSold);  <span class="cm">// stay resting or enter cooldown</span>
    }
    <span class="kw">return</span> Math.<span class="fn">max</span>(sold, rest);
}`}}/></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time Complexity</th><th>Space Complexity</th></tr>
            </thead>
            <tbody>
              <tr><td>Brute-Force Recursion</td><td><span className="tc tc-bad">O(2^n)</span></td><td><span className="tc tc-n">O(n)</span> stack</td></tr>
              <tr><td>Memoization / Tabulation</td><td><span className="tc tc-n">O(n)</span></td><td><span className="tc tc-n">O(n)</span></td></tr>
              <tr><td>State Machine (3 Vars)</td><td><span className="tc tc-n">O(n)</span></td><td><span className="tc tc-1">O(1)</span></td></tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
