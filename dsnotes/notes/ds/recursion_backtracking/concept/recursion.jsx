import React from "react";
import { tokens } from "../../../../tokens";

export const recursionTab = {
  id: "recursion",
  label: "Recursion",
  colorVar: tokens.accent5,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "rec1",
      labelText: "Section 01",
      labelColor: tokens.accent5,
      title: "Call Stack Anatomy (Expanding & Unwinding)",
      navLabel: "Call Stack Anatomy",
      render: () => (
        <>
          <p className="ds-p">
            Every recursive function in Java runs on the{" "}
            <strong className="ds-strong">JVM Call Stack</strong> — a{" "}
            <strong className="ds-strong">LIFO (Last-In, First-Out)</strong>{" "}
            stack of activation records called{" "}
            <strong className="ds-strong">Stack Frames</strong>. Each call gets
            its own isolated copy of parameters, local variables, and the{" "}
            <strong className="ds-strong">return address</strong> (where to
            resume once the call finishes).
          </p>

          <div className="callout info">
            <div className="callout-label">ShashCode Intuition — Two Phases of Every Recursive Call</div>
            Think of recursion as a two-way elevator ride:
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Phase 1 — Expanding (Going Down):</strong>{" "}
                Frames are pushed onto the call stack until the{" "}
                <code className="ds-code">base case</code> is reached. Work
                written <em>before</em> the recursive call executes on the way down.
              </li>
              <li>
                <strong className="ds-strong">Phase 2 — Unwinding (Coming Up):</strong>{" "}
                Once the base case returns, frames pop one by one in reverse
                order. Work written <em>after</em> the recursive call executes on
                the way back up.
              </li>
            </ul>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 540 230">
              {/* Stack container */}
              <rect x="28" y="18" width="210" height="196" rx="8" fill="#0f131d" stroke="#252b3d" strokeWidth="1.5" />
              <text x="133" y="36" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">
                JVM CALL STACK (LIFO)
              </text>

              {/* Stack frames bottom to top */}
              <rect x="44" y="168" width="178" height="34" rx="6" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.4" />
              <text x="133" y="189" textAnchor="middle" fill={tokens.accent2} fontSize="11" fontFamily="JetBrains Mono">
                fact(4) → 4 * fact(3)
              </text>

              <rect x="44" y="128" width="178" height="34" rx="6" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.4" />
              <text x="133" y="149" textAnchor="middle" fill={tokens.accent2} fontSize="11" fontFamily="JetBrains Mono">
                fact(3) → 3 * fact(2)
              </text>

              <rect x="44" y="88" width="178" height="34" rx="6" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.4" />
              <text x="133" y="109" textAnchor="middle" fill={tokens.accent2} fontSize="11" fontFamily="JetBrains Mono">
                fact(2) → 2 * fact(1)
              </text>

              <rect x="44" y="48" width="178" height="34" rx="6" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.8" />
              <text x="133" y="69" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono">
                fact(1) → returns 1 (Base)
              </text>

              {/* Push / Pop arrows */}
              <line x1="258" y1="185" x2="258" y2="58" stroke={tokens.accent5} strokeWidth="1.6" />
              <polygon points="258,52 253,62 263,62" fill={tokens.accent5} />
              <text x="270" y="122" fill={tokens.accent5} fontSize="10" fontFamily="JetBrains Mono">
                PUSH (Expand)
              </text>

              {/* Unwind side */}
              <rect x="365" y="48" width="150" height="34" rx="6" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.2" />
              <text x="440" y="69" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono">
                returns 1
              </text>

              <rect x="365" y="88" width="150" height="34" rx="6" fill="#1a1f2e" stroke={tokens.accent} strokeWidth="1.2" />
              <text x="440" y="109" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono">
                2 * 1 = 2
              </text>

              <rect x="365" y="128" width="150" height="34" rx="6" fill="#1a1f2e" stroke={tokens.accent} strokeWidth="1.2" />
              <text x="440" y="149" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono">
                3 * 2 = 6
              </text>

              <rect x="365" y="168" width="150" height="34" rx="6" fill="#1a1f2e" stroke={tokens.accent} strokeWidth="1.6" />
              <text x="440" y="189" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono">
                4 * 6 = 24
              </text>

              <line x1="348" y1="58" x2="348" y2="185" stroke={tokens.accent3} strokeWidth="1.6" />
              <polygon points="348,191 343,181 353,181" fill={tokens.accent3} />
              <text x="440" y="34" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono">
                POP (Unwind)
              </text>
            </svg>
            <figcaption>
              Call stack for <code className="ds-code">fact(4)</code>: 4 frames
              are pushed during expansion (<code className="ds-code">O(n)</code>{" "}
              stack space) and resolved in reverse order during unwinding.
            </figcaption>
          </div>

          <div className="callout warn">
            <div className="callout-label">Pitfall — StackOverflowError</div>
            If the base case is missing or the recursive step never moves
            toward the base case (e.g., <code className="ds-code">fact(n)</code>{" "}
            calling <code className="ds-code">fact(n)</code> or{" "}
            <code className="ds-code">n + 1</code>), frames keep pushing until
            the JVM stack limit (~10⁴ frames) is exhausted, throwing{" "}
            <code className="ds-code">java.lang.StackOverflowError</code>.
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "rec2",
      labelText: "Section 02",
      labelColor: tokens.accent5,
      title: "Base Case + The Recursive Leap of Faith",
      navLabel: "Leap of Faith",
      render: () => (
        <>
          <p className="ds-p">
            Trying to mentally trace every nested call for a tree or array
            problem causes instant brain overload. Instead, design every
            recursive function using{" "}
            <strong className="ds-strong">ShashCode&apos;s 3-Step Leap of Faith</strong>:
          </p>

          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">1. Base Case (Smallest Valid / Invalid Input):</strong>{" "}
                Define when recursion MUST stop and return immediately without
                making another call.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">2. Trust the Leap of Faith (Subproblem):</strong>{" "}
                Assume your function <em>already works</em> for a strictly
                smaller input (e.g., <code className="ds-code">n - 1</code> or{" "}
                <code className="ds-code">idx + 1</code>). Do not trace how!
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">3. Small Work (Self-Work):</strong>{" "}
                Combine the subproblem&apos;s returned answer with the current
                element&apos;s contribution (either before or after the recursive
                call).
              </div>
            </li>
          </ol>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">TAIL RECURSION (WORK BEFORE CALL)</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                Prints <code className="ds-code">N → 1</code> while{" "}
                <strong className="ds-strong">pushing</strong> frames:
              </p>
              <div className="formula" style={{ margin: 0, fontSize: 12 }}>
                print(n); f(n - 1);
              </div>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>HEAD RECURSION (WORK AFTER CALL)</h4>
              <p className="ds-p" style={{ marginBottom: 6 }}>
                Prints <code className="ds-code">1 → N</code> while{" "}
                <strong className="ds-strong">unwinding</strong> frames:
              </p>
              <div className="formula" style={{ margin: 0, fontSize: 12 }}>
                f(n - 1); print(n);
              </div>
            </div>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Reverse an array in-place using Leap of Faith</span>{"\n"}
              <span className="kw">static void</span> <span className="fn">reverse</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> l, <span className="kw">int</span> r) {"{\n"}
              {"  "}<span className="kw">if</span> (l &gt;= r) <span className="kw">return</span>; <span className="cm">// 1. Base case</span>{"\n"}
              {"  "}<span className="kw">int</span> tmp = arr[l]; arr[l] = arr[r]; arr[r] = tmp; <span className="cm">// 3. Small work</span>{"\n"}
              {"  "}<span className="fn">reverse</span>(arr, l + <span className="num">1</span>, r - <span className="num">1</span>); <span className="cm">// 2. Leap of faith on inner subarray</span>{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "rec3",
      labelText: "Section 03",
      labelColor: tokens.accent5,
      title: "Include / Exclude Pattern — Subsequences Tree",
      navLabel: "Include / Exclude",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">subsequence</strong> keeps relative
            order of characters (not necessarily contiguous). For a string of
            length <code className="ds-code">n</code>, each character has{" "}
            <strong className="ds-strong">2 choices</strong>: either{" "}
            <span style={{ color: tokens.accent3 }}>Include (Pick)</span> it or{" "}
            <span style={{ color: tokens.accent5 }}>Exclude (No-Pick)</span> it —
            producing <code className="ds-code">2ⁿ</code> total subsequences at
            the leaves of the recursion tree.
          </p>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 250">
              {/* Level 0 -> Level 1 */}
              <line x1="280" y1="34" x2="145" y2="82" stroke={tokens.accent3} strokeWidth="1.5" />
              <line x1="280" y1="34" x2="415" y2="82" stroke={tokens.accent5} strokeWidth="1.5" />
              <text x="195" y="53" fill={tokens.accent3} fontSize="9" fontFamily="JetBrains Mono">+a</text>
              <text x="355" y="53" fill={tokens.accent5} fontSize="9" fontFamily="JetBrains Mono">-a</text>

              {/* Level 1 -> Level 2 */}
              <line x1="145" y1="106" x2="80" y2="148" stroke={tokens.accent3} strokeWidth="1.4" />
              <line x1="145" y1="106" x2="210" y2="148" stroke={tokens.accent5} strokeWidth="1.4" />
              <line x1="415" y1="106" x2="350" y2="148" stroke={tokens.accent3} strokeWidth="1.4" />
              <line x1="415" y1="106" x2="480" y2="148" stroke={tokens.accent5} strokeWidth="1.4" />

              {/* Level 2 -> Level 3 (8 leaves) */}
              {[
                { px: 80, cx: 42, inc: true },
                { px: 80, cx: 112, inc: false },
                { px: 210, cx: 178, inc: true },
                { px: 210, cx: 244, inc: false },
                { px: 350, cx: 314, inc: true },
                { px: 350, cx: 382, inc: false },
                { px: 480, cx: 448, inc: true },
                { px: 480, cx: 516, inc: false },
              ].map((e, idx) => (
                <line
                  key={idx}
                  x1={e.px}
                  y1="172"
                  x2={e.cx}
                  y2="206"
                  stroke={e.inc ? tokens.accent3 : tokens.accent5}
                  strokeWidth="1.2"
                />
              ))}

              {/* Root */}
              <rect x="235" y="10" width="90" height="26" rx="6" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.5" />
              <text x="280" y="27" textAnchor="middle" fill={tokens.accent2} fontSize="11" fontFamily="JetBrains Mono">
                (0, &quot;&quot;)
              </text>

              {/* Level 1 */}
              <rect x="105" y="82" width="80" height="24" rx="6" fill="#1a1f2e" stroke={tokens.accent} strokeWidth="1.3" />
              <text x="145" y="98" textAnchor="middle" fill={tokens.text} fontSize="10" fontFamily="JetBrains Mono">
                (1, &quot;a&quot;)
              </text>

              <rect x="375" y="82" width="80" height="24" rx="6" fill="#1a1f2e" stroke={tokens.accent} strokeWidth="1.3" />
              <text x="415" y="98" textAnchor="middle" fill={tokens.text} fontSize="10" fontFamily="JetBrains Mono">
                (1, &quot;&quot;)
              </text>

              {/* Level 2 */}
              {[
                { x: 80, lbl: '(2, "ab")' },
                { x: 210, lbl: '(2, "a")' },
                { x: 350, lbl: '(2, "b")' },
                { x: 480, lbl: '(2, "")' },
              ].map((n, i) => (
                <g key={i}>
                  <rect x={n.x - 38} y="148" width="76" height="24" rx="5" fill="#1a1f2e" stroke="#252b3d" strokeWidth="1.2" />
                  <text x={n.x} y="164" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono">
                    {n.lbl}
                  </text>
                </g>
              ))}

              {/* Level 3 Leaves */}
              {[
                { x: 42, lbl: '"abc"' },
                { x: 112, lbl: '"ab"' },
                { x: 178, lbl: '"ac"' },
                { x: 244, lbl: '"a"' },
                { x: 314, lbl: '"bc"' },
                { x: 382, lbl: '"b"' },
                { x: 448, lbl: '"c"' },
                { x: 516, lbl: '""' },
              ].map((leaf, i) => (
                <g key={i}>
                  <rect x={leaf.x - 27} y="206" width="54" height="24" rx="5" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.3" />
                  <text x={leaf.x} y="222" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono">
                    {leaf.lbl}
                  </text>
                </g>
              ))}
            </svg>
            <figcaption>
              Include / Exclude recursion tree for <code className="ds-code">&quot;abc&quot;</code>:
              green branches include <code className="ds-code">s.charAt(idx)</code>, rose branches
              exclude it. All <code className="ds-code">2³ = 8</code> subsequences appear at depth{" "}
              <code className="ds-code">idx == n</code>.
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">
              ShashCode Complexity Note — String Concatenation vs StringBuilder
            </div>
            Passing <code className="ds-code">cur + s.charAt(idx)</code> creates
            a new <code className="ds-code">String</code> of length{" "}
            <code className="ds-code">O(n)</code> at every node, giving{" "}
            <code className="ds-code">O(n · 2ⁿ)</code> time. Using a single{" "}
            <code className="ds-code">StringBuilder</code> with{" "}
            <code className="ds-code">append</code> /{" "}
            <code className="ds-code">deleteCharAt</code> avoids intermediate
            string allocations (still <code className="ds-code">O(n · 2ⁿ)</code>{" "}
            when copying leaves into the result list, and{" "}
            <code className="ds-code">O(n)</code> auxiliary stack space).
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Print all subsequences of String s — O(n * 2^n) time, O(n) stack</span>{"\n"}
              <span className="kw">static void</span> <span className="fn">subseq</span>(<span className="type">String</span> s, <span className="kw">int</span> idx, <span className="type">StringBuilder</span> cur, <span className="type">List</span>&lt;<span className="type">String</span>&gt; ans) {"{\n"}
              {"  "}<span className="kw">if</span> (idx == s.<span className="fn">length</span>()) {"{\n"}
              {"    "}ans.<span className="fn">add</span>(cur.<span className="fn">toString</span>());{"\n"}
              {"    "}<span className="kw">return</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="cm">// Choice 1: Include s.charAt(idx)</span>{"\n"}
              {"  "}cur.<span className="fn">append</span>(s.<span className="fn">charAt</span>(idx));{"\n"}
              {"  "}<span className="fn">subseq</span>(s, idx + <span className="num">1</span>, cur, ans);{"\n"}
              {"  "}cur.<span className="fn">deleteCharAt</span>(cur.<span className="fn">length</span>() - <span className="num">1</span>); <span className="cm">// undo</span>{"\n\n"}
              {"  "}<span className="cm">// Choice 2: Exclude s.charAt(idx)</span>{"\n"}
              {"  "}<span className="fn">subseq</span>(s, idx + <span className="num">1</span>, cur, ans);{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "rec4",
      labelText: "Section 04",
      labelColor: tokens.accent5,
      title: "Subsets & Permutations (boolean[] used vs Swap)",
      navLabel: "Subsets & Permutations",
      render: () => (
        <>
          <p className="ds-p">
            While <strong className="ds-strong">Subsets</strong> (combinations)
            only care about <em>which</em> elements are picked (order doesn&apos;t
            matter → <code className="ds-code">2ⁿ</code> outcomes),{" "}
            <strong className="ds-strong">Permutations</strong> care about{" "}
            <em>arrangement</em> (<code className="ds-code">n!</code> outcomes).
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Extra Space</th>
                <th>Time</th>
                <th>When to Use</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">boolean[] used</strong></td>
                <td><span className="tc tc-n">O(n) used + O(n) cur</span></td>
                <td><span className="tc tc-bad">O(n · n!)</span></td>
                <td>Easy to extend to Permutations II (with duplicates) &amp; lexicographical order</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">In-Place Swap</strong></td>
                <td><span className="tc tc-n">O(n) Stack only</span></td>
                <td><span className="tc tc-bad">O(n · n!)</span></td>
                <td>Zero auxiliary array; swaps <code className="ds-code">nums[idx]</code> with <code className="ds-code">nums[i]</code> for <code className="ds-code">i &gt;= idx</code></td>
              </tr>
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">
              Handling Duplicates — Subsets II &amp; Permutations II
            </div>
            Always <strong className="ds-strong">sort</strong> the array first!
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Subsets II:</strong> In the loop{" "}
                <code className="ds-code">for (int i = start; i &lt; n; i++)</code>,
                skip duplicates at the same recursion level:{" "}
                <code className="ds-code">if (i &gt; start &amp;&amp; nums[i] == nums[i - 1]) continue;</code>
              </li>
              <li>
                <strong className="ds-strong">Permutations II:</strong> With{" "}
                <code className="ds-code">boolean[] used</code>, skip if{" "}
                <code className="ds-code">i &gt; 0 &amp;&amp; nums[i] == nums[i - 1] &amp;&amp; !used[i - 1]</code>{" "}
                (ensures identical elements are only picked in left-to-right order).
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Method 1: Permutations with boolean[] used</span>{"\n"}
              <span className="kw">void</span> <span className="fn">permUsed</span>(<span className="kw">int</span>[] nums, <span className="kw">boolean</span>[] used, <span className="type">List</span>&lt;<span className="type">Integer</span>&gt; cur, <span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="type">Integer</span>&gt;&gt; ans) {"{\n"}
              {"  "}<span className="kw">if</span> (cur.<span className="fn">size</span>() == nums.length) {"{ ans."}
              <span className="fn">add</span>(<span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;(cur)); <span className="kw">return</span>; {"}\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; nums.length; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (used[i]) <span className="kw">continue</span>;{"\n"}
              {"    "}used[i] = <span className="kw">true</span>; cur.<span className="fn">add</span>(nums[i]);{"\n"}
              {"    "}<span className="fn">permUsed</span>(nums, used, cur, ans);{"\n"}
              {"    "}cur.<span className="fn">remove</span>(cur.<span className="fn">size</span>() - <span className="num">1</span>); used[i] = <span className="kw">false</span>;{"\n"}
              {"  }\n"}
              {"}\n\n"}
              <span className="cm">// Method 2: Permutations with In-Place Swap (no boolean[] array)</span>{"\n"}
              <span className="kw">void</span> <span className="fn">permSwap</span>(<span className="kw">int</span>[] nums, <span className="kw">int</span> idx, <span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="type">Integer</span>&gt;&gt; ans) {"{\n"}
              {"  "}<span className="kw">if</span> (idx == nums.length) {"{\n"}
              {"    "}<span className="type">List</span>&lt;<span className="type">Integer</span>&gt; list = <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> x : nums) list.<span className="fn">add</span>(x);{"\n"}
              {"    "}ans.<span className="fn">add</span>(list); <span className="kw">return</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = idx; i &lt; nums.length; i++) {"{\n"}
              {"    "}<span className="fn">swap</span>(nums, idx, i);{"\n"}
              {"    "}<span className="fn">permSwap</span>(nums, idx + <span className="num">1</span>, ans);{"\n"}
              {"    "}<span className="fn">swap</span>(nums, idx, i); <span className="cm">// restore original order</span>{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
