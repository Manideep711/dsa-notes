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
      title: "Why AVL Trees? — Skewed BSTs & Balance Factor",
      navLabel: "Why AVL Trees?",
      render: () => (
        <>
          <p className="ds-p">
            In a plain Binary Tree, searching for a node requires DFS or BFS across all{" "}
            <code className="ds-code">n</code> nodes (<span className="tc tc-bad">O(n)</span>).
            A <strong className="ds-strong">BST</strong> turns every node into a decision point:
            searching <code className="ds-code">5</code> in a balanced tree (<code className="ds-code">20 → 10 → 5</code>)
            takes just 3 steps. However, if keys are inserted in sorted order (<code className="ds-code">40, 30, 20, 10, 5</code>),
            the BST degenerates into a <strong className="ds-strong">skewed chain</strong>—taking{" "}
            <span className="tc tc-bad">O(n)</span> steps and losing its advantage over a plain Binary Tree.
          </p>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 185" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              {/* Left: Skewed BST O(n) */}
              <text x="115" y="18" textAnchor="middle" fill="#f87171" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">Skewed BST — O(n) Search</text>
              <line x1="170" y1="40" x2="135" y2="70" stroke="#3f3f46" strokeWidth="2" />
              <line x1="135" y1="70" x2="100" y2="100" stroke="#3f3f46" strokeWidth="2" />
              <line x1="100" y1="100" x2="65" y2="130" stroke="#3f3f46" strokeWidth="2" />
              <line x1="65" y1="130" x2="30" y2="160" stroke="#3f3f46" strokeWidth="2" />

              {[
                [170, 40, "40", "+4"],
                [135, 70, "30", "+3"],
                [100, 100, "20", "+2"],
                [65, 130, "10", "+1"],
                [30, 160, "5", "0"],
              ].map(([cx, cy, val, bf]) => (
                <g key={val}>
                  <circle cx={cx} cy={cy} r="13" fill="#18181c" stroke={bf === "+4" || bf === "+3" || bf === "+2" ? "#f87171" : "#3f3f46"} strokeWidth="2" />
                  <text x={cx} y={cy + 4} textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">{val}</text>
                  <text x={cx + 22} y={cy + 4} textAnchor="start" fill={bf === "+4" || bf === "+3" || bf === "+2" ? "#f87171" : tokens.muted} fontFamily="JetBrains Mono" fontSize="9.5">BF={bf}</text>
                </g>
              ))}

              {/* Divider */}
              <line x1="255" y1="15" x2="255" y2="175" stroke="#27272a" strokeDasharray="4 4" strokeWidth="1.5" />

              {/* Right: Balanced AVL O(log n) */}
              <text x="395" y="18" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">Balanced AVL — O(log n) Search</text>
              <line x1="395" y1="45" x2="335" y2="95" stroke="#3f3f46" strokeWidth="2" />
              <line x1="395" y1="45" x2="455" y2="95" stroke="#3f3f46" strokeWidth="2" />
              <line x1="335" y1="95" x2="300" y2="145" stroke="#3f3f46" strokeWidth="2" />
              <line x1="335" y1="95" x2="370" y2="145" stroke="#3f3f46" strokeWidth="2" />

              {[
                [395, 45, "30", "+1"],
                [335, 95, "10", "0"],
                [455, 95, "40", "0"],
                [300, 145, "5", "0"],
                [370, 145, "20", "0"],
              ].map(([cx, cy, val, bf]) => (
                <g key={val}>
                  <circle cx={cx} cy={cy} r="15" fill="#18181c" stroke={tokens.accent3} strokeWidth="2" />
                  <text x={cx} y={cy + 4} textAnchor="middle" fill="#6ee7b7" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">{val}</text>
                  <text x={cx + 20} y={cy + 4} textAnchor="start" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="9.5">BF={bf}</text>
                </g>
              ))}
            </svg>
            <figcaption>
              BST + Height Balancing = Self-Balancing BST (AVL). Every node keeps |BF| ≤ 1.
            </figcaption>
          </figure>

          <div className="callout proof">
            <div className="callout-label">The AVL Invariant (Adelson-Velsky &amp; Landis)</div>
            An AVL tree enforces two components: <strong className="ds-strong">(1) Checking Rules</strong>{" "}
            and <strong className="ds-strong">(2) Rotations</strong>. For <strong className="ds-strong">every node</strong>,
            the <strong className="ds-strong">Balance Factor (BF)</strong> must stay in{" "}
            <code className="ds-code">{"{ -1, 0, +1 }"}</code>. Whenever an insertion or deletion
            pushes <code className="ds-code">|BF| &gt; 1</code>, that node is the{" "}
            <strong className="ds-strong">culprit node</strong> and we restore balance via rotations.
          </div>

          <div className="formula">
            <div className="formula-label">Balance Factor Definition</div>
            BF(node) = height(node.left) - height(node.right) ∈ {"{ -1, 0, +1 }"}
          </div>

          <p className="ds-p" style={{ fontSize: 13, color: tokens.muted }}>
            Note: Height of a subtree is the number of nodes (or edges) on the longest path from the child down to a leaf.
            Using <code className="ds-code">height(null) = 0</code> and <code className="ds-code">height(leaf) = 1</code>{" "}
            gives the exact same <code className="ds-code">BF</code> as edge-based height!
          </p>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "avl2",
      labelText: "Section 02",
      labelColor: tokens.accent3,
      title: "Rotation Mechanics — The Opposite-Child Trick",
      navLabel: "Rotation Mechanics",
      render: () => (
        <>
          <p className="ds-p">
            A rotation changes the <strong className="ds-strong">structure</strong> of the BST in{" "}
            <span className="tc tc-1">O(1)</span> time without ever changing its{" "}
            <strong className="ds-strong">in-order sequence</strong>. You never have to guess
            which pointer goes where if you memorize this two-line rule:
          </p>

          <div className="trick-box">
            <div className="trick-title">Shashwat&apos;s One-Line Rotation Rule</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Right Rotation (Clockwise):</strong>{" "}
                <em>&ldquo;Node will be the <strong className="ds-strong">Right</strong> child of its{" "}
                <strong className="ds-strong">Left</strong> child.&rdquo;</em>
              </li>
              <li>
                <strong className="ds-strong">Left Rotation (Anti-Clockwise):</strong>{" "}
                <em>&ldquo;Node will be the <strong className="ds-strong">Left</strong> child of its{" "}
                <strong className="ds-strong">Right</strong> child.&rdquo;</em>
              </li>
            </ul>
            <p className="ds-p" style={{ marginTop: 8, marginBottom: 0, fontSize: 13 }}>
              Pattern: <code className="ds-code">[Direction]</code> child of its{" "}
              <code className="ds-code">[Opposite Direction]</code> child! And the displaced middle
              subtree (<code className="ds-code">T2</code>) slots into the newly freed link on the rotated node.
            </p>
          </div>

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
              In-order stays T1 &lt; x &lt; T2 &lt; y &lt; T3 before and after rotation (e.g., x=25, y=30, T1=20, T2=28, T3=35)
            </figcaption>
          </figure>

          <div className="callout warn">
            <div className="callout-label">Critical Order of Height Updates</div>
            After <code className="ds-code">rightRotate(y)</code>, <code className="ds-code">y</code>{" "}
            becomes the child of <code className="ds-code">x</code>. Always update{" "}
            <code className="ds-code">y.height</code> <strong className="ds-strong">first</strong>,
            then <code className="ds-code">x.height</code>! Also remember to re-attach{" "}
            <code className="ds-code">y</code>&apos;s original parent to <code className="ds-code">x</code>{" "}
            (handled naturally by returning <code className="ds-code">x</code> in recursion).
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "avl3",
      labelText: "Section 03",
      labelColor: tokens.accent3,
      title: "The 4 Imbalance Cases (LL, RR, LR, RL)",
      navLabel: "4 Rotation Cases",
      render: () => (
        <>
          <p className="ds-p">
            When inserting a key causes an ancestor <code className="ds-code">z</code> (the{" "}
            <strong className="ds-strong">culprit node</strong>) to get{" "}
            <code className="ds-code">|BF| &gt; 1</code>, trace the{" "}
            <strong className="ds-strong">first two steps</strong> from <code className="ds-code">z</code>{" "}
            toward the newly inserted node. Even if the path is 3+ levels deep, only those first
            two turns (<code className="ds-code">LL, RR, LR, RL</code>) determine the fix:
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">1. LL (LEFT-LEFT) → 1 RIGHT ROTATE</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                <code className="ds-code">BF(z) &gt; +1</code> and{" "}
                <code className="ds-code">key &lt; z.left.val</code>
              </p>
              <p className="ds-p" style={{ marginBottom: 0, fontSize: 13 }}>
                Example: <code className="ds-code">30 → 20 → 10</code>. Single{" "}
                <strong className="ds-strong">Right Rotate(z)</strong> yields{" "}
                <code className="ds-code">20(10, 30)</code>.
              </p>
            </div>

            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>2. RR (RIGHT-RIGHT) → 1 LEFT ROTATE</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                <code className="ds-code">BF(z) &lt; -1</code> and{" "}
                <code className="ds-code">key &gt; z.right.val</code>
              </p>
              <p className="ds-p" style={{ marginBottom: 0, fontSize: 13 }}>
                Example: <code className="ds-code">10 → 20 → 30</code>. Single{" "}
                <strong className="ds-strong">Left Rotate(z)</strong> yields{" "}
                <code className="ds-code">20(10, 30)</code>.
              </p>
            </div>

            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent }}>3. LR (LEFT-RIGHT) → LEFT + RIGHT</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                <code className="ds-code">BF(z) &gt; +1</code> and{" "}
                <code className="ds-code">key &gt; z.left.val</code>
              </p>
              <p className="ds-p" style={{ marginBottom: 0, fontSize: 13 }}>
                Convert to LL first: <strong className="ds-strong">Left Rotate(z.left)</strong>, then{" "}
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
                Convert to RR first: <strong className="ds-strong">Right Rotate(z.right)</strong>, then{" "}
                <strong className="ds-strong">Left Rotate(z)</strong>.
              </p>
            </div>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 165" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              {/* Step 1: LR (30 -> 10 -> 20) */}
              <text x="75" y="16" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="10.5" fontWeight="600">LR Case (BF=+2)</text>
              <line x1="85" y1="38" x2="45" y2="85" stroke="#3f3f46" strokeWidth="2" />
              <line x1="45" y1="85" x2="85" y2="132" stroke="#3f3f46" strokeWidth="2" />
              <circle cx="85" cy="38" r="14" fill="#18181c" stroke="#f87171" strokeWidth="2" />
              <text x="85" y="42" textAnchor="middle" fill="#fca5a5" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">30</text>
              <circle cx="45" cy="85" r="14" fill="#18181c" stroke={tokens.accent} strokeWidth="2" />
              <text x="45" y="89" textAnchor="middle" fill="#fcd34d" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">10</text>
              <circle cx="85" cy="132" r="14" fill="#18181c" stroke="#3f3f46" strokeWidth="2" />
              <text x="85" y="136" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">20</text>

              {/* Arrow 1 */}
              <text x="160" y="76" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="600">leftRotate(10)</text>
              <text x="160" y="92" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="14">→</text>

              {/* Step 2: LL (30 -> 20 -> 10) */}
              <text x="255" y="16" textAnchor="middle" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="10.5" fontWeight="600">Converted to LL</text>
              <line x1="275" y1="38" x2="245" y2="85" stroke="#3f3f46" strokeWidth="2" />
              <line x1="245" y1="85" x2="215" y2="132" stroke="#3f3f46" strokeWidth="2" />
              <circle cx="275" cy="38" r="14" fill="#18181c" stroke="#f87171" strokeWidth="2" />
              <text x="275" y="42" textAnchor="middle" fill="#fca5a5" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">30</text>
              <circle cx="245" cy="85" r="14" fill="#18181c" stroke={tokens.accent2} strokeWidth="2" />
              <text x="245" y="89" textAnchor="middle" fill="#93c5fd" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">20</text>
              <circle cx="215" cy="132" r="14" fill="#18181c" stroke="#3f3f46" strokeWidth="2" />
              <text x="215" y="136" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">10</text>

              {/* Arrow 2 */}
              <text x="350" y="76" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="9.5" fontWeight="600">rightRotate(30)</text>
              <text x="350" y="92" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="14">→</text>

              {/* Step 3: Balanced */}
              <text x="455" y="16" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="10.5" fontWeight="600">Balanced (BF=0)</text>
              <line x1="455" y1="45" x2="415" y2="105" stroke="#3f3f46" strokeWidth="2" />
              <line x1="455" y1="45" x2="495" y2="105" stroke="#3f3f46" strokeWidth="2" />
              <circle cx="455" cy="45" r="15" fill="#18181c" stroke={tokens.accent3} strokeWidth="2" />
              <text x="455" y="49" textAnchor="middle" fill="#6ee7b7" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">20</text>
              <circle cx="415" cy="105" r="15" fill="#18181c" stroke={tokens.accent3} strokeWidth="2" />
              <text x="415" y="109" textAnchor="middle" fill="#6ee7b7" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">10</text>
              <circle cx="495" cy="105" r="15" fill="#18181c" stroke={tokens.accent3} strokeWidth="2" />
              <text x="495" y="109" textAnchor="middle" fill="#6ee7b7" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">30</text>
            </svg>
            <figcaption>
              LR (and symmetrically RL) simply reduces the double rotation to a single-rotation case first
            </figcaption>
          </figure>

          <div className="callout info">
            <div className="callout-label">Try It Live</div>
            Open <strong>Algorithm Lab → AVL Rotations</strong> in the topbar to step through all 4 cases (<strong>LL, RR, LR, RL</strong>) with live Balance Factors!
          </div>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "avl4",
      labelText: "Section 04",
      labelColor: tokens.accent3,
      title: "AVL Insertion Dry Run & Path-Only BF Optimization",
      navLabel: "Insertion Dry Run",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">AVL Insert = Standard BST Insert + Rebalance.</strong>{" "}
            A key observation: you do <strong className="ds-strong">not</strong> need to recalculate
            Balance Factors for the entire tree after inserting a node. Only ancestors along the{" "}
            <strong className="ds-strong">path from the newly inserted node back up to the root</strong>{" "}
            can have their heights affected.
          </p>

          <div className="trick-box">
            <div className="trick-title">Dry Run — Inserting [13, 16, 10, 6, 52, 3, 12, 11, 7, 59, 18, 15, 19]</div>
            <ol className="ds-steps">
              <li>
                Insert <code className="ds-code">13, 16, 10, 6, 52</code> → All <code className="ds-code">BF ∈ {"{-1, 0, +1}"}</code>.
              </li>
              <li>
                Insert <code className="ds-code">3</code> (left of <code className="ds-code">6</code>) →{" "}
                <code className="ds-code">BF(10) = +2</code>. Path <code className="ds-code">10 → 6 → 3</code> is{" "}
                <strong className="ds-strong">LL</strong> → <code className="ds-code">rightRotate(10)</code>.{" "}
                <code className="ds-code">6</code> becomes <code className="ds-code">13</code>&apos;s left child with children <code className="ds-code">3, 10</code>.
              </li>
              <li>
                Insert <code className="ds-code">12</code>, then <code className="ds-code">11</code> →{" "}
                <code className="ds-code">BF(10) = -2</code>. Path <code className="ds-code">10 → 12 → 11</code> is{" "}
                <strong className="ds-strong">RL</strong> → <code className="ds-code">rightRotate(12)</code> then{" "}
                <code className="ds-code">leftRotate(10)</code>.
              </li>
              <li>
                Insert <code className="ds-code">7</code> → <code className="ds-code">BF(6) = -2</code>. Path to{" "}
                <code className="ds-code">7</code> is <code className="ds-code">6 → 11 → 10 → 7</code>; take only the{" "}
                <strong className="ds-strong">first two steps</strong> (<code className="ds-code">6 → 11 → 10</code>) ={" "}
                <strong className="ds-strong">RL</strong> → <code className="ds-code">rightRotate(11)</code> then{" "}
                <code className="ds-code">leftRotate(6)</code>. Notice <code className="ds-code">7</code> (left child of <code className="ds-code">10</code>) transfers to <code className="ds-code">6.right</code>!
              </li>
              <li>
                Insert <code className="ds-code">59</code> → <code className="ds-code">BF(16) = -2</code> (<strong className="ds-strong">RR</strong>) →{" "}
                <code className="ds-code">leftRotate(16)</code>.
              </li>
              <li>
                Insert <code className="ds-code">18, 15, 19</code> → <code className="ds-code">BF(52) = +2</code>. First two steps{" "}
                <code className="ds-code">52 → 16 → 18</code> = <strong className="ds-strong">LR</strong> →{" "}
                <code className="ds-code">leftRotate(16)</code> then <code className="ds-code">rightRotate(52)</code>.
              </li>
            </ol>
          </div>
        </>
      ),
    },

    // ─── Section 05 ────────────────────────────────────────────────────────
    {
      id: "avl5",
      labelText: "Section 05",
      labelColor: tokens.accent3,
      title: "AVL Deletion — The 6 Cases & Predecessor Edge Case",
      navLabel: "AVL Deletion",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">AVL Delete = BST Delete (0, 1, or 2 children) + Rebalance.</strong>{" "}
            Unlike insertion (where at most 1 fix restores the whole tree), deleting a node shrinks
            one subtree and leaves the <strong className="ds-strong">opposite</strong> subtree taller—so
            you cannot trace toward the deleted node. Instead, look at the taller sibling subtree using
            these <strong className="ds-strong">6 cases</strong>:
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">DELETED FROM RIGHT SUBTREE (BF(z) = +2)</h4>
              <p className="ds-p" style={{ marginBottom: 6, fontSize: 13 }}>
                Inspect taller <code className="ds-code">z.left</code>:
              </p>
              <ul className="ds-ul" style={{ marginBottom: 0 }}>
                <li><strong className="ds-strong">Case 1 (LL only):</strong> <code className="ds-code">BF(z.left) &gt; 0</code> → <code className="ds-code">rightRotate(z)</code></li>
                <li><strong className="ds-strong">Case 2 (LR only):</strong> <code className="ds-code">BF(z.left) &lt; 0</code> → <code className="ds-code">leftRotate(z.left) + rightRotate(z)</code></li>
                <li><strong className="ds-strong">Case 3 (Both LL &amp; LR):</strong> <code className="ds-code">BF(z.left) == 0</code> → Prefer <strong className="ds-strong">LL</strong> (1 rotation!)</li>
              </ul>
            </div>

            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>DELETED FROM LEFT SUBTREE (BF(z) = -2)</h4>
              <p className="ds-p" style={{ marginBottom: 6, fontSize: 13 }}>
                Inspect taller <code className="ds-code">z.right</code>:
              </p>
              <ul className="ds-ul" style={{ marginBottom: 0 }}>
                <li><strong className="ds-strong">Case 4 (RR only):</strong> <code className="ds-code">BF(z.right) &lt; 0</code> → <code className="ds-code">leftRotate(z)</code></li>
                <li><strong className="ds-strong">Case 5 (RL only):</strong> <code className="ds-code">BF(z.right) &gt; 0</code> → <code className="ds-code">rightRotate(z.right) + leftRotate(z)</code></li>
                <li><strong className="ds-strong">Case 6 (Both RR &amp; RL):</strong> <code className="ds-code">BF(z.right) == 0</code> → Prefer <strong className="ds-strong">RR</strong> (1 rotation!)</li>
              </ul>
            </div>
          </div>

          <div className="callout warn">
            <div className="callout-label">2-Child Deletion Edge Case (Which Node Actually Disappeared?)</div>
            When deleting a 2-child node like <code className="ds-code">10</code> by copying its
            in-order predecessor <code className="ds-code">3</code> into <code className="ds-code">10</code>&apos;s
            node, the node <strong className="ds-strong">structurally removed</strong> from the tree
            is <code className="ds-code">3</code>&apos;s old leaf position! Start checking{" "}
            <code className="ds-code">BF</code> from <code className="ds-code">3</code>&apos;s old parent
            all the way up to the root (multiple ancestors may need rotations).
          </div>
        </>
      ),
    },

    // ─── Section 06 ────────────────────────────────────────────────────────
    {
      id: "avl6",
      labelText: "Section 06",
      labelColor: tokens.accent3,
      title: "Java AVL Implementation & Complexity",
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
              {"  }\n\n"}
              {"  "}<span className="type">Node</span> <span className="fn">deleteNode</span>(<span className="type">Node</span> root, <span className="kw">int</span> key) {"{\n"}
              {"    "}<span className="kw">if</span> (root == <span className="kw">null</span>) <span className="kw">return null</span>;{"\n"}
              {"    "}<span className="kw">if</span> (key &lt; root.val) root.left = <span className="fn">deleteNode</span>(root.left, key);{"\n"}
              {"    "}<span className="kw">else if</span> (key &gt; root.val) root.right = <span className="fn">deleteNode</span>(root.right, key);{"\n"}
              {"    "}<span className="kw">else</span> {"{\n"}
              {"      "}<span className="kw">if</span> (root.left == <span className="kw">null</span> || root.right == <span className="kw">null</span>) {"{\n"}
              {"        "}root = (root.left != <span className="kw">null</span>) ? root.left : root.right;{"\n"}
              {"      }"} <span className="kw">else</span> {"{\n"}
              {"        "}<span className="type">Node</span> succ = root.right; <span className="kw">while</span> (succ.left != <span className="kw">null</span>) succ = succ.left;{"\n"}
              {"        "}root.val = succ.val;{"\n"}
              {"        "}root.right = <span className="fn">deleteNode</span>(root.right, succ.val);{"\n"}
              {"      }\n"}
              {"    }\n"}
              {"    "}<span className="kw">if</span> (root == <span className="kw">null</span>) <span className="kw">return null</span>;{"\n"}
              {"    "}root.height = <span className="num">1</span> + <span className="type">Math</span>.<span className="fn">max</span>(<span className="fn">height</span>(root.left), <span className="fn">height</span>(root.right));{"\n"}
              {"    "}<span className="kw">int</span> bf = <span className="fn">getBalance</span>(root);{"\n\n"}
              {"    "}<span className="kw">if</span> (bf &gt; <span className="num">1</span> &amp;&amp; <span className="fn">getBalance</span>(root.left) &gt;= <span className="num">0</span>) <span className="kw">return</span> <span className="fn">rightRotate</span>(root);    <span className="cm">// LL (incl. BF==0)</span>{"\n"}
              {"    "}<span className="kw">if</span> (bf &gt; <span className="num">1</span> &amp;&amp; <span className="fn">getBalance</span>(root.left) &lt; <span className="num">0</span>) {"{ "}root.left = <span className="fn">leftRotate</span>(root.left); <span className="kw">return</span> <span className="fn">rightRotate</span>(root); {"} "}<span className="cm">// LR</span>{"\n"}
              {"    "}<span className="kw">if</span> (bf &lt; -<span className="num">1</span> &amp;&amp; <span className="fn">getBalance</span>(root.right) &lt;= <span className="num">0</span>) <span className="kw">return</span> <span className="fn">leftRotate</span>(root);  <span className="cm">// RR (incl. BF==0)</span>{"\n"}
              {"    "}<span className="kw">if</span> (bf &lt; -<span className="num">1</span> &amp;&amp; <span className="fn">getBalance</span>(root.right) &gt; <span className="num">0</span>) {"{ "}root.right = <span className="fn">rightRotate</span>(root.right); <span className="kw">return</span> <span className="fn">leftRotate</span>(root); {"} "}<span className="cm">// RL</span>{"\n"}
              {"    "}<span className="kw">return</span> root;{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Operation</th><th>Worst-Case Time</th><th>Space &amp; Rotations</th></tr>
            </thead>
            <tbody>
              {[
                ["Search", "O(log n)", "O(log n) recursive / O(1) iterative"],
                ["Insert", "O(log n)", "O(log n) stack (at most 1 fix: ≤ 2 rotations)"],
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
