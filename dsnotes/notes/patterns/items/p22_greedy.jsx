import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const DP_GREEDY_GROUPS = [
  {
    pattern: "Greedy Approach",
    summary:
      "Make the locally optimal choice at each step without backtracking when the problem guarantees a global optimum (reachability, intervals, net surplus).",
    problems: [
      {
        id: "pat-dp-1",
        title: "Jump Game (LC 55)",
        url: "https://leetcode.com/problems/jump-game/",
        complexity: "O(N) time · O(1) space",
        hint: "Maintain maxJump = max(maxJump, i + nums[i]). If at any index i > maxJump, you are stranded and must return false.",
        approach:
          "Greedily track the farthest reachable index as you scan left to right. If i ever exceeds maxJump, index i is unreachable; if maxJump reaches or passes n - 1, return true.",
        code: `class Solution {
    public boolean canJump(int[] nums) {
        int maxJump = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > maxJump) return false;
            maxJump = Math.max(maxJump, i + nums[i]);
            if (maxJump >= nums.length - 1) return true;
        }
        return true;
    }
}`,
      },
      {
        id: "pat-dp-2",
        title: "Jump Game II (LC 45)",
        url: "https://leetcode.com/problems/jump-game-ii/",
        complexity: "O(N) time · O(1) space",
        hint: "Track the end of the current jump window and maxJump (farthest next reach). Whenever i == end (before n - 1), take a jump and set end = maxJump.",
        approach:
          "Implicit BFS over jump ranges: indices [0..end] are reachable in jumps steps. While scanning that window, record maxJump for the next window; upon reaching end, increment jumps and extend end = maxJump.",
        code: `class Solution {
    public int jump(int[] nums) {
        int jumps = 0, end = 0, maxJump = 0;
        for (int i = 0; i < nums.length - 1; i++) {
            maxJump = Math.max(maxJump, i + nums[i]);
            if (i == end) {
                jumps++;
                end = maxJump;
                if (end >= nums.length - 1) break;
            }
        }
        return jumps;
    }
}`,
      },
      {
        id: "pat-dp-3",
        title: "Gas Station (LC 134)",
        url: "https://leetcode.com/problems/gas-station/",
        complexity: "O(N) time · O(1) space",
        hint: "If totalGas < totalCost, return -1. Otherwise a unique solution exists: whenever remainingGas < 0, reset remainingGas = 0 and try start = i + 1.",
        approach:
          "If overall gas >= overall cost, a valid circuit exists. If starting at start fails at index i (tank < 0), no station in [start..i] can reach i + 1 either, so jump start to i + 1.",
        code: `class Solution {
    public int canCompleteCircuit(int[] gas, int[] cost) {
        int totalGas = 0, totalCost = 0;
        for (int i = 0; i < gas.length; i++) {
            totalGas += gas[i];
            totalCost += cost[i];
        }
        if (totalGas < totalCost) return -1;

        int start = 0, tank = 0;
        for (int i = 0; i < gas.length; i++) {
            tank += gas[i] - cost[i];
            if (tank < 0) {
                tank = 0;
                start = i + 1;
            }
        }
        return start;
    }
}`,
      },
      {
        id: "pat-dp-4",
        title: "Assign Cookies (LC 455)",
        url: "https://leetcode.com/problems/assign-cookies/",
        complexity: "O(N log N + M log M) time · O(1) space",
        hint: "Sort both greed factors g and cookie sizes s, then greedily satisfy the least-greedy child with the smallest cookie that fits.",
        approach:
          "Sorting lets us pair the smallest available cookie s[j] >= g[i] without wasting large cookies on small greed factors.",
        code: `class Solution {
    public int findContentChildren(int[] g, int[] s) {
        Arrays.sort(g);
        Arrays.sort(s);
        int i = 0, j = 0;
        while (i < g.length && j < s.length) {
            if (s[j] >= g[i]) i++;
            j++;
        }
        return i;
    }
}`,
      },
    ],
  },
];

export const greedyPatternTab = {
  id: "dpGreedy",
  label: "Greedy Approach",
  colorVar: tokens.accent,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "greedyMentalModel",
      labelText: "Pattern 22 · Mental Model",
      labelColor: tokens.accent,
      title: "Greedy Approach — Local Optima to Global Optimum",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            The <strong className="ds-strong">Greedy Approach</strong> is a problem-solving strategy
            where at every step you commit to the{" "}
            <strong className="ds-strong">locally optimal choice</strong> — the option that looks
            best right now — without ever backtracking or exploring alternative branches. Unlike
            Dynamic Programming or Backtracking, which evaluate all subproblem combinations, a valid
            greedy algorithm commits once, reduces the remaining problem, and reaches the global
            optimum in <span className="tc tc-n">O(N)</span> or{" "}
            <span className="tc tc-nlogn">O(N log N)</span> time.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-card-title">1. Greedy Choice Property</div>
              <p className="ds-p">
                A globally optimal solution can be assembled by making a sequence of locally
                optimal choices. Once a decision is made, it is{" "}
                <strong className="ds-strong">never reconsidered</strong> — no recursion tree, no
                undoing earlier steps.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">2. Optimal Substructure</div>
              <p className="ds-p">
                After taking the greedy choice, the remaining subproblem is smaller and has the
                exact same structure: combining the greedy choice with an optimal solution to the
                subproblem yields an optimal global solution.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">3. Monotonic / Exchange Proof</div>
              <p className="ds-p">
                To trust a greedy rule, verify via an <strong className="ds-strong">exchange argument</strong>:
                swapping any non-greedy choice in an optimal solution with the greedy choice never
                makes the answer worse (e.g., earliest finish time in Activity Selection).
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">4. Fast, Single-Pass Execution</div>
              <p className="ds-p">
                Because there is no state table or branching, greedy solutions typically run in{" "}
                <span className="tc tc-n">O(N)</span> time with{" "}
                <span className="tc tc-1">O(1)</span> space (or{" "}
                <span className="tc tc-nlogn">O(N log N)</span> when sorting is required first).
              </p>
            </div>
          </div>

          <h3 className="ds-h3">The 4-Step Greedy Design Recipe</h3>
          <div className="ds-steps">
            <div className="ds-step">
              <div className="ds-step-num">1</div>
              <div>
                <strong className="ds-strong">Understand the problem structure:</strong> Identify
                what is being maximized or minimized (reachability, jump count, non-overlapping
                intervals, net surplus).
              </div>
            </div>
            <div className="ds-step">
              <div className="ds-step-num">2</div>
              <div>
                <strong className="ds-strong">Define the objective &amp; ordering:</strong> Decide
                whether to scan left-to-right (<code className="ds-code">maxReach</code>,{" "}
                <code className="ds-code">tank</code>) or sort first (e.g., sort activities by
                earliest end time, or cookies by size).
              </div>
            </div>
            <div className="ds-step">
              <div className="ds-step-num">3</div>
              <div>
                <strong className="ds-strong">Make the greedy choice:</strong> Commit to the best
                immediate option (farthest jump <code className="ds-code">i + nums[i]</code>,
                earliest finish time, or smallest sufficient cookie).
              </div>
            </div>
            <div className="ds-step">
              <div className="ds-step-num">4</div>
              <div>
                <strong className="ds-strong">Reduce &amp; repeat:</strong> Update the invariant
                boundary and continue until the target is reached or an impossibility condition
                triggers.
              </div>
            </div>
          </div>

          <div className="callout info">
            <div className="callout-label">Classic Intuition — Activity Selection</div>
            Given activities with <code className="ds-code">[start, end]</code> times, how do you
            schedule the maximum number of non-overlapping activities?{" "}
            <strong className="ds-strong">Sort by end time</strong> and always pick the next
            activity with the <strong className="ds-strong">earliest finish time</strong> whose{" "}
            <code className="ds-code">start &gt;= lastEnd</code>. Finishing earliest leaves the
            maximum possible remaining timeline for future activities.
          </div>

          <div className="callout warn">
            <div className="callout-label">When Greedy Fails &amp; DP Is Needed</div>
            Greedy does <strong className="ds-strong">not</strong> always work. If a locally
            optimal choice can block a better global combination later, the Greedy Choice Property
            fails and you must switch to <strong className="ds-strong">Dynamic Programming</strong>:
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Coin Change counterexample:</strong> Coins{" "}
                <code className="ds-code">[1, 3, 4]</code>, target{" "}
                <code className="ds-code">6</code>. Greedy picks the largest coin first:{" "}
                <code className="ds-code">4 + 1 + 1</code> ={" "}
                <strong className="ds-strong">3 coins</strong>. DP evaluates all subproblems and
                finds <code className="ds-code">3 + 3</code> ={" "}
                <strong className="ds-strong">2 coins</strong>.
              </li>
              <li>
                <strong className="ds-strong">0/1 Knapsack:</strong> Taking the highest
                value-to-weight item first can leave unusable slack capacity; only{" "}
                <em>Fractional</em> Knapsack is greedy.
              </li>
            </ul>
          </div>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 230"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="24" y="24" fill="#8b949e" fontSize="12" fontWeight="600">
                Greedy vs DP — When Local Choice Holds vs When It Fails
              </text>

              {/* Left Panel: Greedy Works (Single Path) */}
              <rect
                x="24"
                y="40"
                width="304"
                height="172"
                rx="8"
                fill="#161b22"
                stroke="#3fb950"
                strokeWidth="1.2"
              />
              <text x="40" y="62" fill="#3fb950" fontSize="11" fontWeight="700">
                GREEDY WORKS (No Backtracking)
              </text>
              <text x="40" y="79" fill="#8b949e" fontSize="10">
                Commit to best local choice at each step
              </text>

              {/* Nodes for Greedy path */}
              <circle cx="64" cy="120" r="16" fill="#12261e" stroke="#3fb950" strokeWidth="1.8" />
              <text x="64" y="124" fill="#e6edf3" fontSize="10" fontWeight="700" textAnchor="middle">
                S0
              </text>

              <line x1="80" y1="120" x2="122" y2="120" stroke="#3fb950" strokeWidth="2" />
              <polygon points="122,116 130,120 122,124" fill="#3fb950" />

              <circle cx="148" cy="120" r="16" fill="#12261e" stroke="#3fb950" strokeWidth="1.8" />
              <text x="148" y="124" fill="#e6edf3" fontSize="10" fontWeight="700" textAnchor="middle">
                S1
              </text>

              <line x1="164" y1="120" x2="206" y2="120" stroke="#3fb950" strokeWidth="2" />
              <polygon points="206,116 214,120 206,124" fill="#3fb950" />

              <circle cx="232" cy="120" r="16" fill="#12261e" stroke="#3fb950" strokeWidth="1.8" />
              <text x="232" y="124" fill="#e6edf3" fontSize="10" fontWeight="700" textAnchor="middle">
                Opt
              </text>

              {/* Pruned suboptimal branches */}
              <line
                x1="64"
                y1="136"
                x2="104"
                y2="168"
                stroke="#484f58"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <circle cx="114" cy="174" r="10" fill="#0d1117" stroke="#484f58" strokeWidth="1" />
              <text x="114" y="177" fill="#6e7681" fontSize="9" textAnchor="middle">
                ✕
              </text>

              <line
                x1="148"
                y1="136"
                x2="188"
                y2="168"
                stroke="#484f58"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <circle cx="198" cy="174" r="10" fill="#0d1117" stroke="#484f58" strokeWidth="1" />
              <text x="198" y="177" fill="#6e7681" fontSize="9" textAnchor="middle">
                ✕
              </text>

              <text x="40" y="200" fill="#3fb950" fontSize="10" fontWeight="600">
                O(N) / O(N log N) · Jump Game, Gas Station
              </text>

              {/* Right Panel: Greedy Fails (Coin Change [1,3,4], target=6) */}
              <rect
                x="352"
                y="40"
                width="304"
                height="172"
                rx="8"
                fill="#161b22"
                stroke="#f85149"
                strokeWidth="1.2"
              />
              <text x="368" y="62" fill="#f85149" fontSize="11" fontWeight="700">
                GREEDY FAILS (Need DP)
              </text>
              <text x="368" y="79" fill="#8b949e" fontSize="10">
                Coins [1, 3, 4], Target = 6
              </text>

              {/* Greedy branch */}
              <rect
                x="368"
                y="95"
                width="272"
                height="40"
                rx="6"
                fill="#261316"
                stroke="#f85149"
                strokeWidth="1"
              />
              <text x="380" y="112" fill="#f85149" fontSize="10" fontWeight="700">
                Greedy (largest first): 4 + 1 + 1 = 6
              </text>
              <text x="380" y="127" fill="#ffa198" fontSize="10">
                Uses 3 coins (suboptimal!)
              </text>

              {/* DP branch */}
              <rect
                x="368"
                y="145"
                width="272"
                height="40"
                rx="6"
                fill="#12261e"
                stroke="#3fb950"
                strokeWidth="1"
              />
              <text x="380" y="162" fill="#3fb950" fontSize="10" fontWeight="700">
                DP (all subproblems): 3 + 3 = 6
              </text>
              <text x="380" y="177" fill="#7ee787" fontSize="10">
                Uses 2 coins (true global optimum!)
              </text>

              <text x="368" y="202" fill="#d29922" fontSize="10" fontWeight="600">
                Local best (4) blocked global best (3+3)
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
      id: "greedyVariants",
      labelText: "Pattern 22 · Variants",
      labelColor: tokens.accent,
      title: "Four Core Greedy Variants & Step-by-Step Dry Runs",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">Variant 1 — Jump Game I: Reachability Horizon (maxReach)</h3>
          <p className="ds-p">
            Given <code className="ds-code">nums[i]</code> representing the maximum jump length from
            index <code className="ds-code">i</code>, maintain a single horizon{" "}
            <code className="ds-code">maxReach</code>. At every index{" "}
            <code className="ds-code">i</code>:
          </p>
          <ul className="ds-ul">
            <li>
              If <code className="ds-code">i &gt; maxReach</code>, index{" "}
              <code className="ds-code">i</code> is unreachable — return{" "}
              <code className="ds-code">false</code> immediately.
            </li>
            <li>
              Otherwise extend the horizon:{" "}
              <code className="ds-code">maxReach = Math.max(maxReach, i + nums[i])</code>.
            </li>
            <li>
              If <code className="ds-code">maxReach &gt;= n - 1</code>, the last index is reachable —
              return <code className="ds-code">true</code> early.
            </li>
          </ul>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Input</th>
                <th>i</th>
                <th>nums[i]</th>
                <th>i &gt; maxReach?</th>
                <th>i + nums[i]</th>
                <th>maxReach</th>
                <th>Outcome</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>[2, 3, 1, 1, 4]</td>
                <td>0</td>
                <td>2</td>
                <td>No (0 &gt; 0 false)</td>
                <td>0 + 2 = 2</td>
                <td>2</td>
                <td>Continue</td>
              </tr>
              <tr>
                <td>[2, 3, 1, 1, 4]</td>
                <td>1</td>
                <td>3</td>
                <td>No (1 &gt; 2 false)</td>
                <td>1 + 3 = 4</td>
                <td>4</td>
                <td>
                  <strong className="ds-strong">maxReach &gt;= 4 → return true</strong>
                </td>
              </tr>
              <tr>
                <td>[3, 2, 1, 0, 4]</td>
                <td>0</td>
                <td>3</td>
                <td>No</td>
                <td>0 + 3 = 3</td>
                <td>3</td>
                <td>Continue</td>
              </tr>
              <tr>
                <td>[3, 2, 1, 0, 4]</td>
                <td>1</td>
                <td>2</td>
                <td>No</td>
                <td>1 + 2 = 3</td>
                <td>3</td>
                <td>Continue</td>
              </tr>
              <tr>
                <td>[3, 2, 1, 0, 4]</td>
                <td>2</td>
                <td>1</td>
                <td>No</td>
                <td>2 + 1 = 3</td>
                <td>3</td>
                <td>Continue</td>
              </tr>
              <tr>
                <td>[3, 2, 1, 0, 4]</td>
                <td>3</td>
                <td>0</td>
                <td>No</td>
                <td>3 + 0 = 3</td>
                <td>3</td>
                <td>Stuck at zero-jump ceiling</td>
              </tr>
              <tr>
                <td>[3, 2, 1, 0, 4]</td>
                <td>4</td>
                <td>4</td>
                <td>Yes (4 &gt; 3)</td>
                <td>—</td>
                <td>3</td>
                <td>
                  <strong className="ds-strong">Stranded → return false</strong>
                </td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">Variant 2 — Jump Game II: Implicit BFS Window (end &amp; maxJump)</h3>
          <p className="ds-p">
            Instead of an explicit queue, model each jump level as a contiguous index window{" "}
            <code className="ds-code">[prevEnd + 1 .. end]</code>. While scanning inside the
            current window (<code className="ds-code">i = 0 .. n - 2</code>), continuously update{" "}
            <code className="ds-code">maxJump = Math.max(maxJump, i + nums[i])</code>. When{" "}
            <code className="ds-code">i == end</code>, you have exhausted the current jump level:
            increment <code className="ds-code">jumps++</code> and commit{" "}
            <code className="ds-code">end = maxJump</code>.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>i</th>
                <th>nums[i]</th>
                <th>i + nums[i]</th>
                <th>maxJump</th>
                <th>i == end?</th>
                <th>jumps</th>
                <th>end (after)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0</td>
                <td>2</td>
                <td>0 + 2 = 2</td>
                <td>2</td>
                <td>Yes (0 == 0)</td>
                <td>1</td>
                <td>2 (window [1..2])</td>
              </tr>
              <tr>
                <td>1</td>
                <td>3</td>
                <td>1 + 3 = 4</td>
                <td>4</td>
                <td>No (1 != 2)</td>
                <td>1</td>
                <td>2</td>
              </tr>
              <tr>
                <td>2</td>
                <td>1</td>
                <td>2 + 1 = 3</td>
                <td>4</td>
                <td>Yes (2 == 2)</td>
                <td>2</td>
                <td>
                  <strong className="ds-strong">4 (&gt;= n - 1) → break, return 2</strong>
                </td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">Variant 3 — Gas Station: Circular Surplus &amp; Tank Reset</h3>
          <p className="ds-p">
            First check global feasibility: if{" "}
            <code className="ds-code">totalGas &lt; totalCost</code>, no starting station can ever
            complete the loop, so return <code className="ds-code">-1</code>. Otherwise a unique
            valid start is guaranteed. Scan once tracking{" "}
            <code className="ds-code">tank += gas[i] - cost[i]</code>; whenever{" "}
            <code className="ds-code">tank &lt; 0</code>, neither <code className="ds-code">start</code>{" "}
            nor any station in <code className="ds-code">[start..i]</code> can cross{" "}
            <code className="ds-code">i</code>, so reset <code className="ds-code">tank = 0</code>{" "}
            and set <code className="ds-code">start = i + 1</code>.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Station i</th>
                <th>gas[i]</th>
                <th>cost[i]</th>
                <th>net = gas - cost</th>
                <th>tank (after)</th>
                <th>Action / start</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0</td>
                <td>1</td>
                <td>3</td>
                <td>-2</td>
                <td>-2 (&lt; 0)</td>
                <td>Reset tank = 0, start = 1</td>
              </tr>
              <tr>
                <td>1</td>
                <td>2</td>
                <td>4</td>
                <td>-2</td>
                <td>-2 (&lt; 0)</td>
                <td>Reset tank = 0, start = 2</td>
              </tr>
              <tr>
                <td>2</td>
                <td>3</td>
                <td>5</td>
                <td>-2</td>
                <td>-2 (&lt; 0)</td>
                <td>Reset tank = 0, start = 3</td>
              </tr>
              <tr>
                <td>3</td>
                <td>4</td>
                <td>1</td>
                <td>+3</td>
                <td>3</td>
                <td>Surplus! Keep start = 3</td>
              </tr>
              <tr>
                <td>4</td>
                <td>5</td>
                <td>2</td>
                <td>+3</td>
                <td>6</td>
                <td>
                  Total net = 0 &gt;= 0 → <strong className="ds-strong">return start = 3</strong>
                </td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">Variant 4 — Two-Pointer Greedy (Sorting + Matching)</h3>
          <p className="ds-p">
            In <strong className="ds-strong">Assign Cookies (LC 455)</strong>, sort both child
            greed factors <code className="ds-code">g</code> and cookie sizes{" "}
            <code className="ds-code">s</code>. Use pointer <code className="ds-code">i</code> for
            the least-greedy unsatisfied child and <code className="ds-code">j</code> for the
            smallest available cookie. If <code className="ds-code">s[j] &gt;= g[i]</code>, assign
            cookie <code className="ds-code">j</code> to child <code className="ds-code">i</code>{" "}
            (<code className="ds-code">i++</code>); either way, advance{" "}
            <code className="ds-code">j++</code> so oversized cookies are preserved for greedier
            children.
          </p>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 235"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="24" y="24" fill="#8b949e" fontSize="12" fontWeight="600">
                Jump Game II (Implicit BFS Windows) &amp; Gas Station (Tank Reset)
              </text>

              {/* Top Section: Jump Game II [2, 3, 1, 1, 4] */}
              <text x="24" y="48" fill="#58a6ff" fontSize="11" fontWeight="700">
                1) Jump Game II: nums = [2, 3, 1, 1, 4]
              </text>

              {[
                { idx: 0, val: 2, color: "#58a6ff", fill: "#13233a" },
                { idx: 1, val: 3, color: "#3fb950", fill: "#12261e" },
                { idx: 2, val: 1, color: "#3fb950", fill: "#12261e" },
                { idx: 3, val: 1, color: "#d29922", fill: "#2a200e" },
                { idx: 4, val: 4, color: "#d29922", fill: "#2a200e" },
              ].map((cell, k) => {
                const x = 36 + k * 84;
                return (
                  <g key={k}>
                    <rect
                      x={x}
                      y="60"
                      width="64"
                      height="36"
                      rx="6"
                      fill={cell.fill}
                      stroke={cell.color}
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + 32}
                      y="82"
                      fill="#e6edf3"
                      fontSize="12"
                      fontWeight="700"
                      textAnchor="middle"
                    >
                      {cell.val}
                    </text>
                    <text x={x + 32} y="109" fill="#6e7681" fontSize="9" textAnchor="middle">
                      idx {cell.idx}
                    </text>
                  </g>
                );
              })}

              {/* Jump 1 arc: 0 -> [1..2] */}
              <path
                d="M 68 60 Q 152 38 236 60"
                fill="none"
                stroke="#58a6ff"
                strokeWidth="1.6"
                strokeDasharray="4 2"
              />
              <text x="480" y="74" fill="#3fb950" fontSize="10" fontWeight="700">
                Jump 1: [1..2] (end=2)
              </text>
              <text x="480" y="92" fill="#d29922" fontSize="10" fontWeight="700">
                Jump 2: [3..4] (end=4, done!)
              </text>

              {/* Divider */}
              <line x1="24" y1="124" x2="656" y2="124" stroke="#30363d" strokeWidth="1" />

              {/* Bottom Section: Gas Station net tank */}
              <text x="24" y="144" fill="#d29922" fontSize="11" fontWeight="700">
                2) Gas Station: net = [-2, -2, -2, +3, +3]
              </text>

              {[
                { idx: 0, net: "-2", tank: "-2 → 0", ok: false },
                { idx: 1, net: "-2", tank: "-2 → 0", ok: false },
                { idx: 2, net: "-2", tank: "-2 → 0", ok: false },
                { idx: 3, net: "+3", tank: "tank=3", ok: true },
                { idx: 4, net: "+3", tank: "tank=6", ok: true },
              ].map((st, k) => {
                const x = 36 + k * 124;
                const stroke = st.ok ? "#3fb950" : "#f85149";
                const fill = st.ok ? "#12261e" : "#261316";
                return (
                  <g key={k}>
                    <rect
                      x={x}
                      y="156"
                      width="108"
                      height="52"
                      rx="6"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth="1.4"
                    />
                    <text
                      x={x + 54}
                      y="174"
                      fill="#e6edf3"
                      fontSize="10"
                      fontWeight="700"
                      textAnchor="middle"
                    >
                      i={st.idx} ({st.net})
                    </text>
                    <text
                      x={x + 54}
                      y="191"
                      fill={stroke}
                      fontSize="10"
                      fontWeight="600"
                      textAnchor="middle"
                    >
                      {st.tank}
                    </text>
                    <text
                      x={x + 54}
                      y="204"
                      fill="#8b949e"
                      fontSize="9"
                      textAnchor="middle"
                    >
                      {st.ok ? "valid start=3" : `start→${st.idx + 1}`}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 3: PRODUCTION JAVA TEMPLATES & TRANSCRIPT TRICKS
       ================================================================ */
    {
      id: "greedyTemplates",
      labelText: "Pattern 22 · Templates",
      labelColor: tokens.accent,
      title: "Greedy Approach — Production Java Templates & Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Jump Game I — Reachability Horizon</h3>
          <pre className="ds-pre">
            <code>{`public boolean canJump(int[] nums) {
    int maxJump = 0;
    for (int i = 0; i < nums.length; i++) {
        if (i > maxJump) return false;                 // stranded before index i
        maxJump = Math.max(maxJump, i + nums[i]);      // greedy horizon extension
        if (maxJump >= nums.length - 1) return true;   // early exit on target reach
    }
    return true;
}`}</code>
          </pre>

          <h3 className="ds-h3">2. Jump Game II — Implicit BFS Jump Windows</h3>
          <pre className="ds-pre">
            <code>{`public int jump(int[] nums) {
    int jumps = 0, end = 0, maxJump = 0;
    // Stop at nums.length - 2: never jump FROM the last index
    for (int i = 0; i < nums.length - 1; i++) {
        maxJump = Math.max(maxJump, i + nums[i]);
        if (i == end) {
            jumps++;
            end = maxJump;
            if (end >= nums.length - 1) break;
        }
    }
    return jumps;
}`}</code>
          </pre>

          <h3 className="ds-h3">3. Gas Station — Total Feasibility + Local Reset</h3>
          <pre className="ds-pre">
            <code>{`public int canCompleteCircuit(int[] gas, int[] cost) {
    int totalGas = 0, totalCost = 0;
    for (int i = 0; i < gas.length; i++) {
        totalGas += gas[i];
        totalCost += cost[i];
    }
    if (totalGas < totalCost) return -1;

    int start = 0, tank = 0;
    for (int i = 0; i < gas.length; i++) {
        tank += gas[i] - cost[i];
        if (tank < 0) {
            tank = 0;
            start = i + 1; // none of [start..i] can cross station i
        }
    }
    return start;
}`}</code>
          </pre>

          <h3 className="ds-h3">4. Two-Pointer Greedy — Assign Cookies</h3>
          <pre className="ds-pre">
            <code>{`public int findContentChildren(int[] g, int[] s) {
    Arrays.sort(g);
    Arrays.sort(s);
    int i = 0, j = 0;
    while (i < g.length && j < s.length) {
        if (s[j] >= g[i]) i++; // cookie s[j] satisfies child i
        j++;                   // consume or discard cookie s[j]
    }
    return i;
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Invariants</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">
                  Stop Jump Game II at <code className="ds-code">n - 2</code>:
                </strong>{" "}
                If the loop runs up to <code className="ds-code">n - 1</code>, landing{" "}
                <code className="ds-code">end</code> on the last index triggers an extra{" "}
                <code className="ds-code">jumps++</code> at <code className="ds-code">i == n - 1</code>.
                Looping <code className="ds-code">i &lt; nums.length - 1</code> handles single-element
                arrays (<code className="ds-code">[0]</code> → <code className="ds-code">0</code>{" "}
                jumps) automatically.
              </li>
              <li>
                <strong className="ds-strong">Why Gas Station never backtracks to k ∈ [start..i]:</strong>{" "}
                If starting at <code className="ds-code">start</code> ran dry at{" "}
                <code className="ds-code">i</code>, you entered every intermediate station{" "}
                <code className="ds-code">k</code> with <code className="ds-code">tank &gt;= 0</code>.
                Starting fresh at <code className="ds-code">k</code> with{" "}
                <code className="ds-code">tank = 0</code> gives strictly less fuel, so{" "}
                <code className="ds-code">k</code> would also fail at or before{" "}
                <code className="ds-code">i</code>. Jumping straight to{" "}
                <code className="ds-code">i + 1</code> is 100% lossless.
              </li>
              <li>
                <strong className="ds-strong">No circular modulo needed in Gas Station:</strong>{" "}
                Once <code className="ds-code">totalGas &gt;= totalCost</code> is verified, the
                remaining suffix <code className="ds-code">[start..n-1]</code> accumulates enough
                surplus to cover the prefix deficit <code className="ds-code">[0..start-1]</code>{" "}
                in one linear pass.
              </li>
              <li>
                <strong className="ds-strong">Sort-then-match for resource allocation:</strong>{" "}
                In Assign Cookies or Interval Scheduling, sorting exposes the tightest valid match
                so large resources are never wasted on small demands.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Single-element inputs:</strong>{" "}
                <code className="ds-code">nums = [0]</code> must return{" "}
                <code className="ds-code">true</code> in Jump Game I and{" "}
                <code className="ds-code">0</code> in Jump Game II.
              </li>
              <li>
                <strong className="ds-strong">Checking reachability before updating maxJump:</strong>{" "}
                In Jump Game I, always check <code className="ds-code">if (i &gt; maxJump)</code>{" "}
                <em>before</em> computing <code className="ds-code">i + nums[i]</code>; otherwise
                an unreachable non-zero element would falsely extend{" "}
                <code className="ds-code">maxJump</code>.
              </li>
              <li>
                <strong className="ds-strong">Forgetting global deficit check in Gas Station:</strong>{" "}
                Without <code className="ds-code">if (totalGas &lt; totalCost) return -1</code>,
                the second loop would return a bogus <code className="ds-code">start</code> index
                even when no circuit is possible.
              </li>
              <li>
                <strong className="ds-strong">Applying greedy without proof:</strong> Always test a
                small counterexample (like coins <code className="ds-code">[1, 3, 4]</code> for
                target <code className="ds-code">6</code>) before committing to greedy over DP.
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
      id: "greedyProblems",
      labelText: "Pattern 22 · Canonical",
      labelColor: tokens.accent,
      title: "Greedy Approach — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={DP_GREEDY_GROUPS} accent={tokens.accent} />,
    },
  ],
};
