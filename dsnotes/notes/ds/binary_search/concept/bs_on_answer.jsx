import React from "react";
import { tokens } from "../../../../tokens";

export const bsAnswerTab = {
  id: "bsAnswer",
  label: "BS on Answer & Median",
  colorVar: tokens.accent3,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "bsa1",
      labelText: "Section 01",
      labelColor: tokens.accent3,
      title: "Binary Search on Answer — The Monotonic Predicate Pattern",
      navLabel: "BS on Answer Pattern",
      render: () => (
        <>
          <p className="ds-p">
            Binary Search does <strong className="ds-strong">not</strong> require a
            sorted input array! Whenever you need to find the{" "}
            <strong className="ds-strong">minimum or maximum feasible value</strong>{" "}
            in a continuous integer range <code className="ds-code">[start, end]</code>{" "}
            and a greedy check <code className="ds-code">isAllocationPossible(mid)</code>{" "}
            is <strong className="ds-strong">monotonic</strong>, you can binary search
            the answer space directly in <code className="ds-code">O(N log Range)</code>.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">MINIMIZE THE MAXIMUM (FFF...TTT)</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                Examples: <strong className="ds-strong">Allocate Minimum Pages</strong>,
                Koko Eating Bananas, Capacity to Ship Packages.
              </p>
              <div className="formula" style={{ margin: 0, fontSize: 12 }}>
                if (possible(mid)) {"{"} ans = mid; end = mid - 1; {"}"} else start = mid + 1;
              </div>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>MAXIMIZE THE MINIMUM (TTT...FFF)</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                Examples: <strong className="ds-strong">Aggressive Cows</strong>,
                Magnetic Force Between Two Balls.
              </p>
              <div className="formula" style={{ margin: 0, fontSize: 12 }}>
                if (possible(mid)) {"{"} ans = mid; start = mid + 1; {"}"} else end = mid - 1;
              </div>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 520 140">
              <text x="16" y="22" fill={tokens.accent2} fontSize="10" fontFamily="JetBrains Mono">
                Minimize Max (Pages):
              </text>
              {["F", "F", "F", "T*", "T", "T", "T"].map((val, k) => {
                const x = 165 + k * 48;
                const isT = val.startsWith("T");
                const isOpt = val === "T*";
                return (
                  <g key={k}>
                    <rect
                      x={x}
                      y="8"
                      width="40"
                      height="24"
                      rx="5"
                      fill="#1a1f2e"
                      stroke={isOpt ? tokens.accent3 : isT ? tokens.accent2 : tokens.danger}
                      strokeWidth={isOpt ? "2" : "1.2"}
                    />
                    <text x={x + 20} y="24" textAnchor="middle" fill={isT ? tokens.accent3 : tokens.danger} fontSize="11" fontFamily="JetBrains Mono">
                      {val}
                    </text>
                  </g>
                );
              })}

              <text x="16" y="72" fill={tokens.accent} fontSize="10" fontFamily="JetBrains Mono">
                Maximize Min (Cows):
              </text>
              {["T", "T", "T", "T*", "F", "F", "F"].map((val, k) => {
                const x = 165 + k * 48;
                const isT = val.startsWith("T");
                const isOpt = val === "T*";
                return (
                  <g key={k}>
                    <rect
                      x={x}
                      y="58"
                      width="40"
                      height="24"
                      rx="5"
                      fill="#1a1f2e"
                      stroke={isOpt ? tokens.accent3 : isT ? tokens.accent : tokens.danger}
                      strokeWidth={isOpt ? "2" : "1.2"}
                    />
                    <text x={x + 20} y="74" textAnchor="middle" fill={isT ? tokens.accent3 : tokens.danger} fontSize="11" fontFamily="JetBrains Mono">
                      {val}
                    </text>
                  </g>
                );
              })}

              <text x="260" y="114" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono">
                T* = optimal boundary · Always save ans = mid on True, then push toward the F boundary!
              </text>
            </svg>
            <figcaption>
              Monotonic predicate transition: binary search finds the exact{" "}
              <code className="ds-code">F &rarr; T</code> or <code className="ds-code">T &rarr; F</code>{" "}
              boundary in <code className="ds-code">O(log(end - start))</code> checks.
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">
              ShashCode 3-Step Checklist for Any BS on Answer Problem
            </div>
            <ol className="ds-steps" style={{ marginBottom: 0 }}>
              <li>
                <div>
                  <strong className="ds-strong">Define Search Space [start, end]:</strong>{" "}
                  Find the tightest possible minimum and maximum valid answer.
                </div>
              </li>
              <li>
                <div>
                  <strong className="ds-strong">Write Greedy Predicate isAllocationPossible(mid):</strong>{" "}
                  Assume <code className="ds-code">mid</code> is the limit and greedily check
                  if <code className="ds-code">k</code> cows/students/days suffice in{" "}
                  <code className="ds-code">O(n)</code>.
                </div>
              </li>
              <li>
                <div>
                  <strong className="ds-strong">Shrink Window:</strong> On{" "}
                  <code className="ds-code">true</code>, record <code className="ds-code">ans = mid</code>{" "}
                  and move left (for min) or right (for max).
                </div>
              </li>
            </ol>
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "bsa2",
      labelText: "Section 02",
      labelColor: tokens.accent3,
      title: "Aggressive Cows — Maximize the Minimum Distance",
      navLabel: "Aggressive Cows",
      render: () => (
        <>
          <p className="ds-p">
            Given <code className="ds-code">n</code> stall positions{" "}
            <code className="ds-code">stalls[]</code> and <code className="ds-code">k</code>{" "}
            aggressive cows, place all <code className="ds-code">k</code> cows in stalls
            such that the <strong className="ds-strong">minimum distance between any two cows is maximized</strong>.
          </p>

          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Sort First:</strong>{" "}
              <code className="ds-code">Arrays.sort(stalls)</code> — stalls may be
              unsorted, and greedy placement only works on sorted positions.
            </li>
            <li>
              <strong className="ds-strong">Search Space:</strong>{" "}
              <code className="ds-code">start = min(stalls[i+1] - stalls[i])</code>{" "}
              (or <code className="ds-code">1</code>),{" "}
              <code className="ds-code">end = stalls[n-1] - stalls[0]</code>.
            </li>
            <li>
              <strong className="ds-strong">Greedy Check:</strong> Place cow 1 at{" "}
              <code className="ds-code">lp = stalls[0]</code> (<code className="ds-code">count = 1</code>).
              For each next stall, if <code className="ds-code">stalls[i] - lp &gt;= minDist</code>,
              place a cow there and update <code className="ds-code">lp = stalls[i]</code>.
            </li>
          </ul>

          <div className="callout info">
            <div className="callout-label">Dry Run — stalls = [1, 2, 4, 8, 9], k = 3</div>
            Sorted stalls give <code className="ds-code">start = 1</code>,{" "}
            <code className="ds-code">end = 9 - 1 = 8</code>.
            <br />
            • <code className="ds-code">mid = 4</code>: Cow 1 @ 1, Cow 2 @ 8 (8-1 &ge; 4), no 3rd cow &rarr;{" "}
            <strong className="ds-strong">false</strong> (<code className="ds-code">end = 3</code>).
            <br />
            • <code className="ds-code">mid = 2</code>: Cow 1 @ 1, Cow 2 @ 4, Cow 3 @ 8 &rarr;{" "}
            <strong className="ds-strong">true</strong> (<code className="ds-code">ans = 2, start = 3</code>).
            <br />
            • <code className="ds-code">mid = 3</code>: Cow 1 @ 1, Cow 2 @ 4 (4-1 &ge; 3), Cow 3 @ 8 (8-4 &ge; 3) &rarr;{" "}
            <strong className="ds-strong">true</strong> (<code className="ds-code">ans = 3</code>).
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Lecture 048: Aggressive Cows — O(N log N + N log(max - min))</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">aggressiveCows</span>(<span className="kw">int</span>[] stalls, <span className="kw">int</span> k) {"{\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">sort</span>(stalls);{"\n"}
              {"  "}<span className="kw">int</span> n = stalls.length, start = <span className="type">Integer</span>.MAX_VALUE;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n - <span className="num">1</span>; i++) {"{\n"}
              {"    "}start = <span className="type">Math</span>.<span className="fn">min</span>(start, stalls[i + <span className="num">1</span>] - stalls[i]);{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">int</span> end = stalls[n - <span className="num">1</span>] - stalls[<span className="num">0</span>], ans = -<span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">while</span> (start &lt;= end) {"{\n"}
              {"    "}<span className="kw">int</span> mid = start + (end - start) / <span className="num">2</span>;{"\n"}
              {"    "}<span className="kw">if</span> (<span className="fn">isAllocationPossible</span>(stalls, mid, k)) {"{\n"}
              {"      "}ans = mid;{"\n"}
              {"      "}start = mid + <span className="num">1</span>; <span className="cm">// try larger min distance</span>{"\n"}
              {"    }"} <span className="kw">else</span> {"{\n"}
              {"      "}end = mid - <span className="num">1</span>;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> ans;{"\n"}
              {"}\n\n"}
              <span className="kw">private boolean</span> <span className="fn">isAllocationPossible</span>(<span className="kw">int</span>[] stalls, <span className="kw">int</span> minDist, <span className="kw">int</span> cows) {"{\n"}
              {"  "}<span className="kw">int</span> count = <span className="num">1</span>, lp = stalls[<span className="num">0</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">1</span>; i &lt; stalls.length; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (stalls[i] - lp &gt;= minDist) {"{\n"}
              {"      "}count++;{"\n"}
              {"      "}lp = stalls[i];{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">if</span> (count &gt;= cows) <span className="kw">return true</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return false</span>;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "bsa3",
      labelText: "Section 03",
      labelColor: tokens.accent3,
      title: "Allocate Minimum Pages — isAllocationPossible() Dry-Run",
      navLabel: "Allocate Min Pages",
      render: () => (
        <>
          <p className="ds-p">
            Given <code className="ds-code">arr[]</code> where <code className="ds-code">arr[i]</code>{" "}
            is the pages in book <code className="ds-code">i</code>, and{" "}
            <code className="ds-code">k</code> students: assign{" "}
            <strong className="ds-strong">contiguous</strong> books to every student
            such that every student gets at least one book and the{" "}
            <strong className="ds-strong">maximum pages assigned to any student is minimized</strong>.
          </p>

          <div className="callout warn">
            <div className="callout-label">Edge Case &amp; Search Space Bounds</div>
            • <strong className="ds-strong">Impossible Case:</strong> If{" "}
            <code className="ds-code">k &gt; arr.length</code>, we don&apos;t have enough
            books to give 1 to each student &rarr; immediately return{" "}
            <code className="ds-code">-1</code>.
            <br />
            • <strong className="ds-strong">Search Space:</strong>{" "}
            <code className="ds-code">start = max(arr)</code> (one student must read the
            largest book) and <code className="ds-code">end = sum(arr)</code> (one student
            reads all books).
          </div>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Iteration (arr = [12, 34, 67, 90], k = 2)</th>
                <th>[start, end]</th>
                <th>mid (maxPages)</th>
                <th>Greedy Student Split</th>
                <th>Possible?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Step 1</strong></td>
                <td>[90, 203]</td>
                <td>146</td>
                <td>S1: [12, 34, 67] = 113, S2: [90]</td>
                <td><span className="tc tc-1">true</span> (ans=146, end=145)</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Step 2</strong></td>
                <td>[90, 145]</td>
                <td>117</td>
                <td>S1: [12, 34, 67] = 113, S2: [90]</td>
                <td><span className="tc tc-1">true</span> (ans=117, end=116)</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Step 3</strong></td>
                <td>[90, 116]</td>
                <td>103</td>
                <td>S1: [12, 34]=46, S2: [67], S3: [90]</td>
                <td><span className="tc tc-bad">false</span> (3 &gt; 2, start=104)</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Step 4..7</strong></td>
                <td>[104, 116]</td>
                <td>... &rarr; 113</td>
                <td>S1: [12, 34, 67] = 113, S2: [90]</td>
                <td><span className="tc tc-1">true</span> (converges to 113)</td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Lecture 048: Allocate Minimum Pages — O(N log(sum - max))</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">findPages</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> k) {"{\n"}
              {"  "}<span className="kw">if</span> (k &gt; arr.length) <span className="kw">return</span> -<span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">int</span> start = <span className="num">0</span>, end = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> a : arr) {"{\n"}
              {"    "}start = <span className="type">Math</span>.<span className="fn">max</span>(start, a);{"\n"}
              {"    "}end += a;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">int</span> ans = -<span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">while</span> (start &lt;= end) {"{\n"}
              {"    "}<span className="kw">int</span> mid = start + (end - start) / <span className="num">2</span>;{"\n"}
              {"    "}<span className="kw">if</span> (<span className="fn">isAllocationPossible</span>(arr, mid, k)) {"{\n"}
              {"      "}ans = mid;{"\n"}
              {"      "}end = mid - <span className="num">1</span>; <span className="cm">// minimize max pages</span>{"\n"}
              {"    }"} <span className="kw">else</span> {"{\n"}
              {"      "}start = mid + <span className="num">1</span>;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> ans;{"\n"}
              {"}\n\n"}
              <span className="kw">private boolean</span> <span className="fn">isAllocationPossible</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> maxPages, <span className="kw">int</span> students) {"{\n"}
              {"  "}<span className="kw">int</span> studentCount = <span className="num">1</span>, pages = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> a : arr) {"{\n"}
              {"    "}pages += a;{"\n"}
              {"    "}<span className="kw">if</span> (pages &gt; maxPages) {"{\n"}
              {"      "}pages = a;{"\n"}
              {"      "}studentCount++;{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">if</span> (studentCount &gt; students) <span className="kw">return false</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return true</span>;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "bsa4",
      labelText: "Section 04",
      labelColor: tokens.accent3,
      title: "Median of Two Sorted Arrays (LC 4 — Partition Intuition)",
      navLabel: "Median of 2 Arrays",
      render: () => (
        <>
          <p className="ds-p">
            Merging two sorted arrays takes <code className="ds-code">O(n₁ + n₂)</code>{" "}
            time. To hit <code className="ds-code">O(log(min(n₁, n₂)))</code>, we
            binary search on <strong className="ds-strong">how many elements{" "}
            <code className="ds-code">cut1</code> to pick from the smaller array{" "}
            <code className="ds-code">nums1</code></strong> into the left half of the
            merged array.
          </p>

          <div className="callout proof">
            <div className="callout-label">ShashCode Partition Rule — Cross-Check l1 &le; r2 &amp;&amp; l2 &le; r1</div>
            Total left-half size is <code className="ds-code">N / 2</code> where{" "}
            <code className="ds-code">N = n₁ + n₂</code>. Once we pick{" "}
            <code className="ds-code">cut1</code> elements from <code className="ds-code">nums1</code>,
            the remaining <code className="ds-code">cut2 = N / 2 - cut1</code> elements
            must come from <code className="ds-code">nums2</code>. Since each array is
            already sorted (<code className="ds-code">l1 &le; r1</code> and{" "}
            <code className="ds-code">l2 &le; r2</code>), the partition is valid iff:
            <div className="formula" style={{ marginTop: 8, marginBottom: 0, fontSize: 12 }}>
              l1 &lt;= r2   AND   l2 &lt;= r1
            </div>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 520 150">
              {/* Left half box */}
              <rect x="20" y="16" width="215" height="92" rx="8" fill="rgba(59,130,246,0.08)" stroke={tokens.accent2} strokeDasharray="4 3" />
              <text x="127" y="11" textAnchor="middle" fill={tokens.accent2} fontSize="10" fontFamily="JetBrains Mono">
                LEFT HALF (size = N/2)
              </text>

              {/* Right half box */}
              <rect x="265" y="16" width="235" height="92" rx="8" fill="rgba(16,185,129,0.08)" stroke={tokens.accent3} strokeDasharray="4 3" />
              <text x="382" y="11" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono">
                RIGHT HALF (size = N - N/2)
              </text>

              {/* Cut line */}
              <line x1="250" y1="14" x2="250" y2="112" stroke={tokens.accent} strokeWidth="2.2" strokeDasharray="5 3" />

              {/* nums1 row */}
              <text x="30" y="45" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">nums1:</text>
              <rect x="175" y="27" width="48" height="26" rx="5" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.5" />
              <text x="199" y="44" textAnchor="middle" fill={tokens.text} fontSize="11" fontFamily="JetBrains Mono">l1</text>

              <rect x="278" y="27" width="48" height="26" rx="5" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="302" y="44" textAnchor="middle" fill={tokens.text} fontSize="11" fontFamily="JetBrains Mono">r1</text>

              {/* nums2 row */}
              <text x="30" y="88" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">nums2:</text>
              <rect x="175" y="70" width="48" height="26" rx="5" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.5" />
              <text x="199" y="87" textAnchor="middle" fill={tokens.text} fontSize="11" fontFamily="JetBrains Mono">l2</text>

              <rect x="278" y="70" width="48" height="26" rx="5" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="302" y="87" textAnchor="middle" fill={tokens.text} fontSize="11" fontFamily="JetBrains Mono">r2</text>

              {/* Cross arrows */}
              <line x1="223" y1="42" x2="278" y2="80" stroke={tokens.accent} strokeWidth="1.4" />
              <line x1="223" y1="80" x2="278" y2="42" stroke={tokens.accent} strokeWidth="1.4" />

              <text x="260" y="134" textAnchor="middle" fill={tokens.accent} fontSize="10" fontFamily="JetBrains Mono">
                l1 &gt; r2 → end = cut1 - 1 · l2 &gt; r1 → start = cut1 + 1 · Odd N: min(r1, r2) · Even N: (max(l1,l2)+min(r1,r2))/2
              </text>
            </svg>
            <figcaption>
              Always run BS on the smaller array (<code className="ds-code">n₁ &le; n₂</code>)
              and use <code className="ds-code">MIN_VALUE</code> / <code className="ds-code">MAX_VALUE</code>{" "}
              sentinels when a cut hits <code className="ds-code">0</code> or{" "}
              <code className="ds-code">n</code>.
            </figcaption>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Lecture 049: LeetCode 4 — Median of Two Sorted Arrays (O(log(min(n1, n2))))</span>{"\n"}
              <span className="kw">public double</span> <span className="fn">findMedianSortedArrays</span>(<span className="kw">int</span>[] nums1, <span className="kw">int</span>[] nums2) {"{\n"}
              {"  "}<span className="kw">if</span> (nums1.length &gt; nums2.length) <span className="kw">return</span> <span className="fn">findMedianSortedArrays</span>(nums2, nums1);{"\n"}
              {"  "}<span className="kw">int</span> n1 = nums1.length, n2 = nums2.length, N = n1 + n2;{"\n"}
              {"  "}<span className="kw">int</span> start = <span className="num">0</span>, end = n1;{"\n"}
              {"  "}<span className="kw">while</span> (start &lt;= end) {"{\n"}
              {"    "}<span className="kw">int</span> cut1 = start + (end - start) / <span className="num">2</span>;{"\n"}
              {"    "}<span className="kw">int</span> cut2 = N / <span className="num">2</span> - cut1;{"\n"}
              {"    "}<span className="kw">int</span> l1 = (cut1 == <span className="num">0</span>) ? <span className="type">Integer</span>.MIN_VALUE : nums1[cut1 - <span className="num">1</span>];{"\n"}
              {"    "}<span className="kw">int</span> l2 = (cut2 == <span className="num">0</span>) ? <span className="type">Integer</span>.MIN_VALUE : nums2[cut2 - <span className="num">1</span>];{"\n"}
              {"    "}<span className="kw">int</span> r1 = (cut1 == n1) ? <span className="type">Integer</span>.MAX_VALUE : nums1[cut1];{"\n"}
              {"    "}<span className="kw">int</span> r2 = (cut2 == n2) ? <span className="type">Integer</span>.MAX_VALUE : nums2[cut2];{"\n"}
              {"    "}<span className="kw">if</span> (l1 &lt;= r2 &amp;&amp; l2 &lt;= r1) {"{\n"}
              {"      "}<span className="kw">if</span> (N % <span className="num">2</span> != <span className="num">0</span>) <span className="kw">return</span> (<span className="kw">double</span>) <span className="type">Math</span>.<span className="fn">min</span>(r1, r2);{"\n"}
              {"      "}<span className="kw">return</span> (<span className="type">Math</span>.<span className="fn">max</span>(l1, l2) + <span className="type">Math</span>.<span className="fn">min</span>(r1, r2)) / <span className="num">2.0</span>;{"\n"}
              {"    }"} <span className="kw">else if</span> (l1 &gt; r2) {"{\n"}
              {"      "}end = cut1 - <span className="num">1</span>;{"\n"}
              {"    }"} <span className="kw">else</span> {"{\n"}
              {"      "}start = cut1 + <span className="num">1</span>;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> <span className="num">0.0</span>;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
