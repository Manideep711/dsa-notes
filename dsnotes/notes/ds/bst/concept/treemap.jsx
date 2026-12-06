import React from "react";
import { tokens } from "../../../../tokens";

export const bstTreeMapTab = {
  id: "bstTreeMap",
  label: "TreeMap & RBT",
  colorVar: tokens.accent,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "tm1",
      labelText: "Section 01",
      labelColor: tokens.accent,
      title: "TreeMap & Red-Black Trees in Java",
      navLabel: "TreeMap & RBT",
      render: () => (
        <>
          <p className="ds-p">
            In Java, <code className="ds-code">TreeMap&lt;K, V&gt;</code> (and{" "}
            <code className="ds-code">TreeSet&lt;E&gt;</code>) is implemented using a{" "}
            <strong className="ds-strong">Red-Black Tree</strong> — a self-balancing
            Binary Search Tree that keeps all keys in{" "}
            <strong className="ds-strong">sorted order</strong>.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">RED-BLACK TREE INVARIANTS</h4>
              <ul className="ds-ul" style={{ marginBottom: 0 }}>
                <li>Every node is either <strong className="ds-strong">Red</strong> or <strong className="ds-strong">Black</strong>.</li>
                <li>The root and all <code className="ds-code">null</code> leaves are Black.</li>
                <li>No two consecutive Red nodes (Red cannot have a Red child).</li>
                <li>Every root-to-leaf path has the exact same number of Black nodes.</li>
              </ul>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent }}>WHY IT MATTERS</h4>
              <p className="ds-p" style={{ marginBottom: 8 }}>
                The longest path is at most <code className="ds-code">2 ×</code> the
                shortest path, guaranteeing height <code className="ds-code">≤ 2 log₂(n + 1)</code>.
              </p>
              <p className="ds-p" style={{ marginBottom: 0, fontSize: 13 }}>
                Null keys are <strong className="ds-strong">not allowed</strong> in{" "}
                <code className="ds-code">TreeMap</code> (throws{" "}
                <code className="ds-code">NullPointerException</code>).
              </p>
            </div>
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "tm2",
      labelText: "Section 02",
      labelColor: tokens.accent,
      title: "AVL vs. Red-Black Tree vs. HashMap",
      navLabel: "AVL vs RBT vs HashMap",
      render: () => (
        <>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Property</th>
                <th>HashMap</th>
                <th>Red-Black (TreeMap)</th>
                <th>AVL Tree</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Ordering", "Unordered", "Sorted by key", "Sorted by key"],
                ["Search / Get", "O(1) avg / O(n) worst", "O(log n) guaranteed", "O(log n) faster lookups"],
                ["Insert / Delete", "O(1) avg", "O(log n), ≤ 2 rotations", "O(log n), up to O(log n) rotations on delete"],
                ["Balancing", "N/A (hash buckets)", "Loosely balanced", "Strictly balanced (|BF| ≤ 1)"],
                ["Best For", "Exact key lookup", "Write-heavy + range queries", "Read-heavy sorted lookups"],
              ].map(([prop, hm, rbt, avl]) => (
                <tr key={prop}>
                  <td><strong className="ds-strong">{prop}</strong></td>
                  <td>{hm}</td>
                  <td>{rbt}</td>
                  <td>{avl}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="callout info">
            <div className="callout-label">Why Java Chose Red-Black Over AVL</div>
            <code className="ds-code">TreeMap</code> and <code className="ds-code">TreeSet</code>{" "}
            use Red-Black Trees because they require fewer rotations on insertions and
            deletions (at most 2 rotations on insert, 3 on delete), making general-purpose
            mutations faster while still guaranteeing <span className="tc tc-log">O(log n)</span>.
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "tm3",
      labelText: "Section 03",
      labelColor: tokens.accent,
      title: "Essential NavigableMap Methods for Interviews",
      navLabel: "NavigableMap API",
      render: () => (
        <>
          <p className="ds-p">
            In coding interviews, <code className="ds-code">TreeMap</code> shines when
            you need the <strong className="ds-strong">nearest</strong> key or a{" "}
            <strong className="ds-strong">range</strong> of keys in{" "}
            <span className="tc tc-log">O(log n)</span>:
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Method</th>
                <th>Returns</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["floorKey(k)", "Greatest key ≤ k (or null)", "O(log n)"],
                ["ceilingKey(k)", "Smallest key ≥ k (or null)", "O(log n)"],
                ["lowerKey(k)", "Greatest key < k (strictly less)", "O(log n)"],
                ["higherKey(k)", "Smallest key > k (strictly greater)", "O(log n)"],
                ["firstKey() / lastKey()", "Minimum / Maximum key in map", "O(log n)"],
                ["subMap(a, true, b, false)", "View of keys in range [a, b)", "O(log n)"],
              ].map(([m, desc, t]) => (
                <tr key={m}>
                  <td><code className="ds-code">{m}</code></td>
                  <td>{desc}</td>
                  <td><span className="tc tc-log">{t}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "tm4",
      labelText: "Section 04",
      labelColor: tokens.accent,
      title: "Interview Pattern — Interval Overlap (My Calendar I)",
      navLabel: "Interval Pattern Code",
      render: () => (
        <>
          <p className="ds-p">
            A classic <code className="ds-code">TreeMap</code> pattern: store intervals
            as <code className="ds-code">start → end</code>, then check only the
            immediate predecessor (<code className="ds-code">floorKey</code>) and
            immediate successor (<code className="ds-code">ceilingKey</code>) in{" "}
            <span className="tc tc-log">O(log n)</span>.
          </p>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">MyCalendar</span> {"{\n"}
              {"  "}<span className="kw">private final</span> <span className="type">TreeMap</span>&lt;<span className="type">Integer</span>, <span className="type">Integer</span>&gt; map = <span className="kw">new</span> <span className="type">TreeMap</span>&lt;&gt;();{"\n\n"}
              {"  "}<span className="kw">public boolean</span> <span className="fn">book</span>(<span className="kw">int</span> start, <span className="kw">int</span> end) {"{\n"}
              {"    "}<span className="type">Integer</span> prev = map.<span className="fn">floorKey</span>(start);{"\n"}
              {"    "}<span className="kw">if</span> (prev != <span className="kw">null</span> &amp;&amp; map.<span className="fn">get</span>(prev) &gt; start) <span className="kw">return false</span>;{"\n\n"}
              {"    "}<span className="type">Integer</span> next = map.<span className="fn">ceilingKey</span>(start);{"\n"}
              {"    "}<span className="kw">if</span> (next != <span className="kw">null</span> &amp;&amp; next &lt; end) <span className="kw">return false</span>;{"\n\n"}
              {"    "}map.<span className="fn">put</span>(start, end);{"\n"}
              {"    "}<span className="kw">return true</span>;{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          <div className="callout proof">
            <div className="callout-label">Custom Ordering Tip</div>
            Need descending keys? Pass a comparator to the constructor:{" "}
            <code className="ds-code">new TreeMap&lt;&gt;(Collections.reverseOrder())</code>.
          </div>
        </>
      ),
    },
  ],
};
