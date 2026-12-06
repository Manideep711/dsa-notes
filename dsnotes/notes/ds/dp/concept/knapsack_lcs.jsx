import React from "react";
import { tokens } from "../../../../tokens";

export const dpKnapsackLcsTab = {
  id: "dpKnapsackLcs",
  label: "2D DP & LIS",
  colorVar: tokens.accent3,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "dpk1",
      labelText: "Section 01",
      labelColor: tokens.accent3,
      title: "0/1 Knapsack (Pick vs. No-Pick & Reverse-Loop Trick)",
      navLabel: "0/1 Knapsack",
      render: () => (
        <>
          <p className="ds-p">
            Given <code className="ds-code">n</code> items with weights{" "}
            <code className="ds-code">wt[i]</code> and values{" "}
            <code className="ds-code">val[i]</code>, maximize total value without
            exceeding capacity <code className="ds-code">W</code>. Each item can be
            picked <strong className="ds-strong">at most once</strong> (0 or 1).
          </p>

          <div className="formula">
            <div className="formula-label">0/1 Knapsack Recurrence</div>
            dp[i][w] = max(noPick: dp[i-1][w], pick: val[i] + dp[i-1][w - wt[i]])
          </div>

          <div className="callout info">
            <div className="callout-label">Try It Live</div>
            Open <strong>Algorithm Lab → 0/1 Knapsack</strong> in the topbar to
            watch the 2D DP table fill cell-by-cell with live Skip vs. Take
            comparisons!
          </div>

          <div className="trick-box">
            <div className="trick-title">
              ShashCode Space Trick — 2-Row (prev/cur) vs. 1D Reverse Loop
            </div>
            <p className="ds-p" style={{ marginBottom: 6 }}>
              Row <code className="ds-code">i</code> only ever reads from row{" "}
              <code className="ds-code">i - 1</code>. You can compress{" "}
              <code className="ds-code">dp[n][W+1]</code> to a single{" "}
              <code className="ds-code">dp[W+1]</code> array by iterating capacity{" "}
              <code className="ds-code">w</code>{" "}
              <strong className="ds-strong">backwards from W down to wt[i]</strong>:
            </p>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Reverse loop (W → wt[i]):</strong>{" "}
                <code className="ds-code">dp[w - wt[i]]</code> still holds{" "}
                <em>previous row&apos;s</em> value → each item used at most once (0/1).
              </li>
              <li>
                <strong className="ds-strong">Forward loop (wt[i] → W):</strong>{" "}
                <code className="ds-code">dp[w - wt[i]]</code> is already updated
                in the current row → item can be reused (Unbounded Knapsack!).
              </li>
            </ul>
          </div>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Item (wt, val) \ Cap</th>
                <th>w = 0</th>
                <th>w = 1</th>
                <th>w = 2</th>
                <th>w = 3</th>
                <th>w = 4</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">i=0 (wt=1, val=15)</strong></td>
                <td>0</td><td>15</td><td>15</td><td>15</td><td>15</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">i=1 (wt=3, val=20)</strong></td>
                <td>0</td><td>15</td><td>15</td><td>20</td>
                <td style={{ color: tokens.accent2 }}>35 (15+20)</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">i=2 (wt=4, val=30)</strong></td>
                <td>0</td><td>15</td><td>15</td><td>20</td>
                <td style={{ color: tokens.accent3, fontWeight: 700 }}>35 (noPick)</td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="cm">// 0/1 Knapsack — 1D Space-Optimized: O(n * W) time, O(W) space</span>{"\n"}
              <span className="kw">static int</span> <span className="fn">knapSack</span>(<span className="kw">int</span> W, <span className="kw">int</span>[] wt, <span className="kw">int</span>[] val) {"{\n"}
              {"  "}<span className="kw">int</span>[] dp = <span className="kw">new int</span>[W + <span className="num">1</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; wt.length; i++) {"{\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> w = W; w &gt;= wt[i]; w--) {"{\n"}
              {"      "}<span className="kw">int</span> pick = val[i] + dp[w - wt[i]];{"\n"}
              {"      "}<span className="kw">int</span> noPick = dp[w];{"\n"}
              {"      "}dp[w] = <span className="type">Math</span>.<span className="fn">max</span>(pick, noPick);{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> dp[W];{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "dpk2",
      labelText: "Section 02",
      labelColor: tokens.accent3,
      title: "Longest Common Subsequence (LCS) & LPS",
      navLabel: "LCS & LPS",
      render: () => (
        <>
          <p className="ds-p">
            Given two strings <code className="ds-code">text1</code> (length{" "}
            <code className="ds-code">n</code>) and <code className="ds-code">text2</code>{" "}
            (length <code className="ds-code">m</code>), LCS finds the longest
            subsequence present in both (characters keep relative order, need not
            be contiguous). Using ShashCode&apos;s{" "}
            <strong className="ds-strong">+1 shifted grid</strong>{" "}
            <code className="ds-code">dp[n+1][m+1]</code> avoids{" "}
            <code className="ds-code">i &lt; 0</code> base-case checks:
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">MATCH: text1[i-1] == text2[j-1]</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Both characters contribute <code className="ds-code">+1</code> and
                we shrink both prefixes:{" "}
                <code className="ds-code">dp[i][j] = 1 + dp[i-1][j-1]</code>
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>MISMATCH: text1[i-1] != text2[j-1]</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Drop one char from either string and take the better:{" "}
                <code className="ds-code">dp[i][j] = max(dp[i-1][j], dp[i][j-1])</code>
              </p>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 420 215">
              {/* Column headers: "" a c e */}
              {["∅", "a", "c", "e"].map((ch, j) => (
                <text key={j} x={115 + j * 56} y="24" textAnchor="middle" fill={tokens.accent3} fontSize="12" fontFamily="JetBrains Mono">
                  {ch}
                </text>
              ))}
              {/* Row headers & grid */}
              {[
                { ch: "∅", vals: [0, 0, 0, 0] },
                { ch: "a", vals: [0, 1, 1, 1], matchCol: 1 },
                { ch: "b", vals: [0, 1, 1, 1] },
                { ch: "c", vals: [0, 1, 2, 2], matchCol: 2 },
                { ch: "d", vals: [0, 1, 2, 2] },
                { ch: "e", vals: [0, 1, 2, 3], matchCol: 3 },
              ].map((row, i) => {
                const y = 36 + i * 28;
                return (
                  <g key={i}>
                    <text x="65" y={y + 18} textAnchor="middle" fill={tokens.accent4} fontSize="12" fontFamily="JetBrains Mono">
                      {row.ch}
                    </text>
                    {row.vals.map((v, j) => {
                      const x = 90 + j * 56;
                      const isMatch = row.matchCol === j;
                      return (
                        <g key={j}>
                          <rect
                            x={x}
                            y={y}
                            width="50"
                            height="24"
                            rx="4"
                            fill={isMatch ? "rgba(16,185,129,0.16)" : "#1a1f2e"}
                            stroke={isMatch ? tokens.accent3 : "#252b3d"}
                            strokeWidth={isMatch ? "1.6" : "1"}
                          />
                          <text
                            x={x + 25}
                            y={y + 16}
                            textAnchor="middle"
                            fill={isMatch ? tokens.accent3 : "#cbd5e1"}
                            fontSize="11"
                            fontFamily="JetBrains Mono"
                          >
                            {v}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })}
              <text x="355" y="105" textAnchor="middle" fill={tokens.accent} fontSize="10" fontFamily="JetBrains Mono">LCS = &quot;ace&quot;</text>
              <text x="355" y="122" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">len = dp[5][3] = 3</text>
            </svg>
            <figcaption>
              LCS DP table for <code className="ds-code">text1 = &quot;abcde&quot;</code> and{" "}
              <code className="ds-code">text2 = &quot;ace&quot;</code>. Highlighted cells are
              diagonal <code className="ds-code">1 + dp[i-1][j-1]</code> matches.
            </figcaption>
          </div>

          <div className="callout proof">
            <div className="callout-label">One-Liner Corollary — Longest Palindromic Subsequence (LPS)</div>
            To find the Longest Palindromic Subsequence of <code className="ds-code">s</code>,
            simply return <code className="ds-code">LCS(s, reverse(s))</code>! Any
            subsequence common to <code className="ds-code">s</code> and its reverse
            reads the same forwards and backwards.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// LeetCode 1143: LCS Space-Optimized — O(n * m) time, O(m) space</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">longestCommonSubsequence</span>(<span className="type">String</span> text1, <span className="type">String</span> text2) {"{\n"}
              {"  "}<span className="kw">int</span> n = text1.<span className="fn">length</span>(), m = text2.<span className="fn">length</span>();{"\n"}
              {"  "}<span className="kw">int</span>[] prev = <span className="kw">new int</span>[m + <span className="num">1</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">1</span>; i &lt;= n; i++) {"{\n"}
              {"    "}<span className="kw">int</span>[] cur = <span className="kw">new int</span>[m + <span className="num">1</span>];{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> j = <span className="num">1</span>; j &lt;= m; j++) {"{\n"}
              {"      "}<span className="kw">if</span> (text1.<span className="fn">charAt</span>(i - <span className="num">1</span>) == text2.<span className="fn">charAt</span>(j - <span className="num">1</span>)){"\n"}
              {"        "}cur[j] = <span className="num">1</span> + prev[j - <span className="num">1</span>];{"\n"}
              {"      "}<span className="kw">else</span>{"\n"}
              {"        "}cur[j] = <span className="type">Math</span>.<span className="fn">max</span>(prev[j], cur[j - <span className="num">1</span>]);{"\n"}
              {"    }\n"}
              {"    "}prev = cur;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> prev[m];{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "dpk3",
      labelText: "Section 03",
      labelColor: tokens.accent3,
      title: "Shortest Common Supersequence (SCS — LCS Backtracking)",
      navLabel: "SCS (LC 1092)",
      render: () => (
        <>
          <p className="ds-p">
            Given <code className="ds-code">str1</code> and{" "}
            <code className="ds-code">str2</code>, find the shortest string that
            contains both as subsequences. The{" "}
            <strong className="ds-strong">LCS characters form the shared backbone</strong>{" "}
            and only need to appear once instead of twice:
          </p>

          <div className="formula">
            <div className="formula-label">SCS Length Formula</div>
            length(SCS) = n + m - LCS(str1, str2)
          </div>

          <ol className="ds-steps">
            <li>
              <div>
                Build the full 2D LCS table <code className="ds-code">dp[n+1][m+1]</code>{" "}
                (we need the full table to backtrack, not space-optimized!).
              </div>
            </li>
            <li>
              <div>
                Start at bottom-right <code className="ds-code">(i = n, j = m)</code>{" "}
                while <code className="ds-code">i &gt; 0 &amp;&amp; j &gt; 0</code>:
              </div>
            </li>
            <li>
              <div>
                If <code className="ds-code">str1[i-1] == str2[j-1]</code> (part of LCS):
                append it <strong className="ds-strong">once</strong> and move diagonally{" "}
                <code className="ds-code">i--, j--</code>.
              </div>
            </li>
            <li>
              <div>
                Else if <code className="ds-code">dp[i-1][j] &gt; dp[i][j-1]</code>: append{" "}
                <code className="ds-code">str1[i-1]</code> and move <strong className="ds-strong">UP</strong>{" "}
                (<code className="ds-code">i--</code>); otherwise append{" "}
                <code className="ds-code">str2[j-1]</code> and move <strong className="ds-strong">LEFT</strong>{" "}
                (<code className="ds-code">j--</code>).
              </div>
            </li>
          </ol>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 460 190">
              {/* Grid for str1="abac" (rows), str2="cab" (cols) */}
              {["∅", "c", "a", "b"].map((ch, j) => (
                <text key={j} x={115 + j * 56} y="22" textAnchor="middle" fill={tokens.accent3} fontSize="12" fontFamily="JetBrains Mono">
                  {ch}
                </text>
              ))}
              {[
                { ch: "∅", vals: [0, 0, 0, 0], path: [0] },
                { ch: "a", vals: [0, 0, 1, 1], path: [] },
                { ch: "b", vals: [0, 0, 1, 2], path: [] },
                { ch: "a", vals: [0, 0, 1, 2], path: [3] },
                { ch: "c", vals: [0, 1, 1, 2], path: [3] },
              ].map((row, i) => {
                const y = 32 + i * 28;
                return (
                  <g key={i}>
                    <text x="65" y={y + 18} textAnchor="middle" fill={tokens.accent4} fontSize="12" fontFamily="JetBrains Mono">
                      {row.ch}
                    </text>
                    {row.vals.map((v, j) => {
                      const x = 90 + j * 56;
                      const onPath =
                        (i === 4 && j === 3) ||
                        (i === 3 && j === 3) ||
                        (i === 2 && j === 3) ||
                        (i === 1 && j === 2) ||
                        (i === 1 && j === 1) ||
                        (i === 0 && j === 0);
                      return (
                        <g key={j}>
                          <rect
                            x={x}
                            y={y}
                            width="50"
                            height="24"
                            rx="4"
                            fill={onPath ? "rgba(245,158,11,0.16)" : "#1a1f2e"}
                            stroke={onPath ? tokens.accent : "#252b3d"}
                            strokeWidth={onPath ? "1.6" : "1"}
                          />
                          <text
                            x={x + 25}
                            y={y + 16}
                            textAnchor="middle"
                            fill={onPath ? tokens.accent : "#cbd5e1"}
                            fontSize="11"
                            fontFamily="JetBrains Mono"
                          >
                            {v}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })}
              <text x="370" y="75" textAnchor="middle" fill={tokens.accent} fontSize="10" fontFamily="JetBrains Mono">Backtrack (4,3)→(0,0):</text>
              <text x="370" y="94" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono">c → a → b → a → c</text>
              <text x="370" y="114" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono">reverse = &quot;cabac&quot;</text>
            </svg>
            <figcaption>
              Backtracking on <code className="ds-code">str1 = &quot;abac&quot;</code>,{" "}
              <code className="ds-code">str2 = &quot;cab&quot;</code> (LCS ={" "}
              <code className="ds-code">&quot;ab&quot;</code>, len = 2 → SCS len = 4 + 3 - 2 = 5).
            </figcaption>
          </div>

          <div className="callout warn">
            <div className="callout-label">Two Must-Check Edge Cases</div>
            1. <strong className="ds-strong">Flush leftovers:</strong> When{" "}
            <code className="ds-code">i == 0</code> or <code className="ds-code">j == 0</code>,
            the main loop stops, so you MUST run{" "}
            <code className="ds-code">while (i &gt; 0)</code> and{" "}
            <code className="ds-code">while (j &gt; 0)</code> to append any remaining
            prefix characters.
            <br />
            2. <strong className="ds-strong">Reverse at the end:</strong> Because you
            walked backwards from <code className="ds-code">(n, m)</code> to{" "}
            <code className="ds-code">(0, 0)</code>, always return{" "}
            <code className="ds-code">sb.reverse().toString()</code>.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// LeetCode 1092: Shortest Common Supersequence — O(n * m) time &amp; space</span>{"\n"}
              <span className="kw">public</span> <span className="type">String</span> <span className="fn">shortestCommonSupersequence</span>(<span className="type">String</span> str1, <span className="type">String</span> str2) {"{\n"}
              {"  "}<span className="kw">int</span>[][] dp = <span className="fn">lcsTable</span>(str1, str2);{"\n"}
              {"  "}<span className="kw">int</span> i = str1.<span className="fn">length</span>(), j = str2.<span className="fn">length</span>();{"\n"}
              {"  "}<span className="type">StringBuilder</span> sb = <span className="kw">new</span> <span className="type">StringBuilder</span>();{"\n"}
              {"  "}<span className="kw">while</span> (i &gt; <span className="num">0</span> &amp;&amp; j &gt; <span className="num">0</span>) {"{\n"}
              {"    "}<span className="kw">if</span> (str1.<span className="fn">charAt</span>(i - <span className="num">1</span>) == str2.<span className="fn">charAt</span>(j - <span className="num">1</span>)) {"{\n"}
              {"      "}sb.<span className="fn">append</span>(str1.<span className="fn">charAt</span>(i - <span className="num">1</span>));{"\n"}
              {"      "}i--; j--;{"\n"}
              {"    }"} <span className="kw">else if</span> (dp[i - <span className="num">1</span>][j] &gt; dp[i][j - <span className="num">1</span>]) {"{\n"}
              {"      "}sb.<span className="fn">append</span>(str1.<span className="fn">charAt</span>(i - <span className="num">1</span>));{"\n"}
              {"      "}i--;{"\n"}
              {"    }"} <span className="kw">else</span> {"{\n"}
              {"      "}sb.<span className="fn">append</span>(str2.<span className="fn">charAt</span>(j - <span className="num">1</span>));{"\n"}
              {"      "}j--;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">while</span> (i &gt; <span className="num">0</span>) sb.<span className="fn">append</span>(str1.<span className="fn">charAt</span>(--i));{"\n"}
              {"  "}<span className="kw">while</span> (j &gt; <span className="num">0</span>) sb.<span className="fn">append</span>(str2.<span className="fn">charAt</span>(--j));{"\n"}
              {"  "}<span className="kw">return</span> sb.<span className="fn">reverse</span>().<span className="fn">toString</span>();{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "dpk4",
      labelText: "Section 04",
      labelColor: tokens.accent3,
      title: "Longest Increasing Subsequence (LIS) — O(n²) vs. O(n log n)",
      navLabel: "LIS & Pair Chain",
      render: () => (
        <>
          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">TABULATION DP — O(n²)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Initialize <code className="ds-code">lis[i] = 1</code> (every element
                is an LIS of length 1). For each <code className="ds-code">i</code>,
                scan all <code className="ds-code">p &lt; i</code>: if{" "}
                <code className="ds-code">nums[p] &lt; nums[i]</code>, update{" "}
                <code className="ds-code">lis[i] = max(lis[i], 1 + lis[p])</code>.
                Directly generalizes to <em>Maximum Length of Pair Chain</em>!
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>BINARY SEARCH (TAILS) — O(n log n)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Maintain <code className="ds-code">tails[]</code> where{" "}
                <code className="ds-code">tails[k]</code> is the smallest tail of an
                increasing subsequence of length <code className="ds-code">k + 1</code>.
                Binary search the lower-bound index for each{" "}
                <code className="ds-code">num</code> (note: <code className="ds-code">tails</code>{" "}
                gives exact length, not the subsequence itself).
              </p>
            </div>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// LeetCode 300: LIS (ShashCode Tabulation) — O(n²) time, O(n) space</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">lengthOfLIS</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> n = nums.length, maxLen = <span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">int</span>[] lis = <span className="kw">new int</span>[n];{"\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">fill</span>(lis, <span className="num">1</span>);{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">1</span>; i &lt; n; i++) {"{\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> p = <span className="num">0</span>; p &lt; i; p++) {"{\n"}
              {"      "}<span className="kw">if</span> (nums[p] &lt; nums[i]) {"{\n"}
              {"        "}lis[i] = <span className="type">Math</span>.<span className="fn">max</span>(lis[i], <span className="num">1</span> + lis[p]);{"\n"}
              {"      }\n"}
              {"    }\n"}
              {"    "}maxLen = <span className="type">Math</span>.<span className="fn">max</span>(maxLen, lis[i]);{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> maxLen;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
