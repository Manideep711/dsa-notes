import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const BFS_GROUPS = [
  {
    pattern: "Tree BFS (Level Order)",
    summary:
      "Use a FIFO Queue and snapshot q.size() per level to process nodes strictly by depth, find shortest paths to leaves, or aggregate per-level metrics.",
    problems: [
      {
        id: "pat-bfs-1",
        title: "102. Binary Tree Level Order Traversal",
        url: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
        complexity: "O(N) time · O(W) space",
        hint: "Capture int size = q.size() at the start of each while iteration so inner loop processes exactly one level.",
        approach:
          "Offer root to Queue. In each outer loop, pop size nodes, add their values to the current level list, and enqueue their non-null children.",
        code: `class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int size = q.size();
            List<Integer> level = new ArrayList<>(size);
            for (int i = 0; i < size; i++) {
                TreeNode cur = q.poll();
                level.add(cur.val);
                if (cur.left != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
            res.add(level);
        }
        return res;
    }
}`,
      },
      {
        id: "pat-bfs-2",
        title: "103. Binary Tree Zigzag Level Order Traversal",
        url: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
        complexity: "O(N) time · O(W) space",
        hint: "Keep standard left-to-right queue enqueueing, and alternate appending at the end vs index 0 (LinkedList.addFirst) on odd levels.",
        approach:
          "Maintain boolean leftToRight = true. On each level, use a LinkedList<Integer>: addLast(cur.val) if leftToRight, else addFirst(cur.val). Flip leftToRight after each level.",
        code: `class Solution {
    public List<List<Integer>> zigzagLevelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        boolean leftToRight = true;
        while (!q.isEmpty()) {
            int size = q.size();
            LinkedList<Integer> level = new LinkedList<>();
            for (int i = 0; i < size; i++) {
                TreeNode cur = q.poll();
                if (leftToRight) level.addLast(cur.val);
                else level.addFirst(cur.val);
                if (cur.left != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
            res.add(level);
            leftToRight = !leftToRight;
        }
        return res;
    }
}`,
      },
      {
        id: "pat-bfs-3",
        title: "111. Minimum Depth of Binary Tree",
        url: "https://leetcode.com/problems/minimum-depth-of-binary-tree/",
        complexity: "O(N) time · O(W) space",
        hint: "BFS visits nodes in increasing order of depth, so the very first leaf you encounter gives the minimum depth immediately.",
        approach:
          "Start at depth = 1 with root in Queue. For each level, if a polled node has left == null && right == null, return depth immediately. Increment depth after each level.",
        code: `class Solution {
    public int minDepth(TreeNode root) {
        if (root == null) return 0;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        int depth = 1;
        while (!q.isEmpty()) {
            int size = q.size();
            for (int i = 0; i < size; i++) {
                TreeNode cur = q.poll();
                if (cur.left == null && cur.right == null) return depth;
                if (cur.left != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
            depth++;
        }
        return depth;
    }
}`,
      },
      {
        id: "pat-bfs-4",
        title: "1161. Maximum Level Sum of a Binary Tree",
        url: "https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/",
        complexity: "O(N) time · O(W) space",
        hint: "Sum all node values per level during BFS, and initialize bestSum = Integer.MIN_VALUE since node values can be negative.",
        approach:
          "Track level = 1, bestLevel = 1, bestSum = Integer.MIN_VALUE. For each level, accumulate sum over q.size() nodes; if sum > bestSum, update bestSum and bestLevel.",
        code: `class Solution {
    public int maxLevelSum(TreeNode root) {
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        int level = 1, bestLevel = 1, bestSum = Integer.MIN_VALUE;
        while (!q.isEmpty()) {
            int size = q.size(), sum = 0;
            for (int i = 0; i < size; i++) {
                TreeNode cur = q.poll();
                sum += cur.val;
                if (cur.left != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
            if (sum > bestSum) {
                bestSum = sum;
                bestLevel = level;
            }
            level++;
        }
        return bestLevel;
    }
}`,
      },
    ],
  },
];

export const treeBfsPatternTab = {
  id: "treeBfs",
  label: "Tree BFS (Level Order)",
  colorVar: tokens.accent3,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "bfsMentalModel",
      labelText: "Pattern 17 · Mental Model",
      labelColor: tokens.accent3,
      title: "Tree BFS — Queue FIFO & Level-Snapshot Invariant",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            While Depth-First Search (DFS) plunges down a single branch before backtracking (e.g.,{" "}
            <code className="ds-code">1 → 2 → 4 → 5 → 3 → 6 → 7</code>),{" "}
            <strong className="ds-strong">Breadth-First Search (BFS)</strong> sweeps the tree{" "}
            <strong className="ds-strong">level by level</strong> from top to bottom and left to
            right (<code className="ds-code">[1]</code>, <code className="ds-code">[2, 3]</code>,{" "}
            <code className="ds-code">[4, 5, 6, 7]</code>). Because trees have no cycles, we never
            need a <code className="ds-code">visited</code> set—a single{" "}
            <strong className="ds-strong">FIFO Queue</strong> (insert at the rear, remove from the
            front) naturally orders nodes by increasing depth.
          </p>

          <h3 className="ds-h3">The 4-Step Execution Loop</h3>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">Guard &amp; Seed the Queue:</strong> Return immediately
              if <code className="ds-code">root == null</code>; otherwise enqueue{" "}
              <code className="ds-code">q.offer(root)</code> as Level 1.
            </li>
            <li>
              <strong className="ds-strong">Snapshot Level Width:</strong> At the start of each{" "}
              <code className="ds-code">while (!q.isEmpty())</code> iteration, capture{" "}
              <code className="ds-code">int size = q.size()</code>. This freezes the exact count
              of nodes belonging to the current level before any children are enqueued.
            </li>
            <li>
              <strong className="ds-strong">Poll &amp; Expand Strictly <code className="ds-code">size</code> Times:</strong>{" "}
              Run <code className="ds-code">for (int i = 0; i &lt; size; i++)</code>, poll{" "}
              <code className="ds-code">cur = q.poll()</code>, process{" "}
              <code className="ds-code">cur.val</code>, and push non-null{" "}
              <code className="ds-code">cur.left</code> and{" "}
              <code className="ds-code">cur.right</code> to the rear of the Queue.
            </li>
            <li>
              <strong className="ds-strong">Commit Level &amp; Advance State:</strong> Append the
              level list (or compare the level sum), increment <code className="ds-code">depth++</code>{" "}
              or <code className="ds-code">level++</code>, and flip any direction flag before the
              next snapshot.
            </li>
          </ol>

          <div className="callout info">
            <div className="callout-label">When to Use Tree BFS</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Explicit level grouping:</strong> Level order
                traversal, zigzag traversal, or level averages where output is partitioned by depth.
              </li>
              <li>
                <strong className="ds-strong">Shortest path / nearest target:</strong> Finding the
                minimum depth to a leaf node—BFS discovers the shallowest leaf first and
                short-circuits immediately.
              </li>
              <li>
                <strong className="ds-strong">Per-level extrema or boundary views:</strong> Maximum
                level sum, right-side view (<code className="ds-code">i == size - 1</code>), or
                largest value in each tree row.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Complexity Profile — Time O(N) vs Space O(W)</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Time Complexity:</strong>{" "}
                <span className="tc tc-n">O(N)</span> — every node is enqueued once and polled
                once, with <span className="tc tc-1">O(1)</span> work per node.
              </li>
              <li>
                <strong className="ds-strong">Space Complexity:</strong>{" "}
                <span className="tc tc-n">O(W)</span> where <code className="ds-code">W</code> is
                the maximum width of any level. In a complete binary tree, the bottom level holds{" "}
                <code className="ds-code">N / 2</code> nodes, so worst-case space is{" "}
                <span className="tc tc-n">O(N)</span> (unlike DFS, which uses{" "}
                <code className="ds-code">O(H)</code> stack space).
              </li>
            </ul>
          </div>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 700 265"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="20" y="24" fill="#8b949e" fontSize="12" fontWeight="600">
                BFS Level-Snapshot Invariant — Freezing size = q.size() at Level 2
              </text>

              {/* Level Bands */}
              <rect x="18" y="38" width="370" height="52" rx="6" fill="#161b22" stroke="#30363d" strokeDasharray="4 3" />
              <text x="28" y="54" fill="#8b949e" fontSize="10">Level 1 (size=1)</text>

              <rect x="18" y="102" width="370" height="62" rx="6" fill="#12261e" stroke="#3fb950" strokeWidth="1.3" strokeDasharray="4 3" />
              <text x="28" y="118" fill="#3fb950" fontSize="10" fontWeight="700">Level 2 (size=2) ← active loop</text>

              <rect x="18" y="176" width="370" height="68" rx="6" fill="#121d2f" stroke="#58a6ff" strokeDasharray="4 3" />
              <text x="28" y="192" fill="#58a6ff" fontSize="10">Level 3 (enqueued for next round)</text>

              {/* Edges */}
              <line x1="215" y1="68" x2="145" y2="132" stroke="#484f58" strokeWidth="1.6" />
              <line x1="215" y1="68" x2="285" y2="132" stroke="#484f58" strokeWidth="1.6" />
              <line x1="145" y1="138" x2="105" y2="210" stroke="#484f58" strokeWidth="1.6" />
              <line x1="145" y1="138" x2="185" y2="210" stroke="#484f58" strokeWidth="1.6" />
              <line x1="285" y1="138" x2="245" y2="210" stroke="#484f58" strokeWidth="1.6" />
              <line x1="285" y1="138" x2="325" y2="210" stroke="#484f58" strokeWidth="1.6" />

              {/* Level 1 Node */}
              <circle cx="215" cy="64" r="16" fill="#21262d" stroke="#8b949e" strokeWidth="1.6" />
              <text x="215" y="69" fill="#e6edf3" fontSize="13" fontWeight="700" textAnchor="middle">1</text>

              {/* Level 2 Nodes */}
              {[
                { val: "2", cx: 145 },
                { val: "3", cx: 285 },
              ].map((n) => (
                <g key={n.val}>
                  <circle cx={n.cx} cy="136" r="16" fill="#12261e" stroke="#3fb950" strokeWidth="2" />
                  <text x={n.cx} y="141" fill="#e6edf3" fontSize="13" fontWeight="700" textAnchor="middle">
                    {n.val}
                  </text>
                </g>
              ))}

              {/* Level 3 Nodes */}
              {[
                { val: "4", cx: 105 },
                { val: "5", cx: 185 },
                { val: "6", cx: 245 },
                { val: "7", cx: 325 },
              ].map((n) => (
                <g key={n.val}>
                  <circle cx={n.cx} cy="214" r="15" fill="#121d2f" stroke="#58a6ff" strokeWidth="1.6" />
                  <text x={n.cx} y="219" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">
                    {n.val}
                  </text>
                </g>
              ))}

              {/* FIFO Queue Panel */}
              <rect x="408" y="38" width="274" height="206" rx="8" fill="#161b22" stroke="#30363d" />
              <text x="422" y="60" fill="#e6edf3" fontSize="11.5" fontWeight="700">
                FIFO Queue State (during Level 2)
              </text>

              <text x="422" y="84" fill="#8b949e" fontSize="10.5">
                1. Snapshot before loop:
              </text>
              <rect x="422" y="92" width="110" height="28" rx="5" fill="#12261e" stroke="#3fb950" />
              <text x="477" y="110" fill="#3fb950" fontSize="11" fontWeight="700" textAnchor="middle">
                [ 2 , 3 ]  size=2
              </text>

              <text x="422" y="140" fill="#8b949e" fontSize="10.5">
                2. Poll 2 → offer(4, 5); Poll 3 → offer(6, 7):
              </text>
              <rect x="422" y="148" width="246" height="30" rx="5" fill="#121d2f" stroke="#58a6ff" />
              <text x="545" y="167" fill="#58a6ff" fontSize="11" fontWeight="700" textAnchor="middle">
                Front → [ 4 , 5 , 6 , 7 ] ← Rear
              </text>

              <text x="422" y="200" fill="#d29922" fontSize="10.5" fontWeight="600">
                Loop stops at i == 2!
              </text>
              <text x="422" y="218" fill="#8b949e" fontSize="10">
                Nodes 4..7 wait for next while() pass,
              </text>
              <text x="422" y="232" fill="#8b949e" fontSize="10">
                where size = q.size() becomes 4.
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
      id: "bfsVariants",
      labelText: "Pattern 17 · Variants & Trace",
      labelColor: tokens.accent3,
      title: "BFS Variants & Step-by-Step Dry Run",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <p className="ds-p">
            Almost every Tree BFS interview question shares the exact same outer{" "}
            <code className="ds-code">while (!q.isEmpty())</code> and{" "}
            <code className="ds-code">int size = q.size()</code> skeleton. Only{" "}
            <strong className="ds-strong">what happens inside or right after the inner loop</strong>{" "}
            changes across the five core variants:
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-card-title">1. Standard Level Order (LC 102)</div>
              <div className="prop-card-body">
                Allocate <code className="ds-code">new ArrayList&lt;&gt;(size)</code> per level,
                append <code className="ds-code">cur.val</code>, and push{" "}
                <code className="ds-code">res.add(level)</code> after the inner loop.
              </div>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">2. Zigzag Level Order (LC 103)</div>
              <div className="prop-card-body">
                Keep Queue order strictly left-to-right; use{" "}
                <code className="ds-code">LinkedList&lt;Integer&gt;</code> and toggle{" "}
                <code className="ds-code">addLast</code> (even) vs{" "}
                <code className="ds-code">addFirst</code> (odd) via{" "}
                <code className="ds-code">leftToRight = !leftToRight</code>.
              </div>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">3. Minimum Depth (LC 111)</div>
              <div className="prop-card-body">
                Start <code className="ds-code">depth = 1</code>. The moment a polled node satisfies{" "}
                <code className="ds-code">cur.left == null &amp;&amp; cur.right == null</code>,{" "}
                <code className="ds-code">return depth</code> immediately without scanning deeper
                levels.
              </div>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">4. Maximum Level Sum (LC 1161)</div>
              <div className="prop-card-body">
                Accumulate <code className="ds-code">sum += cur.val</code> across all{" "}
                <code className="ds-code">size</code> nodes, then <em>after</em> the inner loop
                compare <code className="ds-code">sum &gt; bestSum</code> (init{" "}
                <code className="ds-code">Integer.MIN_VALUE</code>).
              </div>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">5. Right Side View (LC 199)</div>
              <div className="prop-card-body">
                Run standard left-to-right BFS; whenever{" "}
                <code className="ds-code">i == size - 1</code> (the rightmost node of the current
                level), add <code className="ds-code">cur.val</code> to the answer.
              </div>
            </div>
          </div>

          <h3 className="ds-h3">Dry Run on [3, 9, 20, null, null, 15, 7]</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Level</th>
                <th>q.size()</th>
                <th>Polled</th>
                <th>Enqueued</th>
                <th>Queue After</th>
                <th>Std vs Zigzag Output</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1 (L→R)</td>
                <td>1</td>
                <td>3</td>
                <td>9, 20</td>
                <td>[9, 20]</td>
                <td>[3] vs [3]</td>
              </tr>
              <tr>
                <td>2 (R→L)</td>
                <td>2</td>
                <td>9, 20</td>
                <td>15, 7 (from 20)</td>
                <td>[15, 7]</td>
                <td>[9, 20] vs [20, 9]</td>
              </tr>
              <tr>
                <td>3 (L→R)</td>
                <td>2</td>
                <td>15, 7</td>
                <td>—</td>
                <td>[] (empty)</td>
                <td>[15, 7] vs [15, 7]</td>
              </tr>
            </tbody>
          </table>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 700 220"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="20" y="24" fill="#8b949e" fontSize="12" fontWeight="600">
                Zigzag Insertion (addFirst vs addLast) &amp; Min-Depth Early Return
              </text>

              {/* Tree */}
              <line x1="160" y1="58" x2="95" y2="112" stroke="#484f58" strokeWidth="1.6" />
              <line x1="160" y1="58" x2="225" y2="112" stroke="#484f58" strokeWidth="1.6" />
              <line x1="225" y1="118" x2="180" y2="174" stroke="#484f58" strokeWidth="1.6" />
              <line x1="225" y1="118" x2="270" y2="174" stroke="#484f58" strokeWidth="1.6" />

              <circle cx="160" cy="56" r="16" fill="#121d2f" stroke="#58a6ff" strokeWidth="1.8" />
              <text x="160" y="61" fill="#e6edf3" fontSize="13" fontWeight="700" textAnchor="middle">3</text>

              <circle cx="95" cy="116" r="16" fill="#12261e" stroke="#3fb950" strokeWidth="2.2" />
              <text x="95" y="121" fill="#e6edf3" fontSize="13" fontWeight="700" textAnchor="middle">9</text>
              <text x="54" y="120" fill="#3fb950" fontSize="10" fontWeight="700" textAnchor="end">
                1st leaf!
              </text>

              <circle cx="225" cy="116" r="16" fill="#2b1d12" stroke="#d29922" strokeWidth="1.8" />
              <text x="225" y="121" fill="#e6edf3" fontSize="13" fontWeight="700" textAnchor="middle">20</text>

              <circle cx="180" cy="176" r="15" fill="#161b22" stroke="#8b949e" strokeWidth="1.5" />
              <text x="180" y="181" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">15</text>

              <circle cx="270" cy="176" r="15" fill="#161b22" stroke="#8b949e" strokeWidth="1.5" />
              <text x="270" y="181" fill="#e6edf3" fontSize="12" fontWeight="700" textAnchor="middle">7</text>

              {/* Right Panel: Zigzag & MinDepth */}
              <rect x="320" y="42" width="360" height="82" rx="7" fill="#161b22" stroke="#30363d" />
              <text x="334" y="62" fill="#d29922" fontSize="11" fontWeight="700">
                Zigzag LinkedList (Queue stays L → R!)
              </text>
              <text x="334" y="80" fill="#e6edf3" fontSize="10.5">
                L1 (leftToRight=true):  addLast(3)        → [3]
              </text>
              <text x="334" y="97" fill="#e6edf3" fontSize="10.5">
                L2 (leftToRight=false): addFirst(9), (20) → [20, 9]
              </text>
              <text x="334" y="114" fill="#e6edf3" fontSize="10.5">
                L3 (leftToRight=true):  addLast(15), (7)  → [15, 7]
              </text>

              <rect x="320" y="134" width="360" height="66" rx="7" fill="#12261e" stroke="#3fb950" />
              <text x="334" y="154" fill="#3fb950" fontSize="11" fontWeight="700">
                Min Depth Early Return (LC 111)
              </text>
              <text x="334" y="172" fill="#e6edf3" fontSize="10.5">
                At depth=2, polling 9 sees left==null &amp;&amp; right==null.
              </text>
              <text x="334" y="189" fill="#8b949e" fontSize="10.5">
                Returns 2 immediately — 15 &amp; 7 are never visited.
              </text>
            </svg>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 3: PRODUCTION JAVA TEMPLATES & TRANSCRIPT TRICKS
       ================================================================ */
    {
      id: "bfsTemplates",
      labelText: "Pattern 17 · Templates & Tricks",
      labelColor: tokens.accent3,
      title: "Production Java Templates & Edge-Case Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Standard Level Order (LC 102)</h3>
          <pre className="ds-pre">
            <code>{`public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> res = new ArrayList<>();
    if (root == null) return res;
    Queue<TreeNode> q = new ArrayDeque<>();
    q.offer(root);
    while (!q.isEmpty()) {
        int size = q.size();
        List<Integer> level = new ArrayList<>(size);
        for (int i = 0; i < size; i++) {
            TreeNode cur = q.poll();
            level.add(cur.val);
            if (cur.left != null) q.offer(cur.left);
            if (cur.right != null) q.offer(cur.right);
        }
        res.add(level);
    }
    return res;
}`}</code>
          </pre>

          <h3 className="ds-h3">2. Zigzag Level Order (LC 103)</h3>
          <pre className="ds-pre">
            <code>{`public List<List<Integer>> zigzagLevelOrder(TreeNode root) {
    List<List<Integer>> res = new ArrayList<>();
    if (root == null) return res;
    Queue<TreeNode> q = new ArrayDeque<>();
    q.offer(root);
    boolean leftToRight = true;
    while (!q.isEmpty()) {
        int size = q.size();
        LinkedList<Integer> level = new LinkedList<>();
        for (int i = 0; i < size; i++) {
            TreeNode cur = q.poll();
            if (leftToRight) level.addLast(cur.val);
            else level.addFirst(cur.val);
            if (cur.left != null) q.offer(cur.left);
            if (cur.right != null) q.offer(cur.right);
        }
        res.add(level);
        leftToRight = !leftToRight;
    }
    return res;
}`}</code>
          </pre>

          <h3 className="ds-h3">3. Minimum Depth Early Return (LC 111) &amp; Max Level Sum (LC 1161)</h3>
          <pre className="ds-pre">
            <code>{`// LC 111: Minimum Depth — return on the very first leaf
public int minDepth(TreeNode root) {
    if (root == null) return 0;
    Queue<TreeNode> q = new ArrayDeque<>();
    q.offer(root);
    int depth = 1;
    while (!q.isEmpty()) {
        int size = q.size();
        for (int i = 0; i < size; i++) {
            TreeNode cur = q.poll();
            if (cur.left == null && cur.right == null) return depth;
            if (cur.left != null) q.offer(cur.left);
            if (cur.right != null) q.offer(cur.right);
        }
        depth++;
    }
    return depth;
}

// LC 1161: Maximum Level Sum — compare AFTER the level loop completes
public int maxLevelSum(TreeNode root) {
    Queue<TreeNode> q = new ArrayDeque<>();
    q.offer(root);
    int level = 1, bestLevel = 1, bestSum = Integer.MIN_VALUE;
    while (!q.isEmpty()) {
        int size = q.size(), sum = 0;
        for (int i = 0; i < size; i++) {
            TreeNode cur = q.poll();
            sum += cur.val;
            if (cur.left != null) q.offer(cur.left);
            if (cur.right != null) q.offer(cur.right);
        }
        if (sum > bestSum) {
            bestSum = sum;
            bestLevel = level;
        }
        level++;
    }
    return bestLevel;
}`}</code>
          </pre>

          <h3 className="ds-h3">4. Right Side View (LC 199)</h3>
          <pre className="ds-pre">
            <code>{`public List<Integer> rightSideView(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    if (root == null) return res;
    Queue<TreeNode> q = new ArrayDeque<>();
    q.offer(root);
    while (!q.isEmpty()) {
        int size = q.size();
        for (int i = 0; i < size; i++) {
            TreeNode cur = q.poll();
            if (i == size - 1) res.add(cur.val); // rightmost node of this level
            if (cur.left != null) q.offer(cur.left);
            if (cur.right != null) q.offer(cur.right);
        }
    }
    return res;
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Insights</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Freeze <code className="ds-code">int size = q.size()</code> before the inner loop:</strong>{" "}
                Never write <code className="ds-code">i &lt; q.size()</code> directly in the{" "}
                <code className="ds-code">for</code> condition—enqueuing children mutates{" "}
                <code className="ds-code">q.size()</code> mid-iteration and merges adjacent levels.
              </li>
              <li>
                <strong className="ds-strong">Keep Queue insertion order constant in Zigzag:</strong>{" "}
                Always enqueue <code className="ds-code">left</code> then{" "}
                <code className="ds-code">right</code>; reverse only the output list via{" "}
                <code className="ds-code">LinkedList.addFirst</code> vs{" "}
                <code className="ds-code">addLast</code> in <span className="tc tc-1">O(1)</span>{" "}
                per element.
              </li>
              <li>
                <strong className="ds-strong">Prefer <code className="ds-code">ArrayDeque</code> over <code className="ds-code">LinkedList</code> for the Queue:</strong>{" "}
                <code className="ds-code">ArrayDeque</code> avoids per-node wrapper allocations and
                has better CPU cache locality (just guard against <code className="ds-code">null</code>{" "}
                elements).
              </li>
              <li>
                <strong className="ds-strong">BFS short-circuits on Minimum Depth:</strong> Unlike
                DFS, which must explore all root-to-leaf paths, BFS stops at the very first leaf
                in the shallowest level.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Checking <code className="ds-code">sum &gt; bestSum</code> inside the inner loop:</strong>{" "}
                In Maximum Level Sum, comparing inside the <code className="ds-code">for</code>{" "}
                loop tests partial prefix sums of a level rather than the full level sum—always
                compare <em>after</em> the inner loop finishes.
              </li>
              <li>
                <strong className="ds-strong">Initializing <code className="ds-code">bestSum = 0</code>:</strong>{" "}
                If all nodes in the tree have negative values, <code className="ds-code">0</code>{" "}
                will never be beaten. Always initialize{" "}
                <code className="ds-code">bestSum = Integer.MIN_VALUE</code>.
              </li>
              <li>
                <strong className="ds-strong">Missing <code className="ds-code">root == null</code> guard:</strong>{" "}
                Calling <code className="ds-code">q.offer(null)</code> on an{" "}
                <code className="ds-code">ArrayDeque</code> throws a{" "}
                <code className="ds-code">NullPointerException</code>.
              </li>
              <li>
                <strong className="ds-strong">Forgetting to enqueue children in aggregate variants:</strong>{" "}
                Even when you only need a sum or count per level, you must still{" "}
                <code className="ds-code">offer(cur.left)</code> and{" "}
                <code className="ds-code">offer(cur.right)</code> inside the inner loop.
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
      id: "bfsProblems",
      labelText: "Pattern 17 · Canonical",
      labelColor: tokens.accent3,
      title: "Tree BFS — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={BFS_GROUPS} accent={tokens.accent3} />,
    },
  ],
};
