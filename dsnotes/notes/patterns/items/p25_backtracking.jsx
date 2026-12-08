import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const DP_BT_GROUPS = [
  {
    pattern: "Backtracking",
    summary:
      "Explore all valid decision paths via Choose -> Recurse -> Unchoose (undo state/visited mark) when all combinations, subsets, or paths are needed.",
    problems: [
      {
        id: "pat-dp-13",
        title: "Subsets (LC 78)",
        url: "https://leetcode.com/problems/subsets/",
        complexity: "O(N * 2^N) time · O(N) recursion space",
        hint: "At each index, either pick nums[i] and recurse to i + 1, then remove it (undo) and continue.",
        approach:
          "Add a snapshot of curr at every recursive call, then loop i from start..n-1: add nums[i], recurse(i + 1), and remove the last element.",
        code: `class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        backtrack(0, nums, new ArrayList<>(), res);
        return res;
    }

    private void backtrack(int start, int[] nums, List<Integer> curr, List<List<Integer>> res) {
        res.add(new ArrayList<>(curr));
        for (int i = start; i < nums.length; i++) {
            curr.add(nums[i]);
            backtrack(i + 1, nums, curr, res);
            curr.remove(curr.size() - 1);
        }
    }
}`,
      },
      {
        id: "pat-dp-14",
        title: "Rat in a Maze Problem - I (GFG)",
        url: "https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1",
        complexity: "O(4^(N^2)) time · O(N^2) space",
        hint: "Maintain a visited[][] matrix. Before recursing into (nr, nc), mark visited[r][c] = true; after returning, unmark visited[r][c] = false.",
        approach:
          "Explore D, L, R, U in lexicographical order from (0, 0) to (n - 1, n - 1). Only step into cells that are in bounds, open (maze[nr][nc] == 1), and unvisited; unmark visited on backtrack.",
        code: `class Solution {
    public ArrayList<String> ratInMaze(int[][] maze) {
        ArrayList<String> res = new ArrayList<>();
        int n = maze.length;
        if (maze[0][0] == 0 || maze[n - 1][n - 1] == 0) return res;

        boolean[][] vis = new boolean[n][n];
        solve(0, 0, n, maze, vis, new StringBuilder(), res);
        return res;
    }

    private void solve(int r, int c, int n, int[][] maze, boolean[][] vis,
                       StringBuilder path, ArrayList<String> res) {
        if (r == n - 1 && c == n - 1) {
            res.add(path.toString());
            return;
        }
        int[] dr = {1, 0, 0, -1};
        int[] dc = {0, -1, 1, 0};
        char[] dir = {'D', 'L', 'R', 'U'};

        vis[r][c] = true;
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr >= 0 && nc >= 0 && nr < n && nc < n
                    && maze[nr][nc] == 1 && !vis[nr][nc]) {
                path.append(dir[k]);
                solve(nr, nc, n, maze, vis, path, res);
                path.deleteCharAt(path.length() - 1);
            }
        }
        vis[r][c] = false;
    }
}`,
      },
      {
        id: "pat-dp-15",
        title: "Combination Sum (LC 39)",
        url: "https://leetcode.com/problems/combination-sum/",
        complexity: "O(2^T * K) time · O(T) space",
        hint: "Since each candidate can be reused unlimited times, pass i (not i + 1) when picking candidates[i], and prune when remaining target < 0.",
        approach:
          "Backtrack with remaining target. When rem == 0, record a copy of curr; when rem < 0, prune immediately. Otherwise try each candidate from start onward.",
        code: `class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> res = new ArrayList<>();
        backtrack(0, target, candidates, new ArrayList<>(), res);
        return res;
    }

    private void backtrack(int start, int rem, int[] cand,
                           List<Integer> curr, List<List<Integer>> res) {
        if (rem == 0) {
            res.add(new ArrayList<>(curr));
            return;
        }
        if (rem < 0) return;

        for (int i = start; i < cand.length; i++) {
            curr.add(cand[i]);
            backtrack(i, rem - cand[i], cand, curr, res);
            curr.remove(curr.size() - 1);
        }
    }
}`,
      },
      {
        id: "pat-dp-16",
        title: "Permutations (LC 46)",
        url: "https://leetcode.com/problems/permutations/",
        complexity: "O(N * N!) time · O(N) space",
        hint: "Use boolean[] used to track which elements are already in the current permutation, and unmark used[i] = false after returning.",
        approach:
          "At each position, try every unused element: mark used[i] = true, append nums[i], recurse until curr.size() == nums.length, then pop and unmark.",
        code: `class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        backtrack(nums, new boolean[nums.length], new ArrayList<>(), res);
        return res;
    }

    private void backtrack(int[] nums, boolean[] used,
                           List<Integer> curr, List<List<Integer>> res) {
        if (curr.size() == nums.length) {
            res.add(new ArrayList<>(curr));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            curr.add(nums[i]);
            backtrack(nums, used, curr, res);
            curr.remove(curr.size() - 1);
            used[i] = false;
        }
    }
}`,
      },
    ],
  },
];

export const backtrackingPatternTab = {
  id: "dpBacktrack",
  label: "Backtracking",
  colorVar: tokens.accent4,
  sections: [
    {
      id: "dpBacktrackMentalModel",
      labelText: "Mental Model",
      labelColor: tokens.accent4,
      title: "Backtracking — Decision Trees, Choose–Explore–Unchoose & Pruning",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Backtracking</strong> is a controlled
            depth-first search (DFS) over an implicit{" "}
            <strong className="ds-strong">decision tree</strong>. Instead of
            materializing every candidate configuration upfront, you build one
            partial solution incrementally: try a{" "}
            <strong className="ds-strong">choice</strong>,{" "}
            <strong className="ds-strong">explore</strong> deeper recursively,
            and the moment a path cannot lead to a valid solution—or after a
            complete solution is recorded—<strong className="ds-strong">unchoose</strong>{" "}
            (undo/remove that state change) and try the next possibility until
            all options are exhausted. Compared to standard recursion or DP,
            backtracking adds that explicit{" "}
            <strong className="ds-strong">undo step</strong> after the recursive
            call returns so sibling branches start from a clean slate.
          </p>

          <div className="callout info">
            <div className="callout-label">When to Use (Signal Clues)</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Enumerate All Valid Solutions:</strong>{" "}
                &ldquo;Return all subsets / permutations / combinations / valid
                maze paths&rdquo; (classic examples: <strong className="ds-strong">Subsets</strong>,{" "}
                <strong className="ds-strong">Rat in a Maze</strong>,{" "}
                <strong className="ds-strong">N-Queens</strong>,{" "}
                <strong className="ds-strong">Sudoku Solver</strong>).
              </li>
              <li>
                <strong className="ds-strong">Step-by-Step Decision Making:</strong>{" "}
                Every step asks a binary or multi-way question—<strong className="ds-strong">pick or skip</strong>{" "}
                (yes/no) or <strong className="ds-strong">which direction next</strong>.
              </li>
              <li>
                <strong className="ds-strong">Strict Rules &amp; Constraint Pruning:</strong>{" "}
                Constraints like <em>&ldquo;must not repeat&rdquo;</em>,{" "}
                <em>&ldquo;must be unique&rdquo;</em>, or{" "}
                <em>&ldquo;cannot revisit a cell in the same path&rdquo;</em> let
                you prune immediately when <code className="ds-code">rem &lt; 0</code>,
                out-of-bounds, blocked cell <code className="ds-code">0</code>, or
                already visited.
              </li>
              <li>
                <strong className="ds-strong">Small Input Bounds:</strong>{" "}
                <code className="ds-code">N &lt;= 15..20</code> (subsets{" "}
                <span className="tc tc-bad">O(N · 2^N)</span>) or{" "}
                <code className="ds-code">N &lt;= 8..10</code> (permutations{" "}
                <span className="tc tc-bad">O(N · N!)</span>, grid paths{" "}
                <span className="tc tc-bad">O(4^(N²))</span>).
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">The 3-Step Backtracking Loop</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-title">1. Choose</div>
              <div className="prop-desc">
                Mutate shared state before recursing:{" "}
                <code className="ds-code">curr.add(nums[i])</code>,{" "}
                <code className="ds-code">used[i] = true</code>,{" "}
                <code className="ds-code">path.append(dir[k])</code>, or{" "}
                <code className="ds-code">vis[r][c] = true</code>.
              </div>
            </div>
            <div className="prop-card">
              <div className="prop-title">2. Explore</div>
              <div className="prop-desc">
                Recurse to the next decision level:{" "}
                <code className="ds-code">i + 1</code> (subsets),{" "}
                <code className="ds-code">i</code> (reusable combinations),{" "}
                <code className="ds-code">0..n-1</code> (permutations), or{" "}
                <code className="ds-code">(nr, nc)</code> (grid paths).
              </div>
            </div>
            <div className="prop-card">
              <div className="prop-title">3. Unchoose (Undo)</div>
              <div className="prop-desc">
                Restore shared state immediately after the recursive call
                returns:{" "}
                <code className="ds-code">curr.remove(curr.size() - 1)</code>,{" "}
                <code className="ds-code">used[i] = false</code>, or{" "}
                <code className="ds-code">vis[r][c] = false</code>.
              </div>
            </div>
          </div>

          <h3 className="ds-h3">Pruning vs. Brute Force &amp; Related Paradigms</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Technique</th>
                <th>Goal</th>
                <th>Visited / State Undo?</th>
                <th>Branch Termination</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong className="ds-strong">Brute Force</strong>
                </td>
                <td>Generate every possible configuration, filter at leaf</td>
                <td>Generates full tree</td>
                <td>Only at maximum depth</td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">Backtracking</strong>
                </td>
                <td>Enumerate all valid solutions / paths</td>
                <td>
                  <strong className="ds-strong">Yes</strong> — undo choice &amp;{" "}
                  <code className="ds-code">vis[r][c] = false</code>
                </td>
                <td>
                  <strong className="ds-strong">Prunes early</strong> when
                  constraints fail
                </td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">Flood Fill / Graph DFS</strong>
                </td>
                <td>Reachability / connected components</td>
                <td>
                  <strong className="ds-strong">No</strong> — keep{" "}
                  <code className="ds-code">vis[r][c] = true</code>
                </td>
                <td>Stops when cell already visited</td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">Dynamic Programming</strong>
                </td>
                <td>Single optimal value or total count</td>
                <td>No path reconstruction needed</td>
                <td>Memoizes overlapping subproblems</td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">
            Visual — Subsets Decision Tree &amp; Choose–Explore–Unchoose Lifecycle
          </h3>
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 220"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
                display: "block",
              }}
            >
              <text x="18" y="22" fill="#8b949e" fontSize="11" fontWeight="700">
                SUBSETS DECISION TREE: nums = [1, 2, 3] (Partial)
              </text>

              {/* Edges from [] */}
              <line x1="170" y1="54" x2="72" y2="104" stroke="#3fb950" strokeWidth="1.8" />
              <line x1="170" y1="54" x2="170" y2="104" stroke="#58a6ff" strokeWidth="1.8" />
              <line x1="170" y1="54" x2="268" y2="104" stroke="#d29922" strokeWidth="1.8" />

              {/* Edges from [1] */}
              <line x1="72" y1="126" x2="46" y2="172" stroke="#bc8cff" strokeWidth="1.8" />
              <line x1="72" y1="126" x2="112" y2="172" stroke="#3fb950" strokeWidth="1.6" strokeDasharray="3,3" />

              {/* Edge from [2] */}
              <line x1="170" y1="126" x2="170" y2="172" stroke="#58a6ff" strokeWidth="1.8" />

              <text x="108" y="76" fill="#3fb950" fontSize="9.5">+1</text>
              <text x="176" y="82" fill="#58a6ff" fontSize="9.5">+2</text>
              <text x="228" y="76" fill="#d29922" fontSize="9.5">+3</text>
              <text x="44" y="152" fill="#bc8cff" fontSize="9">+2</text>
              <text x="96" y="152" fill="#3fb950" fontSize="9">+3</text>
              <text x="176" y="152" fill="#58a6ff" fontSize="9">+3</text>

              {/* Root */}
              <rect x="140" y="34" width="60" height="26" rx="6" fill="#161b22" stroke="#8b949e" strokeWidth="1.5" />
              <text x="170" y="51" fill="#f0f6fc" fontSize="11" fontWeight="700" textAnchor="middle">[]</text>

              {/* Level 1 */}
              <rect x="44" y="102" width="56" height="26" rx="6" fill="#238636" fillOpacity="0.22" stroke="#3fb950" strokeWidth="1.5" />
              <text x="72" y="119" fill="#f0f6fc" fontSize="11" fontWeight="700" textAnchor="middle">[1]</text>

              <rect x="142" y="102" width="56" height="26" rx="6" fill="#1f6feb" fillOpacity="0.22" stroke="#58a6ff" strokeWidth="1.5" />
              <text x="170" y="119" fill="#f0f6fc" fontSize="11" fontWeight="700" textAnchor="middle">[2]</text>

              <rect x="240" y="102" width="56" height="26" rx="6" fill="#9e6a03" fillOpacity="0.22" stroke="#d29922" strokeWidth="1.5" />
              <text x="268" y="119" fill="#f0f6fc" fontSize="11" fontWeight="700" textAnchor="middle">[3]</text>

              {/* Level 2 */}
              <rect x="14" y="170" width="64" height="26" rx="6" fill="#8957e5" fillOpacity="0.25" stroke="#bc8cff" strokeWidth="1.5" />
              <text x="46" y="187" fill="#f0f6fc" fontSize="10.5" fontWeight="700" textAnchor="middle">[1, 2]</text>

              <rect x="86" y="170" width="64" height="26" rx="6" fill="#238636" fillOpacity="0.18" stroke="#3fb950" strokeWidth="1.3" />
              <text x="118" y="187" fill="#f0f6fc" fontSize="10.5" fontWeight="700" textAnchor="middle">[1, 3]</text>

              <rect x="156" y="170" width="64" height="26" rx="6" fill="#1f6feb" fillOpacity="0.18" stroke="#58a6ff" strokeWidth="1.3" />
              <text x="188" y="187" fill="#f0f6fc" fontSize="10.5" fontWeight="700" textAnchor="middle">[2, 3]</text>

              {/* Divider */}
              <line x1="316" y1="16" x2="316" y2="204" stroke="#21262d" strokeWidth="1.5" strokeDasharray="4,4" />

              {/* Right: Choose -> Explore -> Unchoose + Pruning */}
              <text x="336" y="22" fill="#bc8cff" fontSize="11" fontWeight="700">
                CHOOSE -&gt; EXPLORE -&gt; UNCHOOSE
              </text>

              <rect x="336" y="38" width="326" height="36" rx="7" fill="#161b22" stroke="#3fb950" strokeWidth="1.4" />
              <text x="348" y="60" fill="#3fb950" fontSize="10.5">
                1. Choose:   curr.add(1)       -&gt; curr=[1]
              </text>

              <rect x="336" y="84" width="326" height="36" rx="7" fill="#161b22" stroke="#58a6ff" strokeWidth="1.4" />
              <text x="348" y="106" fill="#58a6ff" fontSize="10.5">
                2. Explore:  backtrack(i + 1)  -&gt; [1,2], [1,2,3]
              </text>

              <rect x="336" y="130" width="326" height="36" rx="7" fill="#161b22" stroke="#f85149" strokeWidth="1.4" />
              <text x="348" y="152" fill="#ffa198" fontSize="10.5">
                3. Unchoose: curr.removeLast() -&gt; curr=[]
              </text>

              <rect x="336" y="176" width="326" height="28" rx="6" fill="#f85149" fillOpacity="0.1" stroke="#f85149" strokeWidth="1" strokeDasharray="3,3" />
              <text x="348" y="194" fill="#8b949e" fontSize="9.8">
                Prune invalid branches early (rem &lt; 0 / vis[nr][nc])
              </text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "dpBacktrackVariants",
      labelText: "Variants & Dry Run",
      labelColor: tokens.accent4,
      title: "Core Backtracking Variants, Trace Table & Rat in a Maze",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">The 4 Canonical Backtracking Variants</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Variant</th>
                <th>Loop Start &amp; Next Index</th>
                <th>State Guard</th>
                <th>When to Snapshot</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong className="ds-strong">Subsets (LC 78)</strong>
                </td>
                <td>
                  <code className="ds-code">i = start .. n-1</code>, recurse{" "}
                  <code className="ds-code">i + 1</code>
                </td>
                <td>None (each index used at most once)</td>
                <td>
                  <strong className="ds-strong">Every node</strong> on entry
                </td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">Combination Sum (LC 39)</strong>
                </td>
                <td>
                  <code className="ds-code">i = start .. n-1</code>, recurse{" "}
                  <code className="ds-code">i</code> (reuse allowed)
                </td>
                <td>
                  Prune immediately if{" "}
                  <code className="ds-code">rem &lt; 0</code>
                </td>
                <td>
                  When <code className="ds-code">rem == 0</code>
                </td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">Permutations (LC 46)</strong>
                </td>
                <td>
                  <code className="ds-code">i = 0 .. n-1</code> (order matters)
                </td>
                <td>
                  <code className="ds-code">boolean[] used</code> (skip if{" "}
                  <code className="ds-code">used[i]</code>)
                </td>
                <td>
                  When <code className="ds-code">curr.size() == n</code>
                </td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">Rat in a Maze (GFG)</strong>
                </td>
                <td>
                  <code className="ds-code">k = 0..3</code> in{" "}
                  <code className="ds-code">D, L, R, U</code> order
                </td>
                <td>
                  In-bounds, <code className="ds-code">maze[nr][nc] == 1</code>,{" "}
                  <code className="ds-code">!vis[nr][nc]</code>
                </td>
                <td>
                  When <code className="ds-code">(r, c) == (n-1, n-1)</code>
                </td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">
            Step-by-Step Trace Table — Subsets (<code className="ds-code">nums = [1, 2]</code>)
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>Call / Action</th>
                <th>curr</th>
                <th>res</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>
                  Enter <code className="ds-code">backtrack(0)</code> &rarr; snapshot
                </td>
                <td>
                  <code className="ds-code">[]</code>
                </td>
                <td>
                  <code className="ds-code">[[]]</code>
                </td>
              </tr>
              <tr>
                <td>2</td>
                <td>
                  <code className="ds-code">i = 0</code>: Choose{" "}
                  <code className="ds-code">1</code>, recurse{" "}
                  <code className="ds-code">backtrack(1)</code> &rarr; snapshot
                </td>
                <td>
                  <code className="ds-code">[1]</code>
                </td>
                <td>
                  <code className="ds-code">[[], [1]]</code>
                </td>
              </tr>
              <tr>
                <td>3</td>
                <td>
                  <code className="ds-code">i = 1</code>: Choose{" "}
                  <code className="ds-code">2</code>, recurse{" "}
                  <code className="ds-code">backtrack(2)</code> &rarr; snapshot
                </td>
                <td>
                  <code className="ds-code">[1, 2]</code>
                </td>
                <td>
                  <code className="ds-code">[[], [1], [1, 2]]</code>
                </td>
              </tr>
              <tr>
                <td>4</td>
                <td>
                  Loop ends at <code className="ds-code">start = 2</code>; return
                  &amp; <strong className="ds-strong">unchoose</strong>{" "}
                  <code className="ds-code">2</code>
                </td>
                <td>
                  <code className="ds-code">[1]</code>
                </td>
                <td>
                  <code className="ds-code">[[], [1], [1, 2]]</code>
                </td>
              </tr>
              <tr>
                <td>5</td>
                <td>
                  Return to <code className="ds-code">start = 0</code> &amp;{" "}
                  <strong className="ds-strong">unchoose</strong>{" "}
                  <code className="ds-code">1</code>
                </td>
                <td>
                  <code className="ds-code">[]</code>
                </td>
                <td>
                  <code className="ds-code">[[], [1], [1, 2]]</code>
                </td>
              </tr>
              <tr>
                <td>6</td>
                <td>
                  <code className="ds-code">i = 1</code>: Choose{" "}
                  <code className="ds-code">2</code>, recurse{" "}
                  <code className="ds-code">backtrack(2)</code> &rarr; snapshot,
                  then unchoose <code className="ds-code">2</code>
                </td>
                <td>
                  <code className="ds-code">[2] &rarr; []</code>
                </td>
                <td>
                  <code className="ds-code">[[], [1], [1, 2], [2]]</code>
                </td>
              </tr>
            </tbody>
          </table>

          <div className="callout info">
            <div className="callout-label">Why the For-Loop Matters (e.g. [1, 2, 3] &rarr; [1, 3])</div>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              We first plunge depth-first:{" "}
              <code className="ds-code">[] &rarr; [1] &rarr; [1, 2] &rarr; [1, 2, 3]</code>.
              Once index hits <code className="ds-code">n</code>, we backtrack by
              removing <code className="ds-code">3</code> and then removing{" "}
              <code className="ds-code">2</code>. Because the loop at{" "}
              <code className="ds-code">[1]</code> resumes at{" "}
              <code className="ds-code">i = 2</code>, it skips{" "}
              <code className="ds-code">2</code> and appends{" "}
              <code className="ds-code">3</code> to form{" "}
              <code className="ds-code">[1, 3]</code>—generating every combination
              of remaining elements in <span className="tc tc-bad">O(N · 2^N)</span>{" "}
              time.
            </p>
          </div>

          <h3 className="ds-h3">
            Rat in a Maze — Lexicographical <code className="ds-code">D, L, R, U</code> &amp; Visited Unmarking
          </h3>
          <p className="ds-p">
            In <strong className="ds-strong">Rat in a Maze</strong>, we must
            return all paths from <code className="ds-code">(0, 0)</code> to{" "}
            <code className="ds-code">(n - 1, n - 1)</code> in{" "}
            <strong className="ds-strong">lexicographical order</strong>, where{" "}
            <code className="ds-code">0</code> is a blocked cell and{" "}
            <code className="ds-code">1</code> is a free cell, and the rat
            cannot revisit any cell within the same path. Trying directions in
            the exact order{" "}
            <code className="ds-code">&apos;D&apos;, &apos;L&apos;, &apos;R&apos;, &apos;U&apos;</code>{" "}
            (because <code className="ds-code">&apos;D&apos; &lt; &apos;L&apos; &lt; &apos;R&apos; &lt; &apos;U&apos;</code>
            ) guarantees sorted output without calling{" "}
            <code className="ds-code">Collections.sort(res)</code>. Marking{" "}
            <code className="ds-code">vis[r][c] = true</code> prevents cycles
            like <code className="ds-code">D &rarr; U &rarr; D</code>, while
            unmarking <code className="ds-code">vis[r][c] = false</code> on
            return lets a different path reuse the same open cell.
          </p>

          <div className="ds-steps">
            <div className="ds-step">
              <strong className="ds-strong">1. Start Guard:</strong> Begin at{" "}
              <code className="ds-code">(0, 0)</code> only if{" "}
              <code className="ds-code">maze[0][0] == 1</code> and{" "}
              <code className="ds-code">maze[n - 1][n - 1] == 1</code>.
            </div>
            <div className="ds-step">
              <strong className="ds-strong">2. 4-Way Direction Array:</strong>{" "}
              Encode <code className="ds-code">D (+1, 0)</code>,{" "}
              <code className="ds-code">L (0, -1)</code>,{" "}
              <code className="ds-code">R (0, +1)</code>,{" "}
              <code className="ds-code">U (-1, 0)</code> so each step maps
              cleanly to <code className="ds-code">(nr, nc, dir[k])</code>.
            </div>
            <div className="ds-step">
              <strong className="ds-strong">3. Validate Next Cell:</strong>{" "}
              Proceed only if <code className="ds-code">0 &lt;= nr, nc &lt; n</code>,{" "}
              <code className="ds-code">!vis[nr][nc]</code>, and{" "}
              <code className="ds-code">maze[nr][nc] == 1</code>.
            </div>
            <div className="ds-step">
              <strong className="ds-strong">4. Base Case:</strong> When{" "}
              <code className="ds-code">r == n - 1 &amp;&amp; c == n - 1</code>,
              add <code className="ds-code">path</code> to{" "}
              <code className="ds-code">res</code> and return.
            </div>
            <div className="ds-step">
              <strong className="ds-strong">5. Dual Backtrack:</strong> Undo{" "}
              <strong className="ds-strong">both</strong> the direction in{" "}
              <code className="ds-code">path</code> and{" "}
              <code className="ds-code">vis[r][c] = false</code> so sibling paths
              can pass through <code className="ds-code">(r, c)</code>.
            </div>
          </div>

          <p className="ds-p">
            <strong className="ds-strong">4&times;4 Dry Run:</strong> For{" "}
            <code className="ds-code">
              maze = [[1,0,0,0], [1,1,0,1], [1,1,0,0], [0,1,1,1]]
            </code>
            , exploring <code className="ds-code">D</code> first reaches{" "}
            <code className="ds-code">(3, 3)</code> via{" "}
            <code className="ds-code">&quot;DDRDRR&quot;</code>. After
            recording it, recursion unwinds back to{" "}
            <code className="ds-code">(1, 0)</code> (unmarking visited cells
            along the way), then tries <code className="ds-code">R</code> to{" "}
            <code className="ds-code">(1, 1)</code> and descends to discover the
            second path <code className="ds-code">&quot;DRDDRR&quot;</code>.
            Complexity: <span className="tc tc-bad">O(4^(N²))</span> time (up to
            4 directional choices across <code className="ds-code">N²</code>{" "}
            cells) and <span className="tc tc-n">O(N²)</span> space for{" "}
            <code className="ds-code">vis[][]</code> plus recursion depth.
          </p>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 210"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
                display: "block",
              }}
            >
              <text x="18" y="22" fill="#8b949e" fontSize="11" fontWeight="700">
                RAT IN A MAZE (3x3): LEXICOGRAPHICAL D -&gt; L -&gt; R -&gt; U
              </text>

              {/* 3x3 Grid at x=24..186, y=40..190 */}
              {/* Row 0 */}
              <rect x="24" y="40" width="50" height="46" rx="4" fill="#238636" fillOpacity="0.28" stroke="#3fb950" strokeWidth="1.5" />
              <text x="49" y="61" fill="#f0f6fc" fontSize="11" fontWeight="700" textAnchor="middle">1</text>
              <text x="49" y="76" fill="#3fb950" fontSize="8.5" textAnchor="middle">START</text>

              <rect x="78" y="40" width="50" height="46" rx="4" fill="#f85149" fillOpacity="0.16" stroke="#f85149" strokeWidth="1.2" />
              <text x="103" y="67" fill="#ffa198" fontSize="11" fontWeight="700" textAnchor="middle">0</text>

              <rect x="132" y="40" width="50" height="46" rx="4" fill="#161b22" stroke="#30363d" strokeWidth="1.2" />
              <text x="157" y="67" fill="#8b949e" fontSize="11" textAnchor="middle">1</text>

              {/* Row 1 */}
              <rect x="24" y="90" width="50" height="46" rx="4" fill="#1f6feb" fillOpacity="0.22" stroke="#58a6ff" strokeWidth="1.4" />
              <text x="49" y="117" fill="#f0f6fc" fontSize="11" fontWeight="700" textAnchor="middle">1</text>

              <rect x="78" y="90" width="50" height="46" rx="4" fill="#1f6feb" fillOpacity="0.22" stroke="#58a6ff" strokeWidth="1.4" />
              <text x="103" y="117" fill="#f0f6fc" fontSize="11" fontWeight="700" textAnchor="middle">1</text>

              <rect x="132" y="90" width="50" height="46" rx="4" fill="#1f6feb" fillOpacity="0.22" stroke="#58a6ff" strokeWidth="1.4" />
              <text x="157" y="117" fill="#f0f6fc" fontSize="11" fontWeight="700" textAnchor="middle">1</text>

              {/* Row 2 */}
              <rect x="24" y="140" width="50" height="46" rx="4" fill="#161b22" stroke="#30363d" strokeWidth="1.2" />
              <text x="49" y="167" fill="#8b949e" fontSize="11" textAnchor="middle">1</text>

              <rect x="78" y="140" width="50" height="46" rx="4" fill="#bc8cff" fillOpacity="0.22" stroke="#bc8cff" strokeWidth="1.4" />
              <text x="103" y="167" fill="#f0f6fc" fontSize="11" fontWeight="700" textAnchor="middle">1</text>

              <rect x="132" y="140" width="50" height="46" rx="4" fill="#238636" fillOpacity="0.28" stroke="#3fb950" strokeWidth="1.5" />
              <text x="157" y="161" fill="#f0f6fc" fontSize="11" fontWeight="700" textAnchor="middle">1</text>
              <text x="157" y="176" fill="#3fb950" fontSize="8.5" textAnchor="middle">END</text>

              {/* Path arrows */}
              <path d="M 49 78 L 49 96" stroke="#3fb950" strokeWidth="2" />
              <path d="M 62 113 L 90 113" stroke="#58a6ff" strokeWidth="2" />
              <path d="M 116 113 L 144 113" stroke="#58a6ff" strokeWidth="2" />
              <path d="M 157 128 L 157 146" stroke="#58a6ff" strokeWidth="2" />
              <path d="M 103 128 L 103 146" stroke="#bc8cff" strokeWidth="1.8" strokeDasharray="3,2" />
              <path d="M 116 163 L 144 163" stroke="#bc8cff" strokeWidth="1.8" strokeDasharray="3,2" />

              {/* Divider */}
              <line x1="210" y1="36" x2="210" y2="196" stroke="#21262d" strokeWidth="1.5" strokeDasharray="4,4" />

              {/* Right explanation */}
              <text x="230" y="48" fill="#58a6ff" fontSize="10.5" fontWeight="700">
                Direction Order: dr={"{1,0,0,-1}"}, dc={"{0,-1,1,0}"}
              </text>

              <rect x="230" y="62" width="430" height="36" rx="6" fill="#161b22" stroke="#3fb950" strokeWidth="1.3" />
              <text x="242" y="84" fill="#3fb950" fontSize="10.2">
                1. (0,0)-&gt;(1,0)-&gt;(2,0) dead-end -&gt; backtrack to (1,0)
              </text>

              <rect x="230" y="108" width="430" height="36" rx="6" fill="#161b22" stroke="#bc8cff" strokeWidth="1.3" />
              <text x="242" y="130" fill="#bc8cff" fontSize="10.2">
                2. Try R at (1,0)-&gt;(1,1): D first -&gt; "DRDR" (Path #1)
              </text>

              <rect x="230" y="154" width="430" height="36" rx="6" fill="#161b22" stroke="#58a6ff" strokeWidth="1.3" />
              <text x="242" y="176" fill="#58a6ff" fontSize="10.2">
                3. Unmark vis[2][1]=false, try R at (1,1) -&gt; "DRRD" (#2)
              </text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "dpBacktrackTemplates",
      labelText: "Templates & Tricks",
      labelColor: tokens.accent4,
      title: "Production Java Templates, Snapshot Tricks & Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Subsets &amp; Combinations Template (Java)</h3>
          <pre className="ds-pre">
            <code>{`void backtrack(int start, int[] nums, List<Integer> curr, List<List<Integer>> res) {
    res.add(new ArrayList<>(curr)); // deep-copy snapshot!
    for (int i = start; i < nums.length; i++) {
        curr.add(nums[i]);                 // Choose
        backtrack(i + 1, nums, curr, res); // Explore (use i instead of i + 1 for reuse)
        curr.remove(curr.size() - 1);      // Unchoose
    }
}`}</code>
          </pre>

          <h3 className="ds-h3">2. Permutations Template (Java)</h3>
          <pre className="ds-pre">
            <code>{`void permute(int[] nums, boolean[] used, List<Integer> curr, List<List<Integer>> res) {
    if (curr.size() == nums.length) {
        res.add(new ArrayList<>(curr));
        return;
    }
    for (int i = 0; i < nums.length; i++) {
        if (used[i]) continue;        // Skip already-chosen element
        used[i] = true;               // Choose
        curr.add(nums[i]);
        permute(nums, used, curr, res); // Explore
        curr.remove(curr.size() - 1); // Unchoose
        used[i] = false;
    }
}`}</code>
          </pre>

          <h3 className="ds-h3">3. Grid Path Backtracking Template — Rat in a Maze (Java)</h3>
          <pre className="ds-pre">
            <code>{`static final int[] DR = {1, 0, 0, -1};
static final int[] DC = {0, -1, 1, 0};
static final char[] DIR = {'D', 'L', 'R', 'U'};

void solve(int r, int c, int n, int[][] maze, boolean[][] vis,
           StringBuilder path, ArrayList<String> res) {
    if (r == n - 1 && c == n - 1) {
        res.add(path.toString());
        return;
    }
    vis[r][c] = true; // Mark before exploring neighbors
    for (int k = 0; k < 4; k++) {
        int nr = r + DR[k], nc = c + DC[k];
        if (nr >= 0 && nc >= 0 && nr < n && nc < n
                && maze[nr][nc] == 1 && !vis[nr][nc]) {
            path.append(DIR[k]);                   // Choose direction
            solve(nr, nc, n, maze, vis, path, res);// Explore
            path.deleteCharAt(path.length() - 1);  // Unchoose direction
        }
    }
    vis[r][c] = false; // Unmark so other valid paths can reuse (r, c)
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">
              Key Tricks — Deep-Copy Snapshot &amp; Lexicographical Order
            </div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Always copy curr:</strong>{" "}
                <code className="ds-code">res.add(new ArrayList&lt;&gt;(curr))</code>{" "}
                freezes the current path. Without it, every reference in{" "}
                <code className="ds-code">res</code> points to the same mutable
                list, which ends up empty <code className="ds-code">[]</code>.
              </li>
              <li>
                <strong className="ds-strong">
                  <code className="ds-code">D, L, R, U</code> avoids sorting:
                </strong>{" "}
                Exploring directions alphabetically emits maze paths in
                lexicographical order naturally.
              </li>
              <li>
                <strong className="ds-strong">
                  Unmarking <code className="ds-code">vis[r][c] = false</code>:
                </strong>{" "}
                This single line is the exact difference between{" "}
                <strong className="ds-strong">all-paths backtracking</strong>{" "}
                and single-visit Flood Fill DFS.
              </li>
              <li>
                <strong className="ds-strong">
                  Immutable <code className="ds-code">path + dir[k]</code> vs.{" "}
                  <code className="ds-code">StringBuilder</code>:
                </strong>{" "}
                Passing <code className="ds-code">path + dir[k]</code> as a{" "}
                <code className="ds-code">String</code> parameter automatically
                reverts <code className="ds-code">path</code> when the call
                returns (zero manual undo), whereas{" "}
                <code className="ds-code">StringBuilder</code> avoids string
                allocations but requires{" "}
                <code className="ds-code">path.deleteCharAt(path.length() - 1)</code>.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Common Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">
                  Out-of-bounds crash from wrong <code className="ds-code">&amp;&amp;</code> order:
                </strong>{" "}
                Always check{" "}
                <code className="ds-code">
                  nr &gt;= 0 &amp;&amp; nc &gt;= 0 &amp;&amp; nr &lt; n &amp;&amp; nc &lt; n
                </code>{" "}
                <em>before</em> indexing{" "}
                <code className="ds-code">maze[nr][nc]</code> or{" "}
                <code className="ds-code">vis[nr][nc]</code>. Checking the
                array values first causes an{" "}
                <code className="ds-code">ArrayIndexOutOfBoundsException</code>.
              </li>
              <li>
                <strong className="ds-strong">
                  Missing start/end blocked check in Rat in a Maze:
                </strong>{" "}
                If <code className="ds-code">maze[0][0] == 0</code> or{" "}
                <code className="ds-code">maze[n - 1][n - 1] == 0</code>, return
                an empty list immediately before starting recursion.
              </li>
              <li>
                <strong className="ds-strong">
                  Forgetting to unmark <code className="ds-code">vis[][]</code> or{" "}
                  <code className="ds-code">used[]</code> (dual backtrack):
                </strong>{" "}
                Undoing only <code className="ds-code">path</code> without{" "}
                <code className="ds-code">vis[r][c] = false</code> leaves valid
                cells or elements permanently blocked for sibling branches.
              </li>
              <li>
                <strong className="ds-strong">
                  Duplicate branches on inputs with duplicates:
                </strong>{" "}
                For Subsets II or Combination Sum II, sort first and skip{" "}
                <code className="ds-code">
                  if (i &gt; start &amp;&amp; nums[i] == nums[i - 1]) continue;
                </code>
                .
              </li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "dpBacktrackPractice",
      labelText: "Practice",
      labelColor: tokens.accent4,
      title: "Canonical Problems — Backtracking",
      navLabel: "Canonical Problems",
      render: () => (
        <PatternProblems groups={DP_BT_GROUPS} accent={tokens.accent4} />
      ),
    },
  ],
};
