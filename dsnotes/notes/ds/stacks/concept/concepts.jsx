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
      title: "Stack Fundamentals (LIFO) & ArrayDeque in Java",
      navLabel: "Stack Fundamentals",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Stack</strong> is a linear{" "}
            <strong className="ds-strong">LIFO</strong> (Last-In, First-Out) data
            structure. All core operations — <code className="ds-code">push</code>,{" "}
            <code className="ds-code">pop</code>, and{" "}
            <code className="ds-code">peek</code> — run in{" "}
            <span className="tc tc-1">O(1)</span> time.
          </p>

          <div className="callout warn">
            <div className="callout-label">Java Best Practice: Use ArrayDeque, Not Stack</div>
            Java's legacy <code className="ds-code">java.util.Stack</code> extends{" "}
            <code className="ds-code">Vector</code> and synchronizes every method,
            adding unnecessary lock overhead. Prefer{" "}
            <code className="ds-code">Deque&lt;Integer&gt; st = new ArrayDeque&lt;&gt;()</code>.
          </div>

          <table className="ds-tbl">
            <thead>
              <tr><th>Method (ArrayDeque)</th><th>Behavior</th><th>Time</th></tr>
            </thead>
            <tbody>
              {[
                ["st.push(x)", "Push x onto top of stack", "O(1)"],
                ["st.pop()", "Remove and return top element", "O(1)"],
                ["st.peek()", "Read top element without removing", "O(1)"],
                ["st.isEmpty()", "Check if stack has 0 elements", "O(1)"],
              ].map(([m, b, t]) => (
                <tr key={m}>
                  <td><code className="ds-code">{m}</code></td>
                  <td>{b}</td>
                  <td><span className="tc tc-1">{t}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "st2",
      labelText: "Section 02",
      labelColor: tokens.accent2,
      title: "Parentheses & Bracket Balancing Patterns",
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
                Push <strong className="ds-strong">indices</strong> onto the stack,
                seeded with <code className="ds-code">-1</code> as a base sentinel. On{" "}
                <code className="ds-code">')'</code>, pop; if empty, push{" "}
                <code className="ds-code">i</code> as new base, else{" "}
                <code className="ds-code">maxLen = max(maxLen, i - st.peek())</code>.
              </p>
            </div>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// LeetCode 32: Longest Valid Parentheses in O(n) time, O(n) space</span>{"\n"}
              <span className="kw">int</span> <span className="fn">longestValidParentheses</span>(<span className="type">String</span> s) {"{\n"}
              {"  "}<span className="type">Deque</span>&lt;<span className="type">Integer</span>&gt; st = <span className="kw">new</span> <span className="type">ArrayDeque</span>&lt;&gt;();{"\n"}
              {"  "}st.<span className="fn">push</span>(-<span className="num">1</span>);{"\n"}
              {"  "}<span className="kw">int</span> maxLen = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; s.<span className="fn">length</span>(); i++) {"{\n"}
              {"    "}<span className="kw">if</span> (s.<span className="fn">charAt</span>(i) == <span className="str">'('</span>) {"{\n"}
              {"      "}st.<span className="fn">push</span>(i);{"\n"}
              {"    "}<span className="kw">{"}"} else</span> {"{\n"}
              {"      "}st.<span className="fn">pop</span>();{"\n"}
              {"      "}<span className="kw">if</span> (st.<span className="fn">isEmpty</span>()) st.<span className="fn">push</span>(i);{"\n"}
              {"      "}<span className="kw">else</span> maxLen = <span className="type">Math</span>.<span className="fn">max</span>(maxLen, i - st.<span className="fn">peek</span>());{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> maxLen;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
