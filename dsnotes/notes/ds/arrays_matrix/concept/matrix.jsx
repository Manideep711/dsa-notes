import React from "react";
import { tokens } from "../../../../tokens";

export const matrixTab = {
  id: "matrix",
  label: "2D Matrix Patterns",
  colorVar: tokens.accent2,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "mat-rotate",
      labelText: "Section 01",
      labelColor: tokens.accent2,
      title: "Rotate Matrix 90° Clockwise: Transpose + Reverse Rows (LC 48)",
      navLabel: "Rotate 90°",
      render: () => (
        <>
          <p className="ds-p">
            Given an <code className="ds-code">n × n</code> 2D matrix, rotate it{" "}
            <strong className="ds-strong">90° clockwise in-place</strong>{" "}
            (<code className="ds-code">O(1)</code> extra space). With extra
            space, element <code className="ds-code">(i, j)</code> simply moves
            to <code className="ds-code">(j, n - 1 - i)</code>. Notice that{" "}
            <code className="ds-code">(i, j) → (j, i)</code> is a{" "}
            <strong className="ds-strong">Transpose</strong>, and{" "}
            <code className="ds-code">(j, i) → (j, n - 1 - i)</code> is{" "}
            <strong className="ds-strong">reversing each row</strong>!
          </p>

          <div className="callout info">
            <div className="callout-label">Core Intuition — Two Simple 1D Operations</div>
            Instead of juggling 4-way corner swaps, decompose a 90° clockwise
            rotation into two clean steps:
            <ol className="ds-ul" style={{ marginTop: "6px", marginBottom: 0 }}>
              <li><strong className="ds-strong">Transpose:</strong> Flip the matrix over its main diagonal (<code className="ds-code">swap(mat[i][j], mat[j][i])</code>). Rows become columns.</li>
              <li><strong className="ds-strong">Reverse every row:</strong> Mirror each row left-to-right (<code className="ds-code">two-pointer swap</code>).</li>
            </ol>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 155">
              {/* Matrix 1: Original */}
              <text x="80" y="18" textAnchor="middle" fill={tokens.textSecondary} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">Original</text>
              <rect x="30" y="28" width="100" height="100" rx="6" fill="#1a1f2e" stroke={tokens.border} strokeWidth="1.5" />
              <text x="50" y="53" textAnchor="middle" fill={tokens.accent} fontSize="13" fontFamily="JetBrains Mono">1</text>
              <text x="80" y="53" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">2</text>
              <text x="110" y="53" textAnchor="middle" fill={tokens.accent3} fontSize="13" fontFamily="JetBrains Mono">3</text>
              <text x="50" y="83" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">4</text>
              <text x="80" y="83" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">5</text>
              <text x="110" y="83" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">6</text>
              <text x="50" y="113" textAnchor="middle" fill={tokens.accent2} fontSize="13" fontFamily="JetBrains Mono">7</text>
              <text x="80" y="113" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">8</text>
              <text x="110" y="113" textAnchor="middle" fill={tokens.accent5} fontSize="13" fontFamily="JetBrains Mono">9</text>
              <text x="80" y="145" textAnchor="middle" fill={tokens.muted} fontSize="10" fontFamily="JetBrains Mono">Row 0: [1, 2, 3]</text>

              {/* Arrow 1 */}
              <line x1="145" y1="78" x2="210" y2="78" stroke={tokens.accent2} strokeWidth="1.8" />
              <polygon points="210,73 220,78 210,83" fill={tokens.accent2} />
              <text x="180" y="68" textAnchor="middle" fill={tokens.accent2} fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">Transpose</text>

              {/* Matrix 2: Transposed */}
              <text x="280" y="18" textAnchor="middle" fill={tokens.textSecondary} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">Transposed</text>
              <rect x="230" y="28" width="100" height="100" rx="6" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.5" />
              <text x="250" y="53" textAnchor="middle" fill={tokens.accent} fontSize="13" fontFamily="JetBrains Mono">1</text>
              <text x="280" y="53" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">4</text>
              <text x="310" y="53" textAnchor="middle" fill={tokens.accent2} fontSize="13" fontFamily="JetBrains Mono">7</text>
              <text x="250" y="83" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">2</text>
              <text x="280" y="83" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">5</text>
              <text x="310" y="83" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">8</text>
              <text x="250" y="113" textAnchor="middle" fill={tokens.accent3} fontSize="13" fontFamily="JetBrains Mono">3</text>
              <text x="280" y="113" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">6</text>
              <text x="310" y="113" textAnchor="middle" fill={tokens.accent5} fontSize="13" fontFamily="JetBrains Mono">9</text>
              <text x="280" y="145" textAnchor="middle" fill={tokens.muted} fontSize="10" fontFamily="JetBrains Mono">Col 0 became Row 0</text>

              {/* Arrow 2 */}
              <line x1="345" y1="78" x2="410" y2="78" stroke={tokens.accent3} strokeWidth="1.8" />
              <polygon points="410,73 420,78 410,83" fill={tokens.accent3} />
              <text x="380" y="68" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">Reverse Rows</text>

              {/* Matrix 3: 90° Clockwise */}
              <text x="480" y="18" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">90° Clockwise</text>
              <rect x="430" y="28" width="100" height="100" rx="6" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="450" y="53" textAnchor="middle" fill={tokens.accent2} fontSize="13" fontFamily="JetBrains Mono">7</text>
              <text x="480" y="53" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">4</text>
              <text x="510" y="53" textAnchor="middle" fill={tokens.accent} fontSize="13" fontFamily="JetBrains Mono">1</text>
              <text x="450" y="83" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">8</text>
              <text x="480" y="83" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">5</text>
              <text x="510" y="83" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">2</text>
              <text x="450" y="113" textAnchor="middle" fill={tokens.accent5} fontSize="13" fontFamily="JetBrains Mono">9</text>
              <text x="480" y="113" textAnchor="middle" fill={tokens.text} fontSize="13" fontFamily="JetBrains Mono">6</text>
              <text x="510" y="113" textAnchor="middle" fill={tokens.accent3} fontSize="13" fontFamily="JetBrains Mono">3</text>
              <text x="480" y="145" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono">[1,2,3] is now Col 2!</text>
            </svg>
          </div>

          <div className="callout warn">
            <div className="callout-label">Common Bug — Don't Swap Twice During Transpose!</div>
            If you loop <code className="ds-code">j</code> from{" "}
            <code className="ds-code">0</code> to <code className="ds-code">n - 1</code>,
            you swap <code className="ds-code">(i, j)</code> with{" "}
            <code className="ds-code">(j, i)</code> and later swap them{" "}
            <strong className="ds-strong">right back</strong>! Always loop over
            only the <strong className="ds-strong">upper triangle</strong>:{" "}
            <code className="ds-code">for (int j = i + 1; j &lt; n; j++)</code>.
          </div>

          <div className="trick-box">
            <div className="trick-title">Pro Tip — Other Rotation Angles in 1 Line</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li><strong className="ds-strong">90° Counter-Clockwise:</strong> Reverse each row <strong className="ds-strong">first</strong>, then Transpose (or Transpose, then reverse each column).</li>
              <li><strong className="ds-strong">180° Rotation:</strong> Reverse every row, then reverse the order of rows (top-to-bottom).</li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">void</span> <span className="fn">rotate</span>(<span className="kw">int</span>[][] mat) {"{\n"}
              {"  "}<span className="kw">int</span> n = mat.length;{"\n"}
              {"  "}<span className="cmt">// Step 1: Transpose (upper triangle only!)</span>{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> j = i + <span className="num">1</span>; j &lt; n; j++) {"{\n"}
              {"      "}<span className="kw">int</span> tmp = mat[i][j];{"\n"}
              {"      "}mat[i][j] = mat[j][i];{"\n"}
              {"      "}mat[j][i] = tmp;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="cmt">// Step 2: Reverse each row</span>{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{\n"}
              {"    "}<span className="kw">int</span> l = <span className="num">0</span>, r = n - <span className="num">1</span>;{"\n"}
              {"    "}<span className="kw">while</span> (l &lt; r) {"{\n"}
              {"      "}<span className="kw">int</span> tmp = mat[i][l];{"\n"}
              {"      "}mat[i][l++] = mat[i][r];{"\n"}
              {"      "}mat[i][r--] = tmp;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          <p className="ds-p">
            <strong className="ds-strong">Complexity:</strong>{" "}
            <span className="tc tc-bad">O(n²)</span> time (optimal — every cell
            must be touched), <span className="tc tc-1">O(1)</span> space.
          </p>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "mat-spiral",
      labelText: "Section 02",
      labelColor: tokens.accent,
      title: "Spiral Matrix: 4-Boundary Shrinking Box (LC 54)",
      navLabel: "Spiral Matrix",
      render: () => (
        <>
          <p className="ds-p">
            Given an <code className="ds-code">m × n</code> matrix, return all
            elements in <strong className="ds-strong">spiral order</strong>{" "}
            (Right → Down → Left → Up, peeling one outer layer at a time).
            Instead of maintaining a <code className="ds-code">visited[][]</code>{" "}
            boolean grid, track four shrinking walls:{" "}
            <code className="ds-code">top</code>,{" "}
            <code className="ds-code">bottom</code>,{" "}
            <code className="ds-code">left</code>, and{" "}
            <code className="ds-code">right</code>.
          </p>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 540 165">
              {/* Matrix Box */}
              <rect x="170" y="30" width="200" height="105" rx="6" fill="#1a1f2e" stroke={tokens.border} strokeWidth="1.5" />

              {/* Boundary labels */}
              <text x="270" y="20" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">top = 0 (moves ↓)</text>
              <text x="270" y="152" textAnchor="middle" fill={tokens.accent5} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">bottom = m-1 (moves ↑)</text>
              <text x="115" y="86" textAnchor="middle" fill={tokens.accent4} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">left = 0 →</text>
              <text x="425" y="86" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">← right = n-1</text>

              {/* 4 directional arrows inside */}
              {/* 1. Right */}
              <line x1="185" y1="45" x2="345" y2="45" stroke={tokens.accent3} strokeWidth="2" />
              <polygon points="345,41 353,45 345,49" fill={tokens.accent3} />
              <text x="270" y="60" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono">1. top row (top++)</text>

              {/* 2. Down */}
              <line x1="355" y1="53" x2="355" y2="112" stroke={tokens.accent} strokeWidth="2" />
              <polygon points="351,112 355,120 359,112" fill={tokens.accent} />
              <text x="310" y="90" textAnchor="middle" fill={tokens.accent} fontSize="10" fontFamily="JetBrains Mono">2. right--</text>

              {/* 3. Left */}
              <line x1="345" y1="122" x2="195" y2="122" stroke={tokens.accent5} strokeWidth="2" />
              <polygon points="195,118 187,122 195,126" fill={tokens.accent5} />
              <text x="270" y="113" textAnchor="middle" fill={tokens.accent5} fontSize="10" fontFamily="JetBrains Mono">3. bottom--</text>

              {/* 4. Up */}
              <line x1="185" y1="112" x2="185" y2="57" stroke={tokens.accent4} strokeWidth="2" />
              <polygon points="181,57 185,49 189,57" fill={tokens.accent4} />
              <text x="225" y="90" textAnchor="middle" fill={tokens.accent4} fontSize="10" fontFamily="JetBrains Mono">4. left++</text>
            </svg>
          </div>

          <div className="callout warn">
            <div className="callout-label">Critical Guard — Why Check top &lt;= bottom and left &lt;= right Mid-Loop?</div>
            The <code className="ds-code">while (top &lt;= bottom &amp;&amp; left &lt;= right)</code>{" "}
            condition is only checked at the <strong className="ds-strong">start</strong>{" "}
            of each full ring. Inside the loop, <code className="ds-code">top++</code>{" "}
            and <code className="ds-code">right--</code> change the bounds!
            <ul className="ds-ul" style={{ marginTop: "6px", marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Single remaining row</strong> (e.g.{" "}
                <code className="ds-code">1 × 4</code>): Step 1 (Right) scans it
                and sets <code className="ds-code">top++</code> so{" "}
                <code className="ds-code">top &gt; bottom</code>. Without{" "}
                <code className="ds-code">if (top &lt;= bottom)</code>, Step 3
                (Left) would scan the same row backwards and duplicate elements!
              </li>
              <li>
                <strong className="ds-strong">Single remaining column</strong>{" "}
                (e.g. <code className="ds-code">4 × 1</code>): Step 2 (Down)
                scans it and sets <code className="ds-code">right--</code> so{" "}
                <code className="ds-code">left &gt; right</code>. Without{" "}
                <code className="ds-code">if (left &lt;= right)</code>, Step 4
                (Up) would re-scan the same column!
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="type">List</span>&lt;<span className="type">Integer</span>&gt; <span className="fn">spiralOrder</span>(<span className="kw">int</span>[][] mat) {"{\n"}
              {"  "}<span className="type">List</span>&lt;<span className="type">Integer</span>&gt; res = <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">int</span> top = <span className="num">0</span>, bottom = mat.length - <span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">int</span> left = <span className="num">0</span>, right = mat[<span className="num">0</span>].length - <span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">while</span> (top &lt;= bottom &amp;&amp; left &lt;= right) {"{\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> c = left; c &lt;= right; c++) res.<span className="fn">add</span>(mat[top][c]);{"\n"}
              {"    "}top++;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> r = top; r &lt;= bottom; r++) res.<span className="fn">add</span>(mat[r][right]);{"\n"}
              {"    "}right--;{"\n"}
              {"    "}<span className="kw">if</span> (top &lt;= bottom) {"{\n"}
              {"      "}<span className="kw">for</span> (<span className="kw">int</span> c = right; c &gt;= left; c--) res.<span className="fn">add</span>(mat[bottom][c]);{"\n"}
              {"      "}bottom--;{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">if</span> (left &lt;= right) {"{\n"}
              {"      "}<span className="kw">for</span> (<span className="kw">int</span> r = bottom; r &gt;= top; r--) res.<span className="fn">add</span>(mat[r][left]);{"\n"}
              {"      "}left++;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> res;{"\n"}
              {"}"}
            </code>
          </pre>

          <p className="ds-p">
            <strong className="ds-strong">Complexity:</strong>{" "}
            <span className="tc tc-n">O(m · n)</span> time,{" "}
            <span className="tc tc-1">O(1)</span> auxiliary space (excluding
            the output list).
          </p>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "mat-search",
      labelText: "Section 03",
      labelColor: tokens.accent3,
      title: "Search in Sorted 2D Matrix: Binary Search vs. Staircase (LC 74 & LC 240)",
      navLabel: "Sorted 2D Search",
      render: () => (
        <>
          <p className="ds-p">
            There are <strong className="ds-strong">two classic variants</strong>{" "}
            of searching in a sorted 2D matrix. Always clarify with your
            interviewer which sorting property holds, because their optimal
            complexities differ!
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Matrix Property</th>
                <th>Optimal Algorithm</th>
                <th>Time</th>
                <th>Space</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">LC 74 (Search 2D Matrix I)</strong></td>
                <td>Each row sorted + <code className="ds-code">row[i][0] &gt; row[i-1][n-1]</code> (globally sorted)</td>
                <td>Flatten to 1D Binary Search (<code className="ds-code">r = mid / n</code>, <code className="ds-code">c = mid % n</code>)</td>
                <td><span className="tc tc-log">O(log(m·n))</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">LC 240 (Search 2D Matrix II)</strong></td>
                <td>Each row sorted L→R &amp; each col sorted T→B (rows can overlap!)</td>
                <td>Staircase Search from Top-Right <code className="ds-code">(0, n-1)</code></td>
                <td><span className="tc tc-n">O(m + n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>

          <div className="callout info">
            <div className="callout-label">Core Intuition — Why Start Staircase at Top-Right (or Bottom-Left)?</div>
            At the <strong className="ds-strong">top-right corner</strong>{" "}
            <code className="ds-code">(0, n - 1)</code>, the two possible moves
            have <strong className="ds-strong">opposite monotonicities</strong>:
            <ul className="ds-ul" style={{ marginTop: "6px", marginBottom: 0 }}>
              <li>Moving <strong className="ds-strong">Left</strong> (<code className="ds-code">col--</code>) strictly <strong className="ds-strong">decreases</strong> values.</li>
              <li>Moving <strong className="ds-strong">Down</strong> (<code className="ds-code">row++</code>) strictly <strong className="ds-strong">increases</strong> values.</li>
            </ul>
            So every comparison eliminates an entire row or an entire column!
            (Starting at top-left fails because both Right and Down increase — you
            wouldn't know which way to go.)
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 540 155">
              {/* 4x4 Grid */}
              <rect x="40" y="20" width="180" height="112" rx="6" fill="#1a1f2e" stroke={tokens.border} strokeWidth="1.5" />
              {/* Row 0 */}
              <text x="65" y="42" textAnchor="middle" fill={tokens.muted} fontSize="12" fontFamily="JetBrains Mono">1</text>
              <text x="110" y="42" textAnchor="middle" fill={tokens.accent2} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">4</text>
              <text x="155" y="42" textAnchor="middle" fill={tokens.accent2} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">7</text>
              <text x="198" y="42" textAnchor="middle" fill={tokens.accent} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">11</text>
              {/* Row 1 */}
              <text x="65" y="68" textAnchor="middle" fill={tokens.muted} fontSize="12" fontFamily="JetBrains Mono">2</text>
              <text x="110" y="68" textAnchor="middle" fill={tokens.accent2} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">5</text>
              <text x="155" y="68" textAnchor="middle" fill={tokens.muted} fontSize="12" fontFamily="JetBrains Mono">8</text>
              <text x="198" y="68" textAnchor="middle" fill={tokens.muted} fontSize="12" fontFamily="JetBrains Mono">12</text>
              {/* Row 2 */}
              <text x="65" y="94" textAnchor="middle" fill={tokens.muted} fontSize="12" fontFamily="JetBrains Mono">3</text>
              <text x="110" y="94" textAnchor="middle" fill={tokens.accent3} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">6</text>
              <text x="155" y="94" textAnchor="middle" fill={tokens.muted} fontSize="12" fontFamily="JetBrains Mono">9</text>
              <text x="198" y="94" textAnchor="middle" fill={tokens.muted} fontSize="12" fontFamily="JetBrains Mono">16</text>
              {/* Row 3 */}
              <text x="65" y="120" textAnchor="middle" fill={tokens.muted} fontSize="12" fontFamily="JetBrains Mono">10</text>
              <text x="110" y="120" textAnchor="middle" fill={tokens.muted} fontSize="12" fontFamily="JetBrains Mono">13</text>
              <text x="155" y="120" textAnchor="middle" fill={tokens.muted} fontSize="12" fontFamily="JetBrains Mono">14</text>
              <text x="198" y="120" textAnchor="middle" fill={tokens.muted} fontSize="12" fontFamily="JetBrains Mono">17</text>

              {/* Staircase path arrows: 11 -> 7 -> 4 -> 5 -> 6 */}
              <line x1="186" y1="38" x2="167" y2="38" stroke={tokens.accent} strokeWidth="1.8" />
              <line x1="143" y1="38" x2="122" y2="38" stroke={tokens.accent2} strokeWidth="1.8" />
              <line x1="110" y1="47" x2="110" y2="57" stroke={tokens.accent2} strokeWidth="1.8" />
              <line x1="110" y1="73" x2="110" y2="83" stroke={tokens.accent3} strokeWidth="1.8" />

              {/* Explanation */}
              <text x="245" y="38" fill={tokens.accent} fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">Target = 6, Start at (0, 3) = 11</text>
              <text x="245" y="60" fill={tokens.textSecondary} fontSize="11" fontFamily="JetBrains Mono">11 &gt; 6 → LEFT to 7</text>
              <text x="245" y="78" fill={tokens.textSecondary} fontSize="11" fontFamily="JetBrains Mono"> 7 &gt; 6 → LEFT to 4</text>
              <text x="245" y="96" fill={tokens.textSecondary} fontSize="11" fontFamily="JetBrains Mono"> 4 &lt; 6 → DOWN to 5 → DOWN to 6 (Found!)</text>
              <text x="245" y="122" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">At most m + n steps total → O(m + n)</text>
            </svg>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cmt">// LC 74: Globally Sorted Matrix → O(log(m * n)) Binary Search</span>{"\n"}
              <span className="kw">boolean</span> <span className="fn">searchMatrix</span>(<span className="kw">int</span>[][] mat, <span className="kw">int</span> target) {"{\n"}
              {"  "}<span className="kw">int</span> m = mat.length, n = mat[<span className="num">0</span>].length;{"\n"}
              {"  "}<span className="kw">int</span> lo = <span className="num">0</span>, hi = m * n - <span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">while</span> (lo &lt;= hi) {"{\n"}
              {"    "}<span className="kw">int</span> mid = lo + (hi - lo) / <span className="num">2</span>;{"\n"}
              {"    "}<span className="kw">int</span> val = mat[mid / n][mid % n];{"\n"}
              {"    "}<span className="kw">if</span> (val == target) <span className="kw">return true</span>;{"\n"}
              {"    "}<span className="kw">if</span> (val &lt; target) lo = mid + <span className="num">1</span>;{"\n"}
              {"    "}<span className="kw">else</span> hi = mid - <span className="num">1</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return false</span>;{"\n"}
              {"}\n\n"}
              <span className="cmt">// LC 240: Row &amp; Col Sorted Matrix → O(m + n) Staircase Search</span>{"\n"}
              <span className="kw">boolean</span> <span className="fn">searchMatrixII</span>(<span className="kw">int</span>[][] mat, <span className="kw">int</span> target) {"{\n"}
              {"  "}<span className="kw">int</span> r = <span className="num">0</span>, c = mat[<span className="num">0</span>].length - <span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">while</span> (r &lt; mat.length &amp;&amp; c &gt;= <span className="num">0</span>) {"{\n"}
              {"    "}<span className="kw">if</span> (mat[r][c] == target) <span className="kw">return true</span>;{"\n"}
              {"    "}<span className="kw">if</span> (mat[r][c] &gt; target) c--;{"\n"}
              {"    "}<span className="kw">else</span> r++;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return false</span>;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
