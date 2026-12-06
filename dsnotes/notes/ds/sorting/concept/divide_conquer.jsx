import React from "react";
import { tokens } from "../../../../tokens";

export const sortingDacTab = {
  id: "sortingDac",
  label: "Comparison & Divide-Conquer",
  colorVar: tokens.accent,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "sort-compare",
      labelText: "Section 01",
      labelColor: tokens.accent,
      title: "Sorting Landscape: Stability, In-Place & Complexity",
      navLabel: "Comparison Table",
      render: () => (
        <>
          <p className="ds-p">
            Before diving into individual algorithms, understand the{" "}
            <strong className="ds-strong">two axes</strong> interviewers use to
            compare sorting algorithms beyond Big-O time:
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-title" style={{ color: tokens.accent3 }}>
                Stability
              </div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                A sort is <strong className="ds-strong">stable</strong> if
                elements with <strong className="ds-strong">equal keys</strong>{" "}
                keep their original relative order. Crucial when sorting
                objects by multiple fields (e.g. sort by name, then by grade).
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title" style={{ color: tokens.accent2 }}>
                In-Place
              </div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                An <strong className="ds-strong">in-place</strong> sort uses{" "}
                <code className="ds-code">O(1)</code> extra heap memory (or{" "}
                <code className="ds-code">O(log n)</code> recursion stack),
                modifying the input array directly without allocating a full{" "}
                <code className="ds-code">O(n)</code> copy.
              </p>
            </div>
          </div>

          <div className="callout info">
            <div className="callout-label">Core Intuition — Why Stability Matters</div>
            Suppose you have student records sorted alphabetically by{" "}
            <code className="ds-code">name</code>, and now you sort them by{" "}
            <code className="ds-code">score</code>. A{" "}
            <strong className="ds-strong">stable</strong> sort guarantees that
            two students with the exact same score stay in alphabetical order!
            That is also why <strong className="ds-strong">Radix Sort</strong>{" "}
            requires a stable subroutine.
          </div>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Best</th>
                <th>Average</th>
                <th>Worst</th>
                <th>Space</th>
                <th>Stable?</th>
                <th>In-Place?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Bubble Sort</strong></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Yes</td>
                <td>Yes</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Selection Sort</strong></td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>No</td>
                <td>Yes</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Insertion Sort</strong></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Yes</td>
                <td>Yes</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Merge Sort</strong></td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>Yes</td>
                <td>No</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Quick Sort</strong></td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-log">O(log n)</span></td>
                <td>No</td>
                <td>Yes</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Heap Sort</strong></td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>No</td>
                <td>Yes</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Counting Sort</strong></td>
                <td><span className="tc tc-n">O(n + k)</span></td>
                <td><span className="tc tc-n">O(n + k)</span></td>
                <td><span className="tc tc-n">O(n + k)</span></td>
                <td><span className="tc tc-n">O(n + k)</span></td>
                <td>Yes</td>
                <td>No</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Radix Sort</strong></td>
                <td><span className="tc tc-n">O(d(n + b))</span></td>
                <td><span className="tc tc-n">O(d(n + b))</span></td>
                <td><span className="tc tc-n">O(d(n + b))</span></td>
                <td><span className="tc tc-n">O(n + b)</span></td>
                <td>Yes</td>
                <td>No</td>
              </tr>
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">Interview Tip — Choosing the Right Sort</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Nearly sorted / tiny array (n ≤ 32):</strong>{" "}
                Insertion Sort runs in <code className="ds-code">O(n)</code> with zero overhead
                (TimSort &amp; Dual-Pivot QuickSort switch to Insertion Sort at small sizes).
              </li>
              <li>
                <strong className="ds-strong">Need guaranteed O(n log n) + Stability / Linked Lists:</strong>{" "}
                Merge Sort (on Linked Lists, Merge Sort is even <code className="ds-code">O(1)</code> extra space!).
              </li>
              <li>
                <strong className="ds-strong">Fastest general-purpose in-memory array sort:</strong>{" "}
                Randomized Quick Sort (great cache locality, <code className="ds-code">O(log n)</code> stack).
              </li>
              <li>
                <strong className="ds-strong">Strict O(1) space + guaranteed O(n log n):</strong>{" "}
                Heap Sort.
              </li>
            </ul>
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "merge-sort",
      labelText: "Section 02",
      labelColor: tokens.accent2,
      title: "Merge Sort: Divide & Conquer + Count Inversions",
      navLabel: "Merge Sort & Inversions",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Merge Sort</strong> is the textbook{" "}
            <strong className="ds-strong">Divide &amp; Conquer</strong>{" "}
            algorithm: split the array into two halves recursively until every
            subarray has size <code className="ds-code">1</code> (trivially
            sorted!), then <strong className="ds-strong">merge</strong> two
            sorted halves in linear time using two pointers.
          </p>

          <div className="callout info">
            <div className="callout-label">Core Intuition — Merging Two Sorted Decks</div>
            Imagine holding two already-sorted stacks of cards face-up. To
            combine them into one sorted stack, you only ever compare the{" "}
            <strong className="ds-strong">two top cards</strong>, pick the
            smaller one, and place it down. Each card is touched once → merging
            takes <code className="ds-code">O(n)</code>, and there are{" "}
            <code className="ds-code">log₂ n</code> levels of splitting →{" "}
            <code className="ds-code">O(n log n)</code> always!
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 540 245">
              {/* Level 0: [38, 27, 43, 3] */}
              <rect x="195" y="10" width="150" height="28" rx="6" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.5" />
              <text x="270" y="28" textAnchor="middle" fill={tokens.text} fontSize="11" fontFamily="JetBrains Mono">
                [38, 27, 43, 3]
              </text>

              {/* Split arrows L0 -> L1 */}
              <line x1="235" y1="38" x2="150" y2="62" stroke="#475569" strokeWidth="1.3" />
              <line x1="305" y1="38" x2="390" y2="62" stroke="#475569" strokeWidth="1.3" />
              <text x="270" y="54" textAnchor="middle" fill={tokens.muted} fontSize="9" fontFamily="JetBrains Mono">
                divide
              </text>

              {/* Level 1 */}
              <rect x="95" y="64" width="110" height="26" rx="6" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.2" />
              <text x="150" y="81" textAnchor="middle" fill={tokens.text} fontSize="11" fontFamily="JetBrains Mono">
                [38, 27]
              </text>
              <rect x="335" y="64" width="110" height="26" rx="6" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.2" />
              <text x="390" y="81" textAnchor="middle" fill={tokens.text} fontSize="11" fontFamily="JetBrains Mono">
                [43, 3]
              </text>

              {/* Split arrows L1 -> L2 */}
              <line x1="125" y1="90" x2="80" y2="114" stroke="#475569" strokeWidth="1.2" />
              <line x1="175" y1="90" x2="220" y2="114" stroke="#475569" strokeWidth="1.2" />
              <line x1="365" y1="90" x2="320" y2="114" stroke="#475569" strokeWidth="1.2" />
              <line x1="415" y1="90" x2="460" y2="114" stroke="#475569" strokeWidth="1.2" />

              {/* Level 2: base cases */}
              {[
                { x: 55, v: "[38]" },
                { x: 195, v: "[27]" },
                { x: 295, v: "[43]" },
                { x: 435, v: "[3]" },
              ].map((b, i) => (
                <g key={i}>
                  <rect x={b.x} y="116" width="50" height="24" rx="5" fill="#111827" stroke={tokens.accent} strokeWidth="1.2" />
                  <text x={b.x + 25} y="132" textAnchor="middle" fill={tokens.accent} fontSize="10" fontFamily="JetBrains Mono">
                    {b.v}
                  </text>
                </g>
              ))}

              {/* Merge arrows L2 -> L3 */}
              <line x1="80" y1="140" x2="125" y2="164" stroke={tokens.accent3} strokeWidth="1.3" />
              <line x1="220" y1="140" x2="175" y2="164" stroke={tokens.accent3} strokeWidth="1.3" />
              <line x1="320" y1="140" x2="365" y2="164" stroke={tokens.accent3} strokeWidth="1.3" />
              <line x1="460" y1="140" x2="415" y2="164" stroke={tokens.accent3} strokeWidth="1.3" />

              {/* Level 3: merged pairs */}
              <rect x="95" y="166" width="110" height="26" rx="6" fill="#0f2922" stroke={tokens.accent3} strokeWidth="1.3" />
              <text x="150" y="183" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono">
                [27, 38]
              </text>
              <rect x="335" y="166" width="110" height="26" rx="6" fill="#0f2922" stroke={tokens.accent3} strokeWidth="1.3" />
              <text x="390" y="183" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono">
                [3, 43]
              </text>

              {/* Merge arrows L3 -> L4 */}
              <line x1="150" y1="192" x2="235" y2="212" stroke={tokens.accent3} strokeWidth="1.4" />
              <line x1="390" y1="192" x2="305" y2="212" stroke={tokens.accent3} strokeWidth="1.4" />
              <text x="270" y="205" textAnchor="middle" fill={tokens.accent3} fontSize="9" fontFamily="JetBrains Mono">
                merge O(n)
              </text>

              {/* Level 4: final sorted */}
              <rect x="195" y="212" width="150" height="28" rx="6" fill="#0f2922" stroke={tokens.accent3} strokeWidth="1.8" />
              <text x="270" y="230" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono">
                [3, 27, 38, 43]
              </text>
            </svg>
            <figcaption>
              Merge Sort recursion tree: <code className="ds-code">log₂ n</code>{" "}
              split levels, each performing <code className="ds-code">O(n)</code>{" "}
              merge work → <code className="ds-code">T(n) = 2T(n/2) + O(n) = O(n log n)</code>.
            </figcaption>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">static void</span> <span className="fn">mergeSort</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> l, <span className="kw">int</span> r) {"{\n"}
              {"  "}<span className="kw">if</span> (l &gt;= r) <span className="kw">return</span>;{"\n"}
              {"  "}<span className="kw">int</span> mid = l + (r - l) / <span className="num">2</span>;{"\n"}
              {"  "}<span className="fn">mergeSort</span>(arr, l, mid);{"\n"}
              {"  "}<span className="fn">mergeSort</span>(arr, mid + <span className="num">1</span>, r);{"\n"}
              {"  "}<span className="fn">merge</span>(arr, l, mid, r);{"\n"}
              {"}\n\n"}
              <span className="kw">static void</span> <span className="fn">merge</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> l, <span className="kw">int</span> mid, <span className="kw">int</span> r) {"{\n"}
              {"  "}<span className="kw">int</span>[] temp = <span className="kw">new int</span>[r - l + <span className="num">1</span>];{"\n"}
              {"  "}<span className="kw">int</span> i = l, j = mid + <span className="num">1</span>, k = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">while</span> (i &lt;= mid &amp;&amp; j &lt;= r) {"{\n"}
              {"    "}<span className="cm">// &lt;= keeps Merge Sort STABLE (left wins ties)</span>{"\n"}
              {"    "}temp[k++] = (arr[i] &lt;= arr[j]) ? arr[i++] : arr[j++];{"\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">while</span> (i &lt;= mid) temp[k++] = arr[i++];{"\n"}
              {"  "}<span className="kw">while</span> (j &lt;= r) temp[k++] = arr[j++];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> p = <span className="num">0</span>; p &lt; temp.length; p++) arr[l + p] = temp[p];{"\n"}
              {"}"}
            </code>
          </pre>

          <h3 className="ds-h3">Classic Pattern: Count Inversions (O(n log n))</h3>
          <p className="ds-p">
            An <strong className="ds-strong">inversion</strong> is a pair{" "}
            <code className="ds-code">(i, j)</code> such that{" "}
            <code className="ds-code">i &lt; j</code> and{" "}
            <code className="ds-code">arr[i] &gt; arr[j]</code> (it measures
            how far an array is from being sorted). Brute force checks all pairs
            in <code className="ds-code">O(n²)</code>.
          </p>

          <div className="trick-box">
            <div className="trick-title">
              Pro Tip — Why Merge Sort Counts Inversions in O(1) Extra Work
            </div>
            <p className="ds-p" style={{ marginBottom: 6 }}>
              During <code className="ds-code">merge(l, mid, r)</code>, both{" "}
              <code className="ds-code">arr[l..mid]</code> and{" "}
              <code className="ds-code">arr[mid+1..r]</code> are already sorted!
              Whenever <code className="ds-code">arr[i] &gt; arr[j]</code>,{" "}
              <strong className="ds-strong">every remaining element</strong>{" "}
              in the left half from <code className="ds-code">i</code> to{" "}
              <code className="ds-code">mid</code> is also greater than{" "}
              <code className="ds-code">arr[j]</code>!
            </p>
            <div className="formula" style={{ margin: 0, fontSize: 12 }}>
              if (arr[i] &gt; arr[j]) {"{"} count += (mid - i + 1); temp[k++] = arr[j++]; {"}"}
            </div>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">static long</span> <span className="fn">countInversions</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> l, <span className="kw">int</span> r) {"{\n"}
              {"  "}<span className="kw">if</span> (l &gt;= r) <span className="kw">return</span> <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">int</span> mid = l + (r - l) / <span className="num">2</span>;{"\n"}
              {"  "}<span className="kw">long</span> inv = <span className="fn">countInversions</span>(arr, l, mid){"\n"}
              {"         "}+ <span className="fn">countInversions</span>(arr, mid + <span className="num">1</span>, r);{"\n"}
              {"  "}inv += <span className="fn">mergeAndCount</span>(arr, l, mid, r);{"\n"}
              {"  "}<span className="kw">return</span> inv;{"\n"}
              {"}\n\n"}
              <span className="kw">static long</span> <span className="fn">mergeAndCount</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> l, <span className="kw">int</span> mid, <span className="kw">int</span> r) {"{\n"}
              {"  "}<span className="kw">int</span>[] temp = <span className="kw">new int</span>[r - l + <span className="num">1</span>];{"\n"}
              {"  "}<span className="kw">int</span> i = l, j = mid + <span className="num">1</span>, k = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">long</span> count = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">while</span> (i &lt;= mid &amp;&amp; j &lt;= r) {"{\n"}
              {"    "}<span className="kw">if</span> (arr[i] &lt;= arr[j]) {"{\n"}
              {"      "}temp[k++] = arr[i++];{"\n"}
              {"    "}{"} "} <span className="kw">else</span> {"{\n"}
              {"      "}count += (mid - i + <span className="num">1</span>); <span className="cm">// all of arr[i..mid] &gt; arr[j]</span>{"\n"}
              {"      "}temp[k++] = arr[j++];{"\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">while</span> (i &lt;= mid) temp[k++] = arr[i++];{"\n"}
              {"  "}<span className="kw">while</span> (j &lt;= r) temp[k++] = arr[j++];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> p = <span className="num">0</span>; p &lt; temp.length; p++) arr[l + p] = temp[p];{"\n"}
              {"  "}<span className="kw">return</span> count;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "quick-sort",
      labelText: "Section 03",
      labelColor: tokens.accent5,
      title: "Quick Sort: Partitioning & Randomized Pivot",
      navLabel: "Quick Sort & Pivot",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Quick Sort</strong> also uses Divide
            &amp; Conquer, but instead of doing the hard work during the merge
            step, it does the work{" "}
            <strong className="ds-strong">before recursing</strong> via{" "}
            <code className="ds-code">partition()</code>.
          </p>

          <div className="callout info">
            <div className="callout-label">Core Intuition — Put One Person in Their Final Seat</div>
            Pick any element as the <strong className="ds-strong">pivot</strong>.
            Rearrange the array in one <code className="ds-code">O(n)</code>{" "}
            pass so that all elements{" "}
            <code className="ds-code">&le; pivot</code> sit on its left and all
            elements <code className="ds-code">&gt; pivot</code> sit on its
            right. Now the pivot is in its{" "}
            <strong className="ds-strong">exact final sorted index</strong>—we
            never have to touch it again, and we just recurse on the left and
            right subarrays!
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 540 165">
              <text x="16" y="20" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">
                Lomuto Partition on [10, 80, 30, 90, 40, 50, 70] (pivot = 70):
              </text>

              {[
                { v: 10, c: tokens.accent3, tag: "≤70" },
                { v: 30, c: tokens.accent3, tag: "≤70" },
                { v: 40, c: tokens.accent3, tag: "≤70" },
                { v: 50, c: tokens.accent3, tag: "≤70" },
                { v: 70, c: tokens.accent, tag: "PIVOT" },
                { v: 90, c: tokens.accent5, tag: ">70" },
                { v: 80, c: tokens.accent5, tag: ">70" },
              ].map((cell, k) => {
                const x = 18 + k * 72;
                return (
                  <g key={k}>
                    <rect
                      x={x}
                      y="36"
                      width="60"
                      height="36"
                      rx="6"
                      fill={cell.tag === "PIVOT" ? "#2a1f0a" : "#1a1f2e"}
                      stroke={cell.c}
                      strokeWidth={cell.tag === "PIVOT" ? "2" : "1.3"}
                    />
                    <text
                      x={x + 30}
                      y="58"
                      textAnchor="middle"
                      fill={cell.c}
                      fontSize="12"
                      fontFamily="JetBrains Mono"
                    >
                      {cell.v}
                    </text>
                    <text x={x + 30} y="88" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono">
                      [{k}]
                    </text>
                    <text x={x + 30} y="103" textAnchor="middle" fill={cell.c} fontSize="9" fontFamily="JetBrains Mono">
                      {cell.tag}
                    </text>
                  </g>
                );
              })}

              {/* Braces / summary */}
              <line x1="18" y1="120" x2="294" y2="120" stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="156" y="136" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono">
                recurse left [0..3]
              </text>

              <line x1="378" y1="120" x2="510" y2="120" stroke={tokens.accent5} strokeWidth="1.5" />
              <text x="444" y="136" textAnchor="middle" fill={tokens.accent5} fontSize="10" fontFamily="JetBrains Mono">
                recurse right [5..6]
              </text>

              <text x="270" y="156" textAnchor="middle" fill={tokens.accent} fontSize="10" fontFamily="JetBrains Mono">
                pivot 70 is locked forever at index [4]!
              </text>
            </svg>
            <figcaption>
              After <code className="ds-code">partition()</code>, the pivot is
              in its final sorted position; left &amp; right subarrays are
              independent.
            </figcaption>
          </div>

          <div className="callout warn">
            <div className="callout-label">
              Why Worst-Case Quick Sort is O(n²) — and How Randomization Fixes It
            </div>
            If you always pick the <strong className="ds-strong">last</strong>{" "}
            (or first) element as pivot and the array is{" "}
            <strong className="ds-strong">already sorted</strong> (or reverse
            sorted), every partition splits{" "}
            <code className="ds-code">n</code> elements into{" "}
            <code className="ds-code">(n - 1)</code> and{" "}
            <code className="ds-code">0</code>! The recursion tree degenerates
            into a skewed chain of depth <code className="ds-code">n</code>:
            <div className="formula" style={{ marginTop: 8, marginBottom: 4, fontSize: 12 }}>
              T(n) = T(n - 1) + O(n) = n + (n - 1) + ... + 1 = O(n²)
            </div>
            <strong className="ds-strong">Fix:</strong> Pick a{" "}
            <strong className="ds-strong">random pivot</strong>{" "}
            <code className="ds-code">randIdx ∈ [low..high]</code> and swap it
            with <code className="ds-code">arr[high]</code> before partitioning.
            No adversarial input can force unbalanced splits anymore, giving{" "}
            <code className="ds-code">O(n log n)</code> expected time!
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">static void</span> <span className="fn">quickSort</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> low, <span className="kw">int</span> high) {"{\n"}
              {"  "}<span className="kw">if</span> (low &gt;= high) <span className="kw">return</span>;{"\n"}
              {"  "}<span className="cm">// Randomized pivot avoids O(n^2) on sorted/reverse-sorted inputs</span>{"\n"}
              {"  "}<span className="kw">int</span> randIdx = low + (<span className="kw">int</span>)(Math.<span className="fn">random</span>() * (high - low + <span className="num">1</span>));{"\n"}
              {"  "}<span className="fn">swap</span>(arr, randIdx, high);{"\n\n"}
              {"  "}<span className="kw">int</span> pi = <span className="fn">partition</span>(arr, low, high);{"\n"}
              {"  "}<span className="fn">quickSort</span>(arr, low, pi - <span className="num">1</span>);{"\n"}
              {"  "}<span className="fn">quickSort</span>(arr, pi + <span className="num">1</span>, high);{"\n"}
              {"}\n\n"}
              <span className="kw">static int</span> <span className="fn">partition</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> low, <span className="kw">int</span> high) {"{\n"}
              {"  "}<span className="kw">int</span> pivot = arr[high];{"\n"}
              {"  "}<span className="kw">int</span> i = low - <span className="num">1</span>; <span className="cm">// boundary of &lt;= pivot region</span>{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> j = low; j &lt; high; j++) {"{\n"}
              {"    "}<span className="kw">if</span> (arr[j] &lt;= pivot) {"{\n"}
              {"      "}i++;{"\n"}
              {"      "}<span className="fn">swap</span>(arr, i, j);{"\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n"}
              {"  "}<span className="fn">swap</span>(arr, i + <span className="num">1</span>, high);{"\n"}
              {"  "}<span className="kw">return</span> i + <span className="num">1</span>;{"\n"}
              {"}"}
            </code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">
              Pro Tip — QuickSelect: Kth Largest / Smallest in O(n) Average
            </div>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              If you only need the <code className="ds-code">k</code>-th
              smallest element, after <code className="ds-code">pi = partition(low, high)</code>,
              only recurse into the side containing <code className="ds-code">k</code>!
              That turns <code className="ds-code">T(n) = T(n/2) + O(n)</code>{" "}
              into <code className="ds-code">O(n)</code> average time!
            </p>
          </div>
        </>
      ),
    },
  ],
};
