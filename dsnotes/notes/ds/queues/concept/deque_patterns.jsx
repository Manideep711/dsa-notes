import React from "react";
import { tokens } from "../../../../tokens";

export const queueDequeTab = {
  id: "queueDeque",
  label: "Sliding Window & Deque",
  colorVar: tokens.accent,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "qd1",
      labelText: "Section 01",
      labelColor: tokens.accent,
      title: "Sliding Window Maximum Intuition (LC 239 — Hard)",
      navLabel: "Window Max Intuition",
      render: () => (
        <>
          <p className="ds-p">
            Given an array <code className="ds-code">nums</code> of length{" "}
            <code className="ds-code">n</code> and window size{" "}
            <code className="ds-code">k</code>, return the maximum of all{" "}
            <code className="ds-code">n - k + 1</code> contiguous windows. Brute force
            scans <code className="ds-code">k</code> elements per window in{" "}
            <span className="tc tc-bad">O((n - k + 1) · k)</span>. A{" "}
            <strong className="ds-strong">Monotonic Decreasing Deque</strong> solves it in{" "}
            <span className="tc tc-n">O(n)</span>!
          </p>

          <div className="trick-box">
            <div className="trick-title">ShashCode Core Insight: "Rightmost Greater Lives Longer"</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Pop Smaller from Back:</strong> When a larger
                (or equal) element <code className="ds-code">nums[i]</code> enters from the
                right, all smaller elements to its left inside the deque can{" "}
                <strong className="ds-strong">never</strong> be the maximum of this or any
                future window — <code className="ds-code">nums[i]</code> is both bigger and
                stays in the window longer!
              </li>
              <li>
                <strong className="ds-strong">Store Indices, Not Values:</strong> We store
                indices so we can check in <code className="ds-code">O(1)</code> at the{" "}
                <strong className="ds-strong">front</strong> whether{" "}
                <code className="ds-code">dq.peekFirst() &lt;= i - k</code> (expired out of
                the window) and remove it via <code className="ds-code">pollFirst()</code>.
              </li>
              <li>
                <strong className="ds-strong">Keep Smaller Incoming Elements:</strong> A
                smaller incoming element might still become the maximum once the current
                front expires!
              </li>
            </ul>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 500 140" width="100%" style={{ maxWidth: 500, height: "auto" }}>
              <text x="16" y="20" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                Monotonic Decreasing Deque (stores indices)
              </text>
              <rect x="130" y="42" width="240" height="48" rx="8" fill="#18181c" stroke={tokens.accent} strokeWidth="1.5" />
              <text x="190" y="70" textAnchor="middle" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">
                5 (idx 4)
              </text>
              <line x1="250" y1="48" x2="250" y2="84" stroke="#3f3f46" strokeWidth="1" />
              <text x="310" y="70" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">
                3 (idx 5)
              </text>

              <text x="64" y="62" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="10">
                pollFirst()
              </text>
              <text x="64" y="76" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10">
                if idx ≤ i - k
              </text>
              <line x1="106" y1="66" x2="128" y2="66" stroke={tokens.accent3} strokeWidth="1.5" />

              <text x="436" y="62" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="10">
                pollLast()
              </text>
              <text x="436" y="76" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10">
                while ≤ nums[i]
              </text>
              <line x1="372" y1="66" x2="394" y2="66" stroke={tokens.accent} strokeWidth="1.5" />

              <text x="250" y="116" textAnchor="middle" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="11">
                Front = Window Maximum → nums[dq.peekFirst()]
              </text>
            </svg>
          </figure>

          <div className="callout proof">
            <div className="callout-label">Why Dependent Nested Loops Are Still O(n)</div>
            Each index <code className="ds-code">0..n-1</code> is inserted into the deque{" "}
            <strong className="ds-strong">at most once</strong> and deleted{" "}
            <strong className="ds-strong">at most once</strong> (from either front or back).
            Total operations ≤ <code className="ds-code">2n</code> →{" "}
            <span className="tc tc-n">O(n)</span> time and{" "}
            <span className="tc tc-1">O(k)</span> auxiliary space!
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "qd2",
      labelText: "Section 02",
      labelColor: tokens.accent,
      title: "Step-by-Step Dry Run: nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3",
      navLabel: "Dry Run Trace",
      render: () => (
        <>
          <p className="ds-p">
            With <code className="ds-code">n = 8</code> and <code className="ds-code">k = 3</code>,
            there are <code className="ds-code">8 - 3 + 1 = 6</code> windows. Watch how the
            deque maintains decreasing values while evicting expired indices:
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>i</th>
                <th>nums[i]</th>
                <th>Expired Front?</th>
                <th>Popped from Back</th>
                <th>Deque (idx: val)</th>
                <th>Window Max</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["0", "1", "—", "—", "[0:1]", "— (forming)"],
                ["1", "3", "—", "0:1 (1 ≤ 3)", "[1:3]", "— (forming)"],
                ["2", "-1", "—", "—", "[1:3, 2:-1]", "3"],
                ["3", "-3", "1 > 0 (no)", "—", "[1:3, 2:-1, 3:-3]", "3"],
                ["4", "5", "1 ≤ 1 → pop 1", "3:-3, 2:-1", "[4:5]", "5"],
                ["5", "3", "4 > 2 (no)", "—", "[4:5, 5:3]", "5"],
                ["6", "6", "4 > 3 (no)", "5:3, 4:5", "[6:6]", "6"],
                ["7", "7", "6 > 4 (no)", "6:6", "[7:7]", "7"],
              ].map(([i, val, exp, pop, dq, max]) => (
                <tr key={i}>
                  <td><code className="ds-code">{i}</code></td>
                  <td><code className="ds-code">{val}</code></td>
                  <td>{exp}</td>
                  <td>{pop}</td>
                  <td><code className="ds-code">{dq}</code></td>
                  <td><strong className="ds-strong">{max}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="ds-p">
            Final output: <code className="ds-code">[3, 3, 5, 5, 6, 7]</code>.
          </p>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "qd3",
      labelText: "Section 03",
      labelColor: tokens.accent,
      title: "Java Implementation (ArrayDeque)",
      navLabel: "Java Code",
      render: () => (
        <>
          <p className="ds-p">
            First build the initial window of size <code className="ds-code">k</code>, record{" "}
            <code className="ds-code">res[0]</code>, then slide from{" "}
            <code className="ds-code">i = k</code> to <code className="ds-code">n - 1</code>:
            evict expired front, pop smaller/equal from back, offer <code className="ds-code">i</code>,
            and record <code className="ds-code">nums[dq.peekFirst()]</code>.
          </p>

          <pre className="ds-pre">
            <code>
              <span className="cm">// LeetCode 239: Sliding Window Maximum — O(n) time, O(k) space</span>{"\n"}
              <span className="kw">public int</span>[] <span className="fn">maxSlidingWindow</span>(<span className="kw">int</span>[] nums, <span className="kw">int</span> k) {"{\n"}
              {"  "}<span className="kw">int</span> n = nums.length;{"\n"}
              {"  "}<span className="kw">if</span> (n == <span className="num">0</span> || k == <span className="num">0</span>) <span className="kw">return new int</span>[<span className="num">0</span>];{"\n"}
              {"  "}<span className="kw">int</span>[] res = <span className="kw">new int</span>[n - k + <span className="num">1</span>];{"\n"}
              {"  "}<span className="type">Deque</span>&lt;<span className="type">Integer</span>&gt; dq = <span className="kw">new</span> <span className="type">ArrayDeque</span>&lt;&gt;();{"\n\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{\n"}
              {"    "}<span className="cm">// 1. Remove index that slid out of the window</span>{"\n"}
              {"    "}<span className="kw">if</span> (!dq.<span className="fn">isEmpty</span>() &amp;&amp; dq.<span className="fn">peekFirst</span>() &lt;= i - k) {"{\n"}
              {"      "}dq.<span className="fn">pollFirst</span>();{"\n"}
              {"    }\n"}
              {"    "}<span className="cm">// 2. Maintain monotonic decreasing order from back</span>{"\n"}
              {"    "}<span className="kw">while</span> (!dq.<span className="fn">isEmpty</span>() &amp;&amp; nums[dq.<span className="fn">peekLast</span>()] &lt;= nums[i]) {"{\n"}
              {"      "}dq.<span className="fn">pollLast</span>();{"\n"}
              {"    }\n"}
              {"    "}dq.<span className="fn">offerLast</span>(i);{"\n"}
              {"    "}<span className="cm">// 3. Record window maximum once first k elements are seen</span>{"\n"}
              {"    "}<span className="kw">if</span> (i &gt;= k - <span className="num">1</span>) {"{\n"}
              {"      "}res[i - k + <span className="num">1</span>] = nums[dq.<span className="fn">peekFirst</span>()];{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> res;{"\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Metric</th><th>Complexity</th><th>Notes</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Time</strong></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>Each index pushed &amp; popped at most once (≤ 2n deque ops)</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Auxiliary Space</strong></td>
                <td><span className="tc tc-1">O(k)</span></td>
                <td>Deque holds at most k indices; output array O(n - k + 1) excluded</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
