import React from "react";
import { tokens } from "../../../../tokens";

export const bsQuestionsTab = {
  id: "bsQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    // ══════════════════════════════════════════════════════════════════
    // Q1: Peak & Search in Bitonic Array
    // ══════════════════════════════════════════════════════════════════
    {
      id: "bsiq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "Peak & Search in Bitonic Array",
      navLabel: "Bitonic Array",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            A <strong className="ds-strong">Bitonic (Mountain) Array</strong> strictly increases up to a single{" "}
            <strong className="ds-strong">peak element</strong> and then strictly decreases (length ≥ 3). Solve two linked problems:
            <br />
            <strong className="ds-strong">1A. Peak Index in a Mountain Array:</strong> Return the index of the peak element.
            <br />
            <strong className="ds-strong">1B. Find in Mountain Array:</strong> Given a target and an interactive{" "}
            <code className="ds-code">MountainArray</code> interface (<code className="ds-code">get(k)</code>,{" "}
            <code className="ds-code">length()</code>), return the <strong className="ds-strong">minimum index</strong>{" "}
            where <code className="ds-code">get(index) == target</code>, or <code className="ds-code">-1</code>.
          </div>

          <h3 className="ds-h3">Brute Force vs Optimal Progression</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>Brute Force — Linear Scan O(n)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Use three pointers <code className="ds-code">(prev, curr, next)</code> to find the element larger than both neighbors, or scan left-to-right for <code className="ds-code">target</code>. Fails <code className="ds-code">O(log n)</code> constraints and exceeds the 100-<code className="ds-code">get()</code> call limit on interactive arrays.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Optimal — Binary Search O(log n)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Even though the full array is not sorted, it is <strong className="ds-strong">two sorted halves</strong> glued at the peak. Compare <code className="ds-code">arr[mid]</code> with <code className="ds-code">arr[mid + 1]</code> to know which slope you are on and climb toward the peak.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition &amp; Edge Cases</h3>
          <p className="ds-p">
            The peak is the <strong className="ds-strong">only element</strong> in the entire array that is strictly greater than both its left and right neighbors:{" "}
            <code className="ds-code">arr[mid] &gt; arr[mid - 1] &amp;&amp; arr[mid] &gt; arr[mid + 1]</code>.
          </p>
          <ul className="ds-ul">
            <li><strong className="ds-strong">Increasing slope:</strong> If <code className="ds-code">arr[mid] &lt; arr[mid + 1]</code>, the peak must lie to the right → <code className="ds-code">start = mid + 1</code>.</li>
            <li><strong className="ds-strong">Decreasing slope:</strong> If <code className="ds-code">arr[mid] &gt; arr[mid + 1]</code>, you are past the peak → <code className="ds-code">end = mid - 1</code>.</li>
            <li><strong className="ds-strong">Boundary safety:</strong> A valid mountain peak can <strong className="ds-strong">never</strong> be at index <code className="ds-code">0</code> or <code className="ds-code">n - 1</code> (otherwise it would be strictly monotonic). Always guard <code className="ds-code">mid != 0 &amp;&amp; mid != n - 1</code> before checking neighbors.</li>
          </ul>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Searching a Target in a Bitonic Array</div>
            <ol className="ds-steps" style={{ marginBottom: 0 }}>
              <li><div><strong className="ds-strong">3-Step Binary Search:</strong> First find <code className="ds-code">peak</code> in <code className="ds-code">O(log n)</code>. Then run standard ascending Binary Search on <code className="ds-code">[0, peak]</code>. Only if not found, run <strong className="ds-strong">descending</strong> Binary Search on <code className="ds-code">[peak + 1, n - 1]</code>.</div></li>
              <li><div><strong className="ds-strong">Minimum Index Guarantee:</strong> Searching the ascending left half first guarantees returning the smaller index if <code className="ds-code">target</code> appears on both slopes.</div></li>
              <li><div><strong className="ds-strong">API Call Optimization:</strong> In interactive problems, cache <code className="ds-code">curr = mountainArr.get(mid)</code> in a local variable instead of calling <code className="ds-code">get(mid)</code> multiple times.</div></li>
            </ol>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 520 185">
              <polyline
                points="40,145 105,120 170,88 235,62 300,30 365,112 430,152"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <line x1="300" y1="30" x2="300" y2="165" stroke="#f43f5e" strokeDasharray="4 4" strokeWidth="1.5" />
              {[
                [40, 145, "2", "0", "#3b82f6"],
                [105, 120, "4", "1", "#3b82f6"],
                [170, 88, "9", "2", "#3b82f6"],
                [235, 62, "11", "3", "#f59e0b"],
                [300, 30, "17", "4", "#f43f5e"],
                [365, 112, "4", "5", "#10b981"],
                [430, 152, "1", "6", "#10b981"],
              ].map(([x, y, val, idx, col]) => (
                <g key={idx}>
                  <circle cx={x} cy={y} r="15" fill="#18181c" stroke={col} strokeWidth="2" />
                  <text x={x} y={y + 4} textAnchor="middle" fill={col} fontSize="11" fontFamily="JetBrains Mono">{val}</text>
                  <text x={x} y="175" textAnchor="middle" fill="#71717a" fontSize="10" fontFamily="JetBrains Mono">[{idx}]</text>
                </g>
              ))}
              <text x="145" y="45" textAnchor="middle" fill="#3b82f6" fontSize="11" fontFamily="JetBrains Mono">Increasing Slope</text>
              <text x="145" y="59" textAnchor="middle" fill="#71717a" fontSize="10" fontFamily="JetBrains Mono">arr[mid] &lt; arr[mid+1] → right</text>
              <text x="300" y="12" textAnchor="middle" fill="#f43f5e" fontSize="11" fontFamily="JetBrains Mono">PEAK (idx 4)</text>
              <text x="415" y="65" textAnchor="middle" fill="#10b981" fontSize="11" fontFamily="JetBrains Mono">Decreasing Slope</text>
              <text x="415" y="79" textAnchor="middle" fill="#71717a" fontSize="10" fontFamily="JetBrains Mono">arr[mid] &gt; arr[mid+1] → left</text>
            </svg>
            <figcaption>Bitonic array [2, 4, 9, 11, 17, 4, 1]: climb toward the unique peak at index 4.</figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run (Find Peak) — arr = [2, 4, 9, 11, 17, 4, 1]</div>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr><th>Step</th><th>start</th><th>end</th><th>mid</th><th>arr[mid]</th><th>Neighbor Check</th><th>Action</th></tr>
              </thead>
              <tbody>
                {[
                  ["1", "0", "6", "3", "11", "9 < 11 < 17 (increasing)", "start = mid + 1 = 4"],
                  ["2", "4", "6", "5", "4", "17 > 4 > 1 (decreasing)", "end = mid - 1 = 4"],
                  ["3", "4", "4", "4", "17", "11 < 17 > 4 (PEAK!)", "return 4 ✓"],
                ].map(([st, s, e, m, v, chk, act]) => (
                  <tr key={st}>
                    <td style={{ color: tokens.accent5 }}>{st}</td>
                    <td><code className="ds-code">{s}</code></td>
                    <td><code className="ds-code">{e}</code></td>
                    <td style={{ color: tokens.accent }}>{m}</td>
                    <td><code className="ds-code">{v}</code></td>
                    <td style={{ color: "#c8d3e0", fontSize: 12 }}>{chk}</td>
                    <td style={{ color: tokens.accent3, fontSize: 12 }}>{act}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="ds-h3">Java Code — 1A. Peak Index in Mountain Array</h3>
          <pre className="ds-pre"><code dangerouslySetInnerHTML={{ __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span> <span class="fn">peakIndexInMountainArray</span>(<span class="kw">int</span>[] arr) {
        <span class="kw">int</span> n = arr.length;
        <span class="kw">int</span> start = <span class="num">0</span>, end = n - <span class="num">1</span>;

        <span class="kw">while</span> (start &lt;= end) {
            <span class="kw">int</span> mid = start + (end - start) / <span class="num">2</span>;

            <span class="kw">if</span> (mid != <span class="num">0</span> &amp;&amp; mid != n - <span class="num">1</span>
                &amp;&amp; arr[mid] &gt; arr[mid - <span class="num">1</span>] &amp;&amp; arr[mid] &gt; arr[mid + <span class="num">1</span>]) {
                <span class="kw">return</span> mid; <span class="cm">// found peak</span>
            }
            <span class="kw">if</span> (mid != n - <span class="num">1</span> &amp;&amp; arr[mid] &lt; arr[mid + <span class="num">1</span>]) {
                start = mid + <span class="num">1</span>; <span class="cm">// on increasing slope → go right</span>
            } <span class="kw">else</span> {
                end = mid - <span class="num">1</span>;   <span class="cm">// on decreasing slope → go left</span>
            }
        }
        <span class="kw">return</span> -<span class="num">1</span>;
    }
}` }} /></pre>

          <h3 className="ds-h3">Java Code — 1B. Find in Mountain Array</h3>
          <pre className="ds-pre"><code dangerouslySetInnerHTML={{ __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span> <span class="fn">findInMountainArray</span>(<span class="kw">int</span> target, <span class="type">MountainArray</span> mountainArr) {
        <span class="kw">int</span> n = mountainArr.<span class="fn">length</span>();
        <span class="kw">int</span> start = <span class="num">0</span>, end = n - <span class="num">1</span>, peak = -<span class="num">1</span>;

        <span class="cm">// 1. Find Peak Index</span>
        <span class="kw">while</span> (start &lt;= end) {
            <span class="kw">int</span> mid = start + (end - start) / <span class="num">2</span>;
            <span class="kw">int</span> curr = mountainArr.<span class="fn">get</span>(mid);
            <span class="kw">if</span> (mid != <span class="num">0</span> &amp;&amp; mid != n - <span class="num">1</span>
                &amp;&amp; curr &gt; mountainArr.<span class="fn">get</span>(mid - <span class="num">1</span>)
                &amp;&amp; curr &gt; mountainArr.<span class="fn">get</span>(mid + <span class="num">1</span>)) {
                <span class="kw">if</span> (curr == target) <span class="kw">return</span> mid;
                peak = mid;
                <span class="kw">break</span>;
            }
            <span class="kw">if</span> (mid != n - <span class="num">1</span> &amp;&amp; curr &lt; mountainArr.<span class="fn">get</span>(mid + <span class="num">1</span>)) {
                start = mid + <span class="num">1</span>;
            } <span class="kw">else</span> {
                end = mid - <span class="num">1</span>;
            }
        }

        <span class="cm">// 2. Search ascending half [0, peak]</span>
        <span class="kw">int</span> leftIdx = <span class="fn">binarySearch</span>(mountainArr, target, <span class="num">0</span>, peak, <span class="kw">true</span>);
        <span class="kw">if</span> (leftIdx != -<span class="num">1</span>) <span class="kw">return</span> leftIdx;

        <span className="cm">// 3. Search descending half [peak + 1, n - 1]</span>
        <span class="kw">return</span> <span class="fn">binarySearch</span>(mountainArr, target, peak + <span class="num">1</span>, n - <span class="num">1</span>, <span class="kw">false</span>);
    }

    <span class="kw">private int</span> <span class="fn">binarySearch</span>(<span class="type">MountainArray</span> arr, <span class="kw">int</span> target, <span class="kw">int</span> s, <span class="kw">int</span> e, <span class="kw">boolean</span> asc) {
        <span class="kw">while</span> (s &lt;= e) {
            <span class="kw">int</span> mid = s + (e - s) / <span class="num">2</span>;
            <span class="kw">int</span> val = arr.<span class="fn">get</span>(mid);
            <span class="kw">if</span> (val == target) <span class="kw">return</span> mid;
            <span class="kw">if</span> (asc) {
                <span class="kw">if</span> (target &lt; val) e = mid - <span class="num">1</span>;
                <span class="kw">else</span> s = mid + <span class="num">1</span>;
            } <span class="kw">else</span> {
                <span class="kw">if</span> (target &lt; val) s = mid + <span class="num">1</span>; <span class="cm">// reversed for descending</span>
                <span class="kw">else</span> e = mid - <span class="num">1</span>;
            }
        }
        <span class="kw">return</span> -<span class="num">1</span>;
    }
}` }} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Problem</th><th>Time</th><th>Space</th><th>Notes</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Peak Index in Mountain Array</td>
                <td><span className="tc tc-log">O(log n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td style={{ color: "#71717a", fontSize: 12 }}>Single binary search</td>
              </tr>
              <tr>
                <td>Find in Mountain Array</td>
                <td><span className="tc tc-log">O(log n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td style={{ color: "#71717a", fontSize: 12 }}>At most 3 binary searches (~45 get() calls for n = 10⁴)</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ══════════════════════════════════════════════════════════════════
    // Q2: Search in Rotated Sorted Array + Duplicates
    // ══════════════════════════════════════════════════════════════════
    {
      id: "bsiq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Search in Rotated Sorted Array (+ Duplicates)",
      navLabel: "Rotated Sorted Array",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            An ascending sorted array is rotated at an unknown pivot index (e.g. <code className="ds-code">[0,1,2,4,5,6,7]</code> → <code className="ds-code">[4,5,6,7,0,1,2]</code>).
            <br />
            <strong className="ds-strong">Part I (Distinct Values):</strong> Return the index of <code className="ds-code">target</code>, or <code className="ds-code">-1</code> if absent.
            <br />
            <strong className="ds-strong">Part II (With Duplicates):</strong> Array may contain duplicate values. Return <code className="ds-code">true</code> if <code className="ds-code">target</code> exists, else <code className="ds-code">false</code>.
          </div>

          <h3 className="ds-h3">Brute Force vs Optimal Progression</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>Brute Force — Linear Search O(n)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Scan element by element comparing with <code className="ds-code">target</code>. Completely ignores the two sorted segments created by rotation.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Optimal — Sorted-Half Binary Search</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                At every <code className="ds-code">mid</code>, <strong className="ds-strong">at least one half is guaranteed to be sorted</strong>. Check if <code className="ds-code">target</code> falls in the sorted half&apos;s range; if yes, search there—otherwise discard it!
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition &amp; The Duplicates Trap</h3>
          <ol className="ds-steps">
            <li><div><strong className="ds-strong">Check Mid:</strong> If <code className="ds-code">nums[mid] == target</code>, return immediately.</div></li>
            <li><div><strong className="ds-strong">Identify Sorted Half:</strong> If <code className="ds-code">nums[start] &lt;= nums[mid]</code>, the <strong className="ds-strong">left half</strong> <code className="ds-code">[start..mid]</code> is sorted. Otherwise, the <strong className="ds-strong">right half</strong> <code className="ds-code">[mid..end]</code> is sorted.</div></li>
            <li><div><strong className="ds-strong">Range Test:</strong> If <code className="ds-code">target</code> lies inside the sorted half&apos;s min–max bounds, move into it; otherwise, move into the other half.</div></li>
          </ol>

          <div className="callout warn">
            <div className="callout-label">Edge Case — Why Duplicates Break Part I</div>
            Consider <code className="ds-code">[19, 19, 19, 2, 19, 19]</code> with <code className="ds-code">start = 0, mid = 2, end = 5</code>. Here{" "}
            <code className="ds-code">nums[start] == nums[mid] == nums[end] == 19</code>. The check{" "}
            <code className="ds-code">nums[start] &lt;= nums[mid]</code> evaluates to <code className="ds-code">true</code>, falsely claiming the left half is sorted when the pivot <code className="ds-code">2</code> is actually hiding on the right!
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Trim-Down Trick &amp; Rotation Variants</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li><strong className="ds-strong">Trim-Down for Duplicates:</strong> Since we already verified <code className="ds-code">nums[mid] != target</code>, when <code className="ds-code">nums[start] == nums[mid] &amp;&amp; nums[mid] == nums[end]</code>, neither <code className="ds-code">start</code> nor <code className="ds-code">end</code> can be the target. Safely shrink both: <code className="ds-code">start++; end--;</code> and <code className="ds-code">continue</code>.</li>
              <li><strong className="ds-strong">Find Minimum in Rotated Array:</strong> Take <code className="ds-code">min(ans, sortedHalfFirst)</code> and always move into the <strong className="ds-strong">unsorted half</strong> (where the rotation dip lives).</li>
              <li><strong className="ds-strong">Count Rotations:</strong> The number of right rotations equals the <strong className="ds-strong">index of the minimum element</strong>.</li>
            </ul>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 520 140">
              {[
                [25, 4, "0", "#3b82f6"],
                [90, 5, "1", "#3b82f6"],
                [155, 6, "2", "#3b82f6"],
                [220, 7, "3 (mid)", "#f59e0b"],
                [295, 0, "4", "#f43f5e"],
                [360, 1, "5", "#10b981"],
                [425, 2, "6", "#10b981"],
              ].map(([x, val, lbl, col]) => (
                <g key={lbl}>
                  <rect x={x} y="42" width="54" height="38" rx="6" fill="#18181c" stroke={col} strokeWidth="2" />
                  <text x={x + 27} y="66" textAnchor="middle" fill={col} fontSize="14" fontFamily="JetBrains Mono">{val}</text>
                  <text x={x + 27} y="97" textAnchor="middle" fill="#71717a" fontSize="10" fontFamily="JetBrains Mono">{lbl}</text>
                </g>
              ))}
              <rect x="20" y="16" width="258" height="20" rx="4" fill="rgba(59,130,246,0.12)" />
              <text x="149" y="30" textAnchor="middle" fill="#3b82f6" fontSize="11" fontFamily="JetBrains Mono">Sorted Left Half [4..7]</text>
              <rect x="290" y="16" width="194" height="20" rx="4" fill="rgba(244,63,94,0.12)" />
              <text x="387" y="30" textAnchor="middle" fill="#f43f5e" fontSize="11" fontFamily="JetBrains Mono">Unsorted Right (Pivot Dip)</text>
              <text x="260" y="126" textAnchor="middle" fill="#c4c4cc" fontSize="11" fontFamily="JetBrains Mono">
                target = 0 not in [4, 7) → discard left half → start = mid + 1
              </text>
            </svg>
            <figcaption>At mid = 3 (val = 7): left half [4..7] is sorted; target = 0 is outside [4, 7), so search right.</figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run (Part I) — nums = [4, 5, 6, 7, 0, 1, 2], target = 0</div>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr><th>Step</th><th>start</th><th>end</th><th>mid</th><th>nums[mid]</th><th>Sorted Half &amp; Range Check</th><th>Action</th></tr>
              </thead>
              <tbody>
                {[
                  ["1", "0", "6", "3", "7", "Left [4..7] sorted; 0 ∉ [4, 7)", "start = mid + 1 = 4"],
                  ["2", "4", "6", "5", "1", "Left [0..1] sorted; 0 ∈ [0, 1)", "end = mid - 1 = 4"],
                  ["3", "4", "4", "4", "0", "nums[mid] == target (0 == 0)", "return 4 ✓"],
                ].map(([st, s, e, m, v, chk, act]) => (
                  <tr key={st}>
                    <td style={{ color: tokens.accent5 }}>{st}</td>
                    <td><code className="ds-code">{s}</code></td>
                    <td><code className="ds-code">{e}</code></td>
                    <td style={{ color: tokens.accent }}>{m}</td>
                    <td><code className="ds-code">{v}</code></td>
                    <td style={{ color: "#c8d3e0", fontSize: 12 }}>{chk}</td>
                    <td style={{ color: tokens.accent3, fontSize: 12 }}>{act}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="ds-h3">Java Code — Part I (Distinct) &amp; Part II (Duplicates)</h3>
          <pre className="ds-pre"><code dangerouslySetInnerHTML={{ __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="cm">// Part I: Distinct elements — returns index or -1</span>
    <span class="kw">public int</span> <span class="fn">search</span>(<span class="kw">int</span>[] nums, <span class="kw">int</span> target) {
        <span class="kw">int</span> start = <span class="num">0</span>, end = nums.length - <span class="num">1</span>;
        <span class="kw">while</span> (start &lt;= end) {
            <span class="kw">int</span> mid = start + (end - start) / <span class="num">2</span>;
            <span class="kw">if</span> (nums[mid] == target) <span class="kw">return</span> mid;

            <span class="kw">if</span> (nums[start] &lt;= nums[mid]) { <span class="cm">// left half is sorted</span>
                <span class="kw">if</span> (target &gt;= nums[start] &amp;&amp; target &lt; nums[mid])
                    end = mid - <span class="num">1</span>;
                <span class="kw">else</span>
                    start = mid + <span class="num">1</span>;
            } <span class="kw">else</span> { <span class="cm">// right half is sorted</span>
                <span class="kw">if</span> (target &gt; nums[mid] &amp;&amp; target &lt;= nums[end])
                    start = mid + <span class="num">1</span>;
                <span class="kw">else</span>
                    end = mid - <span class="num">1</span>;
            }
        }
        <span class="kw">return</span> -<span class="num">1</span>;
    }

    <span class="cm">// Part II: With duplicates — returns true/false</span>
    <span class="kw">public boolean</span> <span class="fn">searchWithDuplicates</span>(<span class="kw">int</span>[] nums, <span class="kw">int</span> target) {
        <span class="kw">int</span> start = <span class="num">0</span>, end = nums.length - <span class="num">1</span>;
        <span class="kw">while</span> (start &lt;= end) {
            <span class="kw">int</span> mid = start + (end - start) / <span class="num">2</span>;
            <span class="kw">if</span> (nums[mid] == target) <span class="kw">return true</span>;

            <span class="cm">// Ambiguous case: cannot tell which half is sorted</span>
            <span class="kw">if</span> (nums[start] == nums[mid] &amp;&amp; nums[mid] == nums[end]) {
                start++;
                end--;
                <span class="kw">continue</span>;
            }

            <span class="kw">if</span> (nums[start] &lt;= nums[mid]) { <span class="cm">// left half is sorted</span>
                <span class="kw">if</span> (target &gt;= nums[start] &amp;&amp; target &lt; nums[mid])
                    end = mid - <span class="num">1</span>;
                <span class="kw">else</span>
                    start = mid + <span class="num">1</span>;
            } <span class="kw">else</span> { <span class="cm">// right half is sorted</span>
                <span class="kw">if</span> (target &gt; nums[mid] &amp;&amp; target &lt;= nums[end])
                    start = mid + <span class="num">1</span>;
                <span class="kw">else</span>
                    end = mid - <span class="num">1</span>;
            }
        }
        <span class="kw">return false</span>;
    }
}` }} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Variant</th><th>Time (Average)</th><th>Time (Worst)</th><th>Space</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Part I (Distinct)</td>
                <td><span className="tc tc-log">O(log n)</span></td>
                <td><span className="tc tc-log">O(log n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Part II (Duplicates)</td>
                <td><span className="tc tc-log">O(log n)</span></td>
                <td><span className="tc tc-n">O(n / 2) = O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
          <p className="ds-p" style={{ color: "#71717a", fontSize: 13 }}>
            Worst case O(n) in Part II occurs when almost all elements are identical (e.g. [1,1,1,1,2,1,1]) and the trim-down branch runs repeatedly.
          </p>
        </>
      ),
    },

    // ══════════════════════════════════════════════════════════════════
    // Q3: Aggressive Cows & Allocate Minimum Pages
    // ══════════════════════════════════════════════════════════════════
    {
      id: "bsiq3",
      labelText: "Question 03",
      labelColor: tokens.accent5,
      title: "Aggressive Cows & Allocate Minimum Pages",
      navLabel: "BS on Answer (2 Classics)",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Two classic <strong className="ds-strong">Binary Search on Answer</strong> problems where we binary search a derived numeric range rather than the input array:
            <br />
            <strong className="ds-strong">3A. Allocate Minimum Pages:</strong> Given <code className="ds-code">arr[i]</code> pages in the i-th book and <code className="ds-code">k</code> students, allocate contiguous books so every student gets ≥ 1 book, <strong className="ds-strong">minimizing the maximum pages</strong> assigned to any student (or <code className="ds-code">-1</code> if impossible).
            <br />
            <strong className="ds-strong">3B. Aggressive Cows:</strong> Given <code className="ds-code">stalls[i]</code> positions and <code className="ds-code">k</code> cows, place all cows so the <strong className="ds-strong">minimum distance</strong> between any two cows is <strong className="ds-strong">maximized</strong>.
          </div>

          <h3 className="ds-h3">Brute Force vs Optimal Progression</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>Brute Force — Linear Answer Scan</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Test every candidate value <code className="ds-code">x</code> from <code className="ds-code">start</code> to <code className="ds-code">end</code> one by one using a greedy check → <code className="ds-code">O(n · Range)</code>, which times out when <code className="ds-code">Range</code> reaches 10⁸.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Optimal — Binary Search on Answer</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Because feasibility is <strong className="ds-strong">monotonic</strong>, binary search the answer space <code className="ds-code">[start, end]</code> and run an <code className="ds-code">O(n)</code> greedy feasibility helper at each <code className="ds-code">mid</code>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — Two Opposite Monotonic Patterns</h3>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">3A. Allocate Pages (Min of Max):</strong> If books can be split with max limit <code className="ds-code">x</code>, they can also be split with <code className="ds-code">x + 1</code>. Search space is <code className="ds-code">F, F, ..., T, T, T</code> → find the <strong className="ds-strong">first True</strong>.
              <br />
              Bounds: <code className="ds-code">start = max(arr)</code> (1 book minimum), <code className="ds-code">end = sum(arr)</code> (all books to 1 student). Edge case: <code className="ds-code">if (k &gt; arr.length) return -1;</code>.
            </li>
            <li>
              <strong className="ds-strong">3B. Aggressive Cows (Max of Min):</strong> If <code className="ds-code">k</code> cows fit with min gap <code className="ds-code">d</code>, they also fit with <code className="ds-code">d - 1</code>. Search space is <code className="ds-code">T, T, T, F, ..., F</code> → find the <strong className="ds-strong">last True</strong>.
              <br />
              Bounds: <strong className="ds-strong">Sort <code className="ds-code">stalls[]</code> first!</strong> <code className="ds-code">start = min adjacent gap</code> (or <code className="ds-code">1</code>), <code className="ds-code">end = stalls[n - 1] - stalls[0]</code>.
            </li>
          </ul>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Why &amp; When Binary Search on Answer Works</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li><strong className="ds-strong">Keyword Signal:</strong> Phrases like <em>&quot;minimize the maximum&quot;</em> or <em>&quot;maximize the minimum&quot;</em> almost always point to Binary Search on Answer.</li>
              <li><strong className="ds-strong">Why sorting is mandatory in Aggressive Cows:</strong> Once sorted, if cow 3 is placed ≥ <code className="ds-code">mid</code> away from cow 2 (<code className="ds-code">lastPos</code>), it is automatically ≥ <code className="ds-code">mid</code> away from cow 1 too—making the greedy check <code className="ds-code">O(n)</code>.</li>
              <li><strong className="ds-strong">Why the final <code className="ds-code">ans</code> is always achievable:</strong> We only save <code className="ds-code">ans = mid</code> when <code className="ds-code">isPossible(mid)</code> returns <code className="ds-code">true</code>, and Binary Search converges right onto the exact boundary where feasibility flips.</li>
            </ul>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 520 155">
              {/* Top: Allocate Pages */}
              <text x="15" y="24" fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono">3A. Allocate Pages (Min of Max) — find FIRST True</text>
              {[
                [20, "90", "F", "#ef4444"],
                [90, "103", "F", "#ef4444"],
                [160, "112", "F", "#ef4444"],
                [230, "113", "T*", "#10b981"],
                [300, "117", "T", "#10b981"],
                [370, "146", "T", "#10b981"],
                [440, "203", "T", "#10b981"],
              ].map(([x, val, tf, col]) => (
                <g key={val}>
                  <rect x={x} y="34" width="60" height="30" rx="5" fill="#18181c" stroke={col} strokeWidth={tf === "T*" ? "2.5" : "1.5"} />
                  <text x={x + 30} y="53" textAnchor="middle" fill={col} fontSize="11" fontFamily="JetBrains Mono">{val} ({tf})</text>
                </g>
              ))}
              {/* Bottom: Aggressive Cows */}
              <text x="15" y="96" fill="#3b82f6" fontSize="11" fontFamily="JetBrains Mono">3B. Aggressive Cows (Max of Min) — find LAST True</text>
              {[
                [20, "1", "T", "#10b981"],
                [90, "2", "T", "#10b981"],
                [160, "3", "T*", "#10b981"],
                [230, "4", "F", "#ef4444"],
                [300, "5", "F", "#ef4444"],
                [370, "6", "F", "#ef4444"],
                [440, "8", "F", "#ef4444"],
              ].map(([x, val, tf, col]) => (
                <g key={val}>
                  <rect x={x} y="106" width="60" height="30" rx="5" fill="#18181c" stroke={col} strokeWidth={tf === "T*" ? "2.5" : "1.5"} />
                  <text x={x + 30} y="125" textAnchor="middle" fill={col} fontSize="11" fontFamily="JetBrains Mono">d={val} ({tf})</text>
                </g>
              ))}
            </svg>
            <figcaption>Monotonic search spaces: Allocate Pages targets the first True (113); Aggressive Cows targets the last True (3).</figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run — Allocate Pages: arr = [12, 34, 67, 90], k = 2 (Range [90, 203])</div>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr><th>Step</th><th>[start, end]</th><th>mid</th><th>Greedy Allocation</th><th>Feasible?</th><th>Action</th></tr>
              </thead>
              <tbody>
                {[
                  ["1", "[90, 203]", "146", "S1: [12,34,67]=113, S2: [90]", "Yes (2 ≤ 2)", "ans=146, end=145"],
                  ["2", "[90, 145]", "117", "S1: [12,34,67]=113, S2: [90]", "Yes (2 ≤ 2)", "ans=117, end=116"],
                  ["3", "[90, 116]", "103", "S1: [12,34]=46, S2: [67], S3: [90]", "No (3 > 2)", "start=104"],
                  ["4", "[104, 116]", "110", "S1: [12,34]=46, S2: [67], S3: [90]", "No (3 > 2)", "start=111"],
                  ["5", "[111, 116]", "113", "S1: [12,34,67]=113, S2: [90]", "Yes (2 ≤ 2)", "ans=113, end=112"],
                  ["6", "[111, 112]", "111", "Needs 3 students", "No (3 > 2)", "start=112 → 113 > 112 stop ✓"],
                ].map(([st, rng, m, alloc, f, act]) => (
                  <tr key={st}>
                    <td style={{ color: tokens.accent5 }}>{st}</td>
                    <td><code className="ds-code">{rng}</code></td>
                    <td style={{ color: tokens.accent }}>{m}</td>
                    <td style={{ color: "#c8d3e0", fontSize: 12 }}>{alloc}</td>
                    <td style={{ color: f.startsWith("Yes") ? tokens.accent3 : tokens.danger, fontSize: 12 }}>{f}</td>
                    <td style={{ color: "#c8d3e0", fontSize: 12 }}>{act}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="ds-h3">Java Code — 3A. Allocate Minimum Pages</h3>
          <pre className="ds-pre"><code dangerouslySetInnerHTML={{ __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span> <span class="fn">findPages</span>(<span class="kw">int</span>[] arr, <span class="kw">int</span> k) {
        <span class="kw">if</span> (k &gt; arr.length) <span class="kw">return</span> -<span class="num">1</span>; <span class="cm">// not enough books</span>

        <span class="kw">int</span> start = <span class="num">0</span>, end = <span class="num">0</span>;
        <span class="kw">for</span> (<span class="kw">int</span> pages : arr) {
            start = Math.<span class="fn">max</span>(start, pages); <span class="cm">// max single book</span>
            end += pages;                    <span class="cm">// sum of all pages</span>
        }

        <span class="kw">int</span> ans = -<span class="num">1</span>;
        <span class="kw">while</span> (start &lt;= end) {
            <span class="kw">int</span> mid = start + (end - start) / <span class="num">2</span>;
            <span class="kw">if</span> (<span class="fn">isAllocationPossible</span>(arr, mid, k)) {
                ans = mid;
                end = mid - <span class="num">1</span>;   <span class="cm">// try smaller max-pages</span>
            } <span class="kw">else</span> {
                start = mid + <span class="num">1</span>; <span class="cm">// need larger limit</span>
            }
        }
        <span class="kw">return</span> ans;
    }

    <span class="kw">private boolean</span> <span class="fn">isAllocationPossible</span>(<span class="kw">int</span>[] arr, <span class="kw">int</span> maxPages, <span class="kw">int</span> students) {
        <span class="kw">int</span> studentCount = <span class="num">1</span>, pages = <span class="num">0</span>;
        <span class="kw">for</span> (<span class="kw">int</span> book : arr) {
            pages += book;
            <span class="kw">if</span> (pages &gt; maxPages) {
                studentCount++;
                pages = book;
            }
            <span class="kw">if</span> (studentCount &gt; students) <span class="kw">return false</span>;
        }
        <span class="kw">return true</span>;
    }
}` }} /></pre>

          <h3 className="ds-h3">Java Code — 3B. Aggressive Cows</h3>
          <pre className="ds-pre"><code dangerouslySetInnerHTML={{ __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span> <span class="fn">aggressiveCows</span>(<span class="kw">int</span>[] stalls, <span class="kw">int</span> k) {
        Arrays.<span class="fn">sort</span>(stalls);
        <span class="kw">int</span> n = stalls.length;

        <span class="kw">int</span> start = Integer.MAX_VALUE;
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; n - <span class="num">1</span>; i++) {
            start = Math.<span class="fn">min</span>(start, stalls[i + <span class="num">1</span>] - stalls[i]);
        }
        <span class="kw">int</span> end = stalls[n - <span class="num">1</span>] - stalls[<span class="num">0</span>];

        <span class="kw">int</span> ans = -<span class="num">1</span>;
        <span class="kw">while</span> (start &lt;= end) {
            <span class="kw">int</span> mid = start + (end - start) / <span class="num">2</span>;
            <span class="kw">if</span> (<span class="fn">canPlaceCows</span>(stalls, mid, k)) {
                ans = mid;
                start = mid + <span class="num">1</span>; <span class="cm">// try larger min-distance</span>
            } <span class="kw">else</span> {
                end = mid - <span class="num">1</span>;   <span class="cm">// distance too large</span>
            }
        }
        <span class="kw">return</span> ans;
    }

    <span class="kw">private boolean</span> <span class="fn">canPlaceCows</span>(<span class="kw">int</span>[] stalls, <span class="kw">int</span> minDist, <span class="kw">int</span> cows) {
        <span class="kw">int</span> count = <span class="num">1</span>, lastPos = stalls[<span class="num">0</span>];
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt; stalls.length; i++) {
            <span class="kw">if</span> (stalls[i] - lastPos &gt;= minDist) {
                count++;
                lastPos = stalls[i];
            }
            <span class="kw">if</span> (count &gt;= cows) <span class="kw">return true</span>;
        }
        <span class="kw">return false</span>;
    }
}` }} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Problem</th><th>Time</th><th>Space</th><th>Search Space K</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Allocate Minimum Pages</td>
                <td><span className="tc tc-nlogn">O(n + n log K)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td style={{ color: "#71717a", fontSize: 12 }}>sum(arr) - max(arr) + 1</td>
              </tr>
              <tr>
                <td>Aggressive Cows</td>
                <td><span className="tc tc-nlogn">O(n log n + n log K)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td style={{ color: "#71717a", fontSize: 12 }}>stalls[n-1] - stalls[0]</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ══════════════════════════════════════════════════════════════════
    // Q4: Median of Two Sorted Arrays
    // ══════════════════════════════════════════════════════════════════
    {
      id: "bsiq4",
      labelText: "Question 04",
      labelColor: tokens.accent5,
      title: "Median of Two Sorted Arrays",
      navLabel: "Median of 2 Sorted Arrays",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given two sorted arrays <code className="ds-code">nums1</code> (size <code className="ds-code">n1</code>) and <code className="ds-code">nums2</code> (size <code className="ds-code">n2</code>), return the{" "}
            <strong className="ds-strong">median</strong> of the two sorted arrays in{" "}
            <code className="ds-code">O(log(min(n1, n2)))</code> time.
          </div>

          <h3 className="ds-h3">Brute Force vs Optimal Progression</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>Brute Force — Merge Arrays O(n1 + n2)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Merge both sorted arrays into a new array of size <code className="ds-code">n1 + n2</code> (or use two pointers to count up to the middle). Takes linear time—violates the logarithmic requirement.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Optimal — Binary Search on Partition Cut</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Instead of merging, binary search <strong className="ds-strong">where to cut</strong> the smaller array so that the combined Left Half and Right Half are perfectly balanced and ordered.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — Valid Partition Cut</h3>
          <p className="ds-p">
            Let <code className="ds-code">N = n1 + n2</code>. We want a partition with <code className="ds-code">N / 2</code> elements on the left and <code className="ds-code">N - N / 2</code> elements on the right. If we take <code className="ds-code">cut1</code> elements from <code className="ds-code">nums1</code>, we must take <code className="ds-code">cut2 = N / 2 - cut1</code> elements from <code className="ds-code">nums2</code>.
          </p>
          <p className="ds-p">
            This creates four boundary values around the cuts: <code className="ds-code">l1, l2</code> (max of left halves) and <code className="ds-code">r1, r2</code> (min of right halves). Since both arrays are already sorted (<code className="ds-code">l1 ≤ r1</code> and <code className="ds-code">l2 ≤ r2</code>), the cut is <strong className="ds-strong">valid</strong> if and only if:
          </p>
          <div className="callout proof">
            <div className="callout-label">Valid Cut Condition &amp; Median Formula</div>
            <code className="ds-code">l1 &lt;= r2 &amp;&amp; l2 &lt;= r1</code>
            <br />• <strong className="ds-strong">Odd N:</strong> Left half has <code className="ds-code">floor(N/2)</code> elements, so the middle element is the smallest element on the right → <code className="ds-code">Math.min(r1, r2)</code>.
            <br />• <strong className="ds-strong">Even N:</strong> Average of the two middle elements → <code className="ds-code">(Math.max(l1, l2) + Math.min(r1, r2)) / 2.0</code>.
            <br />• <strong className="ds-strong">If l1 &gt; r2:</strong> Too many elements taken from <code className="ds-code">nums1</code> → <code className="ds-code">end = cut1 - 1</code>.
            <br />• <strong className="ds-strong">If l2 &gt; r1:</strong> Too few elements taken from <code className="ds-code">nums1</code> → <code className="ds-code">start = cut1 + 1</code>.
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Edge Cases &amp; Pitfalls</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li><strong className="ds-strong">Always search the smaller array:</strong> If <code className="ds-code">nums1.length &gt; nums2.length</code>, swap them via <code className="ds-code">return findMedianSortedArrays(nums2, nums1);</code>. This guarantees <code className="ds-code">O(log(min(n1, n2)))</code> and prevents <code className="ds-code">cut2</code> from going negative or out of bounds.</li>
              <li><strong className="ds-strong">Sentinel values for empty sides:</strong> When <code className="ds-code">cut == 0</code>, set <code className="ds-code">l = Integer.MIN_VALUE</code>. When <code className="ds-code">cut == n</code>, set <code className="ds-code">r = Integer.MAX_VALUE</code>.</li>
              <li><strong className="ds-strong">Float division:</strong> Divide by <code className="ds-code">2.0</code> (not <code className="ds-code">2</code>) for even <code className="ds-code">N</code> so Java returns a <code className="ds-code">double</code> without truncating <code className="ds-code">.5</code>.</li>
            </ul>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 520 155">
              <text x="15" y="28" fill="#71717a" fontSize="11" fontFamily="JetBrains Mono">nums1:</text>
              {[
                [70, "2", "#3b82f6"],
                [130, "4 (l1)", "#3b82f6"],
                [210, "9 (r1)", "#10b981"],
                [270, "12", "#10b981"],
              ].map(([x, val, col]) => (
                <g key={val}>
                  <rect x={x} y="10" width="54" height="30" rx="5" fill="#18181c" stroke={col} strokeWidth="1.5" />
                  <text x={x + 27} y="29" textAnchor="middle" fill={col} fontSize="11" fontFamily="JetBrains Mono">{val}</text>
                </g>
              ))}
              <line x1="196" y1="6" x2="196" y2="108" stroke="#f43f5e" strokeDasharray="4 4" strokeWidth="2" />
              <text x="196" y="122" textAnchor="middle" fill="#f43f5e" fontSize="10" fontFamily="JetBrains Mono">cut1 = 2, cut2 = 2</text>

              <text x="15" y="80" fill="#71717a" fontSize="11" fontFamily="JetBrains Mono">nums2:</text>
              {[
                [70, "5", "#3b82f6"],
                [130, "6 (l2)", "#3b82f6"],
                [210, "8 (r2)", "#10b981"],
                [270, "13", "#10b981"],
              ].map(([x, val, col]) => (
                <g key={val}>
                  <rect x={x} y="62" width="54" height="30" rx="5" fill="#18181c" stroke={col} strokeWidth="1.5" />
                  <text x={x + 27} y="81" textAnchor="middle" fill={col} fontSize="11" fontFamily="JetBrains Mono">{val}</text>
                </g>
              ))}

              <rect x="345" y="18" width="160" height="68" rx="6" fill="rgba(16,185,129,0.08)" stroke="#10b981" strokeWidth="1" />
              <text x="425" y="38" textAnchor="middle" fill="#10b981" fontSize="11" fontFamily="JetBrains Mono">l1 (4) ≤ r2 (8) ✓</text>
              <text x="425" y="55" textAnchor="middle" fill="#10b981" fontSize="11" fontFamily="JetBrains Mono">l2 (6) ≤ r1 (9) ✓</text>
              <text x="425" y="74" textAnchor="middle" fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono">(6 + 8) / 2.0 = 7.0</text>
            </svg>
            <figcaption>Partitioning nums1=[2,4,9,12] and nums2=[5,6,8,13] at cut1=2, cut2=2 gives a valid cut.</figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run — nums1 = [2, 4, 9, 12], nums2 = [5, 6, 8, 13] (N = 8, N/2 = 4)</div>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr><th>Step</th><th>[start, end]</th><th>cut1</th><th>cut2</th><th>l1, l2</th><th>r1, r2</th><th>Check &amp; Result</th></tr>
              </thead>
              <tbody>
                {[
                  ["1", "[0, 4]", "2", "2", "4, 6", "9, 8", "4 ≤ 8 && 6 ≤ 9 ✓ → (max(4,6)+min(9,8))/2.0 = 7.0"],
                ].map(([st, rng, c1, c2, l, r, res]) => (
                  <tr key={st}>
                    <td style={{ color: tokens.accent5 }}>{st}</td>
                    <td><code className="ds-code">{rng}</code></td>
                    <td style={{ color: tokens.accent }}>{c1}</td>
                    <td style={{ color: tokens.accent2 }}>{c2}</td>
                    <td><code className="ds-code">{l}</code></td>
                    <td><code className="ds-code">{r}</code></td>
                    <td style={{ color: tokens.accent3, fontSize: 12 }}>{res}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="ds-h3">Java Code</h3>
          <pre className="ds-pre"><code dangerouslySetInnerHTML={{ __html: `<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public double</span> <span class="fn">findMedianSortedArrays</span>(<span class="kw">int</span>[] nums1, <span class="kw">int</span>[] nums2) {
        <span class="cm">// Ensure nums1 is the smaller array</span>
        <span class="kw">if</span> (nums1.length &gt; nums2.length) {
            <span class="kw">return</span> <span class="fn">findMedianSortedArrays</span>(nums2, nums1);
        }

        <span class="kw">int</span> n1 = nums1.length, n2 = nums2.length;
        <span class="kw">int</span> N = n1 + n2;
        <span class="kw">int</span> start = <span class="num">0</span>, end = n1;

        <span class="kw">while</span> (start &lt;= end) {
            <span class="kw">int</span> cut1 = start + (end - start) / <span class="num">2</span>;
            <span class="kw">int</span> cut2 = N / <span class="num">2</span> - cut1;

            <span class="kw">int</span> l1 = (cut1 == <span class="num">0</span>) ? Integer.MIN_VALUE : nums1[cut1 - <span class="num">1</span>];
            <span class="kw">int</span> l2 = (cut2 == <span class="num">0</span>) ? Integer.MIN_VALUE : nums2[cut2 - <span class="num">1</span>];
            <span class="kw">int</span> r1 = (cut1 == n1) ? Integer.MAX_VALUE : nums1[cut1];
            <span class="kw">int</span> r2 = (cut2 == n2) ? Integer.MAX_VALUE : nums2[cut2];

            <span class="kw">if</span> (l1 &lt;= r2 &amp;&amp; l2 &lt;= r1) {
                <span class="kw">if</span> (N % <span class="num">2</span> != <span class="num">0</span>) {
                    <span class="kw">return</span> (<span class="kw">double</span>) Math.<span class="fn">min</span>(r1, r2);
                } <span class="kw">else</span> {
                    <span class="kw">return</span> (Math.<span class="fn">max</span>(l1, l2) + Math.<span class="fn">min</span>(r1, r2)) / <span class="num">2.0</span>;
                }
            } <span class="kw">else if</span> (l1 &gt; r2) {
                end = cut1 - <span class="num">1</span>;
            } <span class="kw">else</span> {
                start = cut1 + <span class="num">1</span>;
            }
        }
        <span class="kw">return</span> <span class="num">0.0</span>;
    }
}` }} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time</th><th>Space</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Merge Two Arrays</td>
                <td><span className="tc tc-n">O(n1 + n2)</span></td>
                <td><span className="tc tc-n">O(n1 + n2)</span></td>
              </tr>
              <tr>
                <td>Binary Search on Partition</td>
                <td><span className="tc tc-log">O(log(min(n1, n2)))</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
