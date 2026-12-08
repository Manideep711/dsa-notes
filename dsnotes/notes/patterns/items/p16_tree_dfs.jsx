import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const DFS_GROUPS = [
  {
    pattern: "Tree DFS (Top-Down & Bottom-Up)",
    summary:
      "Pass accumulated state down from root to leaves (path sums, left-child flags) or aggregate subtree results bottom-up (invert, height/balance).",
    problems: [
      {
        id: "pat-dfs-1",
        title: "226. Invert Binary Tree",
        url: "https://leetcode.com/problems/invert-binary-tree/",
        complexity: "O(N) time · O(H) space",
        hint: "Swap the left and right children of every node recursively.",
        approach:
          "If root == null return null. Recursively invert root.left and root.right, swap them, and return root.",
        code: `class Solution {
    public TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        TreeNode left = invertTree(root.left);
        TreeNode right = invertTree(root.right);
        root.left = right;
        root.right = left;
        return root;
    }
}`,
      },
      {
        id: "pat-dfs-2",
        title: "404. Sum of Left Leaves",
        url: "https://leetcode.com/problems/sum-of-left-leaves/",
        complexity: "O(N) time · O(H) space",
        hint: "A node alone cannot tell if it is a left child — pass a boolean isLeft flag down, or check root.left != null && root.left.left == null && root.left.right == null.",
        approach:
          "Use a helper dfs(node, isLeft). If node == null return 0. If node is a leaf and isLeft is true, return node.val. Otherwise sum dfs(node.left, true) + dfs(node.right, false).",
        code: `class Solution {
    public int sumOfLeftLeaves(TreeNode root) {
        return dfs(root, false);
    }

    private int dfs(TreeNode node, boolean isLeft) {
        if (node == null) return 0;
        if (node.left == null && node.right == null) {
            return isLeft ? node.val : 0;
        }
        return dfs(node.left, true) + dfs(node.right, false);
    }
}`,
      },
      {
        id: "pat-dfs-3",
        title: "112. Path Sum",
        url: "https://leetcode.com/problems/path-sum/",
        complexity: "O(N) time · O(H) space",
        hint: "Subtract root.val from targetSum as you go down, and check targetSum == root.val ONLY at a true leaf node.",
        approach:
          "If root == null return false. If root.left == null && root.right == null return root.val == targetSum. Otherwise return hasPathSum(root.left, targetSum - root.val) || hasPathSum(root.right, targetSum - root.val).",
        code: `class Solution {
    public boolean hasPathSum(TreeNode root, int targetSum) {
        if (root == null) return false;
        if (root.left == null && root.right == null) {
            return root.val == targetSum;
        }
        int rem = targetSum - root.val;
        return hasPathSum(root.left, rem) || hasPathSum(root.right, rem);
    }
}`,
      },
      {
        id: "pat-dfs-4",
        title: "110. Balanced Binary Tree",
        url: "https://leetcode.com/problems/balanced-binary-tree/",
        complexity: "O(N) time · O(H) space",
        hint: "Return -1 from a bottom-up height helper as soon as any subtree is unbalanced, avoiding O(N^2) repeated height calls.",
        approach:
          "height(node) returns 0 for null, or -1 if left == -1, right == -1, or |left - right| > 1. Otherwise it returns 1 + max(left, right). The tree is balanced iff height(root) != -1.",
        code: `class Solution {
    public boolean isBalanced(TreeNode root) {
        return height(root) != -1;
    }

    private int height(TreeNode node) {
        if (node == null) return 0;
        int left = height(node.left);
        if (left == -1) return -1;
        int right = height(node.right);
        if (right == -1) return -1;
        if (Math.abs(left - right) > 1) return -1;
        return 1 + Math.max(left, right);
    }
}`,
      },
    ],
  },
];

export const treeDfsPatternTab = {
  id: "treeDfs",
  label: "Tree DFS",
  colorVar: tokens.accent2,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "treeDfsMentalModel",
      labelText: "Pattern 16 · Mental Model",
      labelColor: tokens.accent2,
      title: "Tree DFS — Top-Down vs Bottom-Up Recursion",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            Depth-First Search (DFS) on a binary tree explores a branch{" "}
            <strong className="ds-strong">all the way down to a leaf</strong> before backtracking to
            explore sibling branches. Because recursion uses the JVM call stack, each node is
            visited once in <span className="tc tc-n">O(N)</span> time while holding at most one
            root-to-leaf path in memory—giving{" "}
            <span className="tc tc-log">O(H)</span> space (<code className="ds-code">O(log N)</code>{" "}
            for a balanced tree, <code className="ds-code">O(N)</code> worst-case for a skewed
            chain).
          </p>

          <p className="ds-p">
            Every Tree DFS problem reduces to choosing the{" "}
            <strong className="ds-strong">direction of information flow</strong>:
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-card-title" style={{ color: tokens.accent2 }}>
                1. Top-Down (Parameter Passing)
              </div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Parent computes or updates state and passes it{" "}
                <strong className="ds-strong">down via function arguments</strong>. Each stack frame
                owns its own primitive copy (e.g., <code className="ds-code">rem</code> or{" "}
                <code className="ds-code">isLeft</code>), so backtracking automatically restores the
                parent&apos;s state. Ideal for root-to-leaf path checks and structural context.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title" style={{ color: tokens.accent }}>
                2. Bottom-Up (Return Values)
              </div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Children finish first and <strong className="ds-strong">return subtree results</strong>{" "}
                (heights, counts, transformed subtrees, or failure sentinels like{" "}
                <code className="ds-code">-1</code>) up to the parent. The parent combines{" "}
                <code className="ds-code">left</code> and <code className="ds-code">right</code>{" "}
                answers in postorder. Ideal for height, diameter, and subtree validation.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">The 4-Step Recursive DFS Blueprint</h3>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">Base Case (<code className="ds-code">node == null</code>):</strong>{" "}
              Define what an empty subtree contributes—<code className="ds-code">null</code> for tree
              construction/inversion, <code className="ds-code">0</code> for sums/heights, or{" "}
              <code className="ds-code">false</code> for path existence.
            </li>
            <li>
              <strong className="ds-strong">Leaf / Early-Exit Check (when required):</strong> For
              root-to-leaf problems, explicitly test{" "}
              <code className="ds-code">node.left == null &amp;&amp; node.right == null</code> so
              internal nodes with a single child are never mistaken for leaves.
            </li>
            <li>
              <strong className="ds-strong">Recurse Left &amp; Right:</strong> Either pass updated
              state downward (Top-Down) or collect subtree return values (Bottom-Up). Short-circuit
              early with <code className="ds-code">||</code> or a <code className="ds-code">-1</code>{" "}
              sentinel when a single branch decides the answer.
            </li>
            <li>
              <strong className="ds-strong">Combine &amp; Backtrack:</strong> Aggregate left and
              right results at the current node (swap pointers, sum values, or{" "}
              <code className="ds-code">1 + Math.max(left, right)</code>) and return up the stack.
            </li>
          </ol>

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
              <text x="20" y="22" fill="#8b949e" fontSize="11.5" fontWeight="600">
                Information Flow in Tree DFS: Top-Down Parameters vs Bottom-Up Returns
              </text>

              {/* Divider */}
              <line x1="340" y1="36" x2="340" y2="220" stroke="#30363d" strokeWidth="1.2" strokeDasharray="4 4" />

              {/* LEFT PANEL: TOP-DOWN */}
              <text x="170" y="48" fill="#58a6ff" fontSize="11.5" fontWeight="700" textAnchor="middle">
                Top-Down (Path Sum = 22)
              </text>

              {/* Edges */}
              <line x1="170" y1="78" x2="115" y2="124" stroke="#58a6ff" strokeWidth="1.6" />
              <line x1="115" y1="124" x2="80" y2="174" stroke="#58a6ff" strokeWidth="1.6" />
              <line x1="115" y1="124" x2="155" y2="174" stroke="#30363d" strokeWidth="1.3" />

              {/* Nodes */}
              <circle cx="170" cy="78" r="16" fill="#121d2f" stroke="#58a6ff" strokeWidth="1.8" />
              <text x="170" y="82" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">5</text>

              <circle cx="115" cy="124" r="16" fill="#121d2f" stroke="#58a6ff" strokeWidth="1.8" />
              <text x="115" y="128" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">4</text>

              <circle cx="80" cy="174" r="16" fill="#12261e" stroke="#3fb950" strokeWidth="2" />
              <text x="80" y="178" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">13</text>

              <circle cx="155" cy="174" r="15" fill="#161b22" stroke="#484f58" strokeWidth="1.3" />
              <text x="155" y="178" fill="#8b949e" fontSize="11" textAnchor="middle">1</text>

              {/* Downward parameter labels */}
              <text x="200" y="76" fill="#79c0ff" fontSize="10">rem=22</text>
              <text x="122" y="102" fill="#79c0ff" fontSize="10" textAnchor="end">22−5=17</text>
              <text x="82" y="150" fill="#79c0ff" fontSize="10" textAnchor="end">17−4=13</text>
              <text x="80" y="206" fill="#3fb950" fontSize="10" fontWeight="700" textAnchor="middle">
                leaf: 13 == 13 → true
              </text>

              {/* RIGHT PANEL: BOTTOM-UP */}
              <text x="510" y="48" fill="#d2a8ff" fontSize="11.5" fontWeight="700" textAnchor="middle">
                Bottom-Up (Height &amp; Balance)
              </text>

              {/* Edges */}
              <line x1="510" y1="78" x2="455" y2="124" stroke="#d2a8ff" strokeWidth="1.6" />
              <line x1="510" y1="78" x2="565" y2="124" stroke="#d2a8ff" strokeWidth="1.6" />
              <line x1="455" y1="124" x2="420" y2="174" stroke="#d2a8ff" strokeWidth="1.6" />

              {/* Nodes */}
              <circle cx="510" cy="78" r="16" fill="#1f172b" stroke="#d2a8ff" strokeWidth="1.8" />
              <text x="510" y="82" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">1</text>

              <circle cx="455" cy="124" r="16" fill="#1f172b" stroke="#d2a8ff" strokeWidth="1.8" />
              <text x="455" y="128" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">2</text>

              <circle cx="565" cy="124" r="16" fill="#161b22" stroke="#484f58" strokeWidth="1.5" />
              <text x="565" y="128" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">3</text>

              <circle cx="420" cy="174" r="16" fill="#161b22" stroke="#484f58" strokeWidth="1.5" />
              <text x="420" y="178" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">4</text>

              {/* Upward return labels */}
              <text x="420" y="206" fill="#d2a8ff" fontSize="10" textAnchor="middle">ret h=1</text>
              <text x="492" y="148" fill="#d2a8ff" fontSize="10">ret h=2</text>
              <text x="565" y="155" fill="#d2a8ff" fontSize="10" textAnchor="middle">ret h=1</text>
              <text x="542" y="78" fill="#3fb950" fontSize="10" fontWeight="700">
                |2−1|≤1 → h=3
              </text>
            </svg>
          </div>

          <div className="callout info">
            <div className="callout-label">When to Use Tree DFS</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Root-to-leaf path decisions:</strong> Testing whether
                a path satisfies a target sum, collecting paths, or tracking ancestor-to-descendant
                properties.
              </li>
              <li>
                <strong className="ds-strong">Subtree-defined properties:</strong> Height, balance
                verification, inverting children, or aggregating values from left/right subtrees.
              </li>
              <li>
                <strong className="ds-strong">Memory-constrained deep trees:</strong> DFS uses{" "}
                <span className="tc tc-log">O(H)</span> stack space, whereas BFS can hold up to{" "}
                <code className="ds-code">N / 2</code> nodes in its queue on the widest level.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">When NOT to Use Recursive Tree DFS</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Minimum depth / shortest root-to-leaf path:</strong>{" "}
                DFS explores an entire deep branch before noticing a shallow leaf on the other side;
                BFS stops at the very first leaf level.
              </li>
              <li>
                <strong className="ds-strong">Level-by-level grouping:</strong> Zigzag order,
                level averages, or right-side view are cleaner and more natural with a BFS queue.
              </li>
            </ul>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 2: VARIANTS & DRY RUN
       ================================================================ */
    {
      id: "treeDfsVariantsDryRun",
      labelText: "Pattern 16 · Variants",
      labelColor: tokens.accent2,
      title: "Tree DFS — Core Variants, Optimization & Dry Run",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">1. Structural Mutation — Invert Binary Tree (LC 226)</h3>
          <p className="ds-p">
            Given root <code className="ds-code">[4, 2, 7, 1, 3, 6, 9]</code>, inverting swaps the
            left and right subtrees at every node to produce{" "}
            <code className="ds-code">[4, 7, 2, 9, 6, 3, 1]</code>. You can swap{" "}
            <strong className="ds-strong">bottom-up</strong> (invert left subtree, invert right
            subtree, then swap pointers) or <strong className="ds-strong">top-down</strong> (swap{" "}
            <code className="ds-code">root.left</code> and <code className="ds-code">root.right</code>{" "}
            first via a <code className="ds-code">temp</code> reference, then recurse into both
            children). Both run in <span className="tc tc-n">O(N)</span> time and{" "}
            <span className="tc tc-log">O(H)</span> stack space.
          </p>

          <h3 className="ds-h3">2. Structural Context — Sum of Left Leaves (LC 404)</h3>
          <p className="ds-p">
            A node alone cannot tell whether it is a left child or right child of its parent. For
            example, in <code className="ds-code">[3, 9, 20, null, null, 15, 7]</code>, both{" "}
            <code className="ds-code">9</code> and <code className="ds-code">15</code> are leaves,
            and both are left children—giving <code className="ds-code">9 + 15 = 24</code>, while{" "}
            <code className="ds-code">7</code> is ignored because it is a right leaf. Two equivalent
            DFS designs solve this cleanly:
          </p>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Top-Down Flag (<code className="ds-code">isLeft</code>):</strong>{" "}
              Pass <code className="ds-code">true</code> when recursing left and{" "}
              <code className="ds-code">false</code> when recursing right; at any leaf, return{" "}
              <code className="ds-code">isLeft ? node.val : 0</code>.
            </li>
            <li>
              <strong className="ds-strong">Parent Look-Ahead:</strong> At each node, check{" "}
              <code className="ds-code">
                root.left != null &amp;&amp; root.left.left == null &amp;&amp; root.left.right ==
                null
              </code>{" "}
              to add <code className="ds-code">root.left.val</code>, then sum recursive calls on{" "}
              <code className="ds-code">root.left</code> and{" "}
              <code className="ds-code">root.right</code>.
            </li>
          </ul>

          <h3 className="ds-h3">3. Root-to-Leaf Target — Path Sum Dry Run (LC 112)</h3>
          <p className="ds-p">
            Rather than carrying an extra <code className="ds-code">currentSum</code> parameter,
            subtract <code className="ds-code">root.val</code> from{" "}
            <code className="ds-code">targetSum</code> on every downward step. Trace{" "}
            <code className="ds-code">targetSum = 22</code> on{" "}
            <code className="ds-code">[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1]</code>:
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Call</th>
                <th>Node</th>
                <th>rem (in)</th>
                <th>Leaf?</th>
                <th>Action / Next Call</th>
                <th>Return</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>5</td>
                <td>22</td>
                <td>No</td>
                <td>rem = 22 − 5 = 17 → go left (4)</td>
                <td>waits on left || right</td>
              </tr>
              <tr>
                <td>2</td>
                <td>4</td>
                <td>17</td>
                <td>No</td>
                <td>rem = 17 − 4 = 13 → go left (11)</td>
                <td>waits on left || right</td>
              </tr>
              <tr>
                <td>3</td>
                <td>11</td>
                <td>13</td>
                <td>No</td>
                <td>rem = 13 − 11 = 2 → go left (7)</td>
                <td>waits on left || right</td>
              </tr>
              <tr>
                <td>4</td>
                <td>7</td>
                <td>2</td>
                <td>Yes</td>
                <td>Check 7 == 2 (false); backtrack to node 11 (rem = 2)</td>
                <td>false</td>
              </tr>
              <tr>
                <td>5</td>
                <td>2</td>
                <td>2</td>
                <td>Yes</td>
                <td>Check 2 == 2 (true!) → short-circuit || up the stack</td>
                <td>
                  <strong className="ds-strong" style={{ color: tokens.accent }}>
                    true
                  </strong>
                </td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">
            4. Avoiding O(N²) Trap — Balanced Binary Tree &amp; the -1 Sentinel (LC 110)
          </h3>
          <p className="ds-p">
            A tree is height-balanced if for <strong className="ds-strong">every</strong> node,{" "}
            <code className="ds-code">|height(left) - height(right)| &lt;= 1</code>. The naive
            top-down approach calls <code className="ds-code">findHeight(root.left)</code> and{" "}
            <code className="ds-code">findHeight(root.right)</code> at every node, then recursively
            validates <code className="ds-code">isBalanced(root.left)</code> and{" "}
            <code className="ds-code">isBalanced(root.right)</code>. Because child heights are
            recomputed from scratch at every level, a skewed tree degrades to{" "}
            <span className="tc tc-bad">O(N²)</span>.
          </p>
          <p className="ds-p">
            The <span className="tc tc-n">O(N)</span> fix computes height{" "}
            <strong className="ds-strong">bottom-up in a single postorder pass</strong> and
            overloads the return value with a <code className="ds-code">-1</code> sentinel:
            whenever a subtree is unbalanced (or receives <code className="ds-code">-1</code> from
            either child), it immediately returns <code className="ds-code">-1</code> without
            evaluating further siblings.
          </p>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 220"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="20" y="22" fill="#8b949e" fontSize="11.5" fontWeight="600">
                Balanced Binary Tree — O(N) Bottom-Up "-1" Sentinel Short-Circuit
              </text>

              {/* Edges */}
              <line x1="220" y1="64" x2="140" y2="114" stroke="#f85149" strokeWidth="1.8" />
              <line x1="220" y1="64" x2="300" y2="114" stroke="#30363d" strokeWidth="1.3" strokeDasharray="4 3" />
              <line x1="140" y1="114" x2="90" y2="168" stroke="#3fb950" strokeWidth="1.6" />

              {/* Nodes */}
              <circle cx="220" cy="64" r="17" fill="#2b1417" stroke="#f85149" strokeWidth="2" />
              <text x="220" y="68" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">1</text>

              <circle cx="140" cy="114" r="17" fill="#12261e" stroke="#3fb950" strokeWidth="1.8" />
              <text x="140" y="118" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">2</text>

              <circle cx="90" cy="168" r="17" fill="#12261e" stroke="#3fb950" strokeWidth="1.8" />
              <text x="90" y="172" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">3</text>

              <circle cx="300" cy="114" r="17" fill="#161b22" stroke="#484f58" strokeWidth="1.3" />
              <text x="300" y="118" fill="#6e7681" fontSize="11" textAnchor="middle">null</text>

              {/* Return annotations */}
              <text x="90" y="202" fill="#3fb950" fontSize="10" textAnchor="middle">
                L=0, R=0 → ret 1
              </text>
              <text x="186" y="128" fill="#3fb950" fontSize="10">
                L=1, R=0 → |1−0|≤1 → ret 2
              </text>
              <text x="300" y="146" fill="#6e7681" fontSize="10" textAnchor="middle">
                ret 0
              </text>

              {/* Failure box on right */}
              <rect x="385" y="54" width="272" height="132" rx="8" fill="#161b22" stroke="#f85149" strokeWidth="1.4" />
              <text x="400" y="78" fill="#f85149" fontSize="11" fontWeight="700">
                At Root (1):
              </text>
              <text x="400" y="98" fill="#e6edf3" fontSize="10.5">
                left = 2, right = 0
              </text>
              <text x="400" y="118" fill="#f85149" fontSize="10.5">
                |2 - 0| = 2 &gt; 1 → return -1
              </text>
              <text x="400" y="142" fill="#8b949e" fontSize="10">
                Any parent seeing left == -1
              </text>
              <text x="400" y="158" fill="#8b949e" fontSize="10">
                skips right subtree &amp; returns -1.
              </text>
              <text x="400" y="176" fill="#3fb950" fontSize="10.5" fontWeight="700">
                isBalanced = (height(root) != -1)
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
      id: "treeDfsTemplatesTricks",
      labelText: "Pattern 16 · Templates",
      labelColor: tokens.accent2,
      title: "Tree DFS — Production Java Templates & Tricks",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Top-Down State Passing (Path Sum &amp; Left-Child Flag)</h3>
          <pre className="ds-pre">
            <code>{`// LC 112: Subtract node.val going down; validate ONLY at true leaves
public boolean hasPathSum(TreeNode root, int targetSum) {
    if (root == null) return false;
    if (root.left == null && root.right == null) {
        return root.val == targetSum;
    }
    int rem = targetSum - root.val;
    return hasPathSum(root.left, rem) || hasPathSum(root.right, rem);
}

// LC 404: Pass structural context (isLeft) from parent to child
public int sumOfLeftLeaves(TreeNode root) {
    return dfsLeftLeaves(root, false);
}

private int dfsLeftLeaves(TreeNode node, boolean isLeft) {
    if (node == null) return 0;
    if (node.left == null && node.right == null) {
        return isLeft ? node.val : 0;
    }
    return dfsLeftLeaves(node.left, true) + dfsLeftLeaves(node.right, false);
}`}</code>
          </pre>

          <h3 className="ds-h3">2. Bottom-Up &amp; Top-Down Tree Mutation (Invert Binary Tree)</h3>
          <pre className="ds-pre">
            <code>{`// Postorder (Bottom-Up): invert children first, then swap
public TreeNode invertTree(TreeNode root) {
    if (root == null) return null;
    TreeNode left = invertTree(root.left);
    TreeNode right = invertTree(root.right);
    root.left = right;
    root.right = left;
    return root;
}

// Preorder (Top-Down): swap children first using temp, then recurse
public TreeNode invertTreePreorder(TreeNode root) {
    if (root == null) return null;
    TreeNode temp = root.left;
    root.left = root.right;
    root.right = temp;
    invertTreePreorder(root.left);
    invertTreePreorder(root.right);
    return root;
}`}</code>
          </pre>

          <h3 className="ds-h3">3. Bottom-Up O(N) Sentinel Short-Circuit (Balanced Binary Tree)</h3>
          <pre className="ds-pre">
            <code>{`public boolean isBalanced(TreeNode root) {
    return heightOrFail(root) != -1;
}

private int heightOrFail(TreeNode node) {
    if (node == null) return 0;
    int left = heightOrFail(node.left);
    if (left == -1) return -1;               // early exit: left already unbalanced
    int right = heightOrFail(node.right);
    if (right == -1) return -1;              // early exit: right already unbalanced
    if (Math.abs(left - right) > 1) return -1; // current node violates balance
    return 1 + Math.max(left, right);
}`}</code>
          </pre>

          <h3 className="ds-h3">4. Parent Look-Ahead Variant (Sum of Left Leaves)</h3>
          <pre className="ds-pre">
            <code>{`public int sumOfLeftLeavesLookAhead(TreeNode root) {
    if (root == null) return 0;
    int sum = 0;
    if (root.left != null && root.left.left == null && root.left.right == null) {
        sum += root.left.val;
    }
    sum += sumOfLeftLeavesLookAhead(root.left);
    sum += sumOfLeftLeavesLookAhead(root.right);
    return sum;
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Insights</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Subtract from targetSum instead of carrying currentSum:</strong>{" "}
                Passing <code className="ds-code">targetSum - root.val</code> eliminates an extra
                accumulator parameter, and Java&apos;s call-by-value stack frame automatically
                restores the parent&apos;s remaining sum on backtrack.
              </li>
              <li>
                <strong className="ds-strong">Use <code className="ds-code">-1</code> as a sentinel height:</strong>{" "}
                Valid subtree heights are always <code className="ds-code">&gt;= 0</code>, so{" "}
                <code className="ds-code">-1</code> safely encodes &ldquo;unbalanced&rdquo; inside
                the same <code className="ds-code">int</code> return type—turning an{" "}
                <span className="tc tc-bad">O(N²)</span> top-down check into a single{" "}
                <span className="tc tc-n">O(N)</span> postorder pass.
              </li>
              <li>
                <strong className="ds-strong">Swap before OR after recursion in Invert Tree:</strong>{" "}
                Both preorder and postorder swaps visit every node once; avoid doing it inorder
                (swapping between left and right calls), which would invert the original left
                subtree twice and skip the original right subtree!
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Stopping at a non-leaf in Path Sum:</strong> If a node
                has one child and <code className="ds-code">rem == 0</code>, it is{" "}
                <em>not</em> a valid path. Always guard with{" "}
                <code className="ds-code">root.left == null &amp;&amp; root.right == null</code>.
              </li>
              <li>
                <strong className="ds-strong">Empty tree with <code className="ds-code">targetSum == 0</code>:</strong>{" "}
                An empty tree has zero paths, so <code className="ds-code">root == null</code> must
                return <code className="ds-code">false</code>, never{" "}
                <code className="ds-code">targetSum == 0</code>.
              </li>
              <li>
                <strong className="ds-strong">Forgetting to propagate <code className="ds-code">-1</code> upward:</strong>{" "}
                In Balanced Binary Tree, if you forget{" "}
                <code className="ds-code">if (left == -1) return -1;</code>,{" "}
                <code className="ds-code">Math.abs(-1 - right)</code> could still evaluate to{" "}
                <code className="ds-code">&lt;= 1</code> (e.g., when <code className="ds-code">right == 0</code>)
                and silently erase the failure!
              </li>
              <li>
                <strong className="ds-strong">Null dereference in Look-Ahead Left Leaves:</strong>{" "}
                Always check <code className="ds-code">root.left != null</code> before reading{" "}
                <code className="ds-code">root.left.left</code> and{" "}
                <code className="ds-code">root.left.right</code>.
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
      id: "treeDfsProblems",
      labelText: "Pattern 16 · Canonical",
      labelColor: tokens.accent2,
      title: "Tree DFS — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={DFS_GROUPS} accent={tokens.accent2} />,
    },
  ],
};
