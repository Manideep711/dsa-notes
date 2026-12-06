import React from "react";
import { tokens } from "../../../../tokens";

export const stackMonotonicTab = {
  id: "stackMonotonic",
  label: "Monotonic Stack",
  colorVar: tokens.accent,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "ms1",
      labelText: "Section 01",
      labelColor: tokens.accent,
      title: "Monotonic Stack Pattern & Online Stock Span (LC 901)",
      navLabel: "Monotonic & Stock Span",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Monotonic Stack</strong> keeps its elements
            strictly increasing or decreasing. Why does popping work?{" "}
            <strong className="ds-strong">
              &quot;If you aren&apos;t my answer, anyone smaller than you can NEVER be my answer!&quot;
            </strong>{" "}
            Whenever a new element <code className="ds-code">arr[i]</code> arrives and
            beats the stack top, that smaller element is completely shadowed for all
            future queries — so we pop it permanently.
          </p>

          <div className="callout proof">
            <div className="callout-label">Why Nested while-inside-for is Still O(n)</div>
            Every index <code className="ds-code">0..n-1</code> is pushed onto the stack{" "}
            <strong className="ds-strong">at most once</strong> and popped{" "}
            <strong className="ds-strong">at most once</strong>. Even if one huge
            element (like <code className="ds-code">120</code> after{" "}
            <code className="ds-code">[100, 80, 60, 50, 40]</code>) pops the entire
            stack, total operations across the whole loop are ≤ <code className="ds-code">2n</code> →{" "}
            <span className="tc tc-n">O(n)</span> amortized time!
          </div>

          <table className="ds-tbl">
            <thead>
              <tr><th>Problem</th><th>Stack Order</th><th>When Popped / Formula</th></tr>
            </thead>
            <tbody>
              {[
                ["Next Greater Element", "Monotonic Decreasing", "arr[i] > arr[st.peek()] → NGE found!"],
                ["Next Smaller Element", "Monotonic Increasing", "arr[i] < arr[st.peek()] → NSE found!"],
                ["Online Stock Span (LC 901)", "Monotonic Decreasing", "Pop <= price; span = st.isEmpty() ? idx + 1 : idx - st.peek()"],
                ["Largest Rectangle (LC 84)", "Monotonic Increasing", "i is NSE (right); new st.peek() is PSE (left)"],
              ].map(([p, ord, act]) => (
                <tr key={p}>
                  <td><strong className="ds-strong">{p}</strong></td>
                  <td><code className="ds-code">{ord}</code></td>
                  <td>{act}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="ds-h3">Online Stock Span (LC 901) — Dynamic Streaming Input</h3>
          <p className="ds-p">
            Here the array isn&apos;t given upfront — prices arrive one by one via{" "}
            <code className="ds-code">next(price)</code>. We need the count of
            consecutive days (including today) going backward where{" "}
            <code className="ds-code">price[j] &lt;= today&apos;s price</code> — i.e.,
            distance to the <strong className="ds-strong">Previous Greater Element</strong>!
          </p>

          <div className="ds-steps">
            {[
              { s: "100 (idx 0)", d: "Stack empty → virtual sentinel -1. Span = 0 - (-1) = 1. Push idx 0." },
              { s: "80 (idx 1)", d: "Top 100 > 80 → stop. Span = 1 - 0 = 1. Stack: [0, 1]." },
              { s: "60 (idx 2)", d: "Top 80 > 60 → stop. Span = 2 - 1 = 1. Stack: [0, 1, 2]." },
              { s: "70 (idx 3)", d: "Pop 60 (<= 70). Top 80 > 70 → stop. Span = 3 - 1 = 2. Stack: [0, 1, 3]." },
              { s: "60 (idx 4)", d: "Top 70 > 60 → stop. Span = 4 - 3 = 1. Stack: [0, 1, 3, 4]." },
              { s: "75 (idx 5)", d: "Pop 60, 70 (<= 75). Top 80 > 75 → stop. Span = 5 - 1 = 4. Stack: [0, 1, 5]." },
              { s: "85 (idx 6)", d: "Pop 75, 80 (<= 85). Top 100 > 85 → stop. Span = 6 - 0 = 6. Stack: [0, 6]." },
            ].map((item) => (
              <div className="ds-step" key={item.s}>
                <div className="ds-step-num">{item.s}</div>
                <div className="ds-step-text">{item.d}</div>
              </div>
            ))}
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">StockSpanner</span> {"{\n"}
              {"  "}<span className="type">List</span>&lt;<span className="type">Integer</span>&gt; prices = <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              {"  "}<span className="type">Deque</span>&lt;<span className="type">Integer</span>&gt; st = <span className="kw">new</span> <span className="type">ArrayDeque</span>&lt;&gt;(); <span className="cm">// stores indices</span>{"\n\n"}
              {"  "}<span className="kw">public int</span> <span className="fn">next</span>(<span className="kw">int</span> price) {"{\n"}
              {"    "}<span className="kw">int</span> idx = prices.<span className="fn">size</span>();{"\n"}
              {"    "}prices.<span className="fn">add</span>(price);{"\n"}
              {"    "}<span className="kw">while</span> (!st.<span className="fn">isEmpty</span>() &amp;&amp; prices.<span className="fn">get</span>(st.<span className="fn">peek</span>()) &lt;= price) {"{\n"}
              {"      "}st.<span className="fn">pop</span>();{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">int</span> prevGreaterIdx = st.<span className="fn">isEmpty</span>() ? -<span className="num">1</span> : st.<span className="fn">peek</span>();{"\n"}
              {"    "}st.<span className="fn">push</span>(idx);{"\n"}
              {"    "}<span className="kw">return</span> idx - prevGreaterIdx; <span className="cm">// (L, R] formula</span>{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          <div className="callout info">
            <div className="callout-label">Try It Live</div>
            Open <strong>Algorithm Lab → Monotonic Stack</strong> in the topbar to watch Next Greater Element resolve step by step!
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "ms2",
      labelText: "Section 02",
      labelColor: tokens.accent,
      title: "Next Greater Element I & II (Right-to-Left vs Circular)",
      navLabel: "Next Greater Element",
      render: () => (
        <>
          <p className="ds-p">
            Why traverse <strong className="ds-strong">Right-to-Left</strong> for Next
            Greater Element? Because the rightmost element has{" "}
            <strong className="ds-strong">nothing to its right</strong> — its answer is
            trivially <code className="ds-code">-1</code>! Walking backward lets us
            maintain the monotonic decreasing candidates to the right of{" "}
            <code className="ds-code">arr[i]</code>.
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 640 155" width="100%" style={{ maxWidth: 640 }}>
              <text x="320" y="18" textAnchor="middle" fill="var(--text2)" fontSize="11" fontWeight="600">
                Right-to-Left NGE on [2, 1, 7, 11, 12, 3, 6, 9]
              </text>
              {[
                { v: 2, nge: 7, x: 40 },
                { v: 1, nge: 7, x: 112 },
                { v: 7, nge: 11, x: 184 },
                { v: 11, nge: 12, x: 256 },
                { v: 12, nge: -1, x: 328, big: true },
                { v: 3, nge: 6, x: 400 },
                { v: 6, nge: 9, x: 472 },
                { v: 9, nge: -1, x: 544 },
              ].map((item) => (
                <g key={item.x}>
                  <rect
                    x={item.x}
                    y="38"
                    width="54"
                    height="36"
                    rx="6"
                    fill={item.big ? "rgba(247,160,79,0.2)" : "var(--surface2)"}
                    stroke={item.big ? "var(--accent3)" : "var(--border2)"}
                    strokeWidth={item.big ? "1.8" : "1"}
                  />
                  <text x={item.x + 27} y="61" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700">
                    {item.v}
                  </text>
                  <text x={item.x + 27} y="96" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="700">
                    → {item.nge}
                  </text>
                </g>
              ))}
              <text x="472" y="130" textAnchor="middle" fill="var(--text3)" fontSize="10.5">
                12 pops [3, 6, 9] — none can beat 12, and 12 shadows them for all elements on the left!
              </text>
              <text x="112" y="130" textAnchor="middle" fill="var(--text3)" fontSize="10.5">
                2 pops 1, sees 7
              </text>
            </svg>
          </div>

          <p className="ds-p">
            For <strong className="ds-strong">Circular Arrays</strong> (Next Greater
            Element II — LC 503), iterate <code className="ds-code">i</code> from{" "}
            <code className="ds-code">0</code> to <code className="ds-code">2 * n - 1</code>{" "}
            using <code className="ds-code">nums[i % n]</code>, and only push indices
            during the first pass (<code className="ds-code">i &lt; n</code>).
          </p>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Standard NGE (Right-to-Left): pop &lt;= arr[i], peek is NGE</span>{"\n"}
              <span className="kw">long</span>[] <span className="fn">nextLargerElement</span>(<span className="kw">long</span>[] arr, <span className="kw">int</span> n) {"{\n"}
              {"  "}<span className="kw">long</span>[] res = <span className="kw">new long</span>[n];{"\n"}
              {"  "}<span className="type">Deque</span>&lt;<span className="type">Long</span>&gt; st = <span className="kw">new</span> <span className="type">ArrayDeque</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = n - <span className="num">1</span>; i &gt;= <span className="num">0</span>; i--) {"{\n"}
              {"    "}<span className="kw">while</span> (!st.<span className="fn">isEmpty</span>() &amp;&amp; st.<span className="fn">peek</span>() &lt;= arr[i]) st.<span className="fn">pop</span>();{"\n"}
              {"    "}res[i] = st.<span className="fn">isEmpty</span>() ? -<span className="num">1</span> : st.<span className="fn">peek</span>();{"\n"}
              {"    "}st.<span className="fn">push</span>(arr[i]);{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> res;{"\n"}
              {"}\n\n"}
              <span className="cm">// Circular NGE II (LC 503 — Left-to-Right 2n pass)</span>{"\n"}
              <span className="kw">int</span>[] <span className="fn">nextGreaterElements</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> n = nums.length;{"\n"}
              {"  "}<span className="kw">int</span>[] res = <span className="kw">new int</span>[n];{"\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">fill</span>(res, -<span className="num">1</span>);{"\n"}
              {"  "}<span className="type">Deque</span>&lt;<span className="type">Integer</span>&gt; st = <span className="kw">new</span> <span className="type">ArrayDeque</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; <span className="num">2</span> * n; i++) {"{\n"}
              {"    "}<span className="kw">int</span> num = nums[i % n];{"\n"}
              {"    "}<span className="kw">while</span> (!st.<span className="fn">isEmpty</span>() &amp;&amp; nums[st.<span className="fn">peek</span>()] &lt; num) res[st.<span className="fn">pop</span>()] = num;{"\n"}
              {"    "}<span className="kw">if</span> (i &lt; n) st.<span className="fn">push</span>(i);{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> res;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "ms3",
      labelText: "Section 03",
      labelColor: tokens.accent,
      title: "Largest Rectangle in Histogram (LC 84 — Hard)",
      navLabel: "Largest Rectangle",
      render: () => (
        <>
          <p className="ds-p">
            For each bar <code className="ds-code">h = heights[idx]</code>, the widest
            rectangle of height <code className="ds-code">h</code> extends from its{" "}
            <strong className="ds-strong">Previous Smaller Element (PSE)</strong> to its{" "}
            <strong className="ds-strong">Next Smaller Element (NSE)</strong>. Since both
            boundaries are <strong className="ds-strong">exclusive</strong>, width ={" "}
            <code className="ds-code">nse - pse - 1</code>.
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 640 185" width="100%" style={{ maxWidth: 640 }}>
              <text x="320" y="16" textAnchor="middle" fill="var(--text2)" fontSize="11" fontWeight="600">
                Histogram [2, 1, 5, 6, 2, 3] — Bar 5 (idx 2) expands across [5, 6] → Area = 5 × 2 = 10
              </text>
              {[
                { idx: 0, h: 2, x: 95 },
                { idx: 1, h: 1, x: 165, pse: true },
                { idx: 2, h: 5, x: 235, active: true },
                { idx: 3, h: 6, x: 305, active: true },
                { idx: 4, h: 2, x: 375, nse: true },
                { idx: 5, h: 3, x: 445 },
              ].map((b) => {
                const pxH = b.h * 20;
                const y = 148 - pxH;
                return (
                  <g key={b.idx}>
                    <rect
                      x={b.x}
                      y={y}
                      width="52"
                      height={pxH}
                      rx="3"
                      fill={
                        b.active
                          ? "rgba(79,142,247,0.28)"
                          : b.pse || b.nse
                          ? "rgba(247,160,79,0.2)"
                          : "var(--surface2)"
                      }
                      stroke={
                        b.active ? "var(--accent2)" : b.pse || b.nse ? "var(--accent3)" : "var(--border2)"
                      }
                      strokeWidth={b.active ? "2" : "1"}
                    />
                    <text x={b.x + 26} y={y - 6} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">
                      {b.h}
                    </text>
                    <text x={b.x + 26} y="164" textAnchor="middle" fill="var(--text3)" fontSize="10">
                      idx {b.idx}
                    </text>
                  </g>
                );
              })}
              {/* Highlighted max rectangle 5x2 */}
              <rect x="235" y="48" width="122" height="100" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="5,3" />
              <text x="191" y="179" textAnchor="middle" fill="var(--accent3)" fontSize="10" fontWeight="700">PSE = 1</text>
              <text x="401" y="179" textAnchor="middle" fill="var(--accent3)" fontSize="10" fontWeight="700">NSE = 4</text>
              <text x="296" y="179" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="700">width = 4 - 1 - 1 = 2</text>
            </svg>
          </div>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">2-PASS PSE + NSE (O(5n))</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Precompute <code className="ds-code">pse[i]</code> (default <code className="ds-code">-1</code>) and{" "}
                <code className="ds-code">nse[i]</code> (default <code className="ds-code">n</code>), then loop{" "}
                <code className="ds-code">heights[i] * (nse[i] - pse[i] - 1)</code>. Clean, but 5 passes &amp; 2 extra arrays.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>1-PASS MONOTONIC STACK (O(3n))</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Maintain an <strong className="ds-strong">increasing</strong> stack. When{" "}
                <code className="ds-code">curH &lt; heights[st.peek()]</code>,{" "}
                <code className="ds-code">i</code> is the <strong className="ds-strong">NSE</strong> and the new{" "}
                <code className="ds-code">st.peek()</code> is the <strong className="ds-strong">PSE</strong>!
              </p>
            </div>
          </div>

          <div className="formula">
            <div className="formula-label">Rectangle Width on Pop (Sentinel 0 at i == n flushes remaining bars)</div>
            width = st.isEmpty() ? i : i - st.peek() - 1
          </div>

          <div className="trick-box">
            <div className="trick-title">Speaker Trick-Box: Sentinel 0 &amp; Custom int[] Speedup</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Why loop <code className="ds-code">i &lt;= n</code> with <code className="ds-code">curH = 0</code> at <code className="ds-code">i == n</code>?</strong>{" "}
                Because <code className="ds-code">heights[i] &gt;= 0</code> in constraints, feeding a virtual{" "}
                <code className="ds-code">0</code> at the end acts as an NSE for every bar still sitting in the stack — flushing them all in one unified loop!
              </li>
              <li>
                <strong className="ds-strong">52% → 99.35% LeetCode Runtime Trick:</strong>{" "}
                Replace <code className="ds-code">ArrayDeque&lt;Integer&gt;</code> with a primitive array stack{" "}
                <code className="ds-code">int[] st = new int[n + 1]; int top = -1;</code> to eliminate{" "}
                <code className="ds-code">Integer</code> boxing overhead.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Optimal 1-Pass Monotonic Increasing Stack — O(n) time, O(n) space</span>{"\n"}
              <span className="kw">int</span> <span className="fn">largestRectangleArea</span>(<span className="kw">int</span>[] heights) {"{\n"}
              {"  "}<span className="kw">int</span> n = heights.length, maxArea = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">int</span>[] st = <span className="kw">new int</span>[n + <span className="num">1</span>]; <span className="cm">// primitive stack = ~99% speed</span>{"\n"}
              {"  "}<span className="kw">int</span> top = -<span className="num">1</span>;{"\n\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt;= n; i++) {"{\n"}
              {"    "}<span className="kw">int</span> curH = (i == n) ? <span className="num">0</span> : heights[i]; <span className="cm">// sentinel 0 flushes stack</span>{"\n"}
              {"    "}<span className="kw">while</span> (top != -<span className="num">1</span> &amp;&amp; curH &lt; heights[st[top]]) {"{\n"}
              {"      "}<span className="kw">int</span> h = heights[st[top--]];{"\n"}
              {"      "}<span className="kw">int</span> w = (top == -<span className="num">1</span>) ? i : i - st[top] - <span className="num">1</span>;{"\n"}
              {"      "}maxArea = <span className="type">Math</span>.<span className="fn">max</span>(maxArea, h * w);{"\n"}
              {"    }\n"}
              {"    "}st[++top] = i;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> maxArea;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
