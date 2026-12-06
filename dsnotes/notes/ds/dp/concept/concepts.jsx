import React from "react";
import { tokens } from "../../../../tokens";

export const dpConceptsTab = {
  id: "dpConcepts",
  label: "DP Foundations",
  colorVar: tokens.accent4,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "dp1",
      labelText: "Section 01",
      labelColor: tokens.accent4,
      title: "What is Dynamic Programming? (Maze Analogy & 2 Pillars)",
      navLabel: "What is DP?",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Dynamic Programming (DP)</strong> is
            &ldquo;smart recursion&rdquo; — it collapses exponential{" "}
            <code className="ds-code">O(2ⁿ)</code> recursive trees into
            polynomial time by remembering answers to subproblems you have already
            solved.
          </p>

          <div className="callout info">
            <div className="callout-label">ShashCode Intuition — The Maze &amp; Map Analogy</div>
            Plain recursion is like walking a giant maze without a map: every time
            you reach a junction you&apos;ve visited before, you re-explore the
            exact same corridors from scratch. DP is{" "}
            <strong className="ds-strong">carrying a notebook (cache)</strong> —
            the first time you solve a junction <code className="ds-code">state</code>,
            you write down the answer; next time you arrive there, you read it in{" "}
            <code className="ds-code">O(1)</code>.
          </div>

          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Overlapping Subproblems:</strong>{" "}
              The same subproblem is solved repeatedly (e.g.,{" "}
              <code className="ds-code">fib(3)</code> and{" "}
              <code className="ds-code">fib(2)</code> appear multiple times inside{" "}
              <code className="ds-code">fib(5)</code>).
            </li>
            <li>
              <strong className="ds-strong">Optimal Substructure:</strong> The
              optimal answer to a problem can be constructed directly from the
              optimal answers to its smaller subproblems.
            </li>
          </ul>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 520 215">
              {/* Edges */}
              <line x1="260" y1="28" x2="155" y2="80" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="260" y1="28" x2="365" y2="80" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="155" y1="80" x2="95" y2="132" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="155" y1="80" x2="215" y2="132" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="365" y1="80" x2="320" y2="132" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="365" y1="80" x2="410" y2="132" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="95" y1="132" x2="60" y2="182" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="95" y1="132" x2="130" y2="182" stroke="#252b3d" strokeWidth="1.5" />

              {/* Root */}
              <rect x="230" y="12" width="60" height="28" rx="6" fill="#1a1f2e" stroke={tokens.accent4} strokeWidth="1.5" />
              <text x="260" y="30" textAnchor="middle" fill={tokens.accent4} fontSize="11" fontFamily="JetBrains Mono">fib(5)</text>

              {/* Level 1 */}
              <rect x="125" y="66" width="60" height="28" rx="6" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.5" />
              <text x="155" y="84" textAnchor="middle" fill={tokens.accent2} fontSize="11" fontFamily="JetBrains Mono">fib(4)</text>

              <rect x="335" y="66" width="60" height="28" rx="6" fill="#1a1f2e" stroke={tokens.accent} strokeWidth="1.5" />
              <text x="365" y="84" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono">fib(3)</text>

              {/* Level 2 */}
              <rect x="65" y="118" width="60" height="28" rx="6" fill="#1a1f2e" stroke={tokens.accent} strokeWidth="1.5" />
              <text x="95" y="136" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono">fib(3)</text>

              <rect x="185" y="118" width="60" height="28" rx="6" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="215" y="136" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono">fib(2)</text>

              <rect x="290" y="118" width="60" height="28" rx="6" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.5" strokeDasharray="4 2" />
              <text x="320" y="136" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono">fib(2)*</text>

              <rect x="380" y="118" width="60" height="28" rx="6" fill="#1a1f2e" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 2" />
              <text x="410" y="136" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">fib(1)*</text>

              {/* Level 3 */}
              <rect x="32" y="170" width="56" height="26" rx="6" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="60" y="187" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono">fib(2)</text>

              <rect x="104" y="170" width="56" height="26" rx="6" fill="#1a1f2e" stroke="#64748b" strokeWidth="1.2" />
              <text x="132" y="187" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">fib(1)</text>

              {/* Cache hit annotation */}
              <text x="365" y="176" textAnchor="middle" fill={tokens.accent} fontSize="10" fontFamily="JetBrains Mono">
                fib(3) &amp; fib(2) are cached!
              </text>
              <text x="365" y="191" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono">
                * = O(1) lookup, entire subtree pruned
              </text>
            </svg>
            <figcaption>
              Overlapping subproblems in fib(5): dashed nodes are returned directly from{" "}
              <code className="ds-code">dp[]</code> without re-expanding their subtrees.
            </figcaption>
          </div>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Direction</th>
                <th>Time</th>
                <th>Space</th>
                <th>Pros / Cons</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Recursion</strong></td>
                <td>Top-Down (Brute)</td>
                <td><span className="tc tc-bad">O(2ⁿ)</span></td>
                <td><span className="tc tc-n">O(n) Stack</span></td>
                <td>Easy to write via choices; TLE on n &gt; 40</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Memoization</strong></td>
                <td>Top-Down (Recursion + Cache)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-n">O(n) + Stack</span></td>
                <td>Computes only reachable states; risk of stack overflow on deep n</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Tabulation</strong></td>
                <td>Bottom-Up (Iterative Table)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>No recursion overhead; mechanical conversion from memo</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Space-Optimized</strong></td>
                <td>Bottom-Up (Rolling Vars)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1) / O(W)</span></td>
                <td>Optimal asymptotic space; keep only needed previous states</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "dp2",
      labelText: "Section 02",
      labelColor: tokens.accent4,
      title: "ShashCode's 4-Step DP Recipe (Recursion → Space Optimized)",
      navLabel: "4-Step DP Recipe",
      render: () => (
        <>
          <p className="ds-p">
            Never jump straight to a 2D table in an interview. Follow this exact
            4-step progression — every step mechanically transforms into the next:
          </p>

          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Step 1 — Pure Recursion:</strong>{" "}
                Express the problem in terms of changing parameters (e.g.,{" "}
                <code className="ds-code">index</code>,{" "}
                <code className="ds-code">capacity</code>) and write the base case.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Step 2 — Top-Down (Memoization):</strong>{" "}
                Create <code className="ds-code">dp[]</code> sized to the max state,
                fill with <code className="ds-code">-1</code>, check{" "}
                <code className="ds-code">if (dp[state] != -1) return dp[state];</code>,
                and store before returning.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Step 3 — Bottom-Up (Tabulation):</strong>{" "}
                Initialize base cases in <code className="ds-code">dp[]</code>, loop
                from base+1 up to <code className="ds-code">n</code>, and literally
                replace every <code className="ds-code">recur(...)</code> call with a{" "}
                <code className="ds-code">dp[...]</code> lookup.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Step 4 — Space Optimization:</strong>{" "}
                If <code className="ds-code">dp[state]</code> only depends on{" "}
                <code className="ds-code">state - 1</code> and{" "}
                <code className="ds-code">state - 2</code> (or{" "}
                <code className="ds-code">prev[]</code> row), replace the table with
                rolling variables.
              </div>
            </li>
          </ol>

          <div className="trick-box">
            <div className="trick-title">
              ShashCode Trick — The Index-Shifting Rule (Handling index == -1)
            </div>
            <p className="ds-p" style={{ marginBottom: 6 }}>
              In recursion, base cases often hit <code className="ds-code">index == -1</code>{" "}
              or <code className="ds-code">i &lt; 0</code> (e.g., House Robber, LCS).
              Since Java arrays cannot have negative indices (<code className="ds-code">dp[-1]</code>{" "}
              throws <code className="ds-code">ArrayIndexOutOfBoundsException</code>),{" "}
              <strong className="ds-strong">shift every index by +1</strong>:
            </p>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>Allocate <code className="ds-code">new int[n + 1]</code> instead of <code className="ds-code">new int[n]</code>.</li>
              <li>State <code className="ds-code">0</code> now represents the empty prefix (<code className="ds-code">dp[0] = 0</code>).</li>
              <li>Whenever you read the input array, use <code className="ds-code">nums[state - 1]</code>!</li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Fibonacci: Top-Down → Bottom-Up → Space-Optimized (O(N) time, O(1) space)</span>{"\n"}
              <span className="kw">int</span> <span className="fn">fibTabulation</span>(<span className="kw">int</span> n) {"{\n"}
              {"  "}<span className="kw">if</span> (n &lt;= <span className="num">1</span>) <span className="kw">return</span> n;{"\n"}
              {"  "}<span className="kw">int</span>[] dp = <span className="kw">new int</span>[n + <span className="num">1</span>];{"\n"}
              {"  "}dp[<span className="num">0</span>] = <span className="num">0</span>; dp[<span className="num">1</span>] = <span className="num">1</span>; <span className="cm">// base cases</span>{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> state = <span className="num">2</span>; state &lt;= n; state++) {"{\n"}
              {"    "}dp[state] = dp[state - <span className="num">1</span>] + dp[state - <span className="num">2</span>];{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> dp[n];{"\n"}
              {"}\n\n"}
              <span className="kw">int</span> <span className="fn">fibSpaceOpt</span>(<span className="kw">int</span> n) {"{\n"}
              {"  "}<span className="kw">if</span> (n &lt;= <span className="num">1</span>) <span className="kw">return</span> n;{"\n"}
              {"  "}<span className="kw">int</span> prev2 = <span className="num">0</span>, prev1 = <span className="num">1</span>, ans = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> state = <span className="num">2</span>; state &lt;= n; state++) {"{\n"}
              {"    "}ans = prev1 + prev2;{"\n"}
              {"    "}prev2 = prev1;{"\n"}
              {"    "}prev1 = ans;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> ans;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "dp3",
      labelText: "Section 03",
      labelColor: tokens.accent4,
      title: "1D DP Pattern — Pick & No-Pick (House Robber I & II)",
      navLabel: "House Robber I & II",
      render: () => (
        <>
          <p className="ds-p">
            The master key for subset/subsequence DP is{" "}
            <strong className="ds-strong">Pick &amp; No-Pick</strong>: at each
            element <code className="ds-code">state</code>, you have two choices:
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">HOUSE ROBBER I (LINEAR)</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                Pick house <code className="ds-code">state-1</code> (skip adjacent)
                vs. No-Pick:
              </p>
              <div className="formula" style={{ margin: 0, fontSize: 12 }}>
                dp[s] = max(nums[s-1] + dp[s-2], dp[s-1])
              </div>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>HOUSE ROBBER II (CIRCULAR)</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                First &amp; last houses are neighbors, so run House Robber I twice:
              </p>
              <div className="formula" style={{ margin: 0, fontSize: 12 }}>
                ans = max(rob(0..n-2), rob(1..n-1))
              </div>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 500 130">
              <text x="14" y="24" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">nums:</text>
              <text x="14" y="64" fill={tokens.accent4} fontSize="10" fontFamily="JetBrains Mono">dp[]:</text>
              {[
                { idx: 0, num: "—", dp: "0", hi: false },
                { idx: 1, num: "2", dp: "2", hi: false },
                { idx: 2, num: "7", dp: "7", hi: false },
                { idx: 3, num: "9", dp: "11", hi: true },
                { idx: 4, num: "3", dp: "11", hi: false },
                { idx: 5, num: "1", dp: "12", hi: true },
              ].map((cell, k) => {
                const x = 68 + k * 68;
                return (
                  <g key={k}>
                    <text x={x + 26} y="24" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="JetBrains Mono">
                      {cell.num}
                    </text>
                    <rect
                      x={x}
                      y="40"
                      width="52"
                      height="34"
                      rx="6"
                      fill="#1a1f2e"
                      stroke={cell.hi ? tokens.accent3 : "#252b3d"}
                      strokeWidth={cell.hi ? "1.8" : "1.2"}
                    />
                    <text
                      x={x + 26}
                      y="62"
                      textAnchor="middle"
                      fill={cell.hi ? tokens.accent3 : tokens.text}
                      fontSize="12"
                      fontFamily="JetBrains Mono"
                    >
                      {cell.dp}
                    </text>
                    <text x={x + 26} y="92" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono">
                      s={cell.idx}
                    </text>
                  </g>
                );
              })}
              <text x="250" y="116" textAnchor="middle" fill={tokens.accent} fontSize="10" fontFamily="JetBrains Mono">
                s=3: max(9 + dp[1]=11, dp[2]=7) = 11 · s=5: max(1 + dp[3]=11, dp[4]=11) = 12
              </text>
            </svg>
            <figcaption>
              Shifted 1-based DP dry run for <code className="ds-code">nums = [2, 7, 9, 3, 1]</code>:
              optimal loot is <code className="ds-code">2 + 9 + 1 = 12</code>.
            </figcaption>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge Case — Single Element Guard</div>
            In the space-optimized version, if <code className="ds-code">nums.length == 1</code>,
            the loop <code className="ds-code">for (state = 2; state &lt;= n; state++)</code> never
            runs and <code className="ds-code">ans</code> would stay <code className="ds-code">0</code>.
            Always add <code className="ds-code">if (n == 1) return nums[0];</code> at the top!
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// LeetCode 198: House Robber — O(n) time, O(1) space</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">rob</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> n = nums.length;{"\n"}
              {"  "}<span className="kw">if</span> (n == <span className="num">1</span>) <span className="kw">return</span> nums[<span className="num">0</span>];{"\n"}
              {"  "}<span className="kw">int</span> prev2 = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">int</span> prev1 = nums[<span className="num">0</span>];{"\n"}
              {"  "}<span className="kw">int</span> ans = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> state = <span className="num">2</span>; state &lt;= n; state++) {"{\n"}
              {"    "}<span className="kw">int</span> pick = nums[state - <span className="num">1</span>] + prev2;{"\n"}
              {"    "}<span className="kw">int</span> noPick = <span className="num">0</span> + prev1;{"\n"}
              {"    "}ans = <span className="type">Math</span>.<span className="fn">max</span>(pick, noPick);{"\n"}
              {"    "}prev2 = prev1;{"\n"}
              {"    "}prev1 = ans;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> ans;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "dp4",
      labelText: "Section 04",
      labelColor: tokens.accent4,
      title: "Unbounded DP — Coin Change (1e9 Sentinel Trick)",
      navLabel: "Coin Change",
      render: () => (
        <>
          <p className="ds-p">
            Unlike 0/1 problems where picking an item moves you to{" "}
            <code className="ds-code">index - 1</code>, in{" "}
            <strong className="ds-strong">Unbounded DP (Coin Change)</strong> you
            have an infinite supply of each coin — so{" "}
            <strong className="ds-strong">Pick stays on the same index</strong>{" "}
            (<code className="ds-code">cur[a - coins[i]]</code>) while No-Pick
            moves to <code className="ds-code">prev[a]</code>.
          </p>

          <div className="trick-box">
            <div className="trick-title">
              Why (int)(1e9) Instead of Integer.MAX_VALUE?
            </div>
            Using <code className="ds-code">Integer.MAX_VALUE</code> as &ldquo;impossible&rdquo;
            is a classic trap: computing <code className="ds-code">1 + Integer.MAX_VALUE</code>{" "}
            overflows to <code className="ds-code">-2147483648</code>, which{" "}
            <code className="ds-code">Math.min</code> will wrongly pick as the smallest
            answer! Using <code className="ds-code">(int)(1e9)</code> leaves plenty
            of headroom for <code className="ds-code">+ 1</code> without overflow.
          </div>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Coin \ Amount</th>
                <th>0</th>
                <th>1</th>
                <th>2</th>
                <th>3</th>
                <th>4</th>
                <th>5</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">i=0 (coin 1)</strong></td>
                <td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">i=1 (coin 2)</strong></td>
                <td>0</td><td>1</td><td>1</td><td>2</td><td>2</td><td>3</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">i=2 (coin 5)</strong></td>
                <td>0</td><td>1</td><td>1</td><td>2</td><td>2</td>
                <td style={{ color: tokens.accent3, fontWeight: 700 }}>1</td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="cm">// LeetCode 322: Coin Change — O(n * amount) time, O(amount) space</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">coinChange</span>(<span className="kw">int</span>[] coins, <span className="kw">int</span> amount) {"{\n"}
              {"  "}<span className="kw">int</span> n = coins.length;{"\n"}
              {"  "}<span className="kw">int</span>[] prev = <span className="kw">new int</span>[amount + <span className="num">1</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> a = <span className="num">0</span>; a &lt;= amount; a++) {"{\n"}
              {"    "}prev[a] = (a % coins[<span className="num">0</span>] == <span className="num">0</span>) ? a / coins[<span className="num">0</span>] : (<span className="kw">int</span>)(<span className="num">1e9</span>);{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">1</span>; i &lt; n; i++) {"{\n"}
              {"    "}<span className="kw">int</span>[] cur = <span className="kw">new int</span>[amount + <span className="num">1</span>];{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> a = <span className="num">0</span>; a &lt;= amount; a++) {"{\n"}
              {"      "}<span className="kw">int</span> pick = (<span className="kw">int</span>)(<span className="num">1e9</span>);{"\n"}
              {"      "}<span className="kw">if</span> (a &gt;= coins[i]) pick = <span className="num">1</span> + cur[a - coins[i]]; <span className="cm">// stay on i!</span>{"\n"}
              {"      "}<span className="kw">int</span> noPick = prev[a];{"\n"}
              {"      "}cur[a] = <span className="type">Math</span>.<span className="fn">min</span>(pick, noPick);{"\n"}
              {"    }\n"}
              {"    "}prev = cur;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> prev[amount] &gt;= (<span className="kw">int</span>)(<span className="num">1e9</span>) ? -<span className="num">1</span> : prev[amount];{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
