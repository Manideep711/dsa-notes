import React from "react";
import { tokens } from "../../../../tokens";

export const bstMaxSumTab = {
  id: "bstMaxSum",
  label: "Max Sum BST",
  colorVar: tokens.accent4,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "maxsum1",
      labelText: "Section 01",
      labelColor: tokens.accent4,
      title: "Maximum Sum BST in Binary Tree — Problem",
      navLabel: "Problem",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">LeetCode 1373 — Hard</div>
            Given a binary tree <code className="ds-code">root</code> (which is{" "}
            <strong className="ds-strong">not guaranteed</strong> to be a valid BST),
            return the <strong className="ds-strong">maximum sum</strong> of all keys
            of any subtree which is also a valid Binary Search Tree (BST).
          </div>

          <p className="ds-p">
            Remember the strict BST rules for every node in a valid subtree:
          </p>
          <ul className="ds-ul">
            <li>Every key in the left subtree is <strong className="ds-strong">strictly less</strong> than <code className="ds-code">node.val</code>.</li>
            <li>Every key in the right subtree is <strong className="ds-strong">strictly greater</strong> than <code className="ds-code">node.val</code>.</li>
            <li>Both left and right subtrees must themselves be valid BSTs.</li>
          </ul>

          <div className="callout warn">
            <div className="callout-label">Negative Sum Edge Case</div>
            An <strong className="ds-strong">empty subtree</strong> is considered a valid
            BST with sum <code className="ds-code">0</code>. Therefore, if every node in
            the tree has a negative value (e.g. <code className="ds-code">[-4, -2, -5]</code>),
            the answer is <code className="ds-code">0</code>, not <code className="ds-code">-2</code>.
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "maxsum2",
      labelText: "Section 02",
      labelColor: tokens.accent4,
      title: "Brute Force vs. Bottom-Up Post-Order",
      navLabel: "Brute Force vs Optimal",
      render: () => (
        <>
          <h3 className="ds-h3 purple">Approach 1 — Brute Force Top-Down (O(n²))</h3>
          <p className="ds-p">
            Visit every node and run <code className="ds-code">isValidBST(node)</code>.
            If valid, compute <code className="ds-code">sumSubtree(node)</code> and update{" "}
            <code className="ds-code">maxSum</code>. Because each node re-scans its entire
            subtree, a skewed tree degrades to <span className="tc tc-bad">O(n²)</span>.
          </p>

          <h3 className="ds-h3 green">Approach 2 — Post-Order Bottom-Up (O(n))</h3>
          <p className="ds-p">
            A parent node can only decide if it forms a valid BST{" "}
            <strong className="ds-strong">after</strong> both children report their
            results. That makes <strong className="ds-strong">Post-Order Traversal</strong>{" "}
            (<code className="ds-code">Left → Right → Root</code>) the natural fit.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">WHAT EACH SUBTREE RETURNS</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Every recursive call returns a 4-field summary:{" "}
                <code className="ds-code">(isBST, minVal, maxVal, sum)</code>.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>VALIDITY CONDITION AT ROOT</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <code className="ds-code">left.isBST &amp;&amp; right.isBST &amp;&amp; root.val &gt; left.max &amp;&amp; root.val &lt; right.min</code>
              </p>
            </div>
          </div>

          <div className="formula">
            <div className="formula-label">Sentinel Values for Null Subtree</div>
            null → (isBST = true, min = +∞, max = -∞, sum = 0)
          </div>

          <div className="callout proof">
            <div className="callout-label">Why +∞ for min and -∞ for max?</div>
            For any leaf node <code className="ds-code">x</code>, we check{" "}
            <code className="ds-code">x &gt; left.max</code> (<code className="ds-code">x &gt; -∞</code>, always true)
            and <code className="ds-code">x &lt; right.min</code> (<code className="ds-code">x &lt; +∞</code>, always true).
            Then the leaf returns <code className="ds-code">min = Math.min(x, +∞) = x</code> and{" "}
            <code className="ds-code">max = Math.max(x, -∞) = x</code> automatically without special-casing leaves!
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "maxsum3",
      labelText: "Section 03",
      labelColor: tokens.accent4,
      title: "Visual Dry-Run & Post-Order Trace",
      navLabel: "Visual Dry-Run",
      render: () => (
        <>
          <p className="ds-p">
            Consider a tree whose root <code className="ds-code">1</code> breaks the BST
            property, while both its left and right subtrees are valid BSTs:
          </p>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 460 230" width="100%" style={{ maxWidth: 460, height: "auto" }}>
              <line x1="230" y1="38" x2="125" y2="108" stroke="#3f3f46" strokeWidth="2" />
              <line x1="230" y1="38" x2="335" y2="108" stroke="#3f3f46" strokeWidth="2" />
              <line x1="125" y1="108" x2="72" y2="180" stroke={tokens.accent2} strokeWidth="2" />
              <line x1="125" y1="108" x2="178" y2="180" stroke={tokens.accent2} strokeWidth="2" />
              <line x1="335" y1="108" x2="282" y2="180" stroke={tokens.accent3} strokeWidth="2" />
              <line x1="335" y1="108" x2="388" y2="180" stroke={tokens.accent3} strokeWidth="2" />

              {/* Root 1 (invalid) */}
              <circle cx="230" cy="38" r="20" fill="#27171a" stroke={tokens.danger} strokeWidth="2" />
              <text x="230" y="43" textAnchor="middle" fill="#fca5a5" fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">1</text>

              {/* Left Subtree (valid BST, sum=11) */}
              {[
                { x: 125, y: 108, v: 4 },
                { x: 72, y: 180, v: 2 },
                { x: 178, y: 180, v: 5 },
              ].map((n) => (
                <g key={`l-${n.v}`}>
                  <circle cx={n.x} cy={n.y} r="19" fill="#172033" stroke={tokens.accent2} strokeWidth="2" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#93c5fd" fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">{n.v}</text>
                </g>
              ))}

              {/* Right Subtree (valid BST, sum=13 -> MAX) */}
              {[
                { x: 335, y: 108, v: 3 },
                { x: 282, y: 180, v: 2 },
                { x: 388, y: 180, v: 8 },
              ].map((n) => (
                <g key={`r-${n.v}`}>
                  <circle cx={n.x} cy={n.y} r="19" fill="#102922" stroke={tokens.accent3} strokeWidth="2" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#6ee7b7" fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">{n.v}</text>
                </g>
              ))}
            </svg>
            <figcaption>
              Left BST sum = 11 · Right BST sum = 13 (Max) · Root 1 fails (1 &lt; left.max 5)
            </figcaption>
          </figure>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Node</th>
                <th>Left Tuple</th>
                <th>Right Tuple</th>
                <th>Valid BST?</th>
                <th>Returned Tuple</th>
                <th>maxSum</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["2 (L)", "(T, +∞, -∞, 0)", "(T, +∞, -∞, 0)", "Yes", "(T, 2, 2, 2)", "2"],
                ["5 (L)", "(T, +∞, -∞, 0)", "(T, +∞, -∞, 0)", "Yes", "(T, 5, 5, 5)", "5"],
                ["4", "(T, 2, 2, 2)", "(T, 5, 5, 5)", "Yes (2 < 4 < 5)", "(T, 2, 5, 11)", "11"],
                ["2 (R)", "(T, +∞, -∞, 0)", "(T, +∞, -∞, 0)", "Yes", "(T, 2, 2, 2)", "11"],
                ["8 (R)", "(T, +∞, -∞, 0)", "(T, +∞, -∞, 0)", "Yes", "(T, 8, 8, 8)", "11"],
                ["3", "(T, 2, 2, 2)", "(T, 8, 8, 8)", "Yes (2 < 3 < 8)", "(T, 2, 8, 13)", "13"],
                ["1 (Root)", "(T, 2, 5, 11)", "(T, 2, 8, 13)", "No (1 ≤ 5)", "(F, 0, 0, 0)", "13"],
              ].map(([node, l, r, ok, ret, max]) => (
                <tr key={node}>
                  <td><strong className="ds-strong">{node}</strong></td>
                  <td style={{ fontFamily: "JetBrains Mono", fontSize: 12 }}>{l}</td>
                  <td style={{ fontFamily: "JetBrains Mono", fontSize: 12 }}>{r}</td>
                  <td>{ok}</td>
                  <td style={{ fontFamily: "JetBrains Mono", fontSize: 12 }}>{ret}</td>
                  <td><span className="tc tc-n">{max}</span></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="callout info">
            <div className="callout-label">Try It Live</div>
            Switch to <strong>Algorithm Lab → Max Sum BST</strong> in the topbar to step through this exact post-order trace interactively!
          </div>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "maxsum4",
      labelText: "Section 04",
      labelColor: tokens.accent4,
      title: "Java Implementation & Complexity",
      navLabel: "Code & Complexity",
      render: () => (
        <>
          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">Solution</span> {"{\n"}
              {"  "}<span className="kw">private int</span> maxSum = <span className="num">0</span>;{"\n\n"}
              {"  "}<span className="kw">public int</span> <span className="fn">maxSumBST</span>(<span className="type">TreeNode</span> root) {"{\n"}
              {"    "}<span className="fn">postOrder</span>(root);{"\n"}
              {"    "}<span className="kw">return</span> maxSum;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="cm">// Returns {`{ isBST (1/0), minVal, maxVal, sum }`}</span>{"\n"}
              {"  "}<span className="kw">private int</span>[] <span className="fn">postOrder</span>(<span className="type">TreeNode</span> node) {"{\n"}
              {"    "}<span className="kw">if</span> (node == <span className="kw">null</span>) {"{\n"}
              {"      "}<span className="kw">return new int</span>[] {"{ "} <span className="num">1</span>, <span className="type">Integer</span>.MAX_VALUE, <span className="type">Integer</span>.MIN_VALUE, <span className="num">0</span> {" };\n"}
              {"    }\n\n"}
              {"    "}<span className="kw">int</span>[] left = <span className="fn">postOrder</span>(node.left);{"\n"}
              {"    "}<span className="kw">int</span>[] right = <span className="fn">postOrder</span>(node.right);{"\n\n"}
              {"    "}<span className="kw">if</span> (left[<span className="num">0</span>] == <span className="num">1</span> &amp;&amp; right[<span className="num">0</span>] == <span className="num">1</span> &amp;&amp; node.val &gt; left[<span className="num">2</span>] &amp;&amp; node.val &lt; right[<span className="num">1</span>]) {"{\n"}
              {"      "}<span className="kw">int</span> sum = left[<span className="num">3</span>] + right[<span className="num">3</span>] + node.val;{"\n"}
              {"      "}maxSum = <span className="type">Math</span>.<span className="fn">max</span>(maxSum, sum);{"\n"}
              {"      "}<span className="kw">int</span> minVal = <span className="type">Math</span>.<span className="fn">min</span>(node.val, left[<span className="num">1</span>]);{"\n"}
              {"      "}<span className="kw">int</span> maxVal = <span className="type">Math</span>.<span className="fn">max</span>(node.val, right[<span className="num">2</span>]);{"\n"}
              {"      "}<span className="kw">return new int</span>[] {"{ "} <span className="num">1</span>, minVal, maxVal, sum {" };\n"}
              {"    }\n\n"}
              {"    "}<span className="kw">return new int</span>[] {"{ "} <span className="num">0</span>, <span className="num">0</span>, <span className="num">0</span>, <span className="num">0</span> {" };\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Metric</th><th>Complexity</th><th>Reason</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Time</strong></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>Every node is visited once in post-order; O(1) work per node.</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Space</strong></td>
                <td><span className="tc tc-log">O(h)</span></td>
                <td>Recursion call stack depth equals tree height h (O(log n) balanced, O(n) skewed).</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
