import React from "react";
import { tokens } from "../../../../tokens";

export const stackQuestionsTab = {
  id: "stackQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    // ─── Question 01 ───────────────────────────────────────────────────────
    {
      id: "siq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "Asteroid Collision (LC 735)",
      navLabel: "Asteroid Collision",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an integer array <code className="ds-code">asteroids</code> representing asteroids in a row.
            For each asteroid, its <strong className="ds-strong">absolute value</strong> represents its size, and
            its <strong className="ds-strong">sign</strong> represents its direction (<code className="ds-code">+</code>{" "}
            moves right, <code className="ds-code">-</code> moves left). All asteroids move at the same speed.
            If two asteroids meet, the smaller one explodes. If both are the same size,{" "}
            <strong className="ds-strong">both explode</strong>. Return the state of the asteroids after all collisions.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <p className="ds-p">
            <strong className="ds-strong">Brute Force (<span className="tc tc-bad">O(n²)</span>):</strong> Repeatedly scan
            the array for any adjacent pair <code className="ds-code">(+, -)</code>, resolve their collision, remove
            the exploded asteroid(s), and restart from the beginning until no colliding pairs remain.
          </p>
          <p className="ds-p">
            <strong className="ds-strong">Optimal (<span className="tc tc-n">O(n)</span>):</strong> Think of cars on a
            highway. A left-moving asteroid only collides with the <strong className="ds-strong">most recent</strong>{" "}
            right-moving survivor — a classic <strong className="ds-strong">LIFO</strong> pattern! A{" "}
            <code className="ds-code">Stack</code> lets us resolve chain-reaction collisions in a single left-to-right pass.
          </p>

          <h3 className="ds-h3">Core Intuition — Why Only <code className="ds-code">stack.peek() &gt; 0 &amp;&amp; ast &lt; 0</code> Collides</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent2}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>Same Direction (+,+ or -,-)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Both move at the same speed in the same direction, so they never catch up to each other.{" "}
                <strong className="ds-strong">No collision.</strong>
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Moving Apart (-, +)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                If <code className="ds-code">stack.peek() &lt; 0</code> (already heading left) and incoming{" "}
                <code className="ds-code">ast &gt; 0</code> (heading right), they have already passed each other.{" "}
                <strong className="ds-strong">No collision.</strong>
              </p>
            </div>
          </div>

          <div className="callout proof">
            <div className="callout-label">The Only Collision Case (+, -) &amp; The alive Flag</div>
            Collision happens <strong className="ds-strong">only</strong> when{" "}
            <code className="ds-code">!stack.isEmpty() &amp;&amp; stack.peek() &gt; 0 &amp;&amp; ast &lt; 0</code>.
            We track a boolean <code className="ds-code">alive = true</code> for the incoming asteroid <code className="ds-code">ast</code>:
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li><code className="ds-code">stack.peek() &lt; Math.abs(ast)</code>: Top explodes (<code className="ds-code">stack.pop()</code>), <code className="ds-code">ast</code> stays <code className="ds-code">alive</code> and keeps fighting!</li>
              <li><code className="ds-code">stack.peek() == Math.abs(ast)</code>: <strong className="ds-strong">Mutual destruction</strong> — <code className="ds-code">stack.pop()</code>, set <code className="ds-code">alive = false</code>, and <code className="ds-code">break</code>.</li>
              <li><code className="ds-code">stack.peek() &gt; Math.abs(ast)</code>: Incoming <code className="ds-code">ast</code> explodes — set <code className="ds-code">alive = false</code> and <code className="ds-code">break</code>.</li>
            </ul>
            After the <code className="ds-code">while</code> loop, push <code className="ds-code">ast</code> only if <code className="ds-code">alive</code> is still <code className="ds-code">true</code>!
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 640 165">
              {/* Highway line */}
              <line x1="20" y1="88" x2="620" y2="88" stroke="#252b3d" strokeWidth="2" strokeDasharray="6 4" />
              {/* Asteroid 10 -> */}
              <circle cx="95" cy="60" r="24" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="2" />
              <text x="95" y="65" textAnchor="middle" fill="#3b82f6" fontSize="13" fontFamily="JetBrains Mono" fontWeight="600">+10</text>
              <text x="95" y="108" textAnchor="middle" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono">moves →</text>
              {/* Asteroid 2 -> */}
              <circle cx="215" cy="60" r="16" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="2" />
              <text x="215" y="64" textAnchor="middle" fill="#3b82f6" fontSize="12" fontFamily="JetBrains Mono" fontWeight="600">+2</text>
              <text x="215" y="108" textAnchor="middle" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono">moves →</text>
              {/* Collision spark 1 */}
              <text x="268" y="64" textAnchor="middle" fill="#f43f5e" fontSize="16" fontFamily="JetBrains Mono">✕</text>
              <text x="268" y="128" textAnchor="middle" fill="#f43f5e" fontSize="10" fontFamily="JetBrains Mono">1st: 2 &lt; 5 (2 pops)</text>
              {/* Asteroid -5 <- */}
              <circle cx="325" cy="60" r="20" fill="#1a1f2e" stroke="#f43f5e" strokeWidth="2" />
              <text x="325" y="65" textAnchor="middle" fill="#f43f5e" fontSize="13" fontFamily="JetBrains Mono" fontWeight="600">-5</text>
              <text x="325" y="108" textAnchor="middle" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono">← moves</text>
              {/* Second collision arrow */}
              <path d="M 300 32 Q 200 5 122 32" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="210" y="18" textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono">2nd: 10 &gt; 5 (-5 explodes)</text>
              {/* Divider */}
              <line x1="405" y1="20" x2="405" y2="145" stroke="#252b3d" strokeWidth="1.5" />
              {/* No collision case [-40, 40] */}
              <circle cx="470" cy="60" r="22" fill="#1a1f2e" stroke="#10b981" strokeWidth="2" />
              <text x="470" y="65" textAnchor="middle" fill="#10b981" fontSize="12" fontFamily="JetBrains Mono" fontWeight="600">-40</text>
              <text x="470" y="108" textAnchor="middle" fill="#10b981" fontSize="11" fontFamily="JetBrains Mono">← left</text>
              <circle cx="565" cy="60" r="22" fill="#1a1f2e" stroke="#10b981" strokeWidth="2" />
              <text x="565" y="65" textAnchor="middle" fill="#10b981" fontSize="12" fontFamily="JetBrains Mono" fontWeight="600">+40</text>
              <text x="565" y="108" textAnchor="middle" fill="#10b981" fontSize="11" fontFamily="JetBrains Mono">right →</text>
              <text x="518" y="135" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">Never collide! Both survive.</text>
            </svg>
            <figcaption>Left: Chain collision for [10, 2, -5] → [10]. Right: [-40, 40] move away from each other and never collide.</figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips &amp; Dry Run — [10, 2, -5, 4, -10, -40, 40]</div>
            <ul className="ds-ul">
              <li><strong className="ds-strong">Equal size edge case:</strong> Don&apos;t forget <code className="ds-code">alive = false</code> when <code className="ds-code">stack.peek() == Math.abs(ast)</code> — otherwise the incoming asteroid gets pushed after popping its twin!</li>
              <li><strong className="ds-strong">Reverse-fill result array:</strong> Popping from a stack reverses order. Instead of popping into a list and reversing, allocate <code className="ds-code">int[] res = new int[stack.size()]</code> and fill from <code className="ds-code">res.length - 1</code> down to <code className="ds-code">0</code>.</li>
            </ul>
            <table className="ds-tbl" style={{ marginTop: 10, marginBottom: 0 }}>
              <thead>
                <tr><th>Incoming</th><th>Stack Before</th><th>Collision?</th><th>Action</th><th>Stack After</th></tr>
              </thead>
              <tbody>
                {[
                  ["10", "[]", "No (ast > 0)", "Push 10", "[10]"],
                  ["2", "[10]", "No (ast > 0)", "Push 2", "[10, 2]"],
                  ["-5", "[10, 2]", "Yes (+2 vs -5, then +10 vs -5)", "Pop 2; 10 > 5 → alive=false", "[10]"],
                  ["4", "[10]", "No (ast > 0)", "Push 4", "[10, 4]"],
                  ["-10", "[10, 4]", "Yes (+4 vs -10, then +10 vs -10)", "Pop 4; 10 == 10 → Pop 10, alive=false", "[]"],
                  ["-40", "[]", "No (stack empty)", "Push -40", "[-40]"],
                  ["40", "[-40]", "No (ast > 0, moving apart)", "Push 40", "[-40, 40]"],
                ].map(([inc, sb, col, act, sa]) => (
                  <tr key={inc + sb}>
                    <td><code className="ds-code">{inc}</code></td>
                    <td><code className="ds-code">{sb}</code></td>
                    <td style={{ color: "#c8d3e0", fontSize: 12 }}>{col}</td>
                    <td style={{ color: "#94a3b8", fontSize: 12 }}>{act}</td>
                    <td><code className="ds-code" style={{ color: tokens.accent3 }}>{sa}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">Solution</span> {"{\n"}
              {"  "}<span className="kw">public int</span>[] <span className="fn">asteroidCollision</span>(<span className="kw">int</span>[] asteroids) {"{\n"}
              {"    "}<span className="type">Deque</span>&lt;<span className="type">Integer</span>&gt; stack = <span className="kw">new</span> <span className="type">ArrayDeque</span>&lt;&gt;();{"\n\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> ast : asteroids) {"{\n"}
              {"      "}<span className="kw">boolean</span> alive = <span className="kw">true</span>;{"\n"}
              {"      "}<span className="kw">while</span> (!stack.<span className="fn">isEmpty</span>() &amp;&amp; stack.<span className="fn">peek</span>() &gt; <span className="num">0</span> &amp;&amp; ast &lt; <span className="num">0</span>) {"{\n"}
              {"        "}<span className="kw">int</span> absAst = <span className="type">Math</span>.<span className="fn">abs</span>(ast);{"\n"}
              {"        "}<span className="kw">if</span> (stack.<span className="fn">peek</span>() &lt; absAst) {"{\n"}
              {"          "}stack.<span className="fn">pop</span>(); <span className="cm">// top explodes; incoming keeps moving left</span>{"\n"}
              {"        "} {"}"} <span className="kw">else if</span> (stack.<span className="fn">peek</span>() == absAst) {"{\n"}
              {"          "}stack.<span className="fn">pop</span>(); <span className="cm">// both explode</span>{"\n"}
              {"          "}alive = <span className="kw">false</span>;{"\n"}
              {"          "}<span className="kw">break</span>;{"\n"}
              {"        "} {"}"} <span className="kw">else</span> {"{\n"}
              {"          "}alive = <span className="kw">false</span>; <span className="cm">// incoming explodes</span>{"\n"}
              {"          "}<span className="kw">break</span>;{"\n"}
              {"        "} {"}\n"}
              {"      "} {"}\n"}
              {"      "}<span className="kw">if</span> (alive) stack.<span className="fn">push</span>(ast);{"\n"}
              {"    "} {"}\n\n"}
              {"    "}<span className="kw">int</span>[] res = <span className="kw">new int</span>[stack.<span className="fn">size</span>()];{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = res.length - <span className="num">1</span>; i &gt;= <span className="num">0</span>; i--) {"{\n"}
              {"      "}res[i] = stack.<span className="fn">pop</span>();{"\n"}
              {"    "} {"}\n"}
              {"    "}<span className="kw">return</span> res;{"\n"}
              {"  "} {"}\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time</th><th>Space</th><th>Notes</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Adjacent Scan Simulation</td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Repeatedly shifts/removes colliding pairs</td>
              </tr>
              <tr>
                <td>Stack (Single Pass)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>Each asteroid is pushed once and popped at most once (≤ 2n ops)</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 02 ───────────────────────────────────────────────────────
    {
      id: "siq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Maximal Rectangle (LC 85)",
      navLabel: "Maximal Rectangle",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given a <code className="ds-code">rows × cols</code> binary <code className="ds-code">char[][] matrix</code>{" "}
            filled with <code className="ds-code">&apos;0&apos;</code>s and <code className="ds-code">&apos;1&apos;</code>s,
            find the <strong className="ds-strong">largest rectangle</strong> containing only{" "}
            <code className="ds-code">&apos;1&apos;</code>s and return its area.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <p className="ds-p">
            <strong className="ds-strong">Brute Force (<span className="tc tc-bad">O(R² · C²)</span>):</strong> Try
            every pair of top-left and bottom-right corners and check if all cells inside are <code className="ds-code">&apos;1&apos;</code>.
            Even with 2D prefix sums, checking all corner pairs takes <code className="ds-code">O(R² · C²)</code>.
          </p>
          <p className="ds-p">
            <strong className="ds-strong">Optimal (<span className="tc tc-n">O(R · C)</span>):</strong> Compress the 2D
            problem into <code className="ds-code">R</code> independent 1D{" "}
            <strong className="ds-strong">Largest Rectangle in Histogram (LC 84)</strong> problems!
          </p>

          <h3 className="ds-h3">Core Intuition — Row-by-Row Histogram Compression</h3>
          <p className="ds-p">
            Imagine standing on row <code className="ds-code">r</code> and looking upward. Each column{" "}
            <code className="ds-code">c</code> forms a vertical bar of consecutive <code className="ds-code">&apos;1&apos;</code>s
            resting on row <code className="ds-code">r</code>:
          </p>
          <ol className="ds-steps">
            <li><div>Maintain a 1D array <code className="ds-code">heights[C]</code> initialized to <code className="ds-code">0</code>.</div></li>
            <li><div>For each row <code className="ds-code">r</code>, update every column <code className="ds-code">c</code>: if <code className="ds-code">matrix[r][c] == &apos;1&apos;</code>, increment <code className="ds-code">heights[c] += 1</code>; if <code className="ds-code">&apos;0&apos;</code>, reset <code className="ds-code">heights[c] = 0</code>.</div></li>
            <li><div>Run <code className="ds-code">largestRectangleArea(heights)</code> using a monotonic increasing stack in <code className="ds-code">O(C)</code> time and update <code className="ds-code">maxArea</code>.</div></li>
          </ol>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 640 190">
              {/* Left: 4x5 Matrix */}
              <text x="115" y="18" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">Binary Matrix (4 × 5)</text>
              {[
                ["1","0","1","0","0"],
                ["1","0","1","1","1"],
                ["1","1","1","1","1"],
                ["1","0","0","1","0"],
              ].map((row, r) =>
                row.map((val, c) => {
                  const inMax = (r === 1 || r === 2) && c >= 2;
                  return (
                    <g key={`${r}-${c}`}>
                      <rect
                        x={35 + c * 32}
                        y={28 + r * 32}
                        width="28"
                        height="28"
                        rx="4"
                        fill={inMax ? "rgba(16,185,129,0.2)" : val === "1" ? "#1e293b" : "#0f172a"}
                        stroke={inMax ? "#10b981" : val === "1" ? "#3b82f6" : "#252b3d"}
                        strokeWidth={inMax ? "2" : "1"}
                      />
                      <text
                        x={49 + c * 32}
                        y={47 + r * 32}
                        textAnchor="middle"
                        fill={inMax ? "#10b981" : val === "1" ? "#e2e8f0" : "#475569"}
                        fontSize="12"
                        fontFamily="JetBrains Mono"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })
              )}
              <text x="115" y="175" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">Row 2 base → 2 × 3 = 6</text>

              {/* Arrow */}
              <line x1="215" y1="92" x2="275" y2="92" stroke="#f59e0b" strokeWidth="2" />
              <polygon points="275,87 285,92 275,97" fill="#f59e0b" />
              <text x="248" y="80" textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono">Row 2</text>
              <text x="248" y="110" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">heights[]</text>

              {/* Right: Histogram at Row 2 [3, 1, 3, 2, 2] */}
              <text x="455" y="18" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">Histogram at Row 2: [3, 1, 3, 2, 2]</text>
              <line x1="320" y1="150" x2="590" y2="150" stroke="#475569" strokeWidth="1.5" />
              {[3, 1, 3, 2, 2].map((h, i) => {
                const barH = h * 34;
                const y = 150 - barH;
                const x = 340 + i * 48;
                return (
                  <g key={i}>
                    <rect
                      x={x}
                      y={y}
                      width="36"
                      height={barH}
                      rx="3"
                      fill={i >= 2 ? "rgba(59,130,246,0.22)" : "#1a1f2e"}
                      stroke="#3b82f6"
                      strokeWidth="1.5"
                    />
                    <text x={x + 18} y={y - 6} textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="JetBrains Mono">{h}</text>
                  </g>
                );
              })}
              {/* Highlight 2x3 = 6 rectangle across cols 2,3,4 */}
              <rect x="436" y="82" width="132" height="68" fill="rgba(16,185,129,0.25)" stroke="#10b981" strokeWidth="2" strokeDasharray="5 3" />
              <text x="502" y="120" textAnchor="middle" fill="#10b981" fontSize="12" fontFamily="JetBrains Mono" fontWeight="700">Area = 2×3 = 6</text>
            </svg>
            <figcaption>Accumulating heights row-by-row turns Maximal Rectangle into Largest Rectangle in Histogram.</figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips &amp; Row-by-Row Dry Run</div>
            <ul className="ds-ul">
              <li><strong className="ds-strong">Why reset to 0 on &apos;0&apos;?</strong> Any rectangle resting on row <code className="ds-code">r</code> must have solid <code className="ds-code">&apos;1&apos;</code>s at row <code className="ds-code">r</code>. A <code className="ds-code">&apos;0&apos;</code> at the base breaks continuity, so height resets to <code className="ds-code">0</code>.</li>
              <li><strong className="ds-strong">Watch the type:</strong> LeetCode passes <code className="ds-code">char[][]</code> (<code className="ds-code">&apos;1&apos;</code> / <code className="ds-code">&apos;0&apos;</code>), not <code className="ds-code">int[][]</code>.</li>
              <li><strong className="ds-strong">Sentinel bar in Histogram:</strong> Loop <code className="ds-code">i</code> from <code className="ds-code">0</code> to <code className="ds-code">n</code> (inclusive) using <code className="ds-code">h = (i == n) ? 0 : heights[i]</code> so all remaining bars flush cleanly without a separate cleanup loop.</li>
            </ul>
            <table className="ds-tbl" style={{ marginTop: 10, marginBottom: 0 }}>
              <thead>
                <tr><th>Row</th><th>Matrix Row</th><th>Updated <code className="ds-code">heights[]</code></th><th>Histogram Max</th><th>Global <code className="ds-code">maxArea</code></th></tr>
              </thead>
              <tbody>
                {[
                  ["0", "['1','0','1','0','0']", "[1, 0, 1, 0, 0]", "1", "1"],
                  ["1", "['1','0','1','1','1']", "[2, 0, 2, 1, 1]", "3 (1×3)", "3"],
                  ["2", "['1','1','1','1','1']", "[3, 1, 3, 2, 2]", "6 (2×3)", "6"],
                  ["3", "['1','0','0','1','0']", "[4, 0, 0, 3, 0]", "4 (4×1)", "6"],
                ].map(([r, mr, h, hm, gm]) => (
                  <tr key={r}>
                    <td style={{ color: tokens.accent5 }}>{r}</td>
                    <td><code className="ds-code">{mr}</code></td>
                    <td><code className="ds-code">{h}</code></td>
                    <td style={{ color: "#c8d3e0" }}>{hm}</td>
                    <td style={{ color: tokens.accent3, fontWeight: 600 }}>{gm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">Solution</span> {"{\n"}
              {"  "}<span className="kw">public int</span> <span className="fn">maximalRectangle</span>(<span className="kw">char</span>[][] matrix) {"{\n"}
              {"    "}<span className="kw">if</span> (matrix == <span className="kw">null</span> || matrix.length == <span className="num">0</span>) <span className="kw">return</span> <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">int</span> cols = matrix[<span className="num">0</span>].length, maxArea = <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">int</span>[] heights = <span className="kw">new int</span>[cols];{"\n\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">char</span>[] row : matrix) {"{\n"}
              {"      "}<span className="kw">for</span> (<span className="kw">int</span> c = <span className="num">0</span>; c &lt; cols; c++) {"{\n"}
              {"        "}heights[c] = (row[c] == <span className="str">&apos;1&apos;</span>) ? heights[c] + <span className="num">1</span> : <span className="num">0</span>;{"\n"}
              {"      "} {"}\n"}
              {"      "}maxArea = <span className="type">Math</span>.<span className="fn">max</span>(maxArea, <span className="fn">largestRectangleArea</span>(heights));{"\n"}
              {"    "} {"}\n"}
              {"    "}<span className="kw">return</span> maxArea;{"\n"}
              {"  "} {"}\n\n"}
              {"  "}<span className="kw">private int</span> <span className="fn">largestRectangleArea</span>(<span className="kw">int</span>[] heights) {"{\n"}
              {"    "}<span className="type">Deque</span>&lt;<span className="type">Integer</span>&gt; st = <span className="kw">new</span> <span className="type">ArrayDeque</span>&lt;&gt;();{"\n"}
              {"    "}<span className="kw">int</span> n = heights.length, max = <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt;= n; i++) {"{\n"}
              {"      "}<span className="kw">int</span> curH = (i == n) ? <span className="num">0</span> : heights[i];{"\n"}
              {"      "}<span className="kw">while</span> (!st.<span className="fn">isEmpty</span>() &amp;&amp; curH &lt; heights[st.<span className="fn">peek</span>()]) {"{\n"}
              {"        "}<span className="kw">int</span> h = heights[st.<span className="fn">pop</span>()];{"\n"}
              {"        "}<span className="kw">int</span> left = st.<span className="fn">isEmpty</span>() ? -<span className="num">1</span> : st.<span className="fn">peek</span>();{"\n"}
              {"        "}<span className="kw">int</span> width = i - left - <span className="num">1</span>;{"\n"}
              {"        "}max = <span className="type">Math</span>.<span className="fn">max</span>(max, h * width);{"\n"}
              {"      "} {"}\n"}
              {"      "}st.<span className="fn">push</span>(i);{"\n"}
              {"    "} {"}\n"}
              {"    "}<span className="kw">return</span> max;{"\n"}
              {"  "} {"}\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time</th><th>Space</th><th>Notes</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Brute Force (All Submatrices)</td>
                <td><span className="tc tc-bad">O(R² · C²)</span></td>
                <td><span className="tc tc-n">O(R · C)</span></td>
                <td>With 2D prefix sums; TLE on 200 × 200</td>
              </tr>
              <tr>
                <td>Row Histogram + Monotonic Stack</td>
                <td><span className="tc tc-n">O(R · C)</span></td>
                <td><span className="tc tc-log">O(C)</span></td>
                <td>R rows × O(C) per histogram; only 1D heights[] + stack of size ≤ C</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 03 ───────────────────────────────────────────────────────
    {
      id: "siq3",
      labelText: "Question 03",
      labelColor: tokens.accent5,
      title: "Min Stack (LC 155)",
      navLabel: "Min Stack",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Design a stack that supports <code className="ds-code">push(val)</code>, <code className="ds-code">pop()</code>,{" "}
            <code className="ds-code">top()</code>, and retrieving the minimum element <code className="ds-code">getMin()</code>{" "}
            all in <strong className="ds-strong">constant <code className="ds-code">O(1)</code> time</strong>.
          </div>

          <h3 className="ds-h3">Brute Force → Pair Stack → O(1) Auxiliary Space</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent2}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>Approach 1 — Pair Stack (O(n) Extra Space)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Push <code className="ds-code">int[] {"{val, currentMin}"}</code> onto one stack (or use a second{" "}
                <code className="ds-code">minStack</code>). When popping, the previous minimum is sitting right below.
                Simple and zero overflow risk.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Approach 2 — 2*val - min Encoding (O(1) Extra Space)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Store a single <code className="ds-code">long min</code> and a single stack of <code className="ds-code">Long</code>.
                When a smaller value arrives, push an <strong className="ds-strong">encoded marker</strong>{" "}
                <code className="ds-code">2 * val - min</code> so we can mathematically restore the old minimum on{" "}
                <code className="ds-code">pop()</code>!
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — Why <code className="ds-code">2 * val - min</code> Works</h3>
          <div className="callout proof">
            <div className="callout-label">The Encoding Invariant</div>
            Suppose a new value <code className="ds-code">val &lt; min</code> arrives. We update{" "}
            <code className="ds-code">newMin = val</code>, and instead of pushing <code className="ds-code">val</code>,
            we push:
            <br />
            <code className="ds-code">encoded = 2 * val - oldMin = val + (val - oldMin)</code>
            <br />
            Because <code className="ds-code">val &lt; oldMin</code>, the term <code className="ds-code">(val - oldMin)</code>{" "}
            is <strong className="ds-strong">strictly negative</strong>, which guarantees{" "}
            <code className="ds-code">encoded &lt; val = newMin</code>!
            <br /><br />
            <strong className="ds-strong">Decoding on <code className="ds-code">pop()</code>:</strong> Whenever{" "}
            <code className="ds-code">stack.peek() &lt; min</code>, we know it is an encoded marker! The real top value
            is <code className="ds-code">min</code> (which equals <code className="ds-code">val</code>), and we recover{" "}
            <code className="ds-code">oldMin</code> via:
            <br />
            <code className="ds-code">oldMin = 2 * min - encoded = 2 * val - (2 * val - oldMin) = oldMin</code> ✓
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 640 165">
              {/* Step 1: push(5) */}
              <rect x="20" y="95" width="75" height="28" rx="4" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="57" y="114" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontFamily="JetBrains Mono">5</text>
              <text x="57" y="142" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">push(5)</text>
              <text x="57" y="156" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">min = 5</text>

              {/* Step 2: push(3) -> 2*3-5 = 1 */}
              <rect x="130" y="62" width="75" height="28" rx="4" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" strokeWidth="1.5" />
              <text x="167" y="81" textAnchor="middle" fill="#f43f5e" fontSize="12" fontFamily="JetBrains Mono">1 (enc)</text>
              <rect x="130" y="95" width="75" height="28" rx="4" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="167" y="114" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontFamily="JetBrains Mono">5</text>
              <text x="167" y="142" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">push(3 &lt; 5)</text>
              <text x="167" y="156" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">min = 3</text>

              {/* Step 3: push(7) */}
              <rect x="240" y="29" width="75" height="28" rx="4" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="277" y="48" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontFamily="JetBrains Mono">7</text>
              <rect x="240" y="62" width="75" height="28" rx="4" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" strokeWidth="1.5" />
              <text x="277" y="81" textAnchor="middle" fill="#f43f5e" fontSize="12" fontFamily="JetBrains Mono">1 (enc)</text>
              <rect x="240" y="95" width="75" height="28" rx="4" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="277" y="114" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontFamily="JetBrains Mono">5</text>
              <text x="277" y="142" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">push(7 ≥ 3)</text>
              <text x="277" y="156" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">min = 3</text>

              {/* Step 4: pop() removes 7 */}
              <rect x="370" y="62" width="75" height="28" rx="4" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" strokeWidth="1.5" />
              <text x="407" y="81" textAnchor="middle" fill="#f43f5e" fontSize="12" fontFamily="JetBrains Mono">1 (enc)</text>
              <rect x="370" y="95" width="75" height="28" rx="4" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="407" y="114" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontFamily="JetBrains Mono">5</text>
              <text x="407" y="142" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">pop() → 7</text>
              <text x="407" y="156" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">min = 3</text>

              {/* Step 5: pop() sees 1 < 3 -> restore min = 2*3 - 1 = 5 */}
              <rect x="500" y="95" width="95" height="28" rx="4" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="547" y="114" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontFamily="JetBrains Mono">5</text>
              <text x="547" y="142" textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono">pop() sees 1 &lt; 3</text>
              <text x="547" y="156" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">min = 2·3 - 1 = 5</text>
            </svg>
            <figcaption>Encoded markers (&lt; min) act as flags so pop() restores the previous minimum in O(1) space.</figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips &amp; Dry Run</div>
            <ul className="ds-ul">
              <li><strong className="ds-strong">Use <code className="ds-code">long</code> to prevent overflow!</strong> LeetCode tests extreme values like <code className="ds-code">Integer.MIN_VALUE</code> (<code className="ds-code">-2147483648</code>). Computing <code className="ds-code">2 * val - min</code> in 32-bit <code className="ds-code">int</code> will overflow and break the <code className="ds-code">&lt; min</code> check.</li>
              <li><strong className="ds-strong"><code className="ds-code">top()</code> also checks the flag:</strong> If <code className="ds-code">stack.peek() &lt; min</code>, return <code className="ds-code">(int) min</code>, NOT the encoded value!</li>
              <li><strong className="ds-strong">Duplicate minimums:</strong> Use strict <code className="ds-code">val &lt; min</code> (or <code className="ds-code">&lt;=</code>, both work; with <code className="ds-code">&lt;</code>, equal minimums push normally and <code className="ds-code">pop()</code> leaves <code className="ds-code">min</code> untouched).</li>
            </ul>
            <table className="ds-tbl" style={{ marginTop: 10, marginBottom: 0 }}>
              <thead>
                <tr><th>Operation</th><th>Check</th><th>Stack After</th><th><code className="ds-code">min</code></th><th>Returned / Decoded</th></tr>
              </thead>
              <tbody>
                {[
                  ["push(5)", "empty", "[5]", "5", "—"],
                  ["push(3)", "3 < 5 → push 2(3)-5 = 1", "[5, 1]", "3", "—"],
                  ["push(7)", "7 ≥ 3 → push 7", "[5, 1, 7]", "3", "—"],
                  ["top()", "7 ≥ 3 (normal)", "[5, 1, 7]", "3", "7"],
                  ["pop()", "7 ≥ 3 (normal)", "[5, 1]", "3", "—"],
                  ["top()", "1 < 3 (encoded!)", "[5, 1]", "3", "3 (returns min)"],
                  ["pop()", "1 < 3 → min = 2(3)-1 = 5", "[5]", "5", "—"],
                  ["getMin()", "return min", "[5]", "5", "5"],
                ].map(([op, chk, st, mn, ret], idx) => (
                  <tr key={idx}>
                    <td><code className="ds-code">{op}</code></td>
                    <td style={{ color: "#c8d3e0", fontSize: 12 }}>{chk}</td>
                    <td><code className="ds-code">{st}</code></td>
                    <td style={{ color: tokens.accent3 }}>{mn}</td>
                    <td style={{ color: "#94a3b8", fontSize: 12 }}>{ret}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">MinStack</span> {"{\n"}
              {"  "}<span className="kw">private final</span> <span className="type">Deque</span>&lt;<span className="type">Long</span>&gt; stack = <span className="kw">new</span> <span className="type">ArrayDeque</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">private long</span> min;{"\n\n"}
              {"  "}<span className="kw">public void</span> <span className="fn">push</span>(<span className="kw">int</span> value) {"{\n"}
              {"    "}<span className="kw">long</span> val = value;{"\n"}
              {"    "}<span className="kw">if</span> (stack.<span className="fn">isEmpty</span>()) {"{\n"}
              {"      "}stack.<span className="fn">push</span>(val);{"\n"}
              {"      "}min = val;{"\n"}
              {"    "} {"}"} <span className="kw">else if</span> (val &lt; min) {"{\n"}
              {"      "}stack.<span className="fn">push</span>(<span className="num">2L</span> * val - min); <span className="cm">// encoded &lt; new min</span>{"\n"}
              {"      "}min = val;{"\n"}
              {"    "} {"}"} <span className="kw">else</span> {"{\n"}
              {"      "}stack.<span className="fn">push</span>(val);{"\n"}
              {"    "} {"}\n"}
              {"  "} {"}\n\n"}
              {"  "}<span className="kw">public void</span> <span className="fn">pop</span>() {"{\n"}
              {"    "}<span className="kw">long</span> top = stack.<span className="fn">pop</span>();{"\n"}
              {"    "}<span className="kw">if</span> (top &lt; min) {"{\n"}
              {"      "}min = <span className="num">2L</span> * min - top; <span className="cm">// restore previous min</span>{"\n"}
              {"    "} {"}\n"}
              {"  "} {"}\n\n"}
              {"  "}<span className="kw">public int</span> <span className="fn">top</span>() {"{\n"}
              {"    "}<span className="kw">long</span> top = stack.<span className="fn">peek</span>();{"\n"}
              {"    "}<span className="kw">return</span> (<span className="kw">int</span>) (top &lt; min ? min : top);{"\n"}
              {"  "} {"}\n\n"}
              {"  "}<span className="kw">public int</span> <span className="fn">getMin</span>() {"{\n"}
              {"    "}<span className="kw">return</span> (<span className="kw">int</span>) min;{"\n"}
              {"  "} {"}\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>push / pop / top / getMin</th><th>Auxiliary Space</th><th>Notes</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Linear Scan</td>
                <td><span className="tc tc-bad">O(n) getMin</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Too slow for repeated getMin() queries</td>
              </tr>
              <tr>
                <td>Pair Stack / Two Stacks</td>
                <td><span className="tc tc-1">O(1) all</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>Stores (val, min) per node; simplest &amp; overflow-safe</td>
              </tr>
              <tr>
                <td>2*val - min Encoding</td>
                <td><span className="tc tc-1">O(1) all</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Optimal space; use <code className="ds-code">long</code> to avoid 32-bit overflow</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
