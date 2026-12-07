import React from "react";
import { tokens } from "../../../../tokens";

export const arraysQuestionsTab = {
  id: "arraysQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    // ─── Question 01 ────────────────────────────────────────────────────────
    {
      id: "aiq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "Rotate Image 90° Clockwise & Anticlockwise (LC 48)",
      navLabel: "Rotate Image 90°",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an <code className="ds-code">n × n</code> 2D matrix representing an image, rotate the matrix by{" "}
            <strong className="ds-strong">90° clockwise</strong> (and also know the{" "}
            <strong className="ds-strong">90° anticlockwise</strong> variant) <strong className="ds-strong">in-place</strong> — without allocating another 2D matrix.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent4}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>Brute Force — Extra n × n Matrix</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Create a new <code className="ds-code">res[n][n]</code>. For 90° clockwise, row <code className="ds-code">i</code> becomes column <code className="ds-code">n - 1 - i</code>, so <code className="ds-code">res[j][n - 1 - i] = matrix[i][j]</code>. Easy, but uses <code className="ds-code">O(n²)</code> extra space.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Optimal — Transpose + Reverse (O(1) Space)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Break the 2D rotation into two simple 1D swaps: first <strong className="ds-strong">Transpose</strong> the matrix across its main diagonal, then <strong className="ds-strong">Reverse rows</strong> (clockwise) or <strong className="ds-strong">Reverse columns</strong> (anticlockwise).
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — Why Transpose + Reverse Works</h3>
          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Step 1: In-Place Transpose (<code className="ds-code">(i, j) ↔ (j, i)</code>):</strong>{" "}
                The main diagonal (<code className="ds-code">i == j</code>) stays untouched. Every element below the diagonal swaps with its mirror above the diagonal. Notice row 0 needs 0 swaps, row 1 needs 1 swap (<code className="ds-code">j = 0</code>), row 2 needs 2 swaps (<code className="ds-code">j = 0, 1</code>), so we loop <code className="ds-code">j &lt; i</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Step 2A (Clockwise 90°): Reverse Every Row:</strong>{" "}
                After transposing, column 0 has become row 0 in top-to-bottom order. Reversing each row left-to-right (<code className="ds-code">swap(matrix[i][j], matrix[i][n - 1 - j])</code> for <code className="ds-code">j &lt; n / 2</code>) puts the bottom row at the front — exact 90° clockwise rotation!
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Step 2B (Anticlockwise 90°): Reverse Every Column:</strong>{" "}
                Instead of reversing rows left-to-right, swap top and bottom rows (<code className="ds-code">swap(matrix[i][j], matrix[n - 1 - i][j])</code> for <code className="ds-code">i &lt; n / 2</code>). Index <code className="ds-code">0 ↔ n - 1</code>, <code className="ds-code">1 ↔ n - 2</code>, generally <code className="ds-code">k ↔ n - 1 - k</code>.
              </div>
            </li>
          </ol>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 600 215">
              {/* Original */}
              <text x="75" y="18" textAnchor="middle" fill={tokens.textSecondary} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">Original</text>
              <rect x="25" y="28" width="100" height="100" rx="6" fill="#1a1f2e" stroke={tokens.border} strokeWidth="1.5" />
              <text x="45" y="53" textAnchor="middle" fill={tokens.accent} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">1</text>
              <text x="75" y="53" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">2</text>
              <text x="105" y="53" textAnchor="middle" fill={tokens.accent3} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">3</text>
              <text x="45" y="83" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">4</text>
              <text x="75" y="83" textAnchor="middle" fill={tokens.muted} fontSize="13" fontFamily="JetBrains Mono">5</text>
              <text x="105" y="83" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">6</text>
              <text x="45" y="113" textAnchor="middle" fill={tokens.accent2} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">7</text>
              <text x="75" y="113" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">8</text>
              <text x="105" y="113" textAnchor="middle" fill={tokens.accent5} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">9</text>
              <text x="75" y="145" textAnchor="middle" fill={tokens.muted} fontSize="10" fontFamily="JetBrains Mono">Row 0: [1, 2, 3]</text>

              {/* Arrow 1: Transpose */}
              <line x1="138" y1="78" x2="202" y2="78" stroke={tokens.accent2} strokeWidth="1.8" />
              <polygon points="202,73 212,78 202,83" fill={tokens.accent2} />
              <text x="172" y="67" textAnchor="middle" fill={tokens.accent2} fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">Transpose</text>
              <text x="172" y="93" textAnchor="middle" fill={tokens.muted} fontSize="9" fontFamily="JetBrains Mono">j &lt; i</text>

              {/* Transposed */}
              <text x="275" y="18" textAnchor="middle" fill={tokens.textSecondary} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">Transposed</text>
              <rect x="225" y="28" width="100" height="100" rx="6" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.5" />
              <text x="245" y="53" textAnchor="middle" fill={tokens.accent} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">1</text>
              <text x="275" y="53" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">4</text>
              <text x="305" y="53" textAnchor="middle" fill={tokens.accent2} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">7</text>
              <text x="245" y="83" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">2</text>
              <text x="275" y="83" textAnchor="middle" fill={tokens.muted} fontSize="13" fontFamily="JetBrains Mono">5</text>
              <text x="305" y="83" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">8</text>
              <text x="245" y="113" textAnchor="middle" fill={tokens.accent3} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">3</text>
              <text x="275" y="113" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">6</text>
              <text x="305" y="113" textAnchor="middle" fill={tokens.accent5} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">9</text>
              <text x="275" y="145" textAnchor="middle" fill={tokens.muted} fontSize="10" fontFamily="JetBrains Mono">Diagonal 1,5,9 fixed</text>

              {/* Arrow 2A: Clockwise (upper branch) */}
              <line x1="335" y1="58" x2="435" y2="42" stroke={tokens.accent3} strokeWidth="1.8" />
              <polygon points="433,37 444,40 435,47" fill={tokens.accent3} />
              <text x="388" y="37" textAnchor="middle" fill={tokens.accent3} fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="bold">Reverse Rows</text>

              {/* Clockwise Result */}
              <text x="515" y="14" textAnchor="middle" fill={tokens.accent3} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">90° Clockwise</text>
              <rect x="465" y="20" width="100" height="78" rx="6" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="485" y="42" textAnchor="middle" fill={tokens.accent2} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">7</text>
              <text x="515" y="42" textAnchor="middle" fill={tokens.text} fontSize="12" fontFamily="JetBrains Mono">4</text>
              <text x="545" y="42" textAnchor="middle" fill={tokens.accent} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">1</text>
              <text x="485" y="64" textAnchor="middle" fill={tokens.text} fontSize="12" fontFamily="JetBrains Mono">8</text>
              <text x="515" y="64" textAnchor="middle" fill={tokens.muted} fontSize="12" fontFamily="JetBrains Mono">5</text>
              <text x="545" y="64" textAnchor="middle" fill={tokens.text} fontSize="12" fontFamily="JetBrains Mono">2</text>
              <text x="485" y="86" textAnchor="middle" fill={tokens.accent5} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">9</text>
              <text x="515" y="86" textAnchor="middle" fill={tokens.text} fontSize="12" fontFamily="JetBrains Mono">6</text>
              <text x="545" y="86" textAnchor="middle" fill={tokens.accent3} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">3</text>

              {/* Arrow 2B: Anticlockwise (lower branch) */}
              <line x1="335" y1="98" x2="435" y2="150" stroke={tokens.accent5} strokeWidth="1.8" />
              <polygon points="436,144 443,154 431,153" fill={tokens.accent5} />
              <text x="385" y="142" textAnchor="middle" fill={tokens.accent5} fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="bold">Reverse Cols</text>

              {/* Anticlockwise Result */}
              <text x="515" y="118" textAnchor="middle" fill={tokens.accent5} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">90° Anticlockwise</text>
              <rect x="465" y="124" width="100" height="78" rx="6" fill="#1a1f2e" stroke={tokens.accent5} strokeWidth="1.5" />
              <text x="485" y="146" textAnchor="middle" fill={tokens.accent3} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">3</text>
              <text x="515" y="146" textAnchor="middle" fill={tokens.text} fontSize="12" fontFamily="JetBrains Mono">6</text>
              <text x="545" y="146" textAnchor="middle" fill={tokens.accent5} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">9</text>
              <text x="485" y="168" textAnchor="middle" fill={tokens.text} fontSize="12" fontFamily="JetBrains Mono">2</text>
              <text x="515" y="168" textAnchor="middle" fill={tokens.muted} fontSize="12" fontFamily="JetBrains Mono">5</text>
              <text x="545" y="168" textAnchor="middle" fill={tokens.text} fontSize="12" fontFamily="JetBrains Mono">8</text>
              <text x="485" y="190" textAnchor="middle" fill={tokens.accent} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">1</text>
              <text x="515" y="190" textAnchor="middle" fill={tokens.text} fontSize="12" fontFamily="JetBrains Mono">4</text>
              <text x="545" y="190" textAnchor="middle" fill={tokens.accent2} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">7</text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips &amp; Common Traps</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li><strong className="ds-strong">Memory Rule:</strong> Both rotations start with <strong className="ds-strong">Transpose</strong>. Then <strong className="ds-strong">Clockwise → Reverse Rows</strong>; <strong className="ds-strong">Anticlockwise → Reverse Columns</strong>.</li>
              <li><strong className="ds-strong">Double-Swap Bug:</strong> During transpose, if you run <code className="ds-code">j</code> from <code className="ds-code">0</code> to <code className="ds-code">n - 1</code>, you swap <code className="ds-code">(1, 0) ↔ (0, 1)</code> and then swap them back at <code className="ds-code">(0, 1) ↔ (1, 0)</code>! Always restrict to <code className="ds-code">j &lt; i</code> (or <code className="ds-code">j &gt; i</code>).</li>
              <li><strong className="ds-strong">Loop Halfway Only:</strong> When reversing a row or column of length <code className="ds-code">n</code>, stop at <code className="ds-code">n / 2</code> — otherwise you undo your own swaps!</li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry-Run Trace (3 × 3 Matrix)</h3>
          <table className="ds-tbl">
            <thead>
              <tr><th>Phase</th><th>Operations Performed</th><th>Matrix State</th></tr>
            </thead>
            <tbody>
              {[
                ["Start", "Input 3 × 3 matrix", "[[1,2,3], [4,5,6], [7,8,9]]"],
                ["Transpose (i=1)", "swap (1,0) ↔ (0,1) → 4 ↔ 2", "[[1,4,3], [2,5,6], [7,8,9]]"],
                ["Transpose (i=2)", "swap (2,0) ↔ (0,2) → 7 ↔ 3; (2,1) ↔ (1,2) → 8 ↔ 6", "[[1,4,7], [2,5,8], [3,6,9]]"],
                ["Clockwise (Rev Rows)", "Reverse each row: j=0 ↔ j=2", "[[7,4,1], [8,5,2], [9,6,3]] ✓"],
                ["Anticlockwise (Rev Cols)", "Swap row 0 ↔ row 2 (from Transposed)", "[[3,6,9], [2,5,8], [1,4,7]] ✓"],
              ].map(([ph, op, st]) => (
                <tr key={ph}>
                  <td><strong className="ds-strong">{ph}</strong></td>
                  <td style={{ color: "#c8d3e0", fontSize: 12.5 }}>{op}</td>
                  <td><code className="ds-code">{st}</code></td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{ __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">private void</span> <span class="fn">transpose</span>(<span class="kw">int</span>[][] matrix, <span class="kw">int</span> n) {
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n; i++) {
            <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt; i; j++) { <span class="cm">// lower triangle only — avoid double-swap!</span>
                <span class="kw">int</span> temp = matrix[i][j];
                matrix[i][j] = matrix[j][i];
                matrix[j][i] = temp;
            }
        }
    }

    <span class="cm">// LC 48: 90° Clockwise = Transpose + Reverse each row</span>
    <span class="kw">public void</span> <span class="fn">rotateClockwise</span>(<span class="kw">int</span>[][] matrix) {
        <span class="kw">int</span> n = matrix.length;
        <span class="fn">transpose</span>(matrix, n);
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n; i++) {
            <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt; n / <span class="num">2</span>; j++) {
                <span class="kw">int</span> temp = matrix[i][j];
                matrix[i][j] = matrix[i][n - <span class="num">1</span> - j];
                matrix[i][n - <span class="num">1</span> - j] = temp;
            }
        }
    }

    <span class="cm">// Variant: 90° Anticlockwise = Transpose + Reverse each column</span>
    <span class="kw">public void</span> <span class="fn">rotateAnticlockwise</span>(<span class="kw">int</span>[][] matrix) {
        <span class="kw">int</span> n = matrix.length;
        <span class="fn">transpose</span>(matrix, n);
        <span className="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n / <span class="num">2</span>; i++) {
            <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt; n; j++) {
                <span class="kw">int</span> temp = matrix[i][j];
                matrix[i][j] = matrix[n - <span class="num">1</span> - i][j];
                matrix[n - <span class="num">1</span> - i][j] = temp;
            }
        }
    }
}` }} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time Complexity</th><th>Space Complexity</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Brute Force (Extra Matrix)</td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-bad">O(n²)</span></td>
              </tr>
              <tr>
                <td>Transpose + Reverse (In-Place)</td>
                <td><span className="tc tc-n">O(n²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 02 ────────────────────────────────────────────────────────
    {
      id: "aiq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Set Matrix Zeroes (LC 73)",
      navLabel: "Set Matrix Zeroes",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an <code className="ds-code">m × n</code> integer matrix, if any element is <code className="ds-code">0</code>, set its entire row and column to <code className="ds-code">0</code>. You must do it <strong className="ds-strong">in-place</strong>.
          </div>

          <h3 className="ds-h3">Brute Force → Better → Optimal</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent4}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>Brute Force — Clone Matrix (O(m·n) Space)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                If you zero rows/cols while scanning the same matrix, newly written zeroes trigger chain-reaction zeroes everywhere! A full copy avoids this, but takes <code className="ds-code">O(m·n)</code> space. (Sentinel hacks like <code className="ds-code">-1</code> fail when negative numbers are valid inputs.)
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent2}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>Better — Two Marker Arrays (O(m + n) Space)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Keep <code className="ds-code">boolean[] rowZero = new boolean[m]</code> and <code className="ds-code">boolean[] colZero = new boolean[n]</code>. Pass 1 marks which rows/cols contain a zero. Pass 2 sets <code className="ds-code">matrix[i][j] = 0</code> whenever <code className="ds-code">rowZero[i] || colZero[j]</code>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — O(1) Space Using Row 0 &amp; Col 0</h3>
          <p className="ds-p">
            Instead of allocating separate <code className="ds-code">rowZero[m]</code> and <code className="ds-code">colZero[n]</code> arrays, <strong className="ds-strong">store those markers inside the matrix itself</strong>: use <strong className="ds-strong">Column 0</strong> (<code className="ds-code">matrix[i][0]</code>) as <code className="ds-code">rowZero[i]</code>, and <strong className="ds-strong">Row 0</strong> (<code className="ds-code">matrix[0][j]</code>) as <code className="ds-code">colZero[j]</code>!
          </p>

          <div className="callout warn">
            <div className="callout-label">The Overlap at (0, 0) — Why We Need col0</div>
            Cell <code className="ds-code">matrix[0][0]</code> sits in both Row 0 and Column 0, so it cannot track both independently.
            Solution: let <code className="ds-code">matrix[0][0]</code> track <strong className="ds-strong">Row 0</strong>, and use a single extra integer <code className="ds-code">col0 = 1</code> to track <strong className="ds-strong">Column 0</strong>.
          </div>

          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Pass 1 (Mark Borders):</strong> Scan all <code className="ds-code">(i, j)</code>. If <code className="ds-code">matrix[i][j] == 0</code>, set <code className="ds-code">matrix[i][0] = 0</code>; if <code className="ds-code">j == 0</code> set <code className="ds-code">col0 = 0</code>, else set <code className="ds-code">matrix[0][j] = 0</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Pass 2 (Fill Inner Submatrix <code className="ds-code">i ≥ 1, j ≥ 1</code>):</strong> For each inner cell, if <code className="ds-code">matrix[i][0] == 0 || matrix[0][j] == 0</code>, set <code className="ds-code">matrix[i][j] = 0</code>. <em>Do not touch Row 0 or Col 0 yet!</em>
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Pass 3 (Zero Row 0, Then Col 0):</strong> If <code className="ds-code">matrix[0][0] == 0</code>, zero out all of Row 0. Finally, if <code className="ds-code">col0 == 0</code>, zero out all of Column 0.
              </div>
            </li>
          </ol>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 190">
              {/* External col0 flag */}
              <rect x="28" y="32" width="54" height="32" rx="6" fill="#1a1f2e" stroke={tokens.accent5} strokeWidth="1.8" />
              <text x="55" y="46" textAnchor="middle" fill={tokens.accent5} fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">col0</text>
              <text x="55" y="59" textAnchor="middle" fill={tokens.text} fontSize="10" fontFamily="JetBrains Mono">= 1/0</text>
              <line x1="82" y1="48" x2="118" y2="48" stroke={tokens.accent5} strokeWidth="1.5" strokeDasharray="4,3" />
              <polygon points="118,44 126,48 118,52" fill={tokens.accent5} />

              {/* Matrix outline */}
              <rect x="130" y="25" width="220" height="135" rx="6" fill="#1a1f2e" stroke={tokens.border} strokeWidth="1.5" />

              {/* Row 0 highlight */}
              <rect x="178" y="28" width="168" height="34" rx="4" fill="rgba(56, 189, 248, 0.12)" stroke={tokens.accent2} strokeWidth="1.2" />
              {/* Col 0 highlight */}
              <rect x="134" y="66" width="42" height="90" rx="4" fill="rgba(52, 211, 153, 0.12)" stroke={tokens.accent3} strokeWidth="1.2" />
              {/* (0,0) overlap cell */}
              <rect x="134" y="28" width="42" height="34" rx="4" fill="rgba(251, 191, 36, 0.18)" stroke={tokens.accent} strokeWidth="1.5" />
              <text x="155" y="49" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">(0,0)</text>

              {/* Row 0 cells */}
              <text x="206" y="49" textAnchor="middle" fill={tokens.accent2} fontSize="10.5" fontFamily="JetBrains Mono">col 1</text>
              <text x="262" y="49" textAnchor="middle" fill={tokens.accent2} fontSize="10.5" fontFamily="JetBrains Mono">col 2</text>
              <text x="318" y="49" textAnchor="middle" fill={tokens.accent2} fontSize="10.5" fontFamily="JetBrains Mono">col 3</text>

              {/* Col 0 cells */}
              <text x="155" y="88" textAnchor="middle" fill={tokens.accent3} fontSize="10.5" fontFamily="JetBrains Mono">row 1</text>
              <text x="155" y="116" textAnchor="middle" fill={tokens.accent3} fontSize="10.5" fontFamily="JetBrains Mono">row 2</text>
              <text x="155" y="144" textAnchor="middle" fill={tokens.accent3} fontSize="10.5" fontFamily="JetBrains Mono">row 3</text>

              {/* Inner submatrix */}
              <rect x="180" y="68" width="164" height="86" rx="4" fill="rgba(148, 163, 184, 0.06)" stroke={tokens.muted} strokeWidth="1" strokeDasharray="3,3" />
              <text x="262" y="108" textAnchor="middle" fill={tokens.textSecondary} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">Inner (m-1) × (n-1)</text>
              <text x="262" y="125" textAnchor="middle" fill={tokens.muted} fontSize="10" fontFamily="JetBrains Mono">Updated in Pass 2</text>

              {/* Legend on the right */}
              <text x="372" y="42" fill={tokens.accent} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">• (0,0) → marks Row 0</text>
              <text x="372" y="65" fill={tokens.accent5} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">• col0  → marks Col 0</text>
              <text x="372" y="88" fill={tokens.accent2} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">• Row 0 → colZero[1..n-1]</text>
              <text x="372" y="111" fill={tokens.accent3} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">• Col 0 → rowZero[1..m-1]</text>
              <text x="372" y="142" fill={tokens.muted} fontSize="10" fontFamily="JetBrains Mono">Order: Inner → Row 0 → Col 0</text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips &amp; Ordering Traps</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li><strong className="ds-strong">Why Inner First?</strong> If you zero Row 0 before updating the inner cells, every <code className="ds-code">matrix[0][j]</code> becomes <code className="ds-code">0</code>, wiping out the whole matrix in Pass 2!</li>
              <li><strong className="ds-strong">Why Row 0 Before Col 0?</strong> <code className="ds-code">matrix[0][0]</code> holds the Row 0 flag. If <code className="ds-code">col0 == 0</code> overwrites <code className="ds-code">matrix[0][0]</code> first, Row 0 will be falsely zeroed too!</li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry-Run Trace: [[0,1,2,0], [3,4,5,2], [1,3,1,5]]</h3>
          <table className="ds-tbl">
            <thead>
              <tr><th>Step</th><th>Markers / Action</th><th>Matrix State</th></tr>
            </thead>
            <tbody>
              {[
                ["Pass 1 (0,0)=0", "matrix[0][0]=0, col0=0", "[[0,1,2,0], [3,4,5,2], [1,3,1,5]], col0=0"],
                ["Pass 1 (0,3)=0", "matrix[0][0]=0, matrix[0][3]=0", "Row 0 & Col 3 marked; col0=0"],
                ["Pass 2 (Inner)", "No inner row/col markers are 0", "Inner 2×3 stays [[4,5,2], [3,1,5]]"],
                ["Pass 3a (Row 0)", "matrix[0][0] == 0 → zero Row 0", "[[0,0,0,0], [3,4,5,2], [1,3,1,5]]"],
                ["Pass 3b (Col 0)", "col0 == 0 → zero Col 0", "[[0,0,0,0], [0,4,5,2], [0,3,1,5]] ✓"],
              ].map(([st, act, mat]) => (
                <tr key={st}>
                  <td><strong className="ds-strong">{st}</strong></td>
                  <td style={{ color: "#c8d3e0", fontSize: 12.5 }}>{act}</td>
                  <td><code className="ds-code">{mat}</code></td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{ __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public void</span> <span class="fn">setZeroes</span>(<span class="kw">int</span>[][] matrix) {
        <span class="kw">int</span> m = matrix.length, n = matrix[<span class="num">0</span>].length;
        <span class="kw">int</span> col0 = <span class="num">1</span>; <span class="cm">// tracks whether column 0 must be zeroed</span>

        <span class="cm">// Pass 1: use row 0 and col 0 as marker arrays</span>
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; m; i++) {
            <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt; n; j++) {
                <span class="kw">if</span> (matrix[i][j] == <span class="num">0</span>) {
                    matrix[i][<span class="num">0</span>] = <span class="num">0</span>;
                    <span class="kw">if</span> (j != <span class="num">0</span>) matrix[<span class="num">0</span>][j] = <span class="num">0</span>;
                    <span class="kw">else</span> col0 = <span class="num">0</span>;
                }
            }
        }

        <span class="cm">// Pass 2: zero inner submatrix (1..m-1, 1..n-1) first</span>
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt; m; i++) {
            <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">1</span>; j &lt; n; j++) {
                <span class="kw">if</span> (matrix[i][<span class="num">0</span>] == <span class="num">0</span> || matrix[<span class="num">0</span>][j] == <span class="num">0</span>) {
                    matrix[i][j] = <span class="num">0</span>;
                }
            }
        }

        <span class="cm">// Pass 3: zero Row 0 first (reads matrix[0][0]), then Col 0</span>
        <span class="kw">if</span> (matrix[<span class="num">0</span>][<span class="num">0</span>] == <span class="num">0</span>) {
            <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt; n; j++) matrix[<span class="num">0</span>][j] = <span class="num">0</span>;
        }
        <span class="kw">if</span> (col0 == <span class="num">0</span>) {
            <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; m; i++) matrix[i][<span class="num">0</span>] = <span class="num">0</span>;
        }
    }
}` }} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time Complexity</th><th>Space Complexity</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Clone Matrix</td>
                <td><span className="tc tc-n">O(m · n)</span></td>
                <td><span className="tc tc-bad">O(m · n)</span></td>
              </tr>
              <tr>
                <td>Two Marker Arrays</td>
                <td><span className="tc tc-n">O(m · n)</span></td>
                <td><span className="tc tc-n">O(m + n)</span></td>
              </tr>
              <tr>
                <td>In-Place Row 0 / Col 0 + <code className="ds-code">col0</code></td>
                <td><span className="tc tc-n">O(m · n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 03 ────────────────────────────────────────────────────────
    {
      id: "aiq3",
      labelText: "Question 03",
      labelColor: tokens.accent5,
      title: "Merge Intervals (LC 56) & Next Permutation (LC 31)",
      navLabel: "Merge Intervals & Next Perm",
      render: () => (
        <>
          {/* ── PART A: MERGE INTERVALS ── */}
          <div className="callout info">
            <div className="callout-label">Part A — Problem: Merge Intervals (LC 56)</div>
            Given an array of <code className="ds-code">intervals</code> where <code className="ds-code">intervals[i] = [start_i, end_i]</code>, merge all overlapping intervals and return an array of the non-overlapping intervals that cover all intervals in the input.
          </div>

          <h3 className="ds-h3">Merge Intervals: Brute Force → Optimal</h3>
          <p className="ds-p">
            <strong className="ds-strong">Brute Force (<code className="ds-code">O(n²)</code>):</strong> Without sorting, overlapping intervals can appear anywhere, forcing you to compare every interval against every other interval.{" "}
            <strong className="ds-strong">Optimal (<code className="ds-code">O(n log n)</code>):</strong> Sort intervals by <code className="ds-code">start</code> time ascending. Once sorted, any interval that overlaps with the current merged interval is guaranteed to be <strong className="ds-strong">immediately adjacent</strong>!
          </p>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 135">
              {/* Number line */}
              <line x1="30" y1="108" x2="530" y2="108" stroke={tokens.border} strokeWidth="1.5" />
              {[0, 3, 6, 9, 12, 15, 18].map((val, idx) => (
                <g key={val}>
                  <line x1={40 + idx * 78} y1="104" x2={40 + idx * 78} y2="112" stroke={tokens.muted} strokeWidth="1.5" />
                  <text x={40 + idx * 78} y="125" textAnchor="middle" fill={tokens.muted} fontSize="10" fontFamily="JetBrains Mono">{val}</text>
                </g>
              ))}
              {/* Sorted input bars */}
              <rect x="66" y="18" width="52" height="18" rx="4" fill="rgba(56,189,248,0.22)" stroke={tokens.accent2} strokeWidth="1.5" />
              <text x="92" y="30" textAnchor="middle" fill={tokens.accent2} fontSize="10" fontFamily="JetBrains Mono">[1,3]</text>

              <rect x="92" y="42" width="104" height="18" rx="4" fill="rgba(56,189,248,0.22)" stroke={tokens.accent2} strokeWidth="1.5" />
              <text x="144" y="54" textAnchor="middle" fill={tokens.accent2} fontSize="10" fontFamily="JetBrains Mono">[2,6]</text>

              <rect x="248" y="18" width="52" height="18" rx="4" fill="rgba(251,191,36,0.22)" stroke={tokens.accent} strokeWidth="1.5" />
              <text x="274" y="30" textAnchor="middle" fill={tokens.accent} fontSize="10" fontFamily="JetBrains Mono">[8,10]</text>

              <rect x="430" y="18" width="78" height="18" rx="4" fill="rgba(167,139,250,0.22)" stroke={tokens.accent5} strokeWidth="1.5" />
              <text x="469" y="30" textAnchor="middle" fill={tokens.accent5} fontSize="10" fontFamily="JetBrains Mono">[15,18]</text>

              {/* Merged result bar */}
              <rect x="66" y="74" width="130" height="20" rx="4" fill="rgba(52,211,153,0.24)" stroke={tokens.accent3} strokeWidth="1.8" />
              <text x="131" y="88" textAnchor="middle" fill={tokens.accent3} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">Merged: [1,6]</text>
              <text x="274" y="88" textAnchor="middle" fill={tokens.accent} fontSize="10" fontFamily="JetBrains Mono">[8,10]</text>
              <text x="469" y="88" textAnchor="middle" fill={tokens.accent5} fontSize="10" fontFamily="JetBrains Mono">[15,18]</text>
            </svg>
          </div>

          <table className="ds-tbl">
            <thead>
              <tr><th>Sorted Interval</th><th>Condition Check</th><th>Merged List</th></tr>
            </thead>
            <tbody>
              {[
                ["[1, 3]", "First interval → add directly", "[[1, 3]]"],
                ["[2, 6]", "2 ≤ 3 (overlap) → end = max(3, 6) = 6", "[[1, 6]]"],
                ["[8, 10]", "8 > 6 (disjoint) → append [8, 10]", "[[1, 6], [8, 10]]"],
                ["[15, 18]", "15 > 10 (disjoint) → append [15, 18]", "[[1, 6], [8, 10], [15, 18]] ✓"],
              ].map(([iv, cond, res]) => (
                <tr key={iv}>
                  <td><code className="ds-code">{iv}</code></td>
                  <td style={{ color: "#c8d3e0", fontSize: 12.5 }}>{cond}</td>
                  <td><code className="ds-code">{res}</code></td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{ __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span>[][] <span class="fn">merge</span>(<span class="kw">int</span>[][] intervals) {
        Arrays.<span class="fn">sort</span>(intervals, (a, b) -&gt; Integer.<span class="fn">compare</span>(a[<span class="num">0</span>], b[<span class="num">0</span>]));
        <span class="type">List</span>&lt;<span class="kw">int</span>[]&gt; res = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
        res.<span class="fn">add</span>(intervals[<span class="num">0</span>]);

        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt; intervals.length; i++) {
            <span class="kw">int</span>[] last = res.<span class="fn">get</span>(res.<span class="fn">size</span>() - <span class="num">1</span>);
            <span class="kw">int</span>[] curr = intervals[i];
            <span class="kw">if</span> (curr[<span class="num">0</span>] &lt;= last[<span class="num">1</span>]) {
                last[<span class="num">1</span>] = Math.<span class="fn">max</span>(last[<span class="num">1</span>], curr[<span class="num">1</span>]); <span class="cm">// handle nested intervals</span>
            } <span class="kw">else</span> {
                res.<span class="fn">add</span>(curr);
            }
        }
        <span class="kw">return</span> res.<span class="fn">toArray</span>(<span class="kw">new int</span>[res.<span class="fn">size</span>()][]);
    }
}` }} /></pre>

          {/* ── PART B: NEXT PERMUTATION ── */}
          <div className="callout info" style={{ marginTop: 22 }}>
            <div className="callout-label">Part B — Problem: Next Permutation (LC 31)</div>
            Rearrange <code className="ds-code">nums</code> into the <strong className="ds-strong">lexicographically next greater permutation</strong>. If no greater permutation exists (array is descending), rearrange it into the smallest possible order (ascending). Must be <strong className="ds-strong">in-place</strong> (<code className="ds-code">O(1)</code> space).
          </div>

          <h3 className="ds-h3">Next Permutation: Brute Force → 3-Step Pivot Algorithm</h3>
          <p className="ds-p">
            <strong className="ds-strong">Brute Force (<code className="ds-code">O(n! · n)</code>):</strong> Generate all <code className="ds-code">n!</code> permutations, sort them, and pick the next one — impossible for <code className="ds-code">n &gt; 10</code>.{" "}
            <strong className="ds-strong">Optimal (<code className="ds-code">O(n)</code>):</strong> To get the <em>next</em> larger permutation, change the array as far <strong className="ds-strong">right</strong> as possible:
          </p>

          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Find the Pivot (<code className="ds-code">nums[i] &lt; nums[i + 1]</code>):</strong> Scan from right to left (<code className="ds-code">i = n - 2</code> down to <code className="ds-code">0</code>). Everything to the right of <code className="ds-code">i</code> is descending (already at its maximum). If <code className="ds-code">i == -1</code>, the whole array is descending — reverse all of it and return.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Swap Pivot with Next Greater Element:</strong> Scan from the right (<code className="ds-code">j = n - 1</code> down to <code className="ds-code">i + 1</code>) for the first <code className="ds-code">nums[j] &gt; nums[i]</code>. Since the suffix is descending, the first hit from the right is the <em>smallest</em> value larger than <code className="ds-code">nums[i]</code>. Swap them.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Reverse the Suffix (<code className="ds-code">i + 1 ... n - 1</code>):</strong> The suffix is still descending; reversing it makes it ascending (the smallest possible tail).
              </div>
            </li>
          </ol>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 140">
              <text x="280" y="18" textAnchor="middle" fill={tokens.textSecondary} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">Example: [2, 1, 5, 4, 3, 0, 0]</text>
              {[
                { v: "2", c: tokens.text, lbl: "" },
                { v: "1", c: tokens.accent4, lbl: "pivot (i=1)" },
                { v: "5", c: tokens.accent2, lbl: "" },
                { v: "4", c: tokens.accent2, lbl: "" },
                { v: "3", c: tokens.accent3, lbl: "next > (j=4)" },
                { v: "0", c: tokens.accent2, lbl: "" },
                { v: "0", c: tokens.accent2, lbl: "" },
              ].map((item, idx) => (
                <g key={idx}>
                  <rect x={45 + idx * 68} y="30" width="52" height="36" rx="6" fill="#1a1f2e" stroke={item.c} strokeWidth="1.6" />
                  <text x={71 + idx * 68} y="53" textAnchor="middle" fill={item.c} fontSize="14" fontFamily="JetBrains Mono" fontWeight="bold">{item.v}</text>
                  {item.lbl && (
                    <text x={71 + idx * 68} y="82" textAnchor="middle" fill={item.c} fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="bold">{item.lbl}</text>
                  )}
                </g>
              ))}
              {/* Swap arc */}
              <path d="M 139 30 Q 241 4 343 30" fill="none" stroke={tokens.accent} strokeWidth="1.5" strokeDasharray="4,3" />
              <text x="241" y="104" textAnchor="middle" fill={tokens.accent} fontSize="10" fontFamily="JetBrains Mono">1) Swap 1 ↔ 3 → [2, 3, 5, 4, 1, 0, 0]</text>
              <text x="241" y="123" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">2) Reverse suffix [5, 4, 1, 0, 0] → [2, 3, 0, 0, 1, 4, 5] ✓</text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips (LC 56 &amp; LC 31)</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li><strong className="ds-strong">LC 56 Comparator:</strong> Prefer <code className="ds-code">Integer.compare(a[0], b[0])</code> over <code className="ds-code">a[0] - b[0]</code> to prevent integer overflow on extreme values.</li>
              <li><strong className="ds-strong">LC 56 Nested Intervals:</strong> Always take <code className="ds-code">Math.max(last[1], curr[1])</code> — for <code className="ds-code">[1, 10]</code> and <code className="ds-code">[2, 5]</code>, the merged end must stay <code className="ds-code">10</code>!</li>
              <li><strong className="ds-strong">LC 31 Duplicates:</strong> Use strict <code className="ds-code">&lt;</code> (<code className="ds-code">nums[i] &lt; nums[i + 1]</code>) and strict <code className="ds-code">&gt;</code> (<code className="ds-code">nums[j] &gt; nums[i]</code>) so equal elements in the suffix are skipped properly.</li>
            </ul>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{ __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public void</span> <span class="fn">nextPermutation</span>(<span class="kw">int</span>[] nums) {
        <span class="kw">int</span> n = nums.length;
        <span class="kw">int</span> i = n - <span class="num">2</span>;
        <span class="cm">// 1. Find rightmost pivot where nums[i] &lt; nums[i + 1]</span>
        <span class="kw">while</span> (i &gt;= <span class="num">0</span> &amp;&amp; nums[i] &gt;= nums[i + <span class="num">1</span>]) i--;

        <span class="kw">if</span> (i &gt;= <span class="num">0</span>) {
            <span class="cm">// 2. Find rightmost element strictly greater than nums[i]</span>
            <span class="kw">int</span> j = n - <span class="num">1</span>;
            <span class="kw">while</span> (nums[j] &lt;= nums[i]) j--;
            <span class="fn">swap</span>(nums, i, j);
        }
        <span class="cm">// 3. Reverse suffix (or whole array if i == -1)</span>
        <span class="fn">reverse</span>(nums, i + <span class="num">1</span>, n - <span class="num">1</span>);
    }

    <span class="kw">private void</span> <span class="fn">swap</span>(<span class="kw">int</span>[] nums, <span class="kw">int</span> i, <span class="kw">int</span> j) {
        <span class="kw">int</span> temp = nums[i]; nums[i] = nums[j]; nums[j] = temp;
    }

    <span class="kw">private void</span> <span class="fn">reverse</span>(<span class="kw">int</span>[] nums, <span class="kw">int</span> l, <span class="kw">int</span> r) {
        <span class="kw">while</span> (l &lt; r) <span class="fn">swap</span>(nums, l++, r--);
    }
}` }} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Problem</th><th>Time Complexity</th><th>Space Complexity</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Merge Intervals (LC 56)</td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
              </tr>
              <tr>
                <td>Next Permutation (LC 31)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 04 ────────────────────────────────────────────────────────
    {
      id: "aiq4",
      labelText: "Question 04",
      labelColor: tokens.accent5,
      title: "Median of a Row-Wise Sorted Matrix & Kth Smallest in Sorted Matrix (LC 378)",
      navLabel: "Matrix Median & Kth Smallest",
      render: () => (
        <>
          {/* ── PART A: MEDIAN OF ROW-WISE SORTED MATRIX ── */}
          <div className="callout info">
            <div className="callout-label">Part A — Problem: Median of a Row-Wise Sorted Matrix</div>
            Given an <code className="ds-code">R × C</code> matrix where <strong className="ds-strong">both R and C are odd</strong> and every row is sorted in ascending order (with no guaranteed ordering between rows), find the <strong className="ds-strong">median</strong> of the matrix.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal (Binary Search on Value Space)</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent4}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>Brute Force — Flatten &amp; Sort</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Copy all <code className="ds-code">R · C</code> elements into a 1D array, sort it, and return <code className="ds-code">arr[N / 2]</code>. Takes <code className="ds-code">O(RC log(RC))</code> time and <code className="ds-code">O(RC)</code> space — completely ignores that rows are already sorted!
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Optimal — Nested Binary Search</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Binary search on the <strong className="ds-strong">value range</strong> <code className="ds-code">[min, max]</code>. For each candidate <code className="ds-code">mid</code>, count how many elements are <code className="ds-code">≤ mid</code> using a second binary search on each sorted row.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — Why Binary Search on Value Space Works</h3>
          <p className="ds-p">
            Since <code className="ds-code">R</code> and <code className="ds-code">C</code> are both odd, <code className="ds-code">N = R × C</code> is always <strong className="ds-strong">odd</strong> — so there is a unique middle element at 0-based index <code className="ds-code">N / 2</code> (with <code className="ds-code">N / 2</code> elements smaller than or equal to it before it).
          </p>
          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Define the Search Space:</strong> Either use the problem constraint (e.g., <code className="ds-code">[1, 2000]</code>) or compute <code className="ds-code">start = min(matrix[i][0])</code> and <code className="ds-code">end = max(matrix[i][C - 1])</code> across all rows in <code className="ds-code">O(R)</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Count Elements ≤ <code className="ds-code">mid</code> (<code className="ds-code">countLessOrEqual</code>):</strong> For each row, run upper-bound binary search (<code className="ds-code">if (row[m] &lt;= target) lo = m + 1; else hi = m - 1;</code>). When the loop ends, <code className="ds-code">lo</code> is the exact count of elements <code className="ds-code">≤ target</code> in that row! Sum <code className="ds-code">lo</code> across all <code className="ds-code">R</code> rows.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Shrink the Value Range:</strong> If <code className="ds-code">count &lt;= N / 2</code>, <code className="ds-code">mid</code> is too small to be the median → <code className="ds-code">start = mid + 1</code>. Otherwise (<code className="ds-code">count &gt; N / 2</code>), <code className="ds-code">mid</code> could be the median or larger → <code className="ds-code">end = mid - 1</code>. When <code className="ds-code">start &gt; end</code>, return <code className="ds-code">start</code>.
              </div>
            </li>
          </ol>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 155">
              {/* Matrix */}
              <text x="90" y="18" textAnchor="middle" fill={tokens.textSecondary} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">3×3 Row-Sorted Matrix</text>
              {[
                [1, 3, 5],
                [2, 6, 9],
                [3, 6, 9],
              ].map((row, r) =>
                row.map((val, c) => (
                  <g key={`${r}-${c}`}>
                    <rect
                      x={22 + c * 46}
                      y={28 + r * 36}
                      width="42"
                      height="32"
                      rx="5"
                      fill={val === 5 ? "rgba(52,211,153,0.18)" : "#1a1f2e"}
                      stroke={val === 5 ? tokens.accent3 : tokens.accent2}
                      strokeWidth={val === 5 ? "2" : "1.2"}
                    />
                    <text x={43 + c * 46} y={49 + r * 36} textAnchor="middle" fill={val === 5 ? tokens.accent3 : tokens.text} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">{val}</text>
                  </g>
                ))
              )}

              {/* Arrow */}
              <line x1="172" y1="80" x2="214" y2="80" stroke={tokens.accent} strokeWidth="1.8" />
              <polygon points="214,76 222,80 214,84" fill={tokens.accent} />
              <text x="195" y="70" textAnchor="middle" fill={tokens.accent} fontSize="9.5" fontFamily="JetBrains Mono">N/2 = 4</text>

              {/* Conceptual 1D sorted */}
              <text x="388" y="34" textAnchor="middle" fill={tokens.textSecondary} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">Conceptual Sorted 1D (N = 9)</text>
              {[1, 2, 3, 3, 5, 6, 6, 9, 9].map((v, idx) => (
                <g key={idx}>
                  <rect
                    x={232 + idx * 35}
                    y="48"
                    width="31"
                    height="34"
                    rx="5"
                    fill={idx === 4 ? "rgba(52,211,153,0.22)" : "#1a1f2e"}
                    stroke={idx === 4 ? tokens.accent3 : "#334155"}
                    strokeWidth={idx === 4 ? "2" : "1.2"}
                  />
                  <text x={247 + idx * 35} y="69" textAnchor="middle" fill={idx === 4 ? tokens.accent3 : tokens.text} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">{v}</text>
                  <text x={247 + idx * 35} y="96" textAnchor="middle" fill={idx === 4 ? tokens.accent3 : "#64748b"} fontSize="9" fontFamily="JetBrains Mono">{idx}</text>
                </g>
              ))}
              <text x="388" y="122" textAnchor="middle" fill={tokens.accent3} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">count(≤ 4) = 4 ≤ 4 → move right | count(≤ 5) = 5 &gt; 4 → move left → ans = 5</text>
            </svg>
          </div>

          <table className="ds-tbl">
            <thead>
              <tr><th>Iteration (start..end)</th><th>mid</th><th>countLessOrEqual(mid) per row</th><th>Total count vs N/2 (4)</th><th>Action</th></tr>
            </thead>
            <tbody>
              {[
                ["1 .. 9", "5", "3 (r0) + 1 (r1) + 1 (r2)", "5 > 4", "end = 5 - 1 = 4"],
                ["1 .. 4", "2", "1 (r0) + 1 (r1) + 0 (r2)", "2 ≤ 4", "start = 2 + 1 = 3"],
                ["3 .. 4", "3", "2 (r0) + 1 (r1) + 1 (r2)", "4 ≤ 4", "start = 3 + 1 = 4"],
                ["4 .. 4", "4", "2 (r0) + 1 (r1) + 1 (r2)", "4 ≤ 4", "start = 4 + 1 = 5 → loop ends, return 5 ✓"],
              ].map(([rng, mid, perRow, cmp, act]) => (
                <tr key={rng}>
                  <td><code className="ds-code">{rng}</code></td>
                  <td><code className="ds-code">{mid}</code></td>
                  <td style={{ color: "#c8d3e0", fontSize: 12 }}>{perRow}</td>
                  <td><code className="ds-code">{cmp}</code></td>
                  <td style={{ color: tokens.accent3, fontSize: 12 }}>{act}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{ __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span> <span class="fn">median</span>(<span class="kw">int</span>[][] matrix, <span class="kw">int</span> R, <span class="kw">int</span> C) {
        <span class="kw">int</span> start = Integer.MAX_VALUE, end = Integer.MIN_VALUE;
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; R; i++) {
            start = Math.<span class="fn">min</span>(start, matrix[i][<span class="num">0</span>]);
            end = Math.<span class="fn">max</span>(end, matrix[i][C - <span class="num">1</span>]);
        }

        <span class="kw">int</span> medianIdx = (R * C) / <span class="num">2</span>;
        <span class="kw">while</span> (start &lt;= end) {
            <span class="kw">int</span> mid = start + (end - start) / <span class="num">2</span>;
            <span class="kw">int</span> count = <span class="fn">countLessOrEqual</span>(matrix, mid);
            <span class="kw">if</span> (count &lt;= medianIdx) {
                start = mid + <span class="num">1</span>;
            } <span class="kw">else</span> {
                end = mid - <span class="num">1</span>;
            }
        }
        <span class="kw">return</span> start;
    }

    <span class="kw">private int</span> <span class="fn">countLessOrEqual</span>(<span class="kw">int</span>[][] matrix, <span class="kw">int</span> target) {
        <span class="kw">int</span> total = <span class="num">0</span>;
        <span class="kw">for</span> (<span class="kw">int</span>[] row : matrix) {
            <span class="kw">int</span> lo = <span class="num">0</span>, hi = row.length - <span class="num">1</span>;
            <span className="kw">while</span> (lo &lt;= hi) {
                <span class="kw">int</span> m = lo + (hi - lo) / <span class="num">2</span>;
                <span class="kw">if</span> (row[m] &lt;= target) lo = m + <span class="num">1</span>;
                <span class="kw">else</span> hi = m - <span class="num">1</span>;
            }
            total += lo; <span class="cm">// lo = number of elements &lt;= target in this row</span>
        }
        <span class="kw">return</span> total;
    }
}` }} /></pre>

          {/* ── PART B: KTH SMALLEST ELEMENT IN A SORTED MATRIX (LC 378) ── */}
          <div className="callout info" style={{ marginTop: 22 }}>
            <div className="callout-label">Part B — Problem: Kth Smallest Element in a Sorted Matrix (LC 378)</div>
            Given an <code className="ds-code">n × n</code> matrix where <strong className="ds-strong">every row and every column</strong> is sorted in ascending order, return the <code className="ds-code">k</code>-th smallest element in the matrix (1-indexed, in sorted order, not <code className="ds-code">k</code>-th distinct). Must use better than <code className="ds-code">O(n²)</code> memory.
          </div>

          <h3 className="ds-h3">Direct Connection to Matrix Median</h3>
          <p className="ds-p">
            In Part A, the median had <code className="ds-code">N / 2</code> elements before it. Here, the <code className="ds-code">k</code>-th smallest element has <code className="ds-code">k - 1</code> elements before it! Furthermore, because <strong className="ds-strong">both rows and columns are sorted</strong>, the global minimum is guaranteed to be <code className="ds-code">matrix[0][0]</code> and the global maximum is <code className="ds-code">matrix[n - 1][n - 1]</code> — no <code className="ds-code">O(R)</code> scan needed to find the search bounds.
          </p>

          <div className="trick-box">
            <div className="trick-title">Interview Tips (Value-Space Binary Search)</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li><strong className="ds-strong">Why <code className="ds-code">start</code> is guaranteed to exist in the matrix:</strong> <code className="ds-code">mid</code> can be a value absent from the matrix (e.g. <code className="ds-code">4</code> or <code className="ds-code">12</code>). However, the loop finds the <em>smallest</em> integer <code className="ds-code">v</code> with <code className="ds-code">countLessOrEqual(v) &gt;= k</code>. If <code className="ds-code">v</code> were not in the matrix, <code className="ds-code">v - 1</code> would have the exact same count, so <code className="ds-code">end</code> would move below <code className="ds-code">v</code>. Hence <code className="ds-code">start</code> always lands on an actual matrix element!</li>
              <li><strong className="ds-strong"><code className="ds-code">count &lt;= k - 1</code> vs <code className="ds-code">count &lt; k</code>:</strong> Since <code className="ds-code">count</code> is an integer, <code className="ds-code">count &lt;= k - 1</code> is mathematically identical to <code className="ds-code">count &lt; k</code>. Using <code className="ds-code">count &lt; k</code> avoids <code className="ds-code">k - 1</code> off-by-one slips.</li>
              <li><strong className="ds-strong">Duplicates handled automatically:</strong> Using <code className="ds-code">&lt;=</code> in <code className="ds-code">countLessOrEqual</code> counts duplicates properly, so LC 378 returns the <code className="ds-code">k</code>-th smallest in sorted order (not <code className="ds-code">k</code>-th distinct).</li>
            </ul>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{ __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span> <span class="fn">kthSmallest</span>(<span class="kw">int</span>[][] matrix, <span class="kw">int</span> k) {
        <span class="kw">int</span> n = matrix.length;
        <span class="kw">int</span> start = matrix[<span class="num">0</span>][<span class="num">0</span>];
        <span class="kw">int</span> end = matrix[n - <span class="num">1</span>][n - <span class="num">1</span>];

        <span class="kw">while</span> (start &lt;= end) {
            <span class="kw">int</span> mid = start + (end - start) / <span class="num">2</span>;
            <span class="kw">int</span> count = <span class="fn">countLessOrEqual</span>(matrix, mid);
            <span class="kw">if</span> (count &lt; k) { <span class="cm">// equivalent to count &lt;= k - 1</span>
                start = mid + <span class="num">1</span>;
            } <span class="kw">else</span> {
                end = mid - <span class="num">1</span>;
            }
        }
        <span class="kw">return</span> start;
    }

    <span class="kw">private int</span> <span class="fn">countLessOrEqual</span>(<span class="kw">int</span>[][] matrix, <span class="kw">int</span> target) {
        <span class="kw">int</span> total = <span class="num">0</span>;
        <span class="kw">for</span> (<span class="kw">int</span>[] row : matrix) {
            <span class="kw">int</span> lo = <span class="num">0</span>, hi = row.length - <span class="num">1</span>;
            <span class="kw">while</span> (lo &lt;= hi) {
                <span class="kw">int</span> m = lo + (hi - lo) / <span class="num">2</span>;
                <span class="kw">if</span> (row[m] &lt;= target) lo = m + <span class="num">1</span>;
                <span class="kw">else</span> hi = m - <span class="num">1</span>;
            }
            total += lo;
        }
        <span class="kw">return</span> total;
    }
}` }} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Problem / Approach</th><th>Time Complexity</th><th>Space Complexity</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Matrix Median (Flatten &amp; Sort)</td>
                <td><span className="tc tc-bad">O(RC log(RC))</span></td>
                <td><span className="tc tc-n">O(RC)</span></td>
              </tr>
              <tr>
                <td>Matrix Median (Value-Space BS + Row BS)</td>
                <td><span className="tc tc-nlogn">O(log(max - min) · R log C)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>LC 378 Kth Smallest (Value-Space BS + Row BS)</td>
                <td><span className="tc tc-nlogn">O(log(max - min) · n log n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
