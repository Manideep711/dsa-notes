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
      title: "The Monotonic Stack Pattern (O(n) Amortized)",
      navLabel: "Monotonic Pattern",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Monotonic Stack</strong> keeps its elements
            strictly increasing or decreasing. Whenever a new element{" "}
            <code className="ds-code">arr[i]</code> violates the monotonic order, we pop
            elements until order is restored — and each pop{" "}
            <strong className="ds-strong">resolves the answer</strong> for the popped
            element!
          </p>

          <div className="callout proof">
            <div className="callout-label">Why Nested while-inside-for is Still O(n)</div>
            Every index <code className="ds-code">0..n-1</code> is pushed onto the stack{" "}
            <strong className="ds-strong">at most once</strong> and popped{" "}
            <strong className="ds-strong">at most once</strong>. Total stack operations
            across the entire loop ≤ <code className="ds-code">2n</code> →{" "}
            <span className="tc tc-n">O(n)</span> time!
          </div>

          <table className="ds-tbl">
            <thead>
              <tr><th>Problem</th><th>Stack Order</th><th>When Popped</th></tr>
            </thead>
            <tbody>
              {[
                ["Next Greater Element", "Monotonic Decreasing", "arr[i] > arr[st.peek()] → NGE found!"],
                ["Next Smaller Element", "Monotonic Increasing", "arr[i] < arr[st.peek()] → NSE found!"],
                ["Daily Temperatures / Stock Span", "Monotonic Decreasing", "Distance i - st.peek() gives span/days"],
                ["Largest Rectangle in Histogram", "Monotonic Increasing", "Current i is right boundary; new st.peek() is left boundary"],
              ].map(([p, ord, act]) => (
                <tr key={p}>
                  <td><strong className="ds-strong">{p}</strong></td>
                  <td><code className="ds-code">{ord}</code></td>
                  <td>{act}</td>
                </tr>
              ))}
            </tbody>
          </table>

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
      title: "Next Greater Element I & II (Circular)",
      navLabel: "Next Greater Element",
      render: () => (
        <>
          <p className="ds-p">
            For <strong className="ds-strong">Circular Arrays</strong> (Next Greater
            Element II), iterate <code className="ds-code">i</code> from{" "}
            <code className="ds-code">0</code> to <code className="ds-code">2 * n - 1</code>{" "}
            using <code className="ds-code">nums[i % n]</code>, and only push indices
            during the first pass (<code className="ds-code">i &lt; n</code>).
          </p>

          <pre className="ds-pre">
            <code>
              <span className="kw">int</span>[] <span className="fn">nextGreaterElements</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> n = nums.length;{"\n"}
              {"  "}<span className="kw">int</span>[] res = <span className="kw">new int</span>[n];{"\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">fill</span>(res, -<span className="num">1</span>);{"\n"}
              {"  "}<span className="type">Deque</span>&lt;<span className="type">Integer</span>&gt; st = <span className="kw">new</span> <span className="type">ArrayDeque</span>&lt;&gt;();{"\n\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; <span className="num">2</span> * n; i++) {"{\n"}
              {"    "}<span className="kw">int</span> num = nums[i % n];{"\n"}
              {"    "}<span className="kw">while</span> (!st.<span className="fn">isEmpty</span>() &amp;&amp; nums[st.<span className="fn">peek</span>()] &lt; num) {"{\n"}
              {"      "}res[st.<span className="fn">pop</span>()] = num;{"\n"}
              {"    }\n"}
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
            rectangle of height <code className="ds-code">h</code> extends from the{" "}
            <strong className="ds-strong">previous smaller bar</strong> (<code className="ds-code">left</code>)
            to the <strong className="ds-strong">next smaller bar</strong> (<code className="ds-code">right</code>).
          </p>

          <div className="formula">
            <div className="formula-label">Rectangle Width on Pop</div>
            width = st.isEmpty() ? i : i - st.peek() - 1
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">int</span> <span className="fn">largestRectangleArea</span>(<span className="kw">int</span>[] heights) {"{\n"}
              {"  "}<span className="type">Deque</span>&lt;<span className="type">Integer</span>&gt; st = <span className="kw">new</span> <span className="type">ArrayDeque</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">int</span> maxArea = <span className="num">0</span>, n = heights.length;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt;= n; i++) {"{\n"}
              {"    "}<span className="kw">int</span> curH = (i == n) ? <span className="num">0</span> : heights[i]; <span className="cm">// sentinel 0 flushes stack</span>{"\n"}
              {"    "}<span className="kw">while</span> (!st.<span className="fn">isEmpty</span>() &amp;&amp; curH &lt; heights[st.<span className="fn">peek</span>()]) {"{\n"}
              {"      "}<span className="kw">int</span> h = heights[st.<span className="fn">pop</span>()];{"\n"}
              {"      "}<span className="kw">int</span> w = st.<span className="fn">isEmpty</span>() ? i : i - st.<span className="fn">peek</span>() - <span className="num">1</span>;{"\n"}
              {"      "}maxArea = <span className="type">Math</span>.<span className="fn">max</span>(maxArea, h * w);{"\n"}
              {"    }\n"}
              {"    "}st.<span className="fn">push</span>(i);{"\n"}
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
