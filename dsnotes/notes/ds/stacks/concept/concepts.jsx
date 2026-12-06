import React from "react";
import { tokens } from "../../../../tokens";

export const stackConceptsTab = {
  id: "stackConcepts",
  label: "Stack & Parentheses",
  colorVar: tokens.accent2,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "st1",
      labelText: "Section 01",
      labelColor: tokens.accent2,
      title: "Stack Fundamentals (LIFO), Array Implementation & ArrayDeque",
      navLabel: "Stack Fundamentals",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Stack</strong> is a linear{" "}
            <strong className="ds-strong">LIFO</strong> (Last-In, First-Out) data
            structure. Think of <strong className="ds-strong">notebook submission</strong>{" "}
            in class: students pile notebooks one on top of another (
            <code className="ds-code">5 → 3 → 1 → 2 → 4</code>), and the teacher
            checks from the top (<code className="ds-code">4 → 2 → 1 → 3 → 5</code>).
            The last person to submit is checked first — just like picking the top
            plate from a wedding buffet stack.
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 640 190" width="100%" style={{ maxWidth: 640 }}>
              {/* Stack container */}
              <rect x="30" y="24" width="170" height="145" rx="6" fill="none" stroke="var(--border2)" strokeWidth="2" strokeDasharray="5,4" />
              <text x="115" y="16" textAnchor="middle" fill="var(--text2)" fontSize="11" fontWeight="600">Array-Backed Stack (top = 4)</text>

              {/* Stack elements */}
              {[
                { idx: 4, val: 4, y: 34, top: true },
                { idx: 3, val: 2, y: 60, top: false },
                { idx: 2, val: 1, y: 86, top: false },
                { idx: 1, val: 3, y: 112, top: false },
                { idx: 0, val: 5, y: 138, top: false },
              ].map((item) => (
                <g key={item.idx}>
                  <rect
                    x="46"
                    y={item.y}
                    width="138"
                    height="22"
                    rx="4"
                    fill={item.top ? "rgba(79,142,247,0.22)" : "var(--surface2)"}
                    stroke={item.top ? "var(--accent2)" : "var(--border)"}
                    strokeWidth={item.top ? "1.8" : "1"}
                  />
                  <text x="62" y={item.y + 15} fill="var(--text3)" fontSize="10">[{item.idx}]</text>
                  <text x="115" y={item.y + 15} textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">
                    Notebook #{item.val}
                  </text>
                </g>
              ))}

              {/* top pointer */}
              <path d="M 226 45 L 190 45" stroke="var(--accent2)" strokeWidth="2" markerEnd="url(#st-arr)" />
              <text x="232" y="49" fill="var(--accent2)" fontSize="12" fontWeight="700">top (index 4)</text>

              {/* Operations */}
              <rect x="340" y="24" width="275" height="145" rx="8" fill="var(--surface2)" stroke="var(--border)" />
              <text x="358" y="48" fill="var(--accent)" fontSize="12" fontWeight="700">push(x):</text>
              <text x="422" y="48" fill="var(--text2)" fontSize="11">top++ ; stack[top] = x</text>

              <text x="358" y="76" fill="var(--accent3)" fontSize="12" fontWeight="700">pop():</text>
              <text x="422" y="76" fill="var(--text2)" fontSize="11">val = stack[top]; top-- (lazy delete)</text>

              <text x="358" y="104" fill="var(--accent2)" fontSize="12" fontWeight="700">peek():</text>
              <text x="422" y="104" fill="var(--text2)" fontSize="11">return stack[top] (no removal)</text>

              <text x="358" y="132" fill="var(--text)" fontSize="12" fontWeight="700">size():</text>
              <text x="422" y="132" fill="var(--text2)" fontSize="11">return top + 1  (empty when top == -1)</text>

              <text x="358" y="156" fill="var(--text3)" fontSize="10.5">Note: Duplicates allowed; popping one 4 leaves others intact.</text>

              <defs>
                <marker id="st-arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="var(--accent2)" />
                </marker>
              </defs>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Speaker Trick-Box: Lazy Deletion &amp; Sentinels</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Why <code className="ds-code">pop()</code> is O(1) without shifting:</strong>{" "}
                We never erase or shift array elements on <code className="ds-code">pop()</code>. We just do{" "}
                <code className="ds-code">top--</code>! The old value stays in memory until the next{" "}
                <code className="ds-code">push()</code> blindly overwrites <code className="ds-code">stack[++top]</code>.
              </li>
              <li>
                <strong className="ds-strong">Never return <code className="ds-code">-1</code> for empty <code className="ds-code">peek()</code>:</strong>{" "}
                If the user pushed <code className="ds-code">-1</code>, returning <code className="ds-code">-1</code> on underflow is ambiguous. Return{" "}
                <code className="ds-code">Integer.MIN_VALUE</code> instead.
              </li>
              <li>
                <strong className="ds-strong">Defensive boundary checks:</strong>{" "}
                Check overflow with <code className="ds-code">top &gt;= size - 1</code> and underflow with{" "}
                <code className="ds-code">top &lt;= -1</code> (not <code className="ds-code">==</code>).
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">OA vs. Interview Rule: ArrayDeque vs. Custom Stack</div>
            In an <strong className="ds-strong">Online Assessment (OA)</strong>, never waste time coding a stack from scratch — use{" "}
            <code className="ds-code">Deque&lt;Integer&gt; st = new ArrayDeque&lt;&gt;()</code> (faster than legacy{" "}
            <code className="ds-code">java.util.Stack</code>, which extends <code className="ds-code">Vector</code> and synchronizes every method). In a{" "}
            <strong className="ds-strong">Live Interview</strong>, if asked to implement a stack using arrays or a linked list, write{" "}
            <code className="ds-code">MyStack</code> from scratch.
          </div>

          <table className="ds-tbl">
            <thead>
              <tr><th>Method (ArrayDeque)</th><th>Behavior</th><th>Time</th></tr>
            </thead>
            <tbody>
              {[
                ["st.push(x)", "Increment top and insert x at top", "O(1)"],
                ["st.pop()", "Remove and return top element (Underflow if empty)", "O(1)"],
                ["st.peek()", "Read top element without removing", "O(1)"],
                ["st.size()", "Returns top + 1 elements currently in stack", "O(1)"],
                ["st.isEmpty()", "Returns true when top <= -1", "O(1)"],
              ].map(([m, b, t]) => (
                <tr key={m}>
                  <td><code className="ds-code">{m}</code></td>
                  <td>{b}</td>
                  <td><span className="tc tc-1">{t}</span></td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Fixed-size Array-Backed Stack (Interview Implementation)</span>{"\n"}
              <span className="kw">class</span> <span className="type">MyStack</span> {"{\n"}
              {"  "}<span className="kw">int</span>[] stack;{"\n"}
              {"  "}<span className="kw">int</span> top, size;{"\n"}
              {"  "}<span className="fn">MyStack</span>(<span className="kw">int</span> n) {"{"} size = n; stack = <span className="kw">new int</span>[n]; top = -<span className="num">1</span>; {"}\n"}
              {"  "}<span className="kw">void</span> <span className="fn">push</span>(<span className="kw">int</span> x) {"{"} <span className="kw">if</span> (top &gt;= size - <span className="num">1</span>) <span className="kw">return</span>; stack[++top] = x; {"}\n"}
              {"  "}<span className="kw">boolean</span> <span className="fn">isEmpty</span>() {"{"} <span className="kw">return</span> top &lt;= -<span className="num">1</span>; {"}\n"}
              {"  "}<span className="kw">int</span> <span className="fn">peek</span>() {"{"} <span className="kw">return</span> <span className="fn">isEmpty</span>() ? <span className="type">Integer</span>.MIN_VALUE : stack[top]; {"}\n"}
              {"  "}<span className="kw">int</span> <span className="fn">pop</span>() {"{"} <span className="kw">int</span> val = <span className="fn">peek</span>(); <span className="kw">if</span> (val != <span className="type">Integer</span>.MIN_VALUE) top--; <span className="kw">return</span> val; {"}\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "st2",
      labelText: "Section 02",
      labelColor: tokens.accent2,
      title: "Parentheses Patterns: Valid (LC 20) & Longest Valid (LC 32)",
      navLabel: "Parentheses Patterns",
      render: () => (
        <>
          <p className="ds-p">
            Stacks naturally match nested structures because the{" "}
            <strong className="ds-strong">most recently opened</strong> bracket must be
            the <strong className="ds-strong">first one closed</strong>.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">VALID PARENTHESES (LC 20)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Push the <strong className="ds-strong">expected closing bracket</strong>{" "}
                when you see an opener (<code className="ds-code">'(' → push ')'</code>).
                On a closer, check <code className="ds-code">!st.isEmpty() &amp;&amp; st.pop() == ch</code>.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>LONGEST VALID PARENTHESES (LC 32)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Brute force removes all valid pairs and finds max gap between{" "}
                <strong className="ds-strong">invalid indices</strong>. Optimal keeps only
                the <strong className="ds-strong">Most Recent Invalid (MRI)</strong> index
                at the stack top, seeded with <code className="ds-code">-1</code>!
              </p>
            </div>
          </div>

          <div className="trick-box">
            <div className="trick-title">Range Length Formulas (Memorize These!)</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Both L and R inclusive <code className="ds-code">[L, R]</code>:</strong>{" "}
                <code className="ds-code">R - L + 1</code>
              </li>
              <li>
                <strong className="ds-strong">Both L and R exclusive <code className="ds-code">(L, R)</code>:</strong>{" "}
                <code className="ds-code">R - L - 1</code> (used between two invalid indices in Brute Force &amp; Histogram)
              </li>
              <li>
                <strong className="ds-strong">L exclusive, R inclusive <code className="ds-code">(L, R]</code>:</strong>{" "}
                <code className="ds-code">R - L</code> (used in Optimal LC 32: <code className="ds-code">i</code> is inclusive, <code className="ds-code">st.peek()</code> is the exclusive MRI!)
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry-Run: Optimal Single-Pass on s = &quot;)()())&quot;</h3>
          <div className="ds-steps">
            {[
              { s: "Init", d: "Push sentinel -1 as initial Most Recent Invalid (MRI). Stack: [-1], maxLen = 0." },
              { s: "i=0 ')'", d: "Pop -1 → stack empty! Push 0 as new MRI. Stack: [0], maxLen = 0." },
              { s: "i=1 '('", d: "Opener → blind push index 1. Stack: [0, 1]." },
              { s: "i=2 ')'", d: "Pop 1 → stack not empty (top is MRI 0). Valid length = 2 - 0 = 2. maxLen = 2." },
              { s: "i=3 '('", d: "Opener → blind push index 3. Stack: [0, 3]." },
              { s: "i=4 ')'", d: "Pop 3 → stack not empty (top is MRI 0). Valid length = 4 - 0 = 4. maxLen = 4." },
              { s: "i=5 ')'", d: "Pop 0 → stack empty! Push 5 as new MRI. Stack: [5]. Final answer = 4." },
            ].map((item) => (
              <div className="ds-step" key={item.s}>
                <div className="ds-step-num">{item.s}</div>
                <div className="ds-step-text">{item.d}</div>
              </div>
            ))}
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// LeetCode 32: Longest Valid Parentheses — O(n) time, O(n) space</span>{"\n"}
              <span className="kw">int</span> <span className="fn">longestValidParentheses</span>(<span className="type">String</span> s) {"{\n"}
              {"  "}<span className="type">Deque</span>&lt;<span className="type">Integer</span>&gt; st = <span className="kw">new</span> <span className="type">ArrayDeque</span>&lt;&gt;();{"\n"}
              {"  "}st.<span className="fn">push</span>(-<span className="num">1</span>); <span className="cm">// initial MRI sentinel</span>{"\n"}
              {"  "}<span className="kw">int</span> maxLen = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; s.<span className="fn">length</span>(); i++) {"{\n"}
              {"    "}<span className="kw">if</span> (s.<span className="fn">charAt</span>(i) == <span className="str">'('</span>) {"{\n"}
              {"      "}st.<span className="fn">push</span>(i);{"\n"}
              {"    "}<span className="kw">{"}"} else</span> {"{\n"}
              {"      "}st.<span className="fn">pop</span>();{"\n"}
              {"      "}<span className="kw">if</span> (st.<span className="fn">isEmpty</span>()) st.<span className="fn">push</span>(i); <span className="cm">// update MRI</span>{"\n"}
              {"      "}<span className="kw">else</span> maxLen = <span className="type">Math</span>.<span className="fn">max</span>(maxLen, i - st.<span className="fn">peek</span>());{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> maxLen;{"\n"}
              {"}\n\n"}
              <span className="cm">// Pro Tip: Replace ArrayDeque with custom int[] st = new int[n + 1]</span>{"\n"}
              <span className="cm">// to avoid Integer boxing and hit ~99% runtime on LeetCode!</span>
            </code>
          </pre>
        </>
      ),
    },
  ],
};
