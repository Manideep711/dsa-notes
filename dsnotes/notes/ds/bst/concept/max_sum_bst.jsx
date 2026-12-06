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

          <div className="trick-box">
            <div className="trick-title">Speaker&apos;s Insight — Hard = 2 Mediums Merged</div>
            Most Hard tree problems are just two Medium problems combined:
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li><strong className="ds-strong">Subproblem 1:</strong> Find the sum of a subtree.</li>
              <li><strong className="ds-strong">Subproblem 2:</strong> Identify whether a subtree is a valid BST.</li>
            </ul>
          </div>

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
      title: "The 3-Element Tuple Trick [min, max, sum]",
      navLabel: "3-Tuple Sentinel Trick",
      render: () => (
        <>
          <p className="ds-p">
            Instead of re-scanning every subtree top-down (<span className="tc tc-bad">O(n²)</span>),
            use <strong className="ds-strong">Post-Order Traversal</strong>{" "}
            (<code className="ds-code">Left → Right → Root</code>). Every subtree
            returns a <strong className="ds-strong">3-element array</strong>{" "}
            <code className="ds-code">[min, max, sum]</code> — no boolean flag needed!
          </p>

          <div className="callout proof">
            <div className="callout-label">Why Root Only Checks leftMax &amp; rightMin</div>
            If the left subtree is already a valid BST, then{" "}
            <code className="ds-code">root.val &gt; left.max</code> guarantees{" "}
            <code className="ds-code">root.val</code> is greater than{" "}
            <strong className="ds-strong">every</strong> node on the left. Similarly,{" "}
            <code className="ds-code">root.val &lt; right.min</code> guarantees it is
            smaller than <strong className="ds-strong">every</strong> node on the right.
          </div>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Case</th>
                <th>Returned [min, max, sum]</th>
                <th>Why It Works for Parent</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">null (Empty / Leaf child)</strong></td>
                <td><code className="ds-code">[+∞, -∞, 0]</code></td>
                <td>Any <code className="ds-code">node.val</code> is &gt; <code className="ds-code">-∞</code> and &lt; <code className="ds-code">+∞</code>, so leaf always passes!</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Valid BST</strong></td>
                <td><code className="ds-code">[min(val, L.min), max(val, R.max), L.sum + R.sum + val]</code></td>
                <td>Propagates true subtree bounds and updates global <code className="ds-code">ans</code>.</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Invalid BST</strong></td>
                <td><code className="ds-code">[-∞, +∞, max(L.sum, R.sum)]</code></td>
                <td>Poisons parent check: no <code className="ds-code">val</code> can be &gt; <code className="ds-code">+∞</code> or &lt; <code className="ds-code">-∞</code>!</td>
              </tr>
            </tbody>
          </table>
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

              <circle cx="230" cy="38" r="20" fill="#27171a" stroke={tokens.danger} strokeWidth="2" />
              <text x="230" y="43" textAnchor="middle" fill="#fca5a5" fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">1</text>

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
                <th>Left [min,max,sum]</th>
                <th>Right [min,max,sum]</th>
                <th>Valid BST?</th>
                <th>Returned</th>
                <th>ans</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["2 (L)", "[+∞, -∞, 0]", "[+∞, -∞, 0]", "Yes", "[2, 2, 2]", "2"],
                ["5 (L)", "[+∞, -∞, 0]", "[+∞, -∞, 0]", "Yes", "[5, 5, 5]", "5"],
                ["4", "[2, 2, 2]", "[5, 5, 5]", "Yes (2 < 4 < 5)", "[2, 5, 11]", "11"],
                ["2 (R)", "[+∞, -∞, 0]", "[+∞, -∞, 0]", "Yes", "[2, 2, 2]", "11"],
                ["8 (R)", "[+∞, -∞, 0]", "[+∞, -∞, 0]", "Yes", "[8, 8, 8]", "11"],
                ["3", "[2, 2, 2]", "[8, 8, 8]", "Yes (2 < 3 < 8)", "[2, 8, 13]", "13"],
                ["1 (Root)", "[2, 5, 11]", "[2, 8, 13]", "No (1 ≤ 5)", "[-∞, +∞, 13]", "13"],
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
              {"  "}<span className="kw">int</span> ans = <span className="num">0</span>;{"\n\n"}
              {"  "}<span className="kw">public int</span> <span className="fn">maxSumBST</span>(<span className="type">TreeNode</span> root) {"{\n"}
              {"    "}<span className="fn">dfs</span>(root);{"\n"}
              {"    "}<span className="kw">return</span> ans;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="cm">// Returns {`{ min, max, sum }`}</span>{"\n"}
              {"  "}<span className="kw">private int</span>[] <span className="fn">dfs</span>(<span className="type">TreeNode</span> root) {"{\n"}
              {"    "}<span className="kw">if</span> (root == <span className="kw">null</span>) {"{\n"}
              {"      "}<span className="kw">return new int</span>[] {"{ "} <span className="type">Integer</span>.MAX_VALUE, <span className="type">Integer</span>.MIN_VALUE, <span className="num">0</span> {" };\n"}
              {"    }\n\n"}
              {"    "}<span className="kw">int</span>[] left = <span className="fn">dfs</span>(root.left);{"\n"}
              {"    "}<span className="kw">int</span>[] right = <span className="fn">dfs</span>(root.right);{"\n\n"}
              {"    "}<span className="kw">if</span> (root.val &gt; left[<span className="num">1</span>] &amp;&amp; root.val &lt; right[<span className="num">0</span>]) {"{\n"}
              {"      "}<span className="kw">int</span> curSum = left[<span className="num">2</span>] + right[<span className="num">2</span>] + root.val;{"\n"}
              {"      "}ans = <span className="type">Math</span>.<span className="fn">max</span>(ans, curSum);{"\n"}
              {"      "}<span className="kw">int</span> minVal = <span className="type">Math</span>.<span className="fn">min</span>(root.val, left[<span className="num">0</span>]);{"\n"}
              {"      "}<span className="kw">int</span> maxVal = <span className="type">Math</span>.<span className="fn">max</span>(root.val, right[<span className="num">1</span>]);{"\n"}
              {"      "}<span className="kw">return new int</span>[] {"{ "} minVal, maxVal, curSum {" };\n"}
              {"    }\n\n"}
              {"    "}<span className="kw">int</span> maxChildSum = <span className="type">Math</span>.<span className="fn">max</span>(left[<span className="num">2</span>], right[<span className="num">2</span>]);{"\n"}
              {"    "}<span className="kw">return new int</span>[] {"{ "} <span className="type">Integer</span>.MIN_VALUE, <span className="type">Integer</span>.MAX_VALUE, maxChildSum {" };\n"}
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
