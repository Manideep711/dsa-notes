import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const TR_GROUPS = [
  {
    pattern: "Tree Traversals (Inorder, Preorder, Postorder)",
    summary:
      "Master the three DFS orderings — Left-Root-Right (Inorder), Root-Left-Right (Preorder), Left-Right-Root (Postorder) — and basic structural recursion.",
    problems: [
      {
        id: "pat-tr-1",
        title: "94. Binary Tree Inorder Traversal",
        url: "https://leetcode.com/problems/binary-tree-inorder-traversal/",
        complexity: "O(N) time · O(H) space",
        hint: "Visit left subtree, record root.val, then visit right subtree (yields sorted order on a BST).",
        approach:
          "Recursively traverse node.left, append node.val to the result list, then traverse node.right. Base case: return when node == null.",
        code: `class Solution {
    public List<Integer> inorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        inorder(root, res);
        return res;
    }

    private void inorder(TreeNode node, List<Integer> res) {
        if (node == null) return;
        inorder(node.left, res);
        res.add(node.val);
        inorder(node.right, res);
    }
}`,
      },
      {
        id: "pat-tr-2",
        title: "144. Binary Tree Preorder Traversal",
        url: "https://leetcode.com/problems/binary-tree-preorder-traversal/",
        complexity: "O(N) time · O(H) space",
        hint: "Process the current node first (Root -> Left -> Right), ideal for cloning or serializing a tree.",
        approach:
          "Record node.val before recursing into node.left and node.right. Base case: return when node == null.",
        code: `class Solution {
    public List<Integer> preorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        preorder(root, res);
        return res;
    }

    private void preorder(TreeNode node, List<Integer> res) {
        if (node == null) return;
        res.add(node.val);
        preorder(node.left, res);
        preorder(node.right, res);
    }
}`,
      },
      {
        id: "pat-tr-3",
        title: "145. Binary Tree Postorder Traversal",
        url: "https://leetcode.com/problems/binary-tree-postorder-traversal/",
        complexity: "O(N) time · O(H) space",
        hint: "Visit both children before processing the parent (Left -> Right -> Root), ideal for bottom-up height, deletion, or subtree aggregation.",
        approach:
          "Recurse on node.left, recurse on node.right, then append node.val.",
        code: `class Solution {
    public List<Integer> postorderTraversal(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        postorder(root, res);
        return res;
    }

    private void postorder(TreeNode node, List<Integer> res) {
        if (node == null) return;
        postorder(node.left, res);
        postorder(node.right, res);
        res.add(node.val);
    }
}`,
      },
      {
        id: "pat-tr-4",
        title: "104. Maximum Depth of Binary Tree",
        url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
        complexity: "O(N) time · O(H) space",
        hint: "The depth of any node is 1 + max(depth(left), depth(right)), with 0 for null.",
        approach:
          "Use postorder recursion: return 0 if root == null; otherwise return 1 + Math.max(maxDepth(root.left), maxDepth(root.right)).",
        code: `class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}`,
      },
      {
        id: "pat-tr-5",
        title: "100. Same Tree",
        url: "https://leetcode.com/problems/same-tree/",
        complexity: "O(N) time · O(H) space",
        hint: "Compare both trees simultaneously in preorder: both null -> true, one null or values differ -> false, else recurse on left & right pairs.",
        approach:
          "If p == null && q == null return true. If p == null || q == null || p.val != q.val return false. Return isSameTree(p.left, q.left) && isSameTree(p.right, q.right).",
        code: `class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null && q == null) return true;
        if (p == null || q == null || p.val != q.val) return false;
        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
    }
}`,
      },
    ],
  },
];

export const treeTraversalsPatternTab = {
  id: "treeTraversals",
  label: "Tree Traversals",
  colorVar: tokens.accent,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "trMentalModel",
      labelText: "Pattern 15 · Mental Model",
      labelColor: tokens.accent,
      title: "Tree Anatomy, Types & Traversal Orders",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Tree</strong> is a nonlinear, hierarchical data
            structure composed of <code className="ds-code">Node</code> objects. Unlike linear
            arrays or linked lists where elements follow a single sequence, each tree node stores a{" "}
            <code className="ds-code">val</code> and references to child nodes (for a binary tree,{" "}
            <code className="ds-code">left</code> and <code className="ds-code">right</code>). Every
            connected tree with <code className="ds-code">N</code> nodes has exactly{" "}
            <code className="ds-code">N - 1</code> edges; conversely, <code className="ds-code">E</code>{" "}
            edges connect <code className="ds-code">E + 1</code> nodes.
          </p>

          <h3 className="ds-h3">Core Tree Terminology</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-title">Root, Parent, Child &amp; Siblings</div>
              <div className="prop-desc">
                The <strong className="ds-strong">Root</strong> is the topmost node with no parent.
                Nodes directly below a node are its <strong className="ds-strong">Children</strong>,
                and the node above them is their <strong className="ds-strong">Parent</strong>.
                Nodes sharing the same parent are <strong className="ds-strong">Siblings</strong>.
              </div>
            </div>
            <div className="prop-card">
              <div className="prop-title">Leaf Node &amp; Subtree</div>
              <div className="prop-desc">
                A <strong className="ds-strong">Leaf</strong> is a terminal node with zero children
                (<code className="ds-code">left == null &amp;&amp; right == null</code>). Any node
                together with all its descendants forms a self-contained{" "}
                <strong className="ds-strong">Subtree</strong>—which is why recursion fits trees
                naturally.
              </div>
            </div>
            <div className="prop-card">
              <div className="prop-title">Depth vs. Height</div>
              <div className="prop-desc">
                <strong className="ds-strong">Depth</strong> is the distance from the root down to a
                node (root depth = 0 in edges, or 1 in nodes).{" "}
                <strong className="ds-strong">Height</strong> is the longest downward path from a
                node to any leaf. The height of the root equals the height of the tree.
              </div>
            </div>
            <div className="prop-card">
              <div className="prop-title">Edges vs. Nodes</div>
              <div className="prop-desc">
                An <strong className="ds-strong">Edge</strong> is the link connecting two nodes.
                Always check whether a problem defines depth/height by{" "}
                <em>number of edges</em> (empty = -1, single node = 0) or{" "}
                <em>number of nodes</em> (LeetCode <code className="ds-code">maxDepth</code>: empty
                = 0, single node = 1).
              </div>
            </div>
          </div>

          <h3 className="ds-h3">Taxonomy of Trees</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Tree Type</th>
                <th>Structural Rule</th>
                <th>Primary Use Case</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Binary Tree</strong></td>
                <td>Every node has at most 2 children (<code className="ds-code">left</code>, <code className="ds-code">right</code>).</td>
                <td>General hierarchical data, expression trees, structural recursion.</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Binary Search Tree (BST)</strong></td>
                <td>For every node: <code className="ds-code">left &lt; root &lt; right</code> across entire subtrees.</td>
                <td><span className="tc tc-log">O(log N)</span> search/insert when balanced; Inorder yields sorted output.</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Balanced Tree (AVL)</strong></td>
                <td>Self-balancing BST where <code className="ds-code">|height(L) - height(R)| &lt;= 1</code> at every node.</td>
                <td>Guarantees <span className="tc tc-log">O(log N)</span> worst-case lookup via rotations.</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Red-Black Tree</strong></td>
                <td>Root is black; no red node has a red child; equal black-node count on every root-to-leaf path.</td>
                <td><code className="ds-code">TreeMap</code> / <code className="ds-code">TreeSet</code> in Java with fewer rotations than AVL.</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">N-ary Tree</strong></td>
                <td>Nodes can have more than 2 children (stored as <code className="ds-code">List&lt;Node&gt;</code>).</td>
                <td>Tries, file systems, DOM trees, org charts.</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Segment Tree &amp; Heap</strong></td>
                <td>Segment tree stores range aggregates <code className="ds-code">[L..R]</code>; Heap enforces parent-child priority order.</td>
                <td><span className="tc tc-log">O(log N)</span> range sum/min queries &amp; priority queues.</td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">DFS vs. BFS: The 4 Traversal Orders</h3>
          <p className="ds-p">
            Tree traversals fall into two families: <strong className="ds-strong">Depth-First Search (DFS)</strong>,
            which plunges down a branch to its deepest leaf before backtracking (using recursion or an
            explicit <code className="ds-code">Stack</code>), and{" "}
            <strong className="ds-strong">Breadth-First Search (BFS / Level-Order)</strong>, which
            visits nodes level by level using a <code className="ds-code">Queue</code>. Within DFS,
            the three canonical orders differ solely by <em>when</em> the current root is processed
            relative to its left and right subtrees:
          </p>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">Inorder (Left → Root → Right):</strong> Plunge to the
              leftmost node first, process the node, then visit the right subtree. On a valid BST,
              Inorder always produces elements in sorted ascending order.
            </li>
            <li>
              <strong className="ds-strong">Preorder (Root → Left → Right):</strong> Process the
              node immediately upon arrival, then recurse left, then right. Ideal for cloning,
              serializing, or top-down path propagation.
            </li>
            <li>
              <strong className="ds-strong">Postorder (Left → Right → Root):</strong> Process both
              children completely before handling the parent. Ideal for bottom-up computations such
              as tree height, subtree sums, and safe node deletion.
            </li>
            <li>
              <strong className="ds-strong">Level-Order / BFS (Level by Level):</strong> Enqueue the
              root, then repeatedly dequeue a node, record its value, and enqueue its non-null
              children left-to-right.
            </li>
          </ol>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 250"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="24" y="24" fill="#8b949e" fontSize="12" fontWeight="600">
                Binary Tree Anatomy &amp; DFS Traversal Outputs (N = 5 nodes, E = 4 edges)
              </text>

              {/* Edges */}
              <line x1="220" y1="72" x2="140" y2="132" stroke="#30363d" strokeWidth="2" />
              <line x1="220" y1="72" x2="300" y2="132" stroke="#30363d" strokeWidth="2" />
              <line x1="140" y1="132" x2="90" y2="195" stroke="#30363d" strokeWidth="2" />
              <line x1="140" y1="132" x2="190" y2="195" stroke="#30363d" strokeWidth="2" />

              {/* Subtree highlight */}
              <polygon
                points="140,104 54,224 226,224"
                fill="rgba(88,166,255,0.06)"
                stroke="#58a6ff"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <text x="140" y="238" fill="#58a6ff" fontSize="10" textAnchor="middle">
                Left Subtree (Parent = 2)
              </text>

              {/* Nodes */}
              {[
                { x: 220, y: 72, val: "4", fill: "#12261e", stroke: "#3fb950", tag: "Root (Depth 0)" },
                { x: 140, y: 132, val: "2", fill: "#121d2f", stroke: "#58a6ff", tag: "" },
                { x: 300, y: 132, val: "5", fill: "#161b22", stroke: "#d29922", tag: "Leaf" },
                { x: 90, y: 195, val: "1", fill: "#161b22", stroke: "#d29922", tag: "Leaf" },
                { x: 190, y: 195, val: "3", fill: "#161b22", stroke: "#d29922", tag: "Leaf" },
              ].map((n) => (
                <g key={n.val}>
                  <circle cx={n.x} cy={n.y} r="20" fill={n.fill} stroke={n.stroke} strokeWidth="2" />
                  <text
                    x={n.x}
                    y={n.y + 5}
                    fill="#e6edf3"
                    fontSize="14"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {n.val}
                  </text>
                  {n.tag && (
                    <text
                      x={n.x + (n.val === "4" ? 30 : 0)}
                      y={n.val === "4" ? n.y + 4 : n.y + 32}
                      fill="#8b949e"
                      fontSize="10"
                      textAnchor={n.val === "4" ? "start" : "middle"}
                    >
                      {n.tag}
                    </text>
                  )}
                </g>
              ))}

              {/* Edge label */}
              <text x="272" y="96" fill="#8b949e" fontSize="10">
                Edge
              </text>

              {/* Traversal Output Panel */}
              <rect x="370" y="48" width="286" height="174" rx="8" fill="#161b22" stroke="#30363d" />
              <text x="386" y="72" fill="#e6edf3" fontSize="12" fontWeight="700">
                Traversal Sequences
              </text>

              <text x="386" y="100" fill="#3fb950" fontSize="11" fontWeight="600">
                Inorder (L → Root → R):
              </text>
              <text x="386" y="117" fill="#e6edf3" fontSize="12">
                [1, 2, 3, 4, 5]  (sorted!)
              </text>

              <text x="386" y="143" fill="#58a6ff" fontSize="11" fontWeight="600">
                Preorder (Root → L → R):
              </text>
              <text x="386" y="160" fill="#e6edf3" fontSize="12">
                [4, 2, 1, 3, 5]
              </text>

              <text x="386" y="186" fill="#d29922" fontSize="11" fontWeight="600">
                Postorder (L → R → Root):
              </text>
              <text x="386" y="203" fill="#e6edf3" fontSize="12">
                [1, 3, 2, 5, 4]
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
      id: "trVariants",
      labelText: "Pattern 15 · Variants & Dry Run",
      labelColor: tokens.accent,
      title: "Recursive, Iterative Stack, Morris & Structural Variants",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">1. Recursive vs. Iterative Stack Traversals</h3>
          <p className="ds-p">
            Every recursive DFS implicitly uses the JVM call stack, requiring{" "}
            <span className="tc tc-n">O(H)</span> auxiliary space where <code className="ds-code">H</code>{" "}
            is the tree height (<span className="tc tc-log">O(log N)</span> if balanced,{" "}
            <span className="tc tc-bad">O(N)</span> if skewed). When tree depth risks a{" "}
            <code className="ds-code">StackOverflowError</code>, convert recursion to an explicit{" "}
            <code className="ds-code">ArrayDeque&lt;TreeNode&gt;</code>:
          </p>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Iterative Inorder:</strong> Maintain a pointer{" "}
              <code className="ds-code">curr</code>. While <code className="ds-code">curr != null || !stack.isEmpty()</code>,
              push all left-chain nodes onto the stack, then pop one node, record its value, and
              step <code className="ds-code">curr = curr.right</code>.
            </li>
            <li>
              <strong className="ds-strong">Iterative Preorder:</strong> Push <code className="ds-code">root</code>.
              While non-empty, pop <code className="ds-code">node</code>, record{" "}
              <code className="ds-code">node.val</code>, then push{" "}
              <code className="ds-code">node.right</code> <em>before</em>{" "}
              <code className="ds-code">node.left</code> so <code className="ds-code">left</code> sits
              on top of the LIFO stack.
            </li>
            <li>
              <strong className="ds-strong">Iterative Postorder:</strong> Run modified Preorder
              (<code className="ds-code">Root → Right → Left</code>) by pushing{" "}
              <code className="ds-code">left</code> before <code className="ds-code">right</code>,
              then reverse the output list (or insert at index 0 via{" "}
              <code className="ds-code">LinkedList.addFirst</code>).
            </li>
            <li>
              <strong className="ds-strong">Morris Inorder (O(1) Space):</strong> Thread the
              rightmost node of <code className="ds-code">curr.left</code> back to{" "}
              <code className="ds-code">curr</code> temporarily, traverse left, then remove the
              thread on the second visit to restore the original tree.
            </li>
          </ul>

          <h3 className="ds-h3">2. Structural Recursion: Max Depth, Same Tree &amp; Symmetric Tree</h3>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Maximum Depth (Postorder):</strong> Base case{" "}
              <code className="ds-code">root == null</code> returns <code className="ds-code">0</code>.
              Each node queries <code className="ds-code">left = maxDepth(root.left)</code> and{" "}
              <code className="ds-code">right = maxDepth(root.right)</code>, then returns{" "}
              <code className="ds-code">1 + Math.max(left, right)</code>. The{" "}
              <code className="ds-code">+ 1</code> accounts for the current node as recursion unwinds
              from leaves back to root.
            </li>
            <li>
              <strong className="ds-strong">Same Tree (Simultaneous Preorder):</strong> Given{" "}
              <code className="ds-code">p</code> and <code className="ds-code">q</code>, both{" "}
              <code className="ds-code">null</code> means <code className="ds-code">true</code>;
              exactly one <code className="ds-code">null</code> or{" "}
              <code className="ds-code">p.val != q.val</code> means{" "}
              <code className="ds-code">false</code>. Otherwise verify{" "}
              <code className="ds-code">isSameTree(p.left, q.left) &amp;&amp; isSameTree(p.right, q.right)</code>.
            </li>
            <li>
              <strong className="ds-strong">Symmetric Tree (Mirror Variant):</strong> Identical to
              Same Tree, except you compare opposite children:{" "}
              <code className="ds-code">isMirror(t1.left, t2.right) &amp;&amp; isMirror(t1.right, t2.left)</code>.
            </li>
          </ul>

          <h3 className="ds-h3">Dry Run: Recursive Inorder Call Stack on [4, 2, 5, 1, 3]</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>Call Frame</th>
                <th>Action</th>
                <th>Active Stack (Bottom → Top)</th>
                <th>Output</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td><code className="ds-code">inorder(4)</code></td>
                <td>Recurse <code className="ds-code">4.left</code></td>
                <td><code className="ds-code">[4]</code></td>
                <td><code className="ds-code">[]</code></td>
              </tr>
              <tr>
                <td>2</td>
                <td><code className="ds-code">inorder(2)</code></td>
                <td>Recurse <code className="ds-code">2.left</code></td>
                <td><code className="ds-code">[4, 2]</code></td>
                <td><code className="ds-code">[]</code></td>
              </tr>
              <tr>
                <td>3</td>
                <td><code className="ds-code">inorder(1)</code></td>
                <td>Recurse <code className="ds-code">1.left</code> (null → return)</td>
                <td><code className="ds-code">[4, 2, 1]</code></td>
                <td><code className="ds-code">[]</code></td>
              </tr>
              <tr>
                <td>4</td>
                <td><code className="ds-code">inorder(1)</code></td>
                <td>Print <code className="ds-code">1</code>, recurse <code className="ds-code">1.right</code> (null → pop 1)</td>
                <td><code className="ds-code">[4, 2]</code></td>
                <td><code className="ds-code">[1]</code></td>
              </tr>
              <tr>
                <td>5</td>
                <td><code className="ds-code">inorder(2)</code></td>
                <td>Print <code className="ds-code">2</code>, recurse <code className="ds-code">2.right</code> (3)</td>
                <td><code className="ds-code">[4, 2, 3]</code></td>
                <td><code className="ds-code">[1, 2]</code></td>
              </tr>
              <tr>
                <td>6</td>
                <td><code className="ds-code">inorder(3)</code></td>
                <td>Left null → Print <code className="ds-code">3</code> → Right null → pop 3, pop 2</td>
                <td><code className="ds-code">[4]</code></td>
                <td><code className="ds-code">[1, 2, 3]</code></td>
              </tr>
              <tr>
                <td>7</td>
                <td><code className="ds-code">inorder(4)</code></td>
                <td>Print <code className="ds-code">4</code>, recurse <code className="ds-code">4.right</code> (5)</td>
                <td><code className="ds-code">[4, 5]</code></td>
                <td><code className="ds-code">[1, 2, 3, 4]</code></td>
              </tr>
              <tr>
                <td>8</td>
                <td><code className="ds-code">inorder(5)</code></td>
                <td>Left null → Print <code className="ds-code">5</code> → Right null → pop 5, pop 4</td>
                <td><code className="ds-code">[]</code></td>
                <td><code className="ds-code">[1, 2, 3, 4, 5]</code></td>
              </tr>
            </tbody>
          </table>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 210"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="24" y="24" fill="#8b949e" fontSize="12" fontWeight="600">
                Call Stack Unwinding During Inorder(4) — Deepest Left First
              </text>

              {/* Stack Snapshots */}
              {[
                {
                  x: 24,
                  title: "Push Left Chain",
                  frames: ["inorder(1)", "inorder(2)", "inorder(4)"],
                  active: 0,
                  note: "1.left == null",
                },
                {
                  x: 192,
                  title: "Pop & Print 1",
                  frames: ["inorder(2)", "inorder(4)"],
                  active: 0,
                  note: "out: [1]",
                },
                {
                  x: 360,
                  title: "Print 2 → Go Right",
                  frames: ["inorder(3)", "inorder(2)", "inorder(4)"],
                  active: 0,
                  note: "out: [1, 2]",
                },
                {
                  x: 528,
                  title: "Unwind → Right(5)",
                  frames: ["inorder(5)", "inorder(4)"],
                  active: 0,
                  note: "out: [1,2,3,4,5]",
                },
              ].map((s, idx) => (
                <g key={s.title}>
                  <rect
                    x={s.x}
                    y="44"
                    width="136"
                    height="148"
                    rx="8"
                    fill="#161b22"
                    stroke="#30363d"
                  />
                  <text
                    x={s.x + 68}
                    y="64"
                    fill="#58a6ff"
                    fontSize="10"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {s.title}
                  </text>
                  {s.frames.map((f, fIdx) => {
                    const boxY = 140 - (s.frames.length - 1 - fIdx) * 30;
                    const isTop = fIdx === s.active;
                    return (
                      <g key={f}>
                        <rect
                          x={s.x + 12}
                          y={boxY}
                          width="112"
                          height="24"
                          rx="4"
                          fill={isTop ? "#12261e" : "#0d1117"}
                          stroke={isTop ? "#3fb950" : "#30363d"}
                        />
                        <text
                          x={s.x + 68}
                          y={boxY + 16}
                          fill="#e6edf3"
                          fontSize="10"
                          textAnchor="middle"
                        >
                          {f}
                        </text>
                      </g>
                    );
                  })}
                  <text
                    x={s.x + 68}
                    y="182"
                    fill="#d29922"
                    fontSize="10"
                    textAnchor="middle"
                  >
                    {s.note}
                  </text>
                  {idx < 3 && (
                    <text x={s.x + 146} y="122" fill="#8b949e" fontSize="14">
                      →
                    </text>
                  )}
                </g>
              ))}
            </svg>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 3: PRODUCTION JAVA TEMPLATES & TRICKS
       ================================================================ */
    {
      id: "trTemplates",
      labelText: "Pattern 15 · Java Templates",
      labelColor: tokens.accent,
      title: "Production Java Templates & Edge-Case Pitfalls",
      navLabel: "Java Templates",
      render: () => (
        <>
          <h3 className="ds-h3">1. TreeNode &amp; Recursive DFS Traversals</h3>
          <pre className="ds-pre">
            <code>{`class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

void inorder(TreeNode root, List<Integer> res) {
    if (root == null) return;
    inorder(root.left, res);
    res.add(root.val);
    inorder(root.right, res);
}

void preorder(TreeNode root, List<Integer> res) {
    if (root == null) return;
    res.add(root.val);
    preorder(root.left, res);
    preorder(root.right, res);
}

void postorder(TreeNode root, List<Integer> res) {
    if (root == null) return;
    postorder(root.left, res);
    postorder(root.right, res);
    res.add(root.val);
}`}</code>
          </pre>

          <h3 className="ds-h3">2. Iterative Stack Traversals (No Call-Stack Overflow)</h3>
          <pre className="ds-pre">
            <code>{`// Iterative Inorder: O(N) time, O(H) space
List<Integer> inorderIterative(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    Deque<TreeNode> stack = new ArrayDeque<>();
    TreeNode curr = root;
    while (curr != null || !stack.isEmpty()) {
        while (curr != null) {
            stack.push(curr);
            curr = curr.left;
        }
        curr = stack.pop();
        res.add(curr.val);
        curr = curr.right;
    }
    return res;
}

// Iterative Preorder: push RIGHT before LEFT
List<Integer> preorderIterative(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    if (root == null) return res;
    Deque<TreeNode> stack = new ArrayDeque<>();
    stack.push(root);
    while (!stack.isEmpty()) {
        TreeNode node = stack.pop();
        res.add(node.val);
        if (node.right != null) stack.push(node.right);
        if (node.left != null) stack.push(node.left);
    }
    return res;
}

// Iterative Postorder: Root -> Right -> Left, then reverse
List<Integer> postorderIterative(TreeNode root) {
    LinkedList<Integer> res = new LinkedList<>();
    if (root == null) return res;
    Deque<TreeNode> stack = new ArrayDeque<>();
    stack.push(root);
    while (!stack.isEmpty()) {
        TreeNode node = stack.pop();
        res.addFirst(node.val);
        if (node.left != null) stack.push(node.left);
        if (node.right != null) stack.push(node.right);
    }
    return res;
}`}</code>
          </pre>

          <h3 className="ds-h3">3. Morris Inorder Traversal (O(N) Time, O(1) Space)</h3>
          <pre className="ds-pre">
            <code>{`List<Integer> morrisInorder(TreeNode root) {
    List<Integer> res = new ArrayList<>();
    TreeNode curr = root;
    while (curr != null) {
        if (curr.left == null) {
            res.add(curr.val);
            curr = curr.right;
        } else {
            TreeNode pred = curr.left;
            while (pred.right != null && pred.right != curr) {
                pred = pred.right;
            }
            if (pred.right == null) {
                pred.right = curr;   // create temporary thread
                curr = curr.left;
            } else {
                pred.right = null;   // restore original tree
                res.add(curr.val);
                curr = curr.right;
            }
        }
    }
    return res;
}`}</code>
          </pre>

          <h3 className="ds-h3">4. Max Depth, Same Tree &amp; Symmetric Tree</h3>
          <pre className="ds-pre">
            <code>{`// Bottom-Up Height (Node-Count Convention)
int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

// Simultaneous Structural Comparison
boolean isSameTree(TreeNode p, TreeNode q) {
    if (p == null && q == null) return true;
    if (p == null || q == null || p.val != q.val) return false;
    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}

// Mirror Variant: flip (left, right) pairs
boolean isSymmetric(TreeNode root) {
    return root == null || isMirror(root.left, root.right);
}

boolean isMirror(TreeNode t1, TreeNode t2) {
    if (t1 == null && t2 == null) return true;
    if (t1 == null || t2 == null || t1.val != t2.val) return false;
    return isMirror(t1.left, t2.right) && isMirror(t1.right, t2.left);
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Insights</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Node-to-Edge invariant:</strong> A tree with{" "}
                <code className="ds-code">N</code> nodes always has{" "}
                <code className="ds-code">N - 1</code> edges; <code className="ds-code">E</code>{" "}
                edges always connect <code className="ds-code">E + 1</code> nodes.
              </li>
              <li>
                <strong className="ds-strong">BST Inorder shortcut:</strong> Whenever a problem
                mentions a Binary Search Tree and asks for sorted order, k-th smallest, or
                validation, Inorder (<code className="ds-code">Left → Root → Right</code>) visits
                elements in strictly non-decreasing order.
              </li>
              <li>
                <strong className="ds-strong">Postorder for bottom-up aggregation:</strong>{" "}
                Whenever a parent&apos;s answer depends on both subtrees (height, diameter, balanced
                check, subtree sum), compute <code className="ds-code">left</code> and{" "}
                <code className="ds-code">right</code> first and combine at the root.
              </li>
              <li>
                <strong className="ds-strong">Same Tree → Symmetric Tree in 2 edits:</strong>{" "}
                Replace <code className="ds-code">(p.left, q.left)</code> and{" "}
                <code className="ds-code">(p.right, q.right)</code> with{" "}
                <code className="ds-code">(t1.left, t2.right)</code> and{" "}
                <code className="ds-code">(t1.right, t2.left)</code>.
              </li>
              <li>
                <strong className="ds-strong">Iterative Preorder push order:</strong> Always push{" "}
                <code className="ds-code">node.right</code> before{" "}
                <code className="ds-code">node.left</code> onto a LIFO stack so{" "}
                <code className="ds-code">left</code> is popped and processed first.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Null root guard:</strong> Always handle{" "}
                <code className="ds-code">root == null</code> before accessing{" "}
                <code className="ds-code">root.val</code>, <code className="ds-code">root.left</code>,
                or pushing <code className="ds-code">root</code> onto a stack/queue.
              </li>
              <li>
                <strong className="ds-strong">Node-count vs. Edge-count height:</strong> LeetCode
                104 (<code className="ds-code">maxDepth</code>) counts <em>nodes</em> (single node =
                1, null = 0). Classical edge-based height defines a single node as 0 and null as -1.
              </li>
              <li>
                <strong className="ds-strong">Null-check order in Same Tree:</strong> Check{" "}
                <code className="ds-code">p == null &amp;&amp; q == null</code> first, then{" "}
                <code className="ds-code">p == null || q == null</code> before dereferencing{" "}
                <code className="ds-code">p.val != q.val</code> to avoid a{" "}
                <code className="ds-code">NullPointerException</code>.
              </li>
              <li>
                <strong className="ds-strong">Skewed tree space complexity:</strong> A chain of{" "}
                <code className="ds-code">N</code> nodes has height <code className="ds-code">H = N</code>,
                so recursive DFS uses <span className="tc tc-n">O(N)</span> stack space, not{" "}
                <span className="tc tc-log">O(log N)</span>.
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
      id: "trProblems",
      labelText: "Pattern 15 · Canonical",
      labelColor: tokens.accent,
      title: "Tree Traversals — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={TR_GROUPS} accent={tokens.accent} />,
    },
  ],
};
