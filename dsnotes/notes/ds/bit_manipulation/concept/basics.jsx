import React from "react";
import { tokens } from "../../../../tokens";

export const bitBasicsTab = {
  id: "bitBasics",
  label: "Bit Basics & Tricks",
  colorVar: tokens.accent4,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "bm1",
      labelText: "Section 01",
      labelColor: tokens.accent4,
      title: "Binary Representation & Two's Complement",
      navLabel: "Binary & 2's Complement",
      render: () => (
        <>
          <p className="ds-p">
            Computers store every integer in <strong className="ds-strong">base-2</strong> using
            only <code className="ds-code">0</code> and <code className="ds-code">1</code>.
            Reading from right to left (0-indexed), bit position{" "}
            <code className="ds-code">i</code> carries weight{" "}
            <code className="ds-code">2^i</code>: bit <code className="ds-code">0</code> is the{" "}
            <strong className="ds-strong">LSB</strong> (Least Significant Bit, weight{" "}
            <code className="ds-code">1</code>), and the leftmost bit is the{" "}
            <strong className="ds-strong">MSB</strong> (Most Significant Bit).
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">SIGNED 32-BIT INT (JAVA)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Java <code className="ds-code">int</code> uses 32 bits. Bit{" "}
                <code className="ds-code">31</code> (MSB) is the{" "}
                <strong className="ds-strong">sign bit</strong>:{" "}
                <code className="ds-code">0</code> for non-negative,{" "}
                <code className="ds-code">1</code> for negative. Range:{" "}
                <code className="ds-code">-2³¹</code> to{" "}
                <code className="ds-code">2³¹ - 1</code>.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>TWO'S COMPLEMENT</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Negative numbers are stored as{" "}
                <code className="ds-code">-x = ~x + 1</code> (invert all bits, then add{" "}
                <code className="ds-code">1</code>). This lets the CPU use the{" "}
                <strong className="ds-strong">exact same adder circuit</strong> for both{" "}
                <code className="ds-code">a + b</code> and{" "}
                <code className="ds-code">a - b</code>.
              </p>
            </div>
          </div>

          <div className="trick-box">
            <div className="trick-title">Core Intuition &amp; Pro Tips</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Why ~x + 1 = -x:</strong> Flipping all bits of{" "}
                <code className="ds-code">x</code> gives <code className="ds-code">~x</code>,
                and <code className="ds-code">x + (~x) = 1111...111₂ = -1</code>. Adding{" "}
                <code className="ds-code">1</code> to both sides yields{" "}
                <code className="ds-code">x + (~x + 1) = 0</code>, so{" "}
                <code className="ds-code">~x + 1 = -x</code> (and{" "}
                <code className="ds-code">~x = -(x + 1)</code>).
              </li>
              <li>
                <strong className="ds-strong">Asymmetric Range Trap:</strong>{" "}
                <code className="ds-code">Integer.MIN_VALUE</code> (<code className="ds-code">-2³¹</code>,
                binary <code className="ds-code">1000...000</code>) has no positive{" "}
                <code className="ds-code">int</code> counterpart:{" "}
                <code className="ds-code">-Integer.MIN_VALUE == Integer.MIN_VALUE</code>!
              </li>
            </ul>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 520 175" width="100%" style={{ maxWidth: 520, height: "auto" }}>
              {/* Row 1: +5 */}
              <text x="16" y="34" fill={tokens.textSecondary} fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">+5  =</text>
              {[0, 0, 0, 0, 0, 1, 0, 1].map((b, i) => {
                const x = 80 + i * 44 + (i >= 4 ? 14 : 0);
                const isMsb = i === 0;
                const isLsb = i === 7;
                return (
                  <g key={`p5-${i}`}>
                    <rect x={x} y="14" width="38" height="30" rx="5" fill={b ? `${tokens.accent3}22` : "#18181c"} stroke={isMsb ? tokens.accent : b ? tokens.accent3 : "#3f3f46"} strokeWidth="1.5" />
                    <text x={x + 19} y="34" textAnchor="middle" fill={b ? tokens.accent3 : tokens.text} fontFamily="JetBrains Mono" fontSize="13" fontWeight="700">{b}</text>
                    {isMsb && <text x={x + 19} y="10" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="9">MSB</text>}
                    {isLsb && <text x={x + 19} y="10" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="9">LSB</text>}
                  </g>
                );
              })}

              {/* Row 2: ~5 */}
              <text x="16" y="88" fill={tokens.textSecondary} fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">~5  =</text>
              {[1, 1, 1, 1, 1, 0, 1, 0].map((b, i) => {
                const x = 80 + i * 44 + (i >= 4 ? 14 : 0);
                return (
                  <g key={`n5-${i}`}>
                    <rect x={x} y="68" width="38" height="30" rx="5" fill="#18181c" stroke="#3f3f46" strokeWidth="1.5" />
                    <text x={x + 19} y="88" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">{b}</text>
                  </g>
                );
              })}
              <text x="454" y="88" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">flip bits</text>

              {/* Row 3: -5 = ~5 + 1 */}
              <text x="16" y="142" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="12" fontWeight="700">-5  =</text>
              {[1, 1, 1, 1, 1, 0, 1, 1].map((b, i) => {
                const x = 80 + i * 44 + (i >= 4 ? 14 : 0);
                const isMsb = i === 0;
                return (
                  <g key={`m5-${i}`}>
                    <rect x={x} y="122" width="38" height="30" rx="5" fill={isMsb ? `${tokens.accent5}22` : "#18181c"} stroke={isMsb ? tokens.accent5 : b ? tokens.accent4 : "#3f3f46"} strokeWidth="1.5" />
                    <text x={x + 19} y="142" textAnchor="middle" fill={isMsb ? tokens.accent5 : tokens.text} fontFamily="JetBrains Mono" fontSize="13" fontWeight="700">{b}</text>
                  </g>
                );
              })}
              <text x="454" y="142" fill={tokens.accent4} fontFamily="JetBrains Mono" fontSize="11">+ 1</text>
            </svg>
            <figcaption>
              8-bit Two's Complement: +5 → flip all bits (~5) → add 1 → -5 (MSB = 1)
            </figcaption>
          </figure>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "bm2",
      labelText: "Section 02",
      labelColor: tokens.accent4,
      title: "Bitwise Operators & Truth Table",
      navLabel: "Bitwise Operators",
      render: () => (
        <>
          <p className="ds-p">
            Bitwise operators act on <strong className="ds-strong">every bit position independently</strong>{" "}
            in <span className="tc tc-1">O(1)</span> CPU cycles. Understanding the 4 logical
            operators and 3 shift operators is the foundation for all bit manipulation.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>A</th>
                <th>B</th>
                <th>A &amp; B (AND)</th>
                <th>A | B (OR)</th>
                <th>A ^ B (XOR)</th>
                <th>~A (NOT)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">1</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">1</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">0</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">1</code></td>
                <td><span className="tc tc-1">1</span></td>
                <td><span className="tc tc-1">1</span></td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">0</code></td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">Shift Operators (&lt;&lt;, &gt;&gt;, &gt;&gt;&gt;)</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Operator</th>
                <th>Name</th>
                <th>Fill Bit</th>
                <th>Effect &amp; Intuition</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">x &lt;&lt; k</code></td>
                <td>Left Shift</td>
                <td><code className="ds-code">0</code> on right</td>
                <td>Multiplies by <code className="ds-code">2^k</code> (if no overflow)</td>
              </tr>
              <tr>
                <td><code className="ds-code">x &gt;&gt; k</code></td>
                <td>Arithmetic Right Shift</td>
                <td>Sign bit (MSB) on left</td>
                <td>Divides by <code className="ds-code">2^k</code> (floor), preserves sign</td>
              </tr>
              <tr>
                <td><code className="ds-code">x &gt;&gt;&gt; k</code></td>
                <td>Logical Right Shift (Java)</td>
                <td><code className="ds-code">0</code> on left</td>
                <td>Treats number as unsigned; turns negatives positive</td>
              </tr>
            </tbody>
          </table>

          <div className="callout warn">
            <div className="callout-label">Operator Precedence &amp; Overflow Traps</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Always Parenthesize:</strong> In Java,{" "}
                <code className="ds-code">==</code> and <code className="ds-code">!=</code> have{" "}
                <em>higher</em> precedence than <code className="ds-code">&amp;</code>,{" "}
                <code className="ds-code">^</code>, <code className="ds-code">|</code>. Write{" "}
                <code className="ds-code">(n &amp; 1) == 0</code>, never{" "}
                <code className="ds-code">n &amp; 1 == 0</code>.
              </li>
              <li>
                <strong className="ds-strong">Shift Overflow:</strong>{" "}
                <code className="ds-code">1 &lt;&lt; 31</code> overflows <code className="ds-code">int</code>{" "}
                to <code className="ds-code">Integer.MIN_VALUE</code>. Use{" "}
                <code className="ds-code">1L &lt;&lt; i</code> when shifting 31+ bits.
              </li>
            </ul>
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "bm3",
      labelText: "Section 03",
      labelColor: tokens.accent4,
      title: "Essential Bit Tricks: Check, Set, Clear & Toggle",
      navLabel: "Essential Bit Tricks",
      render: () => (
        <>
          <p className="ds-p">
            Every single-bit operation starts by building a{" "}
            <strong className="ds-strong">bitmask</strong> with{" "}
            <code className="ds-code">1 &lt;&lt; i</code> — a number that has{" "}
            <code className="ds-code">1</code> only at bit index{" "}
            <code className="ds-code">i</code> and <code className="ds-code">0</code> everywhere else.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Operation</th>
                <th>Formula</th>
                <th>Why It Works</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Check i-th bit</strong></td>
                <td><code className="ds-code">(n &amp; (1 &lt;&lt; i)) != 0</code></td>
                <td>AND zeroes all other bits; non-zero iff bit <code className="ds-code">i</code> is <code className="ds-code">1</code></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Set i-th bit (→ 1)</strong></td>
                <td><code className="ds-code">n | (1 &lt;&lt; i)</code></td>
                <td>OR with <code className="ds-code">1</code> forces bit <code className="ds-code">i</code> to <code className="ds-code">1</code>, leaves others intact</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Clear i-th bit (→ 0)</strong></td>
                <td><code className="ds-code">n &amp; ~(1 &lt;&lt; i)</code></td>
                <td><code className="ds-code">~(1 &lt;&lt; i)</code> has <code className="ds-code">0</code> at <code className="ds-code">i</code> and <code className="ds-code">1</code>s elsewhere</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Toggle i-th bit</strong></td>
                <td><code className="ds-code">n ^ (1 &lt;&lt; i)</code></td>
                <td>XOR with <code className="ds-code">1</code> flips the bit; XOR with <code className="ds-code">0</code> keeps it</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Odd / Even check</strong></td>
                <td><code className="ds-code">(n &amp; 1) == 1</code></td>
                <td>Checks LSB; works for negative integers too (unlike <code className="ds-code">n % 2 == 1</code>)</td>
              </tr>
            </tbody>
          </table>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 500 135" width="100%" style={{ maxWidth: 500, height: "auto" }}>
              <text x="16" y="32" fill={tokens.textSecondary} fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">n = 10</text>
              {[0, 0, 0, 0, 1, 0, 1, 0].map((b, i) => {
                const x = 95 + i * 44;
                const isTarget = i === 5; // bit index 2 from right
                return (
                  <g key={`maskn-${i}`}>
                    <rect x={x} y="12" width="38" height="28" rx="5" fill={isTarget ? `${tokens.accent}22` : "#18181c"} stroke={isTarget ? tokens.accent : "#3f3f46"} strokeWidth="1.5" />
                    <text x={x + 19} y="31" textAnchor="middle" fill={isTarget ? tokens.accent : tokens.text} fontFamily="JetBrains Mono" fontSize="13" fontWeight="700">{b}</text>
                    <text x={x + 19} y="54" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="9">i={7 - i}</text>
                  </g>
                );
              })}

              <text x="16" y="88" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">1 &lt;&lt; 2</text>
              {[0, 0, 0, 0, 0, 1, 0, 0].map((b, i) => {
                const x = 95 + i * 44;
                const isTarget = i === 5;
                return (
                  <g key={`mask1-${i}`}>
                    <rect x={x} y="68" width="38" height="28" rx="5" fill={isTarget ? `${tokens.accent2}22` : "#18181c"} stroke={isTarget ? tokens.accent2 : "#3f3f46"} strokeWidth="1.5" />
                    <text x={x + 19} y="87" textAnchor="middle" fill={isTarget ? tokens.accent2 : tokens.muted} fontFamily="JetBrains Mono" fontSize="13" fontWeight="700">{b}</text>
                  </g>
                );
              })}

              <text x="95" y="122" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="11">
                Set: 10 | 4 = 14 (1110)   ·   Toggle: 10 ^ 4 = 14   ·   Check: (10 &amp; 4) == 0 (false)
              </text>
            </svg>
            <figcaption>
              Targeting bit i = 2 on n = 10 (1010₂) using mask 1 &lt;&lt; 2 (0100₂)
            </figcaption>
          </figure>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "bm4",
      labelText: "Section 04",
      labelColor: tokens.accent4,
      title: "n & (n - 1), Power of 2 & Brian Kernighan's Counter",
      navLabel: "n & (n-1) & Kernighan",
      render: () => (
        <>
          <p className="ds-p">
            The expression <code className="ds-code">n &amp; (n - 1)</code> is one of the most
            important identities in bit manipulation: it{" "}
            <strong className="ds-strong">clears (removes) the rightmost set bit</strong> of{" "}
            <code className="ds-code">n</code> in <span className="tc tc-1">O(1)</span> time.
          </p>

          <div className="callout proof">
            <div className="callout-label">Core Intuition — Why n &amp; (n - 1) Works</div>
            When you subtract <code className="ds-code">1</code> from <code className="ds-code">n</code>,
            the rightmost <code className="ds-code">1</code> bit becomes <code className="ds-code">0</code>,
            and every <code className="ds-code">0</code> to its right becomes{" "}
            <code className="ds-code">1</code>. Everything to its left stays identical.
            <br />
            Example (<code className="ds-code">n = 12</code>):{" "}
            <code className="ds-code">1100₂ &amp; 1011₂ = 1000₂ (8)</code> — the rightmost{" "}
            <code className="ds-code">1</code> is cleanly erased!
          </div>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">POWER OF 2 CHECK</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                A positive integer is a power of 2 iff it has{" "}
                <strong className="ds-strong">exactly one set bit</strong>. Removing that
                only bit must yield <code className="ds-code">0</code>:{" "}
                <code className="ds-code">n &gt; 0 &amp;&amp; (n &amp; (n - 1)) == 0</code>.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>BRIAN KERNIGHAN'S ALGORITHM</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Repeatedly apply <code className="ds-code">n &amp;= (n - 1)</code> until{" "}
                <code className="ds-code">n == 0</code>. The loop runs{" "}
                <span className="tc tc-log">O(k)</span> times, where{" "}
                <code className="ds-code">k</code> is the exact number of set bits!
              </p>
            </div>
          </div>

          <div className="callout warn">
            <div className="callout-label">Interview Tip — Power of 2 Edge Case</div>
            Never forget <code className="ds-code">n &gt; 0</code>! Without it,{" "}
            <code className="ds-code">n = 0</code> evaluates{" "}
            <code className="ds-code">0 &amp; -1 == 0</code> and returns{" "}
            <code className="ds-code">true</code>, even though <code className="ds-code">0</code>{" "}
            is not a power of 2.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">BitUtils</span> {"{\n"}
              {"  "}<span className="cmt">// 1. Check / Set / Clear / Toggle i-th bit</span>{"\n"}
              {"  "}<span className="kw">static boolean</span> <span className="fn">getBit</span>(<span className="kw">int</span> n, <span className="kw">int</span> i) {"{ "}
              <span className="kw">return</span> (n &amp; (<span className="num">1</span> &lt;&lt; i)) != <span className="num">0</span>; {"}\n"}
              {"  "}<span className="kw">static int</span> <span className="fn">setBit</span>(<span className="kw">int</span> n, <span className="kw">int</span> i) {"{ "}
              <span className="kw">return</span> n | (<span className="num">1</span> &lt;&lt; i); {"}\n"}
              {"  "}<span className="kw">static int</span> <span className="fn">clearBit</span>(<span className="kw">int</span> n, <span className="kw">int</span> i) {"{ "}
              <span className="kw">return</span> n &amp; ~(<span className="num">1</span> &lt;&lt; i); {"}\n"}
              {"  "}<span className="kw">static int</span> <span className="fn">toggleBit</span>(<span className="kw">int</span> n, <span className="kw">int</span> i) {"{ "}
              <span className="kw">return</span> n ^ (<span className="num">1</span> &lt;&lt; i); {"}\n\n"}
              {"  "}<span className="cmt">// 2. Power of 2 Check — O(1)</span>{"\n"}
              {"  "}<span className="kw">static boolean</span> <span className="fn">isPowerOfTwo</span>(<span className="kw">int</span> n) {"{\n"}
              {"    "}<span className="kw">return</span> n &gt; <span className="num">0</span> &amp;&amp; (n &amp; (n - <span className="num">1</span>)) == <span className="num">0</span>;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="cmt">// 3. Brian Kernighan's Set-Bit Counter — O(set bits)</span>{"\n"}
              {"  "}<span className="kw">static int</span> <span className="fn">countSetBits</span>(<span className="kw">int</span> n) {"{\n"}
              {"    "}<span className="kw">int</span> count = <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">while</span> (n != <span className="num">0</span>) {"{\n"}
              {"      "}n &amp;= (n - <span className="num">1</span>);{"\n"}
              {"      "}count++;{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">return</span> count;{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
