import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const DP_1D_GROUPS = [
  {
    pattern: "1D Dynamic Programming",
    summary:
      "Solve overlapping subproblems in three stages: Top-Down (Recursion + Memoization), Bottom-Up (Tabulation), and Space Optimization (O(1) rolling variables).",
    problems: [
      {
        id: "pat-dp-5",
        title: "House Robber (LC 198)",
        url: "https://leetcode.com/problems/house-robber/",
        complexity: "O(N) time · O(1) space",
        hint: "At house i, either rob it (nums[i] + dp[i + 2]) or skip it (dp[i + 1]). Only the last two states are needed for O(1) space.",
        approach:
          "Reduce the 1D DP recurrence dp[i] = max(nums[i] + next2, next1) into two rolling variables next1 and next2 (space-optimized bottom-up).",
        code: `class Solution {
    public int rob(int[] nums) {
        int n = nums.length;
        if (n == 1) return nums[0];

        int next2 = nums[n - 1];
        int next1 = Math.max(nums[n - 1], nums[n - 2]);

        for (int i = n - 3; i >= 0; i--) {
            int curr = Math.max(nums[i] + next2, next1);
            next2 = next1;
            next1 = curr;
        }
        return next1;
    }
}`,
      },
      {
        id: "pat-dp-6",
        title: "Climbing Stairs (LC 70)",
        url: "https://leetcode.com/problems/climbing-stairs/",
        complexity: "O(N) time · O(1) space",
        hint: "Ways to reach step i equals ways(i - 1) + ways(i - 2) — identical to Fibonacci with prev2 = 1, prev1 = 1.",
        approach:
          "To land on step i, you either took 1 step from i - 1 or 2 steps from i - 2. Iterate from 2..n updating two rolling variables.",
        code: `class Solution {
    public int climbStairs(int n) {
        if (n <= 1) return 1;
        int prev2 = 1, prev1 = 1;
        for (int i = 2; i <= n; i++) {
            int curr = prev1 + prev2;
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}`,
      },
      {
        id: "pat-dp-7",
        title: "House Robber II (LC 213)",
        url: "https://leetcode.com/problems/house-robber-ii/",
        complexity: "O(N) time · O(1) space",
        hint: "Because houses are in a circle, house 0 and house n - 1 cannot both be robbed. Run linear House Robber on [0..n-2] and [1..n-1] and take the max.",
        approach:
          "Break the circular dependency by excluding either the last house or the first house, then apply the O(1)-space linear House Robber helper to both ranges.",
        code: `class Solution {
    public int rob(int[] nums) {
        int n = nums.length;
        if (n == 1) return nums[0];
        return Math.max(robRange(nums, 0, n - 2), robRange(nums, 1, n - 1));
    }

    private int robRange(int[] nums, int l, int r) {
        int prev2 = 0, prev1 = 0;
        for (int i = l; i <= r; i++) {
            int curr = Math.max(nums[i] + prev2, prev1);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}`,
      },
      {
        id: "pat-dp-8",
        title: "Coin Change (LC 322)",
        url: "https://leetcode.com/problems/coin-change/",
        complexity: "O(N * amount) time · O(amount) space",
        hint: "Let dp[a] be the fewest coins to make amount a, initialized to amount + 1. For each coin <= a, dp[a] = min(dp[a], 1 + dp[a - coin]).",
        approach:
          "Bottom-up unbounded 1D DP: dp[0] = 0, and every amount from 1..amount tries all coins to build the minimum coin count.",
        code: `class Solution {
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;

        for (int a = 1; a <= amount; a++) {
            for (int c : coins) {
                if (c <= a) {
                    dp[a] = Math.min(dp[a], 1 + dp[a - c]);
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
      },
    ],
  },
];

export const dp1dPatternTab = {
  id: "dp1d",
  label: "1D Dynamic Programming",
  colorVar: tokens.accent2,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "dp1dMental",
      labelText: "Pattern 23 · Mental Model",
      labelColor: tokens.accent2,
      title: "1D Dynamic Programming — Mental Model & 4-Step Progression",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Dynamic Programming (DP)</strong> solves optimization and counting
            problems by breaking a problem down into smaller subproblems, solving each subproblem{" "}
            <strong className="ds-strong">only once</strong>, and storing its result to avoid redundant
            recomputation. In 1D DP, every subproblem is uniquely indexed by a single state parameter{" "}
            <code className="ds-code">i</code> (an array index, step count, or target amount).
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 style={{ color: tokens.accent2, marginTop: 0 }}>1. Overlapping Subproblems</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                A plain recursive tree repeatedly solves the same state. For{" "}
                <code className="ds-code">f(5)</code>, calling{" "}
                <code className="ds-code">f(4) + f(3)</code> causes{" "}
                <code className="ds-code">f(4)</code> to recompute{" "}
                <code className="ds-code">f(3)</code> and <code className="ds-code">f(2)</code>.
                Caching <code className="ds-code">dp[3]</code> turns the second{" "}
                <code className="ds-code">f(3)</code> subtree into an{" "}
                <span className="tc tc-1">O(1)</span> lookup.
              </p>
            </div>
            <div className="prop-card">
              <h4 style={{ color: tokens.accent, marginTop: 0 }}>2. Optimal Substructure</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                The optimal answer for state <code className="ds-code">i</code> can be constructed
                directly from the optimal answers of smaller states (e.g.,{" "}
                <code className="ds-code">dp[i - 1]</code> and{" "}
                <code className="ds-code">dp[i - 2]</code>, or{" "}
                <code className="ds-code">dp[i + 1]</code> and{" "}
                <code className="ds-code">dp[i + 2]</code>), without revisiting earlier choices.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">The 4-Step DP Progression</h3>
          <p className="ds-p">
            Every 1D DP solution evolves through four clean stages. Always derive the recurrence
            recursively first, then mechanically optimize away the call stack and the DP array:
          </p>

          <div className="ds-steps">
            <div className="ds-step">
              <strong className="ds-strong">Stage 1 — Plain Recursion (Brute Force):</strong>{" "}
              Express the decision at state <code className="ds-code">i</code> (e.g.,{" "}
              <code className="ds-code">f(n - 1) + f(n - 2)</code> or{" "}
              <code className="ds-code">max(rob, skip)</code>) with base cases. Exponential{" "}
              <span className="tc tc-bad">O(2^N)</span> time due to repeated subtrees.
            </div>
            <div className="ds-step">
              <strong className="ds-strong">Stage 2 — Top-Down Memoization:</strong>{" "}
              Start from the main problem <code className="ds-code">n</code> and break it down
              recursively, caching each computed state in{" "}
              <code className="ds-code">dp[i]</code> (initialized to{" "}
              <code className="ds-code">-1</code>). Time drops to{" "}
              <span className="tc tc-n">O(N)</span>; space is{" "}
              <span className="tc tc-n">O(N)</span> for <code className="ds-code">dp[]</code>{" "}
              plus <span className="tc tc-n">O(N)</span> recursion stack.
            </div>
            <div className="ds-step">
              <strong className="ds-strong">Stage 3 — Bottom-Up Tabulation:</strong>{" "}
              Flip the direction. Seed the base cases in <code className="ds-code">dp[]</code>{" "}
              first, then use a <code className="ds-code">for</code> loop to build larger states
              iteratively from smaller ones. Same <span className="tc tc-n">O(N)</span> time,{" "}
              <span className="tc tc-n">O(N)</span> array space, and{" "}
              <strong className="ds-strong">zero recursion stack</strong>.
            </div>
            <div className="ds-step">
              <strong className="ds-strong">Stage 4 — Space Optimization:</strong>{" "}
              Inspect which previous states the transition actually reads. If{" "}
              <code className="ds-code">dp[i]</code> only depends on{" "}
              <code className="ds-code">i - 1</code> and <code className="ds-code">i - 2</code>{" "}
              (or <code className="ds-code">i + 1</code> and <code className="ds-code">i + 2</code>),
              replace the entire <code className="ds-code">dp[]</code> array with two rolling
              variables (<code className="ds-code">prev2, prev1</code>) for{" "}
              <span className="tc tc-1">O(1)</span> auxiliary space.
            </div>
          </div>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 760 310"
              width="100%"
              style={{ maxWidth: 760, display: "block", margin: "0 auto" }}
              role="img"
              aria-label="Fibonacci f(5) Top-Down Memoization Tree vs Bottom-Up Tabulation"
            >
              <defs>
                <marker
                  id="dp1d-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent2} />
                </marker>
                <marker
                  id="dp1d-arrow-muted"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.muted} />
                </marker>
              </defs>

              <text x="190" y="22" textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="700">
                Top-Down Memoization: f(5) Call Tree
              </text>
              <text x="575" y="22" textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="700">
                Bottom-Up &amp; O(1) Rolling Window
              </text>

              {/* Divider */}
              <line x1="395" y1="15" x2="395" y2="295" stroke={tokens.border} strokeDasharray="4 4" />

              {/* Left: f(5) tree */}
              {/* f(5) */}
              <circle cx="190" cy="54" r="20" fill={tokens.surface} stroke={tokens.accent2} strokeWidth="2" />
              <text x="190" y="58" textAnchor="middle" fill={tokens.text} fontSize="12" fontWeight="700">f(5)</text>

              {/* edges from f(5) */}
              <line x1="175" y1="68" x2="122" y2="102" stroke={tokens.accent2} strokeWidth="1.6" markerEnd="url(#dp1d-arrow)" />
              <line x1="205" y1="68" x2="275" y2="102" stroke={tokens.muted} strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#dp1d-arrow-muted)" />

              {/* f(4) */}
              <circle cx="110" cy="118" r="19" fill={tokens.surface} stroke={tokens.accent2} strokeWidth="2" />
              <text x="110" y="122" textAnchor="middle" fill={tokens.text} fontSize="12" fontWeight="700">f(4)</text>

              {/* cached f(3) on right */}
              <rect x="255" y="100" width="84" height="36" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth="1.8" />
              <text x="297" y="116" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">f(3) HIT</text>
              <text x="297" y="130" textAnchor="middle" fill={tokens.text} fontSize="10">dp[3] = 2</text>

              {/* edges from f(4) */}
              <line x1="97" y1="133" x2="62" y2="165" stroke={tokens.accent2} strokeWidth="1.6" markerEnd="url(#dp1d-arrow)" />
              <line x1="123" y1="133" x2="178" y2="165" stroke={tokens.muted} strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#dp1d-arrow-muted)" />

              {/* f(3) left */}
              <circle cx="55" cy="182" r="18" fill={tokens.surface} stroke={tokens.accent2} strokeWidth="2" />
              <text x="55" y="186" textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">f(3)</text>

              {/* cached f(2) */}
              <rect x="150" y="164" width="84" height="36" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth="1.8" />
              <text x="192" y="180" textAnchor="middle" fill="#10b981" fontSize="11" fontWeight="700">f(2) HIT</text>
              <text x="192" y="194" textAnchor="middle" fill={tokens.text} fontSize="10">dp[2] = 1</text>

              {/* edges from f(3) */}
              <line x1="45" y1="197" x2="30" y2="228" stroke={tokens.accent2} strokeWidth="1.5" markerEnd="url(#dp1d-arrow)" />
              <line x1="66" y1="197" x2="94" y2="228" stroke={tokens.accent2} strokeWidth="1.5" markerEnd="url(#dp1d-arrow)" />

              {/* f(2) and f(1) */}
              <circle cx="26" cy="244" r="16" fill={tokens.surface} stroke={tokens.accent2} strokeWidth="1.8" />
              <text x="26" y="248" textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">f(2)</text>

              <rect x="76" y="228" width="44" height="30" rx="6" fill={tokens.surface} stroke={tokens.border} strokeWidth="1.5" />
              <text x="98" y="247" textAnchor="middle" fill={tokens.muted} fontSize="10" fontWeight="700">f(1)=1</text>

              <text x="190" y="290" textAnchor="middle" fill={tokens.muted} fontSize="11">
                Leftmost DFS populates dp[2], dp[3], dp[4]; right branches reuse cache in O(1)
              </text>

              {/* Right: Bottom-Up dp[] array */}
              {[
                { idx: "0", val: "0", base: true },
                { idx: "1", val: "1", base: true },
                { idx: "2", val: "1", base: false },
                { idx: "3", val: "2", base: false },
                { idx: "4", val: "3", base: false },
                { idx: "5", val: "5", base: false },
              ].map((cell, k) => {
                const x = 425 + k * 52;
                return (
                  <g key={cell.idx}>
                    <text x={x + 22} y="66" textAnchor="middle" fill={tokens.muted} fontSize="10">
                      dp[{cell.idx}]
                    </text>
                    <rect
                      x={x}
                      y="74"
                      width="44"
                      height="38"
                      rx="6"
                      fill={cell.base ? "rgba(59,130,246,0.12)" : tokens.surface}
                      stroke={cell.idx === "5" ? tokens.accent2 : tokens.border}
                      strokeWidth={cell.idx === "5" ? "2" : "1.5"}
                    />
                    <text x={x + 22} y="98" textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="700">
                      {cell.val}
                    </text>
                  </g>
                );
              })}

              {/* Dependency arrows on dp[] */}
              <path d="M 447 114 Q 500 144 551 114" fill="none" stroke={tokens.accent2} strokeWidth="1.5" markerEnd="url(#dp1d-arrow)" />
              <path d="M 499 114 Q 525 134 551 114" fill="none" stroke={tokens.accent2} strokeWidth="1.5" markerEnd="url(#dp1d-arrow)" />
              <text x="575" y="154" textAnchor="middle" fill={tokens.muted} fontSize="11">
                dp[i] = dp[i - 1] + dp[i - 2] (i = 2 .. n)
              </text>

              {/* Rolling variables */}
              <rect x="430" y="182" width="76" height="44" rx="8" fill={tokens.surface} stroke={tokens.border} strokeWidth="1.5" />
              <text x="468" y="200" textAnchor="middle" fill={tokens.muted} fontSize="10">prev2</text>
              <text x="468" y="217" textAnchor="middle" fill={tokens.text} fontSize="12" fontWeight="700">i - 2</text>

              <rect x="537" y="182" width="76" height="44" rx="8" fill={tokens.surface} stroke={tokens.border} strokeWidth="1.5" />
              <text x="575" y="200" textAnchor="middle" fill={tokens.muted} fontSize="10">prev1</text>
              <text x="575" y="217" textAnchor="middle" fill={tokens.text} fontSize="12" fontWeight="700">i - 1</text>

              <rect x="644" y="182" width="76" height="44" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth="1.8" />
              <text x="682" y="200" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700">curr</text>
              <text x="682" y="217" textAnchor="middle" fill={tokens.text} fontSize="12" fontWeight="700">p1 + p2</text>

              <line x1="506" y1="204" x2="533" y2="204" stroke={tokens.accent2} strokeWidth="1.5" markerEnd="url(#dp1d-arrow)" />
              <line x1="613" y1="204" x2="640" y2="204" stroke={tokens.accent2} strokeWidth="1.5" markerEnd="url(#dp1d-arrow)" />
              <text x="575" y="252" textAnchor="middle" fill={tokens.text} fontSize="11">
                Shift each step: prev2 = prev1; prev1 = curr;
              </text>
              <text x="575" y="272" textAnchor="middle" fill={tokens.muted} fontSize="11">
                Drops O(N) array down to O(1) space
              </text>
            </svg>
          </div>

          <h3 className="ds-h3">Complexity Comparison Across All 4 Stages</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Stage</th>
                <th>Approach</th>
                <th>Time</th>
                <th>Auxiliary Space</th>
                <th>Call Stack</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">1</strong></td>
                <td>Plain Recursion</td>
                <td><span className="tc tc-bad">O(2^N)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-n">O(N)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">2</strong></td>
                <td>Top-Down Memoization</td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td><span className="tc tc-n">O(N)</span> (<code className="ds-code">dp[]</code>)</td>
                <td><span className="tc tc-n">O(N)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">3</strong></td>
                <td>Bottom-Up Tabulation</td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td><span className="tc tc-n">O(N)</span> (<code className="ds-code">dp[]</code>)</td>
                <td><span className="tc tc-1">O(1)</span> (Iterative)</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">4</strong></td>
                <td>Space Optimization</td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td><span className="tc tc-1">O(1)</span> (2 vars)</td>
                <td><span className="tc tc-1">O(1)</span> (Iterative)</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    /* ================================================================
       SECTION 2: VARIANTS & DRY RUN
       ================================================================ */
    {
      id: "dp1dVariants",
      labelText: "Pattern 23 · Variants",
      labelColor: tokens.accent2,
      title: "Core 1D DP Variants & Step-by-Step Dry Runs",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">Variant 1 — Fibonacci &amp; Climbing Stairs (LC 70)</h3>
          <p className="ds-p">
            In Fibonacci, <code className="ds-code">f(n) = f(n - 1) + f(n - 2)</code> with{" "}
            <code className="ds-code">f(0) = 0, f(1) = 1</code>, producing{" "}
            <code className="ds-code">0, 1, 1, 2, 3, 5, 8...</code>. Climbing Stairs uses the exact
            same recurrence because to land on step <code className="ds-code">i</code> you either
            took 1 step from <code className="ds-code">i - 1</code> or 2 steps from{" "}
            <code className="ds-code">i - 2</code>; only the base case shifts to{" "}
            <code className="ds-code">dp[0] = 1, dp[1] = 1</code>.
          </p>

          <h3 className="ds-h3">Variant 2 — House Robber (LC 198): Pick vs. Skip</h3>
          <p className="ds-p">
            Given <code className="ds-code">nums = [1, 2, 3, 1]</code>, you cannot rob two adjacent
            houses. At index <code className="ds-code">i</code>, you have exactly two choices:
          </p>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Rob house <code className="ds-code">i</code>:</strong>{" "}
              Collect <code className="ds-code">nums[i]</code> and jump to{" "}
              <code className="ds-code">i + 2</code> (since <code className="ds-code">i + 1</code>{" "}
              is off-limits): <code className="ds-code">rob = nums[i] + dp[i + 2]</code>.
            </li>
            <li>
              <strong className="ds-strong">Skip house <code className="ds-code">i</code>:</strong>{" "}
              Collect <code className="ds-code">0</code> and move to the next house{" "}
              <code className="ds-code">i + 1</code>:{" "}
              <code className="ds-code">skip = dp[i + 1]</code>.
            </li>
          </ul>
          <p className="ds-p">
            In Top-Down recursion on <code className="ds-code">[1, 2, 3, 1]</code>, starting at
            index <code className="ds-code">0</code> (value <code className="ds-code">1</code>):
            robbing <code className="ds-code">0</code> jumps to index{" "}
            <code className="ds-code">2</code> (value <code className="ds-code">3</code>), which
            yields <code className="ds-code">1 + 3 = 4</code>; skipping{" "}
            <code className="ds-code">0</code> moves to index <code className="ds-code">1</code>{" "}
            (value <code className="ds-code">2</code>), whose best continuation is{" "}
            <code className="ds-code">max(2 + 1, 3) = 3</code>. Thus{" "}
            <code className="ds-code">dp[0] = max(4, 3) = 4</code>.
          </p>

          <p className="ds-p">
            In <strong className="ds-strong">Bottom-Up Tabulation &amp; Space Optimization</strong>,
            we start from the right end where base cases live:{" "}
            <code className="ds-code">dp[n - 1] = nums[n - 1]</code> (only one house left, must take
            it) and <code className="ds-code">dp[n - 2] = max(nums[n - 1], nums[n - 2])</code>{" "}
            (best of last two houses), then iterate <code className="ds-code">i</code> from{" "}
            <code className="ds-code">n - 3</code> down to <code className="ds-code">0</code>:
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Index <code className="ds-code">i</code></th>
                <th><code className="ds-code">nums[i]</code></th>
                <th>Rob (<code className="ds-code">nums[i] + next2</code>)</th>
                <th>Skip (<code className="ds-code">next1</code>)</th>
                <th><code className="ds-code">curr = dp[i]</code></th>
                <th>After Shift (<code className="ds-code">next2, next1</code>)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">3</code> (base)</td>
                <td><code className="ds-code">1</code></td>
                <td>—</td>
                <td>—</td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">next2 = 1</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">2</code> (base)</td>
                <td><code className="ds-code">3</code></td>
                <td>—</td>
                <td>—</td>
                <td><code className="ds-code">max(1, 3) = 3</code></td>
                <td><code className="ds-code">next2 = 1, next1 = 3</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">2</code></td>
                <td><code className="ds-code">2 + 1 = 3</code></td>
                <td><code className="ds-code">3</code></td>
                <td><code className="ds-code">max(3, 3) = 3</code></td>
                <td><code className="ds-code">next2 = 3, next1 = 3</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">1 + 3 = 4</code></td>
                <td><code className="ds-code">3</code></td>
                <td><strong className="ds-strong">4</strong></td>
                <td><code className="ds-code">next2 = 3, next1 = 4</code></td>
              </tr>
            </tbody>
          </table>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 760 270"
              width="100%"
              style={{ maxWidth: 760, display: "block", margin: "0 auto" }}
              role="img"
              aria-label="House Robber [1, 2, 3, 1] Pick vs Skip Decision Tree and Right-to-Left Rolling Window"
            >
              <defs>
                <marker
                  id="hr-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent2} />
                </marker>
              </defs>

              <text x="190" y="22" textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="700">
                Top-Down Pick / Skip Tree: [1, 2, 3, 1]
              </text>
              <text x="575" y="22" textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="700">
                Bottom-Up Right-to-Left dp[] &amp; Shift
              </text>
              <line x1="390" y1="14" x2="390" y2="255" stroke={tokens.border} strokeDasharray="4 4" />

              {/* Root i=0 */}
              <rect x="145" y="40" width="90" height="36" rx="8" fill={tokens.surface} stroke={tokens.accent2} strokeWidth="2" />
              <text x="190" y="56" textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">i=0 (val=1)</text>
              <text x="190" y="70" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700">ans = 4</text>

              {/* Rob branch -> i=2 */}
              <line x1="168" y1="76" x2="108" y2="118" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#hr-arrow)" />
              <text x="115" y="96" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700">Rob (+1, i+2)</text>

              {/* Skip branch -> i=1 */}
              <line x1="212" y1="76" x2="272" y2="118" stroke={tokens.muted} strokeWidth="1.6" markerEnd="url(#hr-arrow)" />
              <text x="268" y="96" textAnchor="middle" fill={tokens.muted} fontSize="10" fontWeight="700">Skip (i+1)</text>

              {/* Node i=2 */}
              <rect x="52" y="122" width="96" height="36" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth="1.8" />
              <text x="100" y="138" textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">i=2 (val=3)</text>
              <text x="100" y="152" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700">max(3+0, 1)=3</text>

              {/* Node i=1 */}
              <rect x="232" y="122" width="96" height="36" rx="8" fill={tokens.surface} stroke={tokens.border} strokeWidth="1.6" />
              <text x="280" y="138" textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="700">i=1 (val=2)</text>
              <text x="280" y="152" textAnchor="middle" fill={tokens.muted} fontSize="10">max(2+1, 3)=3</text>

              {/* From i=1 to i=3 and i=2 (reuse) */}
              <line x1="260" y1="158" x2="215" y2="196" stroke={tokens.accent2} strokeWidth="1.5" markerEnd="url(#hr-arrow)" />
              <line x1="300" y1="158" x2="330" y2="196" stroke={tokens.muted} strokeWidth="1.4" strokeDasharray="3 3" markerEnd="url(#hr-arrow)" />

              <rect x="165" y="198" width="88" height="32" rx="6" fill={tokens.surface} stroke={tokens.border} strokeWidth="1.4" />
              <text x="209" y="218" textAnchor="middle" fill={tokens.text} fontSize="10" fontWeight="700">i=3 (val=1)</text>

              <rect x="280" y="198" width="88" height="32" rx="6" fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth="1.5" />
              <text x="324" y="218" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="700">dp[2] HIT = 3</text>

              {/* Right: dp array for House Robber */}
              {[
                { idx: "0", nums: "1", dp: "4", role: "curr" },
                { idx: "1", nums: "2", dp: "3", role: "next1" },
                { idx: "2", nums: "3", dp: "3", role: "next2" },
                { idx: "3", nums: "1", dp: "1", role: "base" },
              ].map((c, k) => {
                const x = 420 + k * 82;
                return (
                  <g key={c.idx}>
                    <text x={x + 32} y="56" textAnchor="middle" fill={tokens.muted} fontSize="10">
                      nums[{c.idx}]={c.nums}
                    </text>
                    <rect
                      x={x}
                      y="64"
                      width="64"
                      height="44"
                      rx="8"
                      fill={c.idx === "0" ? "rgba(16,185,129,0.14)" : tokens.surface}
                      stroke={c.idx === "0" ? "#10b981" : tokens.accent2}
                      strokeWidth={c.idx === "0" ? "2" : "1.5"}
                    />
                    <text x={x + 32} y="84" textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="700">
                      dp={c.dp}
                    </text>
                    <text x={x + 32} y="100" textAnchor="middle" fill={tokens.muted} fontSize="10">
                      {c.role}
                    </text>
                  </g>
                );
              })}

              {/* Dependency arcs for i=0 */}
              <path d="M 534 112 Q 492 146 452 112" fill="none" stroke={tokens.muted} strokeWidth="1.5" markerEnd="url(#hr-arrow)" />
              <path d="M 616 112 Q 534 166 452 112" fill="none" stroke="#10b981" strokeWidth="1.8" markerEnd="url(#hr-arrow)" />
              <text x="575" y="164" textAnchor="middle" fill={tokens.text} fontSize="11">
                curr = max(nums[0] + next2, next1) = max(1 + 3, 3) = 4
              </text>
              <text x="575" y="192" textAnchor="middle" fill={tokens.muted} fontSize="11">
                Loop runs i = n - 3 down to 0
              </text>
              <text x="575" y="214" textAnchor="middle" fill={tokens.accent2} fontSize="11" fontWeight="700">
                Shift order: next2 = next1; next1 = curr;
              </text>
            </svg>
          </div>

          <h3 className="ds-h3">Variant 3 — Circular House Robber II (LC 213)</h3>
          <p className="ds-p">
            When houses form a circle, house <code className="ds-code">0</code> and house{" "}
            <code className="ds-code">n - 1</code> are adjacent and cannot both be robbed. Break
            the cycle into two linear subproblems and take the maximum:
          </p>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Case A:</strong> Exclude the last house — run linear
              House Robber on <code className="ds-code">[0 .. n - 2]</code>.
            </li>
            <li>
              <strong className="ds-strong">Case B:</strong> Exclude the first house — run linear
              House Robber on <code className="ds-code">[1 .. n - 1]</code>.
            </li>
          </ul>

          <h3 className="ds-h3">Variant 4 — Unbounded Coin Change (LC 322)</h3>
          <p className="ds-p">
            Here the 1D state is the remaining/target amount <code className="ds-code">a</code>{" "}
            (<code className="ds-code">0 .. amount</code>) rather than an array index. Initialize{" "}
            <code className="ds-code">dp[0] = 0</code> and all other entries to{" "}
            <code className="ds-code">amount + 1</code> (an unreachable sentinel). For each amount{" "}
            <code className="ds-code">a</code> from <code className="ds-code">1</code> to{" "}
            <code className="ds-code">amount</code>, try every coin <code className="ds-code">c &lt;= a</code>
            : <code className="ds-code">dp[a] = Math.min(dp[a], 1 + dp[a - c])</code>.
          </p>
        </>
      ),
    },

    /* ================================================================
       SECTION 3: PRODUCTION JAVA TEMPLATES & TRICKS
       ================================================================ */
    {
      id: "dp1dTemplates",
      labelText: "Pattern 23 · Templates",
      labelColor: tokens.accent2,
      title: "Production Java Templates & Pitfall Checklist",
      navLabel: "Java Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">Template 1 — Fibonacci / Climbing Stairs (Memo, Tabulation, Space-Opt)</h3>
          <pre className="ds-pre">
            <code className="ds-code-block">{`// Stage 2: Top-Down Memoization (O(N) Time, O(N) DP + O(N) Stack)
int fibMemo(int n, int[] dp) {
    if (n == 0 || n == 1) return n;
    if (dp[n] != -1) return dp[n];
    return dp[n] = fibMemo(n - 1, dp) + fibMemo(n - 2, dp);
}

// Stage 3: Bottom-Up Tabulation (O(N) Time, O(N) Space, No Stack)
int fibTab(int n) {
    if (n <= 1) return n;
    int[] dp = new int[n + 1];
    dp[0] = 0;
    dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}

// Stage 4: Space-Optimized (O(N) Time, O(1) Space)
int fibOpt(int n) {
    if (n <= 1) return n;
    int prev2 = 0, prev1 = 1;
    for (int i = 2; i <= n; i++) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`}</code>
          </pre>

          <h3 className="ds-h3">Template 2 — House Robber (All 4 Stages in Java)</h3>
          <pre className="ds-pre">
            <code className="ds-code-block">{`// Stage 1: Plain Recursion (O(2^N) Time)
int solveRec(int i, int[] nums) {
    if (i >= nums.length) return 0;
    int rob  = nums[i] + solveRec(i + 2, nums);
    int skip = solveRec(i + 1, nums);
    return Math.max(rob, skip);
}

// Stage 2: Top-Down Memoization (O(N) Time, O(N) DP + O(N) Stack)
int solveMemo(int i, int[] nums, int[] dp) {
    if (i >= nums.length) return 0;
    if (dp[i] != -1) return dp[i];
    int rob  = nums[i] + solveMemo(i + 2, nums, dp);
    int skip = solveMemo(i + 1, nums, dp);
    return dp[i] = Math.max(rob, skip);
}

// Stage 3: Bottom-Up Tabulation (O(N) Time, O(N) Space)
int solveTab(int[] nums) {
    int n = nums.length;
    if (n == 1) return nums[0];
    int[] dp = new int[n];
    dp[n - 1] = nums[n - 1];
    dp[n - 2] = Math.max(nums[n - 1], nums[n - 2]);
    for (int i = n - 3; i >= 0; i--) {
        dp[i] = Math.max(nums[i] + dp[i + 2], dp[i + 1]);
    }
    return dp[0];
}

// Stage 4: Space-Optimized Bottom-Up (O(N) Time, O(1) Space)
int solveOpt(int[] nums) {
    int n = nums.length;
    if (n == 1) return nums[0];
    int next2 = nums[n - 1];
    int next1 = Math.max(nums[n - 1], nums[n - 2]);
    for (int i = n - 3; i >= 0; i--) {
        int curr = Math.max(nums[i] + next2, next1);
        next2 = next1;
        next1 = curr;
    }
    return next1;
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">High-Leverage 1D DP Tricks</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Mechanical Recursion-to-Tabulation Translation:</strong>{" "}
                Your recursive base cases become the initial entries of{" "}
                <code className="ds-code">dp[]</code>, and your recursive calls become array
                lookups. Always run the loop in the direction that guarantees dependencies are
                already filled (<code className="ds-code">i - 1, i - 2</code> &rarr; forward{" "}
                <code className="ds-code">2..n</code>; <code className="ds-code">i + 1, i + 2</code>{" "}
                &rarr; backward <code className="ds-code">n - 3..0</code>).
              </li>
              <li>
                <strong className="ds-strong">Rolling Variable Shift Order:</strong>{" "}
                Always shift the farther variable first:{" "}
                <code className="ds-code">prev2 = prev1; prev1 = curr;</code> (or{" "}
                <code className="ds-code">next2 = next1; next1 = curr;</code>). Reversing those two
                lines overwrites <code className="ds-code">prev1</code> before{" "}
                <code className="ds-code">prev2</code> reads it.
              </li>
              <li>
                <strong className="ds-strong">Forward-Only Linear Helper for Circular Arrays:</strong>{" "}
                Initializing <code className="ds-code">prev2 = 0, prev1 = 0</code> and looping{" "}
                <code className="ds-code">i = l .. r</code> handles single-element ranges cleanly
                without separate <code className="ds-code">n - 1</code> /{" "}
                <code className="ds-code">n - 2</code> base-case guards.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Common Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Unset memo sentinel collision:</strong>{" "}
                When <code className="ds-code">0</code> is a valid DP answer (e.g., all houses have{" "}
                <code className="ds-code">0</code> money, or <code className="ds-code">f(0) = 0</code>),
                initialize <code className="ds-code">dp[]</code> with{" "}
                <code className="ds-code">Arrays.fill(dp, -1)</code> and check{" "}
                <code className="ds-code">dp[i] != -1</code> — never leave default zeros as
                &ldquo;unvisited&rdquo;.
              </li>
              <li>
                <strong className="ds-strong">Out-of-bounds base cases for small N:</strong>{" "}
                In backward tabulation, guard <code className="ds-code">if (n == 1) return nums[0];</code>{" "}
                before indexing <code className="ds-code">nums[n - 2]</code>. In Fibonacci, guard{" "}
                <code className="ds-code">if (n &lt;= 1)</code> before setting{" "}
                <code className="ds-code">dp[1] = 1</code> on a size-1 array.
              </li>
              <li>
                <strong className="ds-strong">Integer overflow on Coin Change sentinel:</strong>{" "}
                Initialize <code className="ds-code">dp[]</code> to{" "}
                <code className="ds-code">amount + 1</code>, not{" "}
                <code className="ds-code">Integer.MAX_VALUE</code> — computing{" "}
                <code className="ds-code">1 + dp[a - c]</code> on{" "}
                <code className="ds-code">Integer.MAX_VALUE</code> wraps around to negative infinity.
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
      id: "dp1dProblems",
      labelText: "Pattern 23 · Canonical",
      labelColor: tokens.accent2,
      title: "Canonical Problems — 1D Dynamic Programming",
      navLabel: "Canonical Problems",
      render: () => (
        <PatternProblems groups={DP_1D_GROUPS} accent={tokens.accent2} />
      ),
    },
  ],
};
