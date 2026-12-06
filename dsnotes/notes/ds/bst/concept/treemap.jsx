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
            In Java (<code className="ds-code">java.util</code>), <code className="ds-code">TreeMap&lt;K, V&gt;</code>{" "}
            and <code className="ds-code">TreeSet&lt;E&gt;</code> are backed by a{" "}
            <strong className="ds-strong">Red-Black Tree (RBT)</strong>. While AVL trees balance
            using <code className="ds-code">Balance Factor + Rotations</code>, Red-Black trees balance
            using <strong className="ds-strong">Node Coloring (Red/Black) + Rotations</strong>, keeping
            all unique keys in <strong className="ds-strong">sorted order</strong>.
          </p>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 460 155" width="100%" style={{ maxWidth: 460, height: "auto" }}>
              <line x1="230" y1="34" x2="145" y2="82" stroke="#3f3f46" strokeWidth="2" />
              <line x1="230" y1="34" x2="315" y2="82" stroke="#3f3f46" strokeWidth="2" />
              <line x1="145" y1="82" x2="95" y2="130" stroke="#3f3f46" strokeWidth="2" />
              <line x1="145" y1="82" x2="195" y2="130" stroke="#3f3f46" strokeWidth="2" />
              <line x1="315" y1="82" x2="265" y2="130" stroke="#3f3f46" strokeWidth="2" />
              <line x1="315" y1="82" x2="365" y2="130" stroke="#3f3f46" strokeWidth="2" />

              {/* Root: Black */}
              <circle cx="230" cy="34" r="16" fill="#18181c" stroke="#a1a1aa" strokeWidth="2.5" />
              <text x="230" y="38" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">5</text>

              {/* Level 1: Red */}
              <circle cx="145" cy="82" r="16" fill="#2a1215" stroke="#ef4444" strokeWidth="2.5" />
              <text x="145" y="86" textAnchor="middle" fill="#fca5a5" fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">2</text>

              <circle cx="315" cy="82" r="16" fill="#2a1215" stroke="#ef4444" strokeWidth="2.5" />
              <text x="315" y="86" textAnchor="middle" fill="#fca5a5" fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">7</text>

              {/* Level 2: Black */}
              {[
                [95, 130, "1"],
                [195, 130, "4"],
                [265, 130, "6"],
                [365, 130, "8"],
              ].map(([cx, cy, val]) => (
                <g key={val}>
                  <circle cx={cx} cy={cy} r="15" fill="#18181c" stroke="#a1a1aa" strokeWidth="2.5" />
                  <text x={cx} y={cy + 4} textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">{val}</text>
                </g>
              ))}
            </svg>
            <figcaption>
              Every root-to-null path has the same Black-height (2 Black nodes); no two Red nodes are adjacent
            </figcaption>
          </figure>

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
                <code className="ds-code">NullPointerException</code> because keys must be compared).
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
      title: "AVL vs. Red-Black vs. HashMap & Core Operations",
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
                ["Ordering", "Unordered", "Sorted by key (ascending default)", "Sorted by key"],
                ["Search / Get", "O(1) avg / O(n) worst", "O(log n) guaranteed", "O(log n) slightly faster lookups"],
                ["Insert / Delete", "O(1) avg", "O(log n), ≤ 2–3 rotations", "O(log n), up to O(log n) rotations on delete"],
                ["Balancing Rule", "Hash buckets", "Coloring + rotations (loose)", "Balance Factor |BF| ≤ 1 (strict)"],
                ["Best For", "Exact key lookup", "Write-heavy + range/floor queries", "Read-heavy sorted lookups"],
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
            use Red-Black Trees because their insertion/deletion requires fewer rotations (at most
            2 on insert, 3 on delete), making general-purpose mutations faster while still
            guaranteeing <span className="tc tc-log">O(log n)</span>. (Interviews rarely ask you to
            code RBT from scratch—focus on using <code className="ds-code">TreeMap</code>!)
          </div>

          <pre className="ds-pre">
            <code>
              <span className="type">TreeMap</span>&lt;<span className="type">Integer</span>, <span className="type">Integer</span>&gt; tMap = <span className="kw">new</span> <span className="type">TreeMap</span>&lt;&gt;();{"\n"}
              <span className="cm">// Descending order: new TreeMap&lt;&gt;(Collections.reverseOrder());</span>{"\n\n"}
              tMap.<span className="fn">put</span>(<span className="num">5</span>, <span className="num">10</span>); tMap.<span className="fn">put</span>(<span className="num">2</span>, <span className="num">12</span>); tMap.<span className="fn">put</span>(<span className="num">7</span>, <span className="num">15</span>);{"\n"}
              tMap.<span className="fn">put</span>(<span className="num">5</span>, <span className="num">99</span>);                  <span className="cm">// duplicate key overwrites value → 99</span>{"\n"}
              <span className="kw">int</span> val = tMap.<span className="fn">getOrDefault</span>(<span className="num">3</span>, <span className="num">0</span>); <span className="cm">// 0 (get(3) alone returns null)</span>{"\n\n"}
              <span className="kw">for</span> (<span className="type">Map.Entry</span>&lt;<span className="type">Integer</span>, <span className="type">Integer</span>&gt; e : tMap.<span className="fn">entrySet</span>()) {"{\n"}
              {"  "}<span className="type">System</span>.out.<span className="fn">println</span>(e.<span className="fn">getKey</span>() + <span className="str">" -&gt; "</span> + e.<span className="fn">getValue</span>()); <span className="cm">// prints 2, 5, 7 (sorted!)</span>{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "tm3",
      labelText: "Section 03",
      labelColor: tokens.accent,
      title: "Custom Keys & The containsKey() Comparison Trap",
      navLabel: "Custom Keys & Trap",
      render: () => (
        <>
          <p className="ds-p">
            If you use a custom class (like <code className="ds-code">Student</code>) as a{" "}
            <code className="ds-code">TreeMap</code> key without implementing{" "}
            <code className="ds-code">Comparable</code> (or passing a <code className="ds-code">Comparator</code>),
            Java throws <code className="ds-code">ClassCastException</code> because it cannot sort the BST.
          </p>

          <div className="callout warn">
            <div className="callout-label">The Subtle containsKey() Trap (TreeMap ≠ HashMap!)</div>
            <code className="ds-code">HashMap</code> checks <code className="ds-code">equals()</code>{" "}
            and <code className="ds-code">hashCode()</code>. <code className="ds-code">TreeMap</code>{" "}
            does <strong className="ds-strong">NOT</strong>—it uses <code className="ds-code">compareTo()</code>{" "}
            (or <code className="ds-code">compare()</code>) for <strong className="ds-strong">both sorting AND equality</strong>{" "}
            (<code className="ds-code">compareTo == 0</code> means &ldquo;same key&rdquo;)!
            <br /><br />
            If <code className="ds-code">Student(roll=1, marks=80, &quot;Mohit&quot;)</code> is in the map and
            your <code className="ds-code">compareTo</code> only compares <code className="ds-code">marks</code> and{" "}
            <code className="ds-code">rollNo</code> (ignoring <code className="ds-code">name</code>), then{" "}
            <code className="ds-code">tMap.containsKey(new Student(1, 80, &quot;Fukra&quot;))</code> returns{" "}
            <strong className="ds-strong"><code className="ds-code">true</code></strong> even though &quot;Fukra&quot; is not in the map!
            Always include <strong className="ds-strong">every identity field</strong> as a tie-breaker in{" "}
            <code className="ds-code">compareTo()</code>.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">Student</span> <span className="kw">implements</span> <span className="type">Comparable</span>&lt;<span className="type">Student</span>&gt; {"{\n"}
              {"  "}<span className="kw">int</span> rollNo, marks; <span className="type">String</span> name;{"\n"}
              {"  "}<span className="type">Student</span>(<span className="kw">int</span> r, <span className="kw">int</span> m, <span className="type">String</span> n) {"{ "}rollNo = r; marks = m; name = n; {"}\n\n"}
              {"  "}<span className="kw">public int</span> <span className="fn">compareTo</span>(<span className="type">Student</span> that) {"{\n"}
              {"    "}<span className="kw">if</span> (<span className="kw">this</span>.marks != that.marks) <span className="kw">return</span> that.marks - <span className="kw">this</span>.marks;  <span className="cm">// 1. marks descending</span>{"\n"}
              {"    "}<span className="kw">if</span> (<span className="kw">this</span>.rollNo != that.rollNo) <span className="kw">return</span> <span className="kw">this</span>.rollNo - that.rollNo; <span className="cm">// 2. rollNo ascending</span>{"\n"}
              {"    "}<span className="kw">return</span> <span className="kw">this</span>.name.<span className="fn">compareTo</span>(that.name);                      <span className="cm">// 3. tie-break by name!</span>{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">public</span> <span className="type">String</span> <span className="fn">toString</span>() {"{ "} <span className="kw">return</span> <span className="str">"Student("</span> + name + <span className="str">")"</span>; {"}\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "tm4",
      labelText: "Section 04",
      labelColor: tokens.accent,
      title: "Essential NavigableMap Methods (OA Lifesavers)",
      navLabel: "NavigableMap API",
      render: () => (
        <>
          <p className="ds-p">
            In Online Assessments and interviews, <code className="ds-code">TreeMap</code> shines when
            you need the <strong className="ds-strong">nearest</strong> key or a{" "}
            <strong className="ds-strong">range</strong> of keys in{" "}
            <span className="tc tc-log">O(log n)</span> without writing binary search manually:
          </p>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 500 105" width="100%" style={{ maxWidth: 500, height: "auto" }}>
              <line x1="40" y1="55" x2="460" y2="55" stroke="#3f3f46" strokeWidth="2" />
              {[
                [85, "2", "firstKey()"],
                [185, "5", "floorKey(6)"],
                [315, "7", "ceilingKey(6)"],
                [415, "8", "lastKey()"],
              ].map(([x, val, lbl]) => (
                <g key={val}>
                  <circle cx={x} cy="55" r="14" fill="#18181c" stroke={tokens.accent} strokeWidth="2" />
                  <text x={x} y="59" textAnchor="middle" fill="#fcd34d" fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">{val}</text>
                  <text x={x} y="90" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="9.5">{lbl}</text>
                </g>
              ))}
              {/* Query k = 6 */}
              <line x1="250" y1="26" x2="250" y2="50" stroke={tokens.accent3} strokeWidth="2" strokeDasharray="3 2" />
              <text x="250" y="18" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="10.5" fontWeight="600">query k = 6 (absent)</text>
            </svg>
            <figcaption>
              floorKey(6) returns 5 (≤ 6); ceilingKey(6) returns 7 (≥ 6). If 5 is queried, floorKey(5)=5 while lowerKey(5)=2.
            </figcaption>
          </figure>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Method</th>
                <th>Returns (or <code className="ds-code">null</code>)</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["floorKey(k) / floorEntry(k)", "Greatest key (or Entry) ≤ k", "O(log n)"],
                ["ceilingKey(k) / ceilingEntry(k)", "Smallest key (or Entry) ≥ k", "O(log n)"],
                ["lowerKey(k)", "Greatest key < k (strictly less)", "O(log n)"],
                ["higherKey(k)", "Smallest key > k (strictly greater)", "O(log n)"],
                ["firstKey() / lastKey()", "First / Last key in current sort order", "O(log n)"],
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

    // ─── Section 05 ────────────────────────────────────────────────────────
    {
      id: "tm5",
      labelText: "Section 05",
      labelColor: tokens.accent,
      title: "Interview Pattern 1 — Time-Based Key-Value Store (LC 981)",
      navLabel: "TimeMap Pattern",
      render: () => (
        <>
          <p className="ds-p">
            Store multiple values for the same <code className="ds-code">key</code> at different{" "}
            <code className="ds-code">timestamp</code>s, and query{" "}
            <code className="ds-code">get(key, timestamp)</code> for the value with the{" "}
            <strong className="ds-strong">largest <code className="ds-code">ts_prev ≤ timestamp</code></strong>{" "}
            (or <code className="ds-code">&quot;&quot;</code> if none exists). Pairing{" "}
            <code className="ds-code">HashMap&lt;String, TreeMap&lt;Integer, String&gt;&gt;</code>{" "}
            solves it cleanly using <code className="ds-code">floorKey(timestamp)</code>:
          </p>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">TimeMap</span> {"{\n"}
              {"  "}<span className="type">HashMap</span>&lt;<span className="type">String</span>, <span className="type">TreeMap</span>&lt;<span className="type">Integer</span>, <span className="type">String</span>&gt;&gt; map = <span className="kw">new</span> <span className="type">HashMap</span>&lt;&gt;();{"\n\n"}
              {"  "}<span className="kw">public void</span> <span className="fn">set</span>(<span className="type">String</span> key, <span className="type">String</span> value, <span className="kw">int</span> timestamp) {"{\n"}
              {"    "}map.<span className="fn">computeIfAbsent</span>(key, k -&gt; <span className="kw">new</span> <span className="type">TreeMap</span>&lt;&gt;()).<span className="fn">put</span>(timestamp, value);{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">public</span> <span className="type">String</span> <span className="fn">get</span>(<span className="type">String</span> key, <span className="kw">int</span> timestamp) {"{\n"}
              {"    "}<span className="kw">if</span> (!map.<span className="fn">containsKey</span>(key)) <span className="kw">return</span> <span className="str">""</span>;{"\n"}
              {"    "}<span className="type">TreeMap</span>&lt;<span className="type">Integer</span>, <span className="type">String</span>&gt; subMap = map.<span className="fn">get</span>(key);{"\n"}
              {"    "}<span className="type">Integer</span> prevTime = subMap.<span className="fn">floorKey</span>(timestamp);{"\n"}
              {"    "}<span className="kw">return</span> (prevTime == <span className="kw">null</span>) ? <span className="str">""</span> : subMap.<span className="fn">get</span>(prevTime);{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 06 ────────────────────────────────────────────────────────
    {
      id: "tm6",
      labelText: "Section 06",
      labelColor: tokens.accent,
      title: "Interview Pattern 2 — Interval Overlap (My Calendar I)",
      navLabel: "Interval Pattern",
      render: () => (
        <>
          <p className="ds-p">
            Another classic <code className="ds-code">TreeMap</code> pattern: store intervals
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
