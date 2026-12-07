import React from "react";
import { tokens } from "../../../../tokens";

export const sortingQuestionsTab = {
  id: "sortingQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    // ─── Question 01 ────────────────────────────────────────────────────────
    {
      id: "sorting-iq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "Cyclic Sort Family: Missing Number, Duplicates & First Missing Positive",
      navLabel: "Cyclic Sort Family",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problems</div>
            Three classic array problems that all reduce to the same{" "}
            <strong className="ds-strong">in-place index-mapping pattern</strong>:
            <ul className="ds-ul" style={{ marginTop: 8, marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Missing Number (LC 268):</strong>{" "}
                Given <code className="ds-code">n</code> distinct numbers in{" "}
                <code className="ds-code">[0, n]</code>, return the one number missing from the array.
              </li>
              <li>
                <strong className="ds-strong">Find All Duplicates (LC 442):</strong>{" "}
                Given an array of length <code className="ds-code">n</code> with integers in{" "}
                <code className="ds-code">[1, n]</code> (each appearing once or twice), return all elements that appear twice in{" "}
                <code className="ds-code">O(1)</code> extra space.
              </li>
              <li>
                <strong className="ds-strong">First Missing Positive (LC 41):</strong>{" "}
                Given an unsorted array (including negatives, zeros, and large numbers), return the{" "}
                <strong className="ds-strong">smallest positive integer</strong> missing from{" "}
                <code className="ds-code">nums</code> in <code className="ds-code">O(n)</code> time and{" "}
                <code className="ds-code">O(1)</code> space.
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Sorting — O(n log n) time, O(1) space:</strong>{" "}
                Sort the array and scan for a gap or adjacent duplicate. Violates the{" "}
                <code className="ds-code">O(n)</code> time requirement.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">HashSet / Frequency Array — O(n) time, O(n) space:</strong>{" "}
                Track seen values in a <code className="ds-code">HashSet</code> or boolean array, then scan{" "}
                <code className="ds-code">0..n</code> or <code className="ds-code">1..n</code>. Violates the{" "}
                <code className="ds-code">O(1)</code> extra space constraint.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Cyclic Sort (Optimal) — O(n) time, O(1) space:</strong>{" "}
                Use the array itself as its own hash table by swapping each in-range number directly to its{" "}
                <strong className="ds-strong">home index</strong>.
              </div>
            </li>
          </ol>

          <h3 className="ds-h3">Core Intuition — Every Number Has a Home Seat</h3>
          <p className="ds-p">
            Whenever values lie in a <strong className="ds-strong">fixed contiguous range</strong>,
            you don&apos;t need comparisons to know where an element belongs — its value directly tells you its{" "}
            <strong className="ds-strong">expected index</strong>:
          </p>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent}` }}>
              <h4 className="ds-h4">Range [0, n] (0-Based)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                <code className="ds-code">expectedIdx = nums[i]</code>
                <br />
                Value <code className="ds-code">0</code> belongs at index <code className="ds-code">0</code>,{" "}
                <code className="ds-code">1</code> at index <code className="ds-code">1</code>, etc.
                Value <code className="ds-code">n</code> is out of bounds for <code className="ds-code">[0..n-1]</code>, so we skip it.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent2}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>Range [1, n] (1-Based)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                <code className="ds-code">expectedIdx = nums[i] - 1</code>
                <br />
                Value <code className="ds-code">1</code> belongs at index <code className="ds-code">0</code>,{" "}
                <code className="ds-code">2</code> at index <code className="ds-code">1</code>, etc.
                Any value <code className="ds-code">&le; 0</code> or <code className="ds-code">&gt; n</code> has no seat — skip it!
              </p>
            </div>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — 4 Rules That Prevent Every Cyclic Sort Bug</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Use a <code className="ds-code">while</code> loop and do NOT increment <code className="ds-code">i</code> after a swap:</strong>{" "}
                When you swap <code className="ds-code">nums[i]</code> into its home slot, a brand-new element lands at{" "}
                <code className="ds-code">i</code>. You have no guarantee it belongs at <code className="ds-code">i</code>, so stay at{" "}
                <code className="ds-code">i</code> and check it again! Only do <code className="ds-code">i++</code> when{" "}
                <code className="ds-code">nums[i]</code> is already home, out of range, or a duplicate.
              </li>
              <li>
                <strong className="ds-strong">Prevent infinite loops on duplicates:</strong>{" "}
                Always check <code className="ds-code">nums[i] != nums[expectedIdx]</code> before swapping. If the home seat{" "}
                <em>already</em> holds the same value, swapping would loop forever — skip with <code className="ds-code">i++</code>.
              </li>
              <li>
                <strong className="ds-strong">Skip out-of-bounds values safely:</strong>{" "}
                In LC 41, negative numbers (<code className="ds-code">-3</code>), <code className="ds-code">0</code>, and numbers{" "}
                <code className="ds-code">&gt; n</code> can never be the first missing positive in an array of size <code className="ds-code">n</code>{" "}
                (by Pigeonhole Principle, the answer is always in <code className="ds-code">[1, n + 1]</code>). Skip them so you never hit{" "}
                <code className="ds-code">ArrayIndexOutOfBoundsException</code>.
              </li>
              <li>
                <strong className="ds-strong">How to read the final scan:</strong>{" "}
                After sorting, scan <code className="ds-code">j = 0..n-1</code>. Wherever{" "}
                <code className="ds-code">nums[j]</code> is not the expected value for seat <code className="ds-code">j</code>:
                the <strong className="ds-strong">seat number</strong> (<code className="ds-code">j</code> or{" "}
                <code className="ds-code">j + 1</code>) is <em>missing</em>, and the{" "}
                <strong className="ds-strong">guest sitting there</strong> (<code className="ds-code">nums[j]</code>) is a <em>duplicate</em>!
              </li>
            </ul>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 215">
              <text x="16" y="24" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">
                LC 41 Example: nums = [3, 4, -1, 1] (n = 4, home index = val - 1)
              </text>

              {/* Initial array */}
              <text x="16" y="54" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">Start:</text>
              {[
                { idx: 0, val: "3", c: tokens.accent5 },
                { idx: 1, val: "4", c: tokens.accent },
                { idx: 2, val: "-1", c: "#64748b" },
                { idx: 3, val: "1", c: tokens.accent2 },
              ].map((cell, k) => (
                <g key={k} transform={`translate(${90 + k * 78}, 36)`}>
                  <rect width="60" height="30" rx="6" fill="#1a1f2e" stroke={cell.c} strokeWidth="1.5" />
                  <text x="30" y="20" textAnchor="middle" fill={cell.c} fontSize="13" fontFamily="JetBrains Mono">{cell.val}</text>
                  <text x="30" y="43" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono">idx {cell.idx}</text>
                </g>
              ))}
              <text x="415" y="55" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">3 → idx 2, 1 → idx 0</text>

              {/* Arrow down */}
              <line x1="236" y1="84" x2="236" y2="108" stroke={tokens.accent3} strokeWidth="1.5" />
              <polygon points="231,105 241,105 236,112" fill={tokens.accent3} />
              <text x="248" y="102" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono">
                After Cyclic Sort swaps
              </text>

              {/* Sorted array */}
              <text x="16" y="138" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">Sorted:</text>
              {[
                { idx: 0, val: "1", ok: true },
                { idx: 1, val: "-1", ok: false },
                { idx: 2, val: "3", ok: true },
                { idx: 3, val: "4", ok: true },
              ].map((cell, k) => (
                <g key={k} transform={`translate(${90 + k * 78}, 120)`}>
                  <rect
                    width="60"
                    height="30"
                    rx="6"
                    fill="#1a1f2e"
                    stroke={cell.ok ? tokens.accent3 : "#f43f5e"}
                    strokeWidth={cell.ok ? "1.5" : "2"}
                  />
                  <text
                    x="30"
                    y="20"
                    textAnchor="middle"
                    fill={cell.ok ? tokens.accent3 : "#f43f5e"}
                    fontSize="13"
                    fontFamily="JetBrains Mono"
                  >
                    {cell.val}
                  </text>
                  <text x="30" y="43" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono">
                    {cell.ok ? `idx ${cell.idx} ✓` : `idx ${cell.idx} ✗`}
                  </text>
                </g>
              ))}

              <rect x="90" y="176" width="380" height="28" rx="6" fill="#1a1f2e" stroke="#f43f5e" strokeWidth="1" />
              <text x="280" y="194" textAnchor="middle" fill="#f43f5e" fontSize="11" fontFamily="JetBrains Mono">
                First mismatch at j = 1: nums[1] != 2 → Answer = 2
              </text>
            </svg>
            <figcaption>
              Every valid positive integer in [1..4] moves to val - 1. Out-of-range -1 stays behind, exposing missing value 2.
            </figcaption>
          </div>

          <h3 className="ds-h3">Dry Run — First Missing Positive on [3, 4, -1, 1]</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>i</th>
                <th>nums[i]</th>
                <th>expectedIdx</th>
                <th>Action</th>
                <th>Array After</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["1", "0", "3", "2", "3 in [1..4] and nums[0] != nums[2] → swap(0, 2)", "[-1, 4, 3, 1]"],
                ["2", "0", "-1", "—", "-1 <= 0 (out of range) → skip, i++", "[-1, 4, 3, 1]"],
                ["3", "1", "4", "3", "4 in [1..4] and nums[1] != nums[3] → swap(1, 3)", "[-1, 1, 3, 4]"],
                ["4", "1", "1", "0", "1 in [1..4] and nums[1] != nums[0] → swap(1, 0)", "[1, -1, 3, 4]"],
                ["5", "1", "-1", "—", "-1 <= 0 (out of range) → skip, i++", "[1, -1, 3, 4]"],
                ["6", "2", "3", "2", "Already at home (nums[2] == 3) → i++", "[1, -1, 3, 4]"],
                ["7", "3", "4", "3", "Already at home (nums[3] == 4) → i++", "[1, -1, 3, 4]"],
              ].map(([step, idx, val, exp, act, arr]) => (
                <tr key={step}>
                  <td style={{ color: tokens.accent5 }}>{step}</td>
                  <td><code className="ds-code">{idx}</code></td>
                  <td><code className="ds-code">{val}</code></td>
                  <td><code className="ds-code">{exp}</code></td>
                  <td style={{ color: "#c8d3e0", fontSize: 12 }}>{act}</td>
                  <td><code className="ds-code">{arr}</code></td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="ds-h3">Pattern Cheat-Sheet Across All 3 Problems</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Value Range</th>
                <th>Home Index</th>
                <th>Skip Condition</th>
                <th>Final Scan Return</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Missing Number (LC 268)</strong></td>
                <td><code className="ds-code">[0, n]</code></td>
                <td><code className="ds-code">nums[i]</code></td>
                <td><code className="ds-code">nums[i] &gt;= n</code></td>
                <td>First <code className="ds-code">j</code> where <code className="ds-code">nums[j] != j</code> (else <code className="ds-code">n</code>)</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Find All Duplicates (LC 442)</strong></td>
                <td><code className="ds-code">[1, n]</code></td>
                <td><code className="ds-code">nums[i] - 1</code></td>
                <td><code className="ds-code">nums[i] == nums[exp]</code></td>
                <td>All <code className="ds-code">nums[j]</code> where <code className="ds-code">nums[j] != j + 1</code></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">First Missing Positive (LC 41)</strong></td>
                <td>Any <code className="ds-code">int</code></td>
                <td><code className="ds-code">nums[i] - 1</code></td>
                <td><code className="ds-code">nums[i] &lt;= 0 || nums[i] &gt; n</code></td>
                <td>First <code className="ds-code">j + 1</code> where <code className="ds-code">nums[j] != j + 1</code> (else <code className="ds-code">n + 1</code>)</td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="cm">// 1) LC 268: Missing Number (range 0..n)</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">missingNumber</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> i = <span className="num">0</span>, n = nums.length;{"\n"}
              {"  "}<span className="kw">while</span> (i &lt; n) {"{\n"}
              {"    "}<span className="kw">int</span> exp = nums[i];{"\n"}
              {"    "}<span className="kw">if</span> (exp &lt; n &amp;&amp; nums[i] != nums[exp]) <span className="fn">swap</span>(nums, i, exp);{"\n"}
              {"    "}<span className="kw">else</span> i++;{"\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> j = <span className="num">0</span>; j &lt; n; j++) {"{\n"}
              {"    "}<span className="kw">if</span> (nums[j] != j) <span className="kw">return</span> j;{"\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">return</span> n;{"\n"}
              {"}\n\n"}
              <span className="cm">// 2) LC 442: Find All Duplicates in an Array (range 1..n)</span>{"\n"}
              <span className="kw">public</span> List&lt;Integer&gt; <span className="fn">findDuplicates</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> i = <span className="num">0</span>, n = nums.length;{"\n"}
              {"  "}<span className="kw">while</span> (i &lt; n) {"{\n"}
              {"    "}<span className="kw">int</span> exp = nums[i] - <span className="num">1</span>;{"\n"}
              {"    "}<span className="kw">if</span> (nums[i] != nums[exp]) <span className="fn">swap</span>(nums, i, exp);{"\n"}
              {"    "}<span className="kw">else</span> i++;{"\n"}
              {"  "}{"}\n"}
              {"  "}List&lt;Integer&gt; ans = <span className="kw">new</span> ArrayList&lt;&gt;();{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> j = <span className="num">0</span>; j &lt; n; j++) {"{\n"}
              {"    "}<span className="kw">if</span> (nums[j] != j + <span className="num">1</span>) ans.<span className="fn">add</span>(nums[j]);{"\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">return</span> ans;{"\n"}
              {"}\n\n"}
              <span className="cm">// 3) LC 41: First Missing Positive (unbounded ints)</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">firstMissingPositive</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> i = <span className="num">0</span>, n = nums.length;{"\n"}
              {"  "}<span className="kw">while</span> (i &lt; n) {"{\n"}
              {"    "}<span className="kw">int</span> exp = nums[i] - <span className="num">1</span>;{"\n"}
              {"    "}<span className="kw">if</span> (nums[i] &gt; <span className="num">0</span> &amp;&amp; nums[i] &lt;= n &amp;&amp; nums[i] != nums[exp]) {"{\n"}
              {"      "}<span className="fn">swap</span>(nums, i, exp);{"\n"}
              {"    "}{"} else {\n"}
              {"      "}i++;{"\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> j = <span className="num">0</span>; j &lt; n; j++) {"{\n"}
              {"    "}<span className="kw">if</span> (nums[j] != j + <span className="num">1</span>) <span className="kw">return</span> j + <span className="num">1</span>;{"\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">return</span> n + <span className="num">1</span>;{"\n"}
              {"}\n\n"}
              <span className="kw">private void</span> <span className="fn">swap</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> i, <span className="kw">int</span> j) {"{\n"}
              {"  "}<span className="kw">int</span> tmp = arr[i];{"\n"}
              {"  "}arr[i] = arr[j];{"\n"}
              {"  "}arr[j] = tmp;{"\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time</th>
                <th>Space</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Comparison Sort + Scan</td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Too slow for O(n) follow-ups</td>
              </tr>
              <tr>
                <td>HashSet / Frequency Array</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>Extra memory disallowed in-place</td>
              </tr>
              <tr>
                <td>Cyclic Sort (Optimal)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>At most n swaps total (each swap puts ≥ 1 item home)</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 02 ────────────────────────────────────────────────────────
    {
      id: "sorting-iq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Count Inversions Using Merge Sort",
      navLabel: "Count Inversions",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an integer array <code className="ds-code">arr</code> of size{" "}
            <code className="ds-code">n</code>, count the total number of{" "}
            <strong className="ds-strong">inversions</strong>. A pair of indices{" "}
            <code className="ds-code">(i, j)</code> is an inversion if both conditions hold:
            <ul className="ds-ul" style={{ marginTop: 8, marginBottom: 0 }}>
              <li><code className="ds-code">i &lt; j</code> (left element comes before right element)</li>
              <li><code className="ds-code">arr[i] &gt; arr[j]</code> (left element is strictly larger)</li>
            </ul>
            Example: for <code className="ds-code">[2, 4, 1, 3, 5]</code>, the inversions are{" "}
            <code className="ds-code">(2,1)</code>, <code className="ds-code">(4,1)</code>, and{" "}
            <code className="ds-code">(4,3)</code> → answer is <strong className="ds-strong">3</strong>.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Brute Force — O(n²) time, O(1) space:</strong>{" "}
                Fix <code className="ds-code">i</code> from <code className="ds-code">0</code> to{" "}
                <code className="ds-code">n - 2</code>, and loop <code className="ds-code">j</code> from{" "}
                <code className="ds-code">i + 1</code> to <code className="ds-code">n - 1</code>. Because{" "}
                <code className="ds-code">i &lt; j</code> is guaranteed, increment <code className="ds-code">count</code>{" "}
                whenever <code className="ds-code">arr[i] &gt; arr[j]</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Divide &amp; Conquer (Merge Sort) — O(n log n) time, O(n) space:</strong>{" "}
                Split the array in half, count inversions inside the left half, inside the right half, and{" "}
                <strong className="ds-strong">cross-inversions</strong> while merging the two sorted halves.
              </div>
            </li>
          </ol>

          <h3 className="ds-h3">Core Intuition — Why Add (mid - i + 1) When right[j] &lt; left[i]?</h3>
          <div className="callout proof">
            <div className="callout-label">The Power of Sorted Halves</div>
            During <code className="ds-code">merge(arr, start, mid, end)</code>:
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li>
                Every index in <code className="ds-code">left</code> (<code className="ds-code">start..mid</code>) is
                automatically <strong className="ds-strong">smaller</strong> than every index in{" "}
                <code className="ds-code">right</code> (<code className="ds-code">mid+1..end</code>). So condition{" "}
                <code className="ds-code">i &lt; j</code> is already satisfied for any cross-pair!
              </li>
              <li>
                Because <code className="ds-code">left</code> and <code className="ds-code">right</code> are{" "}
                <strong className="ds-strong">already sorted</strong> in ascending order, if{" "}
                <code className="ds-code">right[j] &lt; left[i]</code>, then{" "}
                <strong className="ds-strong">every remaining element</strong> in <code className="ds-code">left</code>{" "}
                (<code className="ds-code">left[i], left[i+1], ..., left[mid]</code>) is{" "}
                <em>also</em> greater than <code className="ds-code">right[j]</code>!
              </li>
              <li>
                So instead of looping over those remaining elements one by one, we count all of them in{" "}
                <code className="ds-code">O(1)</code>:{" "}
                <code className="ds-code">count += (mid - i + 1)</code> (or{" "}
                <code className="ds-code">count += (L1 - i)</code> when using a 0-indexed copied{" "}
                <code className="ds-code">left</code> array of size <code className="ds-code">L1</code>).
              </li>
            </ul>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Subtle Details Interviewers Check</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Use <code className="ds-code">&lt;=</code> (not <code className="ds-code">&lt;</code>) for the non-inversion branch:</strong>{" "}
                Equal values (<code className="ds-code">left[i] == right[j]</code>) are <strong className="ds-strong">not</strong>{" "}
                inversions because <code className="ds-code">arr[i] &gt; arr[j]</code> must be strict. Writing{" "}
                <code className="ds-code">if (left[i] &lt;= right[j])</code> prevents overcounting duplicates.
              </li>
              <li>
                <strong className="ds-strong">Use <code className="ds-code">long</code> for large arrays:</strong>{" "}
                For <code className="ds-code">n = 10⁵</code> in reverse-sorted order, total inversions ={" "}
                <code className="ds-code">n(n - 1) / 2 ≈ 5 × 10⁹</code>, which overflows a 32-bit{" "}
                <code className="ds-code">int</code>!
              </li>
              <li>
                <strong className="ds-strong">Watch the <code className="ds-code">end</code> index:</strong>{" "}
                Pass <code className="ds-code">arr.length - 1</code> (inclusive end index), not{" "}
                <code className="ds-code">arr.length</code>, to avoid <code className="ds-code">ArrayIndexOutOfBoundsException</code>.
              </li>
            </ul>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 225">
              {/* Top: split */}
              <rect x="190" y="10" width="180" height="28" rx="6" fill="#1a1f2e" stroke={tokens.accent5} strokeWidth="1.5" />
              <text x="280" y="28" textAnchor="middle" fill={tokens.accent5} fontSize="12" fontFamily="JetBrains Mono">
                [2, 4, 1, 3, 5]
              </text>

              <line x1="230" y1="38" x2="150" y2="66" stroke="#334155" strokeWidth="1.5" />
              <line x1="330" y1="38" x2="410" y2="66" stroke="#334155" strokeWidth="1.5" />

              {/* Left branch */}
              <rect x="75" y="66" width="150" height="26" rx="6" fill="#1a1f2e" stroke={tokens.accent} strokeWidth="1.5" />
              <text x="150" y="83" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono">
                [2, 4] + [1] → inv +2
              </text>
              <text x="150" y="106" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">
                1 &lt; 2 ⇒ (2,1) &amp; (4,1)
              </text>

              {/* Right branch */}
              <rect x="335" y="66" width="150" height="26" rx="6" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.5" />
              <text x="410" y="83" textAnchor="middle" fill={tokens.accent2} fontSize="11" fontFamily="JetBrains Mono">
                [3] + [5] → inv +0
              </text>
              <text x="410" y="106" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">
                3 &lt;= 5 ⇒ sorted
              </text>

              <line x1="150" y1="114" x2="230" y2="142" stroke="#334155" strokeWidth="1.5" />
              <line x1="410" y1="114" x2="330" y2="142" stroke="#334155" strokeWidth="1.5" />

              {/* Merge step */}
              <rect x="85" y="142" width="390" height="32" rx="6" fill="#1a1f2e" stroke="#f43f5e" strokeWidth="1.5" />
              <text x="280" y="162" textAnchor="middle" fill="#f43f5e" fontSize="11" fontFamily="JetBrains Mono">
                Merge [1, 2, 4] &amp; [3, 5]: 3 &lt; 4 ⇒ add (3 - 2) = +1 inv (4,3)
              </text>

              {/* Final result */}
              <rect x="145" y="188" width="270" height="26" rx="6" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="280" y="205" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono">
                Sorted: [1, 2, 3, 4, 5] | Total = 2 + 0 + 1 = 3
              </text>
            </svg>
            <figcaption>
              Each merge step counts all cross-inversions in O(1) whenever right[j] &lt; left[i].
            </figcaption>
          </div>

          <h3 className="ds-h3">Dry Run — Merging [1, 2, 4] and [3, 5] (inv so far = 2)</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>i (left)</th>
                <th>j (right)</th>
                <th>Compare</th>
                <th>Pick</th>
                <th>Inversions Added</th>
                <th>Running Total</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["0 (val 1)", "0 (val 3)", "1 <= 3", "left[0] = 1", "0", "2"],
                ["1 (val 2)", "0 (val 3)", "2 <= 3", "left[1] = 2", "0", "2"],
                ["2 (val 4)", "0 (val 3)", "3 < 4", "right[0] = 3", "L1 - i = 3 - 2 = 1", "3"],
                ["2 (val 4)", "1 (val 5)", "4 <= 5", "left[2] = 4", "0", "3"],
                ["done", "1 (val 5)", "copy remaining", "right[1] = 5", "0", "3"],
              ].map(([iVal, jVal, cmp, pick, add, tot], idx) => (
                <tr key={idx}>
                  <td><code className="ds-code">{iVal}</code></td>
                  <td><code className="ds-code">{jVal}</code></td>
                  <td style={{ color: "#c8d3e0" }}>{cmp}</td>
                  <td><code className="ds-code">{pick}</code></td>
                  <td style={{ color: add !== "0" ? "#f43f5e" : "#64748b" }}>{add}</td>
                  <td style={{ color: tokens.accent3 }}>{tot}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="kw">static long</span> <span className="fn">inversionCount</span>(<span className="kw">int</span>[] arr) {"{\n"}
              {"  "}<span className="kw">return</span> <span className="fn">mergeSort</span>(arr, <span className="num">0</span>, arr.length - <span className="num">1</span>);{"\n"}
              {"}\n\n"}
              <span className="kw">static long</span> <span className="fn">mergeSort</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> start, <span className="kw">int</span> end) {"{\n"}
              {"  "}<span className="kw">if</span> (start &gt;= end) <span className="kw">return</span> <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">int</span> mid = start + (end - start) / <span className="num">2</span>;{"\n"}
              {"  "}<span className="kw">long</span> count = <span className="num">0</span>;{"\n"}
              {"  "}count += <span className="fn">mergeSort</span>(arr, start, mid);{"\n"}
              {"  "}count += <span className="fn">mergeSort</span>(arr, mid + <span className="num">1</span>, end);{"\n"}
              {"  "}count += <span className="fn">merge</span>(arr, start, mid, end);{"\n"}
              {"  "}<span className="kw">return</span> count;{"\n"}
              {"}\n\n"}
              <span className="kw">static long</span> <span className="fn">merge</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> start, <span className="kw">int</span> mid, <span className="kw">int</span> end) {"{\n"}
              {"  "}<span className="kw">int</span> L1 = mid - start + <span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">int</span> L2 = end - mid;{"\n"}
              {"  "}<span className="kw">int</span>[] left = <span className="kw">new int</span>[L1];{"\n"}
              {"  "}<span className="kw">int</span>[] right = <span className="kw">new int</span>[L2];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; L1; i++) left[i] = arr[start + i];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> j = <span className="num">0</span>; j &lt; L2; j++) right[j] = arr[mid + <span className="num">1</span> + j];{"\n\n"}
              {"  "}<span className="kw">int</span> i = <span className="num">0</span>, j = <span className="num">0</span>, k = start;{"\n"}
              {"  "}<span className="kw">long</span> count = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">while</span> (i &lt; L1 &amp;&amp; j &lt; L2) {"{\n"}
              {"    "}<span className="kw">if</span> (left[i] &lt;= right[j]) {"{\n"}
              {"      "}arr[k++] = left[i++];{"\n"}
              {"    "}{"} else {\n"}
              {"      "}arr[k++] = right[j++];{"\n"}
              {"      "}count += (L1 - i); <span className="cm">// all remaining elements in left &gt; right[j]</span>{"\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">while</span> (i &lt; L1) arr[k++] = left[i++];{"\n"}
              {"  "}<span className="kw">while</span> (j &lt; L2) arr[k++] = right[j++];{"\n"}
              {"  "}<span className="kw">return</span> count;{"\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time</th>
                <th>Space</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Brute Force (Nested Loops)</td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Checks every pair (i, j) explicitly</td>
              </tr>
              <tr>
                <td>Merge Sort (Optimal)</td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>log n levels × O(n) merge; temp arrays take O(n)</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
