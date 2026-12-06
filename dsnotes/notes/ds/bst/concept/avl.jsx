import React from "react";
import { tokens } from "../../../../tokens";

export const bstAvlTab = {
  id: "bstAvl",
  label: "AVL Trees",
  colorVar: tokens.accent3,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "avl1",
      labelText: "Section 01",
      labelColor: tokens.accent3,
      title: "Why AVL Trees? — Self-Balancing BSTs",
      navLabel: "Why AVL Trees?",
      render: () => (
        <>
          <p className="ds-p">
            A standard BST gives <span className="tc tc-log">O(log n)</span> search,
            insert, and delete <strong className="ds-strong">only when balanced</strong>.
            Inserting sorted keys like <code className="ds-code">10, 20, 30, 40</code>{" "}
            creates a skewed chain where every operation degrades to{" "}
            <span className="tc tc-bad">O(n)</span>.
          </p>

          <div className="callout proof">
            <div className="callout-label">The AVL Invariant (Adelson-Velsky &amp; Landis)</div>
            For <strong className="ds-strong">every node</strong> in the tree, the{" "}
            <strong className="ds-strong">Balance Factor (BF)</strong> must stay in{" "}
            <code className="ds-code">{"{ -1, 0, +1 }"}</code>. Whenever an insertion or
            deletion pushes <code className="ds-code">|BF| &gt; 1</code>, we restore
            balance locally using <strong className="ds-strong">tree rotations</strong>.
          </div>

          <div className="formula">
            <div className="formula-label">Balance Factor Definition</div>
            BF(node) = height(node.left) - height(node.right) ∈ {"{ -1, 0, +1 }"}
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "avl2",
      labelText: "Section 02",
      labelColor: tokens.accent3,
      title: "The 4 Imbalance Cases & Rotations",
      navLabel: "4 Rotation Cases",
      render: () => (
        <>
          <p className="ds-p">
            When inserting a key causes an ancestor <code className="ds-code">z</code>{" "}
            to become unbalanced (<code className="ds-code">BF = +2</code> or{" "}
            <code className="ds-code">-2</code>), look at the{" "}
            <strong className="ds-strong">first two steps</strong> from{" "}
            <code className="ds-code">z</code> toward the newly inserted node:
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">1. LL (LEFT-LEFT) → RIGHT ROTATE</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                <code className="ds-code">BF(z) &gt; +1</code> and{" "}
                <code className="ds-code">key &lt; z.left.val</code>
              </p>
              <p className="ds-p" style={{ marginBottom: 0, fontSize: 13 }}>
                Fix: Single <strong className="ds-strong">Right Rotation</strong> on{" "}
                <code className="ds-code">z</code>.
              </p>
            </div>

            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>2. RR (RIGHT-RIGHT) → LEFT ROTATE</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                <code className="ds-code">BF(z) &lt; -1</code> and{" "}
                <code className="ds-code">key &gt; z.right.val</code>
              </p>
              <p className="ds-p" style={{ marginBottom: 0, fontSize: 13 }}>
                Fix: Single <strong className="ds-strong">Left Rotation</strong> on{" "}
                <code className="ds-code">z</code>.
              </p>
            </div>

            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent }}>3. LR (LEFT-RIGHT) → LEFT + RIGHT</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                <code className="ds-code">BF(z) &gt; +1</code> and{" "}
                <code className="ds-code">key &gt; z.left.val</code>
              </p>
              <p className="ds-p" style={{ marginBottom: 0, fontSize: 13 }}>
                Fix: <strong className="ds-strong">Left Rotate(z.left)</strong> (converts to LL), then{" "}
                <strong className="ds-strong">Right Rotate(z)</strong>.
              </p>
            </div>

            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>4. RL (RIGHT-LEFT) → RIGHT + LEFT</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                <code className="ds-code">BF(z) &lt; -1</code> and{" "}
                <code className="ds-code">key &lt; z.right.val</code>
              </p>
              <p className="ds-p" style={{ marginBottom: 0, fontSize: 13 }}>
                Fix: <strong className="ds-strong">Right Rotate(z.right)</strong> (converts to RR), then{" "}
                <strong className="ds-strong">Left Rotate(z)</strong>.
              </p>
            </div>
          </div>

          <div className="callout info">
            <div className="callout-label">Try It Live</div>
            Open <strong>Algorithm Lab → AVL Rotations</strong> in the topbar to step through all 4 cases (<strong>LL, RR, LR, RL</strong>) with live Balance Factors!
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "avl3",
      labelText: "Section 03",
      labelColor: tokens.accent3,
      title: "Rotation Mechanics & Height Updates",
      navLabel: "Rotation Mechanics",
      render: () => (
        <>
          <p className="ds-p">
            Rotations rearrange pointers in <span className="tc tc-1">O(1)</span> time
            while strictly preserving the in-order sequence (BST property). Notice how
            subtree <code className="ds-code">T2</code> transfers cleanly between{" "}
            <code className="ds-code">x</code> and <code className="ds-code">y</code>:
          </p>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 520 190" width="100%" style={{ maxWidth: 520, height: "auto" }}>
              {/* Left side: y -> x -> T1, T2 and T3 */}
              <line x1="120" y1="38" x2="75" y2="95" stroke="#3f3f46" strokeWidth="2" />
              <line x1="120" y1="38" x2="165" y2="95" stroke="#3f3f46" strokeWidth="2" />
              <line x1="75" y1="95" x2="45" y2="152" stroke="#3f3f46" strokeWidth="2" />
              <line x1="75" y1="95" x2="105" y2="152" stroke={tokens.accent} strokeWidth="2" />

              <circle cx="120" cy="38" r="18" fill="#18181c" stroke={tokens.accent2} strokeWidth="2" />
              <text x="120" y="43" textAnchor="middle" fill="#93c5fd" fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">y</text>

              <circle cx="75" cy="95" r="18" fill="#18181c" stroke={tokens.accent3} strokeWidth="2" />
              <text x="75" y="100" textAnchor="middle" fill="#6ee7b7" fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">x</text>

              <text x="165" y="108" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="12">T3</text>
              <text x="45" y="166" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="12">T1</text>
              <text x="105" y="166" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">T2</text>

              {/* Center Arrows */}
              <text x="260" y="88" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">rightRotate(y) →</text>
              <text x="260" y="110" textAnchor="middle" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">← leftRotate(x)</text>

              {/* Right side: x -> T1, y -> T2, T3 */}
              <line x1="400" y1="38" x2="355" y2="95" stroke="#3f3f46" strokeWidth="2" />
              <line x1="400" y1="38" x2="445" y2="95" stroke="#3f3f46" strokeWidth="2" />
              <line x1="445" y1="95" x2="415" y2="152" stroke={tokens.accent} strokeWidth="2" />
              <line x1="445" y1="95" x2="475" y2="152" stroke="#3f3f46" strokeWidth="2" />

              <circle cx="400" cy="38" r="18" fill="#18181c" stroke={tokens.accent3} strokeWidth="2" />
              <text x="400" y="43" textAnchor="middle" fill="#6ee7b7" fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">x</text>

              <circle cx="445" cy="95" r="18" fill="#18181c" stroke={tokens.accent2} strokeWidth="2" />
              <text x="445" y="100" textAnchor="middle" fill="#93c5fd" fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">y</text>

              <text x="355" y="108" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="12">T1</text>
              <text x="415" y="166" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">T2</text>
              <text x="475" y="166" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="12">T3</text>
            </svg>
            <figcaption>
              In-order stays T1 &lt; x &lt; T2 &lt; y &lt; T3 before and after rotation
            </figcaption>
          </figure>

          <div className="callout warn">
            <div className="callout-label">Critical Order of Height Updates</div>
            After <code className="ds-code">rightRotate(y)</code>, <code className="ds-code">y</code>{" "}
            becomes the child of <code className="ds-code">x</code>. Always update{" "}
            <code className="ds-code">y.height</code> <strong className="ds-strong">first</strong>,
            then <code className="ds-code">x.height</code>!
          </div>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "avl4",
      labelText: "Section 04",
      labelColor: tokens.accent3,
      title: "Java AVL Insertion & Complexity",
      navLabel: "Code & Complexity",
      render: () => (
        <>
          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">AVLTree</span> {"{\n"}
              {"  "}<span className="kw">int</span> <span className="fn">height</span>(<span className="type">Node</span> n) {"{ "} <span className="kw">return</span> n == <span className="kw">null</span> ? <span className="num">0</span> : n.height; {"}\n"}
              {"  "}<span className="kw">int</span> <span className="fn">getBalance</span>(<span className="type">Node</span> n) {"{ "} <span className="kw">return</span> n == <span className="kw">null</span> ? <span className="num">0</span> : <span className="fn">height</span>(n.left) - <span className="fn">height</span>(n.right); {"}\n\n"}
              {"  "}<span className="type">Node</span> <span className="fn">rightRotate</span>(<span className="type">Node</span> y) {"{\n"}
              {"    "}<span className="type">Node</span> x = y.left, T2 = x.right;{"\n"}
              {"    "}x.right = y; y.left = T2;{"\n"}
              {"    "}y.height = <span className="num">1</span> + <span className="type">Math</span>.<span className="fn">max</span>(<span className="fn">height</span>(y.left), <span className="fn">height</span>(y.right));{"\n"}
              {"    "}x.height = <span className="num">1</span> + <span className="type">Math</span>.<span className="fn">max</span>(<span className="fn">height</span>(x.left), <span className="fn">height</span>(x.right));{"\n"}
              {"    "}<span className="kw">return</span> x;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="type">Node</span> <span className="fn">leftRotate</span>(<span className="type">Node</span> x) {"{\n"}
              {"    "}<span className="type">Node</span> y = x.right, T2 = y.left;{"\n"}
              {"    "}y.left = x; x.right = T2;{"\n"}
              {"    "}x.height = <span className="num">1</span> + <span className="type">Math</span>.<span className="fn">max</span>(<span className="fn">height</span>(x.left), <span className="fn">height</span>(x.right));{"\n"}
              {"    "}y.height = <span className="num">1</span> + <span className="type">Math</span>.<span className="fn">max</span>(<span className="fn">height</span>(y.left), <span className="fn">height</span>(y.right));{"\n"}
              {"    "}<span className="kw">return</span> y;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="type">Node</span> <span className="fn">insert</span>(<span className="type">Node</span> node, <span className="kw">int</span> key) {"{\n"}
              {"    "}<span className="kw">if</span> (node == <span className="kw">null</span>) <span className="kw">return new</span> <span className="type">Node</span>(key);{"\n"}
              {"    "}<span className="kw">if</span> (key &lt; node.val) node.left = <span className="fn">insert</span>(node.left, key);{"\n"}
              {"    "}<span className="kw">else if</span> (key &gt; node.val) node.right = <span className="fn">insert</span>(node.right, key);{"\n"}
              {"    "}<span className="kw">else return</span> node;{"\n\n"}
              {"    "}node.height = <span className="num">1</span> + <span className="type">Math</span>.<span className="fn">max</span>(<span className="fn">height</span>(node.left), <span className="fn">height</span>(node.right));{"\n"}
              {"    "}<span className="kw">int</span> bf = <span className="fn">getBalance</span>(node);{"\n\n"}
              {"    "}<span className="kw">if</span> (bf &gt; <span className="num">1</span> &amp;&amp; key &lt; node.left.val) <span className="kw">return</span> <span className="fn">rightRotate</span>(node);       <span className="cm">// LL</span>{"\n"}
              {"    "}<span className="kw">if</span> (bf &lt; -<span className="num">1</span> &amp;&amp; key &gt; node.right.val) <span className="kw">return</span> <span className="fn">leftRotate</span>(node);      <span className="cm">// RR</span>{"\n"}
              {"    "}<span className="kw">if</span> (bf &gt; <span className="num">1</span> &amp;&amp; key &gt; node.left.val) {"{ "}node.left = <span className="fn">leftRotate</span>(node.left); <span className="kw">return</span> <span className="fn">rightRotate</span>(node); {"} "}<span className="cm">// LR</span>{"\n"}
              {"    "}<span className="kw">if</span> (bf &lt; -<span className="num">1</span> &amp;&amp; key &lt; node.right.val) {"{ "}node.right = <span className="fn">rightRotate</span>(node.right); <span className="kw">return</span> <span className="fn">leftRotate</span>(node); {"} "}<span className="cm">// RL</span>{"\n"}
              {"    "}<span className="kw">return</span> node;{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Operation</th><th>Worst-Case Time</th><th>Space</th></tr>
            </thead>
            <tbody>
              {[
                ["Search", "O(log n)", "O(log n) recursive / O(1) iterative"],
                ["Insert", "O(log n)", "O(log n) stack (at most 2 rotations)"],
                ["Delete", "O(log n)", "O(log n) stack (up to O(log n) rotations)"],
              ].map(([op, t, s]) => (
                <tr key={op}>
                  <td><strong className="ds-strong">{op}</strong></td>
                  <td><span className="tc tc-log">{t}</span></td>
                  <td>{s}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
