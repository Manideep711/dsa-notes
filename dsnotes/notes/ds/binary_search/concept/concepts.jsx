import React from "react";
import { tokens } from "../../../../tokens";

export const bsConceptsTab = {
  id: "bsConcepts",
  label: "Core BS & Rotated",
  colorVar: tokens.accent2,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "bs1",
      labelText: "Section 01",
      labelColor: tokens.accent2,
      title: "Overflow-Safe Mid & Order-Agnostic Binary Search",
      navLabel: "Core BS & Mid Rule",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Binary Search</strong> finds a target in a
            sorted (monotonic) search space by discarding{" "}
            <strong className="ds-strong">half of the remaining elements</strong>{" "}
            at every comparison, collapsing linear <code className="ds-code">O(n)</code>{" "}
            scans to <code className="ds-code">O(log₂ n)</code>.
          </p>

          <div className="callout info">
            <div className="callout-label">ShashCode Intuition — The Dictionary Analogy</div>
            When you look up a word in a physical dictionary, you never read page 1,
            page 2, page 3... You open near the middle: if your word comes alphabetically
            before that page, you tear away the entire right half; if it comes after,
            you tear away the left half. Even a 1,000,000-word dictionary takes at most{" "}
            <code className="ds-code">20</code> splits!
          </div>

          <div className="trick-box">
            <div className="trick-title">
              ShashCode Rule — Why mid = start + (end - start) / 2?
            </div>
            <p className="ds-p" style={{ marginBottom: 6 }}>
              Writing <code className="ds-code">(start + end) / 2</code> is a classic
              interview bug! If <code className="ds-code">start</code> and{" "}
              <code className="ds-code">end</code> are large (near{" "}
              <code className="ds-code">Integer.MAX_VALUE = 2,147,483,647</code>),{" "}
              <code className="ds-code">start + end</code>{" "}
              <strong className="ds-strong">overflows</strong> 32-bit signed{" "}
              <code className="ds-code">int</code> into a negative number, causing{" "}
              <code className="ds-code">ArrayIndexOutOfBoundsException</code>.
            </p>
            <div className="formula" style={{ margin: 0, fontSize: 12 }}>
              mid = start + (end - start) / 2  // mathematically identical, zero overflow!
            </div>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 520 135">
              <text x="16" y="20" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">
                arr (target = 87):
              </text>
              {[
                { i: 0, v: 2, role: "start", c: tokens.accent2 },
                { i: 1, v: 5, role: "", c: null },
                { i: 2, v: 7, role: "", c: null },
                { i: 3, v: 11, role: "mid", c: tokens.accent },
                { i: 4, v: 45, role: "", c: null },
                { i: 5, v: 87, role: "hit!", c: tokens.accent3 },
                { i: 6, v: 90, role: "end", c: tokens.accent4 },
              ].map((cell, k) => {
                const x = 18 + k * 70;
                return (
                  <g key={k}>
                    <rect
                      x={x}
                      y="32"
                      width="58"
                      height="34"
                      rx="6"
                      fill="#1a1f2e"
                      stroke={cell.c || "#252b3d"}
                      strokeWidth={cell.c ? "1.8" : "1.2"}
                    />
                    <text
                      x={x + 29}
                      y="53"
                      textAnchor="middle"
                      fill={cell.c || tokens.text}
                      fontSize="12"
                      fontFamily="JetBrains Mono"
                    >
                      {cell.v}
                    </text>
                    <text x={x + 29} y="81" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono">
                      [{cell.i}]
                    </text>
                    {cell.role && (
                      <text x={x + 29} y="97" textAnchor="middle" fill={cell.c} fontSize="10" fontFamily="JetBrains Mono">
                        {cell.role}
                      </text>
                    )}
                  </g>
                );
              })}
              <text x="260" y="122" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono">
                arr[3]=11 &lt; 87 → start = mid + 1 = 4 → next mid = 4 + (6-4)/2 = 5 (found!)
              </text>
            </svg>
            <figcaption>
              Halving the search space on <code className="ds-code">[2, 5, 7, 11, 45, 87, 90]</code>:
              left half <code className="ds-code">[0..3]</code> is discarded in 1 step.
            </figcaption>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Lecture 043: Order-Agnostic Binary Search (Ascending or Descending)</span>{"\n"}
              <span className="kw">static int</span> <span className="fn">binarySearchOrderAgnostic</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> target) {"{\n"}
              {"  "}<span className="kw">int</span> start = <span className="num">0</span>, end = arr.length - <span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">boolean</span> isAsc = arr[start] &lt;= arr[end];{"\n"}
              {"  "}<span className="kw">while</span> (start &lt;= end) {"{\n"}
              {"    "}<span className="kw">int</span> mid = start + (end - start) / <span className="num">2</span>;{"\n"}
              {"    "}<span className="kw">if</span> (arr[mid] == target) <span className="kw">return</span> mid;{"\n"}
              {"    "}<span className="kw">if</span> (isAsc) {"{\n"}
              {"      "}<span className="kw">if</span> (arr[mid] &lt; target) start = mid + <span className="num">1</span>;{"\n"}
              {"      "}<span className="kw">else</span> end = mid - <span className="num">1</span>;{"\n"}
              {"    }"} <span className="kw">else</span> {"{\n"}
              {"      "}<span className="kw">if</span> (arr[mid] &lt; target) end = mid - <span className="num">1</span>;{"\n"}
              {"      "}<span className="kw">else</span> start = mid + <span className="num">1</span>;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> -<span className="num">1</span>;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "bs2",
      labelText: "Section 02",
      labelColor: tokens.accent2,
      title: "Lower / Upper Bound, First & Last Occurrence, Floor & Ceil",
      navLabel: "Bounds, Floor & Ceil",
      render: () => (
        <>
          <p className="ds-p">
            In standard Binary Search, we <code className="ds-code">break</code> as soon
            as <code className="ds-code">arr[mid] == target</code>. For{" "}
            <strong className="ds-strong">First / Last Occurrence</strong>,{" "}
            <strong className="ds-strong">Lower / Upper Bound</strong>, and{" "}
            <strong className="ds-strong">Floor / Ceil</strong>, we record{" "}
            <code className="ds-code">ans</code> and{" "}
            <strong className="ds-strong">keep narrowing the window</strong> to find a
            better boundary.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">LOWER BOUND vs UPPER BOUND</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                <strong className="ds-strong">Lower Bound:</strong> smallest index{" "}
                <code className="ds-code">i</code> with{" "}
                <code className="ds-code">arr[i] &gt;= target</code>.
              </p>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <strong className="ds-strong">Upper Bound:</strong> smallest index{" "}
                <code className="ds-code">i</code> with{" "}
                <code className="ds-code">arr[i] &gt; target</code>.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>FLOOR vs CEIL</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                <strong className="ds-strong">Floor:</strong> greatest element{" "}
                <code className="ds-code">&lt;= target</code> (save{" "}
                <code className="ds-code">ans = arr[mid]</code> when{" "}
                <code className="ds-code">arr[mid] &lt; target</code>).
              </p>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <strong className="ds-strong">Ceil:</strong> smallest element{" "}
                <code className="ds-code">&gt;= target</code> (save{" "}
                <code className="ds-code">ans = arr[mid]</code> when{" "}
                <code className="ds-code">arr[mid] &gt; target</code>).
              </p>
            </div>
          </div>

          <div className="trick-box">
            <div className="trick-title">
              ShashCode Formula — Count of Occurrences in O(log N)
            </div>
            Run Binary Search twice with a boolean flag{" "}
            <code className="ds-code">isFirst</code>: when{" "}
            <code className="ds-code">arr[mid] == target</code>, save{" "}
            <code className="ds-code">ans = mid</code> and move{" "}
            <code className="ds-code">end = mid - 1</code> (if{" "}
            <code className="ds-code">isFirst</code>) or{" "}
            <code className="ds-code">start = mid + 1</code> (for last). Total count ={" "}
            <code className="ds-code">(first == -1) ? 0 : (last - first + 1)</code>.
          </div>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Query on [4, 4, 8, 8, 8, 15, 16, 23, 23, 42]</th>
                <th>Target</th>
                <th>Result</th>
                <th>Rule Applied</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">First Occurrence</strong></td>
                <td>8</td>
                <td><span className="tc tc-log">index 2</span></td>
                <td>On hit, <code className="ds-code">ans = mid; end = mid - 1;</code></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Last Occurrence</strong></td>
                <td>8</td>
                <td><span className="tc tc-log">index 4</span></td>
                <td>On hit, <code className="ds-code">ans = mid; start = mid + 1;</code></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Floor</strong></td>
                <td>17</td>
                <td><span className="tc tc-1">16</span></td>
                <td>Largest element <code className="ds-code">&lt;= 17</code></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Ceil</strong></td>
                <td>17</td>
                <td><span className="tc tc-1">23</span></td>
                <td>Smallest element <code className="ds-code">&gt;= 17</code></td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Lecture 044: First/Last Occurrence + Floor &amp; Ceil</span>{"\n"}
              <span className="kw">static int</span> <span className="fn">firstOrLast</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> target, <span className="kw">boolean</span> isFirst) {"{\n"}
              {"  "}<span className="kw">int</span> ans = -<span className="num">1</span>, start = <span className="num">0</span>, end = arr.length - <span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">while</span> (start &lt;= end) {"{\n"}
              {"    "}<span className="kw">int</span> mid = start + (end - start) / <span className="num">2</span>;{"\n"}
              {"    "}<span className="kw">if</span> (arr[mid] == target) {"{\n"}
              {"      "}ans = mid;{"\n"}
              {"      "}<span className="kw">if</span> (isFirst) end = mid - <span className="num">1</span>;{"\n"}
              {"      "}<span className="kw">else</span> start = mid + <span className="num">1</span>;{"\n"}
              {"    }"} <span className="kw">else if</span> (arr[mid] &lt; target) {"{\n"}
              {"      "}start = mid + <span className="num">1</span>;{"\n"}
              {"    }"} <span className="kw">else</span> {"{\n"}
              {"      "}end = mid - <span className="num">1</span>;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> ans;{"\n"}
              {"}\n\n"}
              <span className="kw">static int</span> <span className="fn">binarySearchFloor</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> target) {"{\n"}
              {"  "}<span className="kw">int</span> ans = -<span className="num">1</span>, start = <span className="num">0</span>, end = arr.length - <span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">while</span> (start &lt;= end) {"{\n"}
              {"    "}<span className="kw">int</span> mid = start + (end - start) / <span className="num">2</span>;{"\n"}
              {"    "}<span className="kw">if</span> (arr[mid] == target) <span className="kw">return</span> arr[mid];{"\n"}
              {"    "}<span className="kw">else if</span> (arr[mid] &lt; target) {"{ "}ans = arr[mid]; start = mid + <span className="num">1</span>;{" }\n"}
              {"    "}<span className="kw">else</span> end = mid - <span className="num">1</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> ans;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "bs3",
      labelText: "Section 03",
      labelColor: tokens.accent2,
      title: "Search in Rotated Sorted Array — The Sorted-Half Check",
      navLabel: "Rotated Sorted Array",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Rotated Sorted Array</strong> (e.g.,{" "}
            <code className="ds-code">[4, 5, 6, 7, 0, 1, 2]</code>) is not globally
            sorted, so plain Binary Search fails. However, it obeys one unbreakable
            invariant:
          </p>

          <div className="callout proof">
            <div className="callout-label">Core Invariant — At Least One Half Is Always Sorted</div>
            Whenever you split <code className="ds-code">[start .. end]</code> at{" "}
            <code className="ds-code">mid</code>, <strong className="ds-strong">either</strong>{" "}
            the left half <code className="ds-code">[start .. mid]</code> is sorted (
            <code className="ds-code">arr[start] &lt;= arr[mid]</code>) <strong className="ds-strong">or</strong>{" "}
            the right half <code className="ds-code">[mid .. end]</code> is sorted.
            Check if <code className="ds-code">target</code> lies inside the{" "}
            <strong className="ds-strong">sorted</strong> half&apos;s range; if not,
            discard that sorted half!
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 520 155">
              {/* Left sorted segment */}
              <rect x="18" y="18" width="265" height="62" rx="8" fill="rgba(59,130,246,0.08)" stroke={tokens.accent2} strokeDasharray="4 3" />
              <text x="150" y="12" textAnchor="middle" fill={tokens.accent2} fontSize="10" fontFamily="JetBrains Mono">
                Left Half Sorted (arr[start] &lt;= arr[mid])
              </text>

              {/* Right segment */}
              <rect x="292" y="18" width="210" height="62" rx="8" fill="rgba(16,185,129,0.08)" stroke={tokens.accent3} strokeDasharray="4 3" />
              <text x="397" y="12" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono">
                Right Half (has pivot drop)
              </text>

              {[
                { i: 0, v: 4, role: "start", c: tokens.accent2 },
                { i: 1, v: 5, role: "", c: null },
                { i: 2, v: 6, role: "", c: null },
                { i: 3, v: 7, role: "mid", c: tokens.accent },
                { i: 4, v: 0, role: "target", c: tokens.accent3 },
                { i: 5, v: 1, role: "", c: null },
                { i: 6, v: 2, role: "end", c: tokens.accent4 },
              ].map((cell, k) => {
                const x = 26 + k * 68;
                return (
                  <g key={k}>
                    <rect
                      x={x}
                      y="30"
                      width="54"
                      height="34"
                      rx="6"
                      fill="#1a1f2e"
                      stroke={cell.c || "#252b3d"}
                      strokeWidth={cell.c ? "1.8" : "1.2"}
                    />
                    <text x={x + 27} y="51" textAnchor="middle" fill={cell.c || tokens.text} fontSize="12" fontFamily="JetBrains Mono">
                      {cell.v}
                    </text>
                    {cell.role && (
                      <text x={x + 27} y="96" textAnchor="middle" fill={cell.c} fontSize="10" fontFamily="JetBrains Mono">
                        {cell.role}
                      </text>
                    )}
                  </g>
                );
              })}

              <text x="260" y="124" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono">
                arr[start]=4 &lt;= arr[mid]=7 (left sorted). Is 0 in [4, 7)? NO → start = mid + 1 = 4
              </text>
              <text x="260" y="142" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono">
                LC 33: O(log N) · LC 81 (duplicates): trim start++, end-- when arr[start]==arr[mid]==arr[end]
              </text>
            </svg>
            <figcaption>
              Sorted-half check on <code className="ds-code">[4, 5, 6, 7, 0, 1, 2]</code> searching for{" "}
              <code className="ds-code">target = 0</code>.
            </figcaption>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge Case — Duplicates in LC 81 (Search in Rotated Sorted Array II)</div>
            When duplicates exist (e.g., <code className="ds-code">[1, 0, 1, 1, 1]</code>),{" "}
            <code className="ds-code">arr[start] == arr[mid] &amp;&amp; arr[mid] == arr[end]</code>{" "}
            can hold, making it impossible to know which half is sorted! Since{" "}
            <code className="ds-code">arr[mid] != target</code> was already checked,{" "}
            <code className="ds-code">arr[start]</code> and <code className="ds-code">arr[end]</code>{" "}
            cannot be the target either — safely shrink{" "}
            <code className="ds-code">start++; end--;</code> (worst case <code className="ds-code">O(n)</code>).
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Lecture 047: LeetCode 33 — Search in Rotated Sorted Array (O(log n))</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">search</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> target) {"{\n"}
              {"  "}<span className="kw">int</span> start = <span className="num">0</span>, end = arr.length - <span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">while</span> (start &lt;= end) {"{\n"}
              {"    "}<span className="kw">int</span> mid = start + (end - start) / <span className="num">2</span>;{"\n"}
              {"    "}<span className="kw">if</span> (target == arr[mid]) <span className="kw">return</span> mid;{"\n"}
              {"    "}<span className="cm">// For LC 81 (duplicates): if (arr[start]==arr[mid] &amp;&amp; arr[mid]==arr[end]) {"{ start++; end--; continue; }"}</span>{"\n"}
              {"    "}<span className="kw">if</span> (arr[start] &lt;= arr[mid]) {"{\n"} <span className="cm">// left half is sorted</span>{"\n"}
              {"      "}<span className="kw">if</span> (target &gt;= arr[start] &amp;&amp; target &lt; arr[mid]) end = mid - <span className="num">1</span>;{"\n"}
              {"      "}<span className="kw">else</span> start = mid + <span className="num">1</span>;{"\n"}
              {"    }"} <span className="kw">else</span> {"{\n"} <span className="cm">// right half is sorted</span>{"\n"}
              {"      "}<span className="kw">if</span> (target &gt; arr[mid] &amp;&amp; target &lt;= arr[end]) start = mid + <span className="num">1</span>;{"\n"}
              {"      "}<span className="kw">else</span> end = mid - <span className="num">1</span>;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> -<span className="num">1</span>;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "bs4",
      labelText: "Section 04",
      labelColor: tokens.accent2,
      title: "Bitonic / Mountain Array Peak (LC 852 & LC 1095)",
      navLabel: "Bitonic Peak",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Bitonic (Mountain) Array</strong> strictly
            increases up to a single <strong className="ds-strong">peak</strong> element
            and then strictly decreases (e.g., <code className="ds-code">[1, 3, 7, 12, 9, 5, 2]</code>).
            Instead of scanning linearly in <code className="ds-code">O(n)</code>, compare{" "}
            <code className="ds-code">arr[mid]</code> with its neighbors to detect which
            slope you are standing on:
          </p>

          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">At the Peak:</strong>{" "}
              <code className="ds-code">mid != 0 &amp;&amp; mid != n - 1 &amp;&amp; arr[mid] &gt; arr[mid - 1] &amp;&amp; arr[mid] &gt; arr[mid + 1]</code>{" "}
              &rarr; return <code className="ds-code">mid</code>.
            </li>
            <li>
              <strong className="ds-strong">Increasing Slope:</strong>{" "}
              <code className="ds-code">arr[mid] &lt; arr[mid + 1]</code> &rarr; peak
              must be to the right, so <code className="ds-code">start = mid + 1</code>.
            </li>
            <li>
              <strong className="ds-strong">Decreasing Slope:</strong>{" "}
              <code className="ds-code">arr[mid] &gt; arr[mid + 1]</code> &rarr; peak
              must be to the left, so <code className="ds-code">end = mid - 1</code>.
            </li>
          </ul>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 520 155">
              {/* Mountain polyline */}
              <polyline
                points="45,120 115,90 185,58 255,22 330,52 405,88 475,122"
                fill="none"
                stroke={tokens.accent2}
                strokeWidth="2.2"
              />
              {[
                { x: 45, y: 120, v: 1 },
                { x: 115, y: 90, v: 3 },
                { x: 185, y: 58, v: 7, lbl: "inc (mid<mid+1)" },
                { x: 255, y: 22, v: 12, peak: true },
                { x: 330, y: 52, v: 9, lbl: "dec (mid>mid+1)" },
                { x: 405, y: 88, v: 5 },
                { x: 475, y: 122, v: 2 },
              ].map((pt, idx) => (
                <g key={idx}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={pt.peak ? 6 : 4.5}
                    fill={pt.peak ? tokens.accent3 : "#1a1f2e"}
                    stroke={pt.peak ? tokens.accent3 : tokens.accent2}
                    strokeWidth="2"
                  />
                  <text
                    x={pt.x}
                    y={pt.y - 10}
                    textAnchor="middle"
                    fill={pt.peak ? tokens.accent3 : tokens.text}
                    fontSize="11"
                    fontFamily="JetBrains Mono"
                  >
                    {pt.v}
                  </text>
                  {pt.lbl && (
                    <text x={pt.x} y={pt.y + 22} textAnchor="middle" fill={tokens.accent} fontSize="9" fontFamily="JetBrains Mono">
                      {pt.lbl}
                    </text>
                  )}
                </g>
              ))}
              <text x="255" y="146" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">
                Peak at index 3 (val=12): arr[3] &gt; arr[2] and arr[3] &gt; arr[4]
              </text>
            </svg>
            <figcaption>
              Mountain slope check: <code className="ds-code">arr[mid] &lt; arr[mid+1]</code> pushes{" "}
              <code className="ds-code">start</code> right; <code className="ds-code">arr[mid] &gt; arr[mid+1]</code>{" "}
              pushes <code className="ds-code">end</code> left.
            </figcaption>
          </div>

          <div className="callout info">
            <div className="callout-label">Follow-Up — Find in Mountain Array (LeetCode 1095)</div>
            To search for a <code className="ds-code">target</code> in a Bitonic Array:
            (1) Find <code className="ds-code">peak</code> index in{" "}
            <code className="ds-code">O(log n)</code>, (2) run{" "}
            <strong className="ds-strong">ascending</strong> Binary Search on{" "}
            <code className="ds-code">[0 .. peak - 1]</code> (since LC 1095 asks for
            the minimum index), and (3) if not found, run{" "}
            <strong className="ds-strong">descending</strong> Binary Search on{" "}
            <code className="ds-code">[peak + 1 .. n - 1]</code>.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Lecture 046: LeetCode 852 — Peak Index in a Mountain Array (O(log n))</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">peakIndexInMountainArray</span>(<span className="kw">int</span>[] arr) {"{\n"}
              {"  "}<span className="kw">int</span> n = arr.length, start = <span className="num">0</span>, end = n - <span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">while</span> (start &lt;= end) {"{\n"}
              {"    "}<span className="kw">int</span> mid = start + (end - start) / <span className="num">2</span>;{"\n"}
              {"    "}<span className="kw">if</span> (mid != <span className="num">0</span> &amp;&amp; mid != n - <span className="num">1</span> &amp;&amp; arr[mid] &gt; arr[mid - <span className="num">1</span>] &amp;&amp; arr[mid] &gt; arr[mid + <span className="num">1</span>]) {"{\n"}
              {"      "}<span className="kw">return</span> mid;{"\n"}
              {"    }"} <span className="kw">else if</span> (mid != n - <span className="num">1</span> &amp;&amp; arr[mid] &lt; arr[mid + <span className="num">1</span>]) {"{\n"}
              {"      "}start = mid + <span className="num">1</span>; <span className="cm">// increasing slope</span>{"\n"}
              {"    }"} <span className="kw">else</span> {"{\n"}
              {"      "}end = mid - <span className="num">1</span>;   <span className="cm">// decreasing slope</span>{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> -<span className="num">1</span>;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
