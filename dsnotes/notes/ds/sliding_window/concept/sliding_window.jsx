import React from "react";
import { tokens } from "../../../../tokens";

export const slidingWindowTab = {
  id: "slidingWindow",
  label: "Sliding Window",
  colorVar: tokens.accent3,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "sw1",
      labelText: "Section 01",
      labelColor: tokens.accent3,
      title: "Fixed-Size Sliding Window ([i, j] with j - i + 1 == k)",
      navLabel: "Fixed Window",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Fixed-Size Sliding Window</strong> processes
            every contiguous subarray (or substring) of exact length{" "}
            <code className="ds-code">k</code> in <span className="tc tc-n">O(n)</span>{" "}
            time instead of <span className="tc tc-bad">O(n · k)</span>. Think of a{" "}
            <strong className="ds-strong">train window</strong> moving along a platform:
            as the window shifts one step right, you don&apos;t recount everyone inside —
            you just <strong className="ds-strong">add the 1 person entering</strong> at{" "}
            <code className="ds-code">j</code> and{" "}
            <strong className="ds-strong">subtract the 1 person leaving</strong> at{" "}
            <code className="ds-code">i</code>.
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 640 165" width="100%" style={{ maxWidth: 640 }}>
              <text x="320" y="18" textAnchor="middle" fill="var(--text2)" fontSize="11" fontWeight="600">
                Array [2, 5, 1, 8, 2, 9, 1], k = 3 — Sliding [i, j] one step right
              </text>

              {[2, 5, 1, 8, 2, 9, 1].map((val, idx) => {
                const x = 68 + idx * 74;
                const inWin = idx >= 2 && idx <= 4;
                const leaving = idx === 1;
                const entering = idx === 4;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="44"
                      width="62"
                      height="42"
                      rx="6"
                      fill={
                        entering
                          ? "rgba(16,185,129,0.22)"
                          : inWin
                          ? "rgba(59,130,246,0.18)"
                          : leaving
                          ? "rgba(239,68,68,0.15)"
                          : "var(--surface2)"
                      }
                      stroke={
                        entering
                          ? "var(--accent3)"
                          : inWin
                          ? "var(--accent2)"
                          : leaving
                          ? "var(--danger)"
                          : "var(--border)"
                      }
                      strokeWidth={inWin || leaving ? "1.8" : "1"}
                    />
                    <text x={x + 31} y="70" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
                      {val}
                    </text>
                    <text x={x + 31} y="102" textAnchor="middle" fill="var(--text3)" fontSize="10">
                      idx {idx}
                    </text>
                  </g>
                );
              })}

              {/* Window bracket [i=2, j=4] */}
              <rect x="212" y="38" width="218" height="54" rx="8" fill="none" stroke="var(--accent3)" strokeWidth="2" strokeDasharray="5,3" />
              <text x="173" y="124" textAnchor="middle" fill="var(--danger)" fontSize="10.5" fontWeight="700">
                - arr[1] (5) leaves
              </text>
              <text x="247" y="142" textAnchor="middle" fill="var(--accent3)" fontSize="11" fontWeight="700">
                i = 2
              </text>
              <text x="395" y="142" textAnchor="middle" fill="var(--accent3)" fontSize="11" fontWeight="700">
                j = 4
              </text>
              <text x="321" y="142" textAnchor="middle" fill="var(--text2)" fontSize="10.5">
                j - i + 1 == 3
              </text>
              <text x="470" y="124" textAnchor="middle" fill="var(--accent3)" fontSize="10.5" fontWeight="700">
                + arr[4] (2) enters
              </text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Universal [i, j] Fixed Window Template</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Window size formula:</strong>{" "}
                <code className="ds-code">j - i + 1</code> (both endpoints inclusive).
              </li>
              <li>
                <strong className="ds-strong">Phase 1 (Build):</strong> While{" "}
                <code className="ds-code">j - i + 1 &lt; k</code>, keep expanding{" "}
                <code className="ds-code">j++</code> and adding <code className="ds-code">arr[j]</code>.
              </li>
              <li>
                <strong className="ds-strong">Phase 2 (Maintain &amp; Slide):</strong> Once{" "}
                <code className="ds-code">j - i + 1 == k</code>, record the window answer,
                remove <code className="ds-code">arr[i]</code>&apos;s contribution, and advance
                both <code className="ds-code">i++</code> and <code className="ds-code">j++</code>!
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Universal [i, j] Fixed Window Template + Max Sum Subarray of Size K</span>{"\n"}
              <span className="kw">long</span> <span className="fn">maximumSumSubarray</span>(<span className="kw">int</span> k, <span className="kw">int</span>[] arr) {"{\n"}
              {"  "}<span className="kw">int</span> i = <span className="num">0</span>, j = <span className="num">0</span>, n = arr.length;{"\n"}
              {"  "}<span className="kw">long</span> sum = <span className="num">0</span>, maxSum = <span className="type">Long</span>.MIN_VALUE;{"\n\n"}
              {"  "}<span className="kw">while</span> (j &lt; n) {"{\n"}
              {"    "}sum += arr[j]; <span className="cm">// 1. Add incoming right element</span>{"\n"}
              {"    "}<span className="kw">if</span> (j - i + <span className="num">1</span> &lt; k) {"{\n"}
              {"      "}j++; <span className="cm">// 2. Haven&apos;t hit size k yet</span>{"\n"}
              {"    "}<span className="kw">{"}"} else if</span> (j - i + <span className="num">1</span> == k) {"{\n"}
              {"      "}maxSum = <span className="type">Math</span>.<span className="fn">max</span>(maxSum, sum); <span className="cm">// 3. Update answer</span>{"\n"}
              {"      "}sum -= arr[i]; <span className="cm">// 4. Evict outgoing left element</span>{"\n"}
              {"      "}i++;{"\n"}
              {"      "}j++; <span className="cm">// 5. Slide window forward</span>{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> maxSum;{"\n"}
              {"}"}
            </code>
          </pre>

          <div className="callout info">
            <div className="callout-label">2-Loop Variant (ShashCode Lecture 79)</div>
            You can also compute the first <code className="ds-code">k</code> elements in a
            setup loop, then run a single <code className="ds-code">for (int i = 1; i &lt; n - k + 1; i++)</code>{" "}
            loop doing <code className="ds-code">sum = sum - arr[i - 1] + arr[i + k - 1]</code>.
            Both run in <span className="tc tc-n">O(n)</span> time and{" "}
            <span className="tc tc-1">O(1)</span> space.
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "sw2",
      labelText: "Section 02",
      labelColor: tokens.accent3,
      title: "Variable-Size Sliding Window (Expand Right → Shrink Left)",
      navLabel: "Variable Window",
      render: () => (
        <>
          <p className="ds-p">
            In a <strong className="ds-strong">Variable-Size Sliding Window</strong>,{" "}
            <code className="ds-code">k</code> is not given — instead, the window grows
            and shrinks dynamically based on a{" "}
            <strong className="ds-strong">validity condition</strong> (sum, distinct count,
            or frequency match). The mantra is simple:{" "}
            <strong className="ds-strong">
              expand <code className="ds-code">right</code> to explore, shrink{" "}
              <code className="ds-code">left</code> while invalid!
            </strong>
          </p>

          <div className="callout proof">
            <div className="callout-label">Why Nested while-inside-for is Still O(n)</div>
            Even though there is a <code className="ds-code">while</code> loop inside the{" "}
            <code className="ds-code">for</code> loop, neither pointer ever moves backward.{" "}
            <code className="ds-code">right</code> visits each index at most once (
            <code className="ds-code">n</code> steps), and <code className="ds-code">left</code>{" "}
            visits each index at most once (<code className="ds-code">n</code> steps).
            Total pointer moves ≤ <code className="ds-code">2n</code> →{" "}
            <span className="tc tc-n">O(n)</span> amortized time!
          </div>

          <table className="ds-tbl">
            <thead>
              <tr><th>Goal</th><th>Shrink Condition</th><th>When to Update Answer</th><th>Init</th></tr>
            </thead>
            <tbody>
              {[
                ["Longest valid window (e.g., LC 3)", "while (window is INVALID)", "After while loop (window is now valid)", "0"],
                ["Shortest valid window (e.g., LC 76, LC 209)", "while (window is VALID)", "Inside while loop (before shrinking!)", "Integer.MAX_VALUE"],
                ["Count subarrays with condition (atMost(k))", "while (window is INVALID)", "ans += (right - left + 1)", "0"],
              ].map(([g, sh, up, ini]) => (
                <tr key={g}>
                  <td><strong className="ds-strong">{g}</strong></td>
                  <td><code className="ds-code">{sh}</code></td>
                  <td>{up}</td>
                  <td><code className="ds-code">{ini}</code></td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Variable Window Template (Longest Valid Subarray / Substring)</span>{"\n"}
              <span className="kw">int</span> <span className="fn">variableWindowLongest</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> k) {"{\n"}
              {"  "}<span className="kw">int</span> left = <span className="num">0</span>, state = <span className="num">0</span>, best = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> right = <span className="num">0</span>; right &lt; arr.length; right++) {"{\n"}
              {"    "}state += arr[right]; <span className="cm">// 1. Expand right</span>{"\n"}
              {"    "}<span className="kw">while</span> (state &gt; k &amp;&amp; left &lt;= right) {"{ "} <span className="cm">// 2. Shrink left while invalid</span>{"\n"}
              {"      "}state -= arr[left];{"\n"}
              {"      "}left++;{"\n"}
              {"    }\n"}
              {"    "}best = <span className="type">Math</span>.<span className="fn">max</span>(best, right - left + <span className="num">1</span>); <span className="cm">// 3. Record valid window</span>{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> best;{"\n"}
              {"}"}
            </code>
          </pre>

          <div className="callout warn">
            <div className="callout-label">Negative Numbers Break Monotonicity!</div>
            The <code className="ds-code">expand → shrink</code> variable window ONLY works
            when adding elements moves the condition monotonically in one direction (e.g.,
            non-negative numbers for sum, or character frequencies). If an array has{" "}
            <strong className="ds-strong">negative numbers</strong> and asks for{" "}
            <code className="ds-code">sum == k</code>, use{" "}
            <strong className="ds-strong">Prefix Sum + HashMap</strong> instead!
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "sw3",
      labelText: "Section 03",
      labelColor: tokens.accent3,
      title: "Longest Substring Without Repeating Characters (LC 3)",
      navLabel: "Longest Unique Substring",
      render: () => (
        <>
          <p className="ds-p">
            Given a string <code className="ds-code">s</code>, find the length of the
            longest substring without duplicate characters. A basic{" "}
            <code className="ds-code">HashSet</code> shrinks <code className="ds-code">left</code>{" "}
            one step at a time (<code className="ds-code">O(2n)</code>). ShashCode&apos;s
            optimized <code className="ds-code">HashMap&lt;Character, Integer&gt;</code>{" "}
            stores <code className="ds-code">j + 1</code> (the{" "}
            <strong className="ds-strong">next valid index</strong>) so{" "}
            <code className="ds-code">i</code> jumps directly past the duplicate in{" "}
            <span className="tc tc-n">O(n)</span> single-pass time!
          </p>

          <div className="trick-box">
            <div className="trick-title">Speaker Trick-Box: Why Math.max(map.get(ch), i) is Mandatory</div>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              Consider <code className="ds-code">s = &quot;abba&quot;</code>. At{" "}
              <code className="ds-code">j = 2</code> (<code className="ds-code">&apos;b&apos;</code>),{" "}
              <code className="ds-code">i</code> jumps to <code className="ds-code">2</code>.
              At <code className="ds-code">j = 3</code> (<code className="ds-code">&apos;a&apos;</code>),{" "}
              <code className="ds-code">&apos;a&apos;</code> is in the map with{" "}
              <code className="ds-code">0 + 1 = 1</code> — which is{" "}
              <strong className="ds-strong">behind</strong> <code className="ds-code">i = 2</code>!
              Using <code className="ds-code">i = Math.max(charToNextIndex.get(ch), i)</code>{" "}
              guarantees <code className="ds-code">i</code> never moves backward into an
              already-evicted prefix.
            </p>
          </div>

          <h3 className="ds-h3">Dry-Run on s = &quot;abcabcbb&quot;</h3>
          <div className="ds-steps">
            {[
              { s: "j=0 'a'", d: "Not in map. Window [0..0] = \"a\", ans = 1. Put ('a' → 1)." },
              { s: "j=1 'b'", d: "Not in map. Window [0..1] = \"ab\", ans = 2. Put ('b' → 2)." },
              { s: "j=2 'c'", d: "Not in map. Window [0..2] = \"abc\", ans = 3. Put ('c' → 3)." },
              { s: "j=3 'a'", d: "'a' in map → i = max(1, 0) = 1. Window [1..3] = \"bca\", ans = 3. Put ('a' → 4)." },
              { s: "j=4 'b'", d: "'b' in map → i = max(2, 1) = 2. Window [2..4] = \"cab\", ans = 3. Put ('b' → 5)." },
              { s: "j=5 'c'", d: "'c' in map → i = max(3, 2) = 3. Window [3..5] = \"abc\", ans = 3. Put ('c' → 6)." },
              { s: "j=6 'b'", d: "'b' in map → i = max(5, 3) = 5. Window [5..6] = \"cb\", ans = 3. Put ('b' → 7)." },
              { s: "j=7 'b'", d: "'b' in map → i = max(7, 5) = 7. Window [7..7] = \"b\", ans = 3. Final ans = 3." },
            ].map((item) => (
              <div className="ds-step" key={item.s}>
                <div className="ds-step-num">{item.s}</div>
                <div className="ds-step-text">{item.d}</div>
              </div>
            ))}
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// ShashCode Lecture 84: O(n) Single-Pass, O(min(n, charset)) Space</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">lengthOfLongestSubstring</span>(<span className="type">String</span> s) {"{\n"}
              {"  "}<span className="kw">int</span> n = s.<span className="fn">length</span>(), ans = <span className="num">0</span>;{"\n"}
              {"  "}<span className="type">Map</span>&lt;<span className="type">Character</span>, <span className="type">Integer</span>&gt; charToNextIndex = <span className="kw">new</span> <span className="type">HashMap</span>&lt;&gt;();{"\n\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> j = <span className="num">0</span>, i = <span className="num">0</span>; j &lt; n; j++) {"{\n"}
              {"    "}<span className="kw">char</span> ch = s.<span className="fn">charAt</span>(j);{"\n"}
              {"    "}<span className="kw">if</span> (charToNextIndex.<span className="fn">containsKey</span>(ch)) {"{\n"}
              {"      "}i = <span className="type">Math</span>.<span className="fn">max</span>(charToNextIndex.<span className="fn">get</span>(ch), i);{"\n"}
              {"    }\n"}
              {"    "}ans = <span className="type">Math</span>.<span className="fn">max</span>(ans, j - i + <span className="num">1</span>);{"\n"}
              {"    "}charToNextIndex.<span className="fn">put</span>(ch, j + <span className="num">1</span>); <span className="cm">// store next valid start</span>{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> ans;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "sw4",
      labelText: "Section 04",
      labelColor: tokens.accent3,
      title: "Minimum Window Substring (LC 76 — Hard)",
      navLabel: "Min Window Substring",
      render: () => (
        <>
          <p className="ds-p">
            Given strings <code className="ds-code">s</code> (length <code className="ds-code">N</code>)
            and <code className="ds-code">t</code> (length <code className="ds-code">M</code>),
            return the <strong className="ds-strong">shortest</strong> substring of{" "}
            <code className="ds-code">s</code> containing every character of{" "}
            <code className="ds-code">t</code> (including duplicates). Instead of
            scanning the whole frequency map on every step, we track{" "}
            <code className="ds-code">uniqueCharCount = freqMap.size()</code> — the
            number of distinct characters in <code className="ds-code">t</code> still
            waiting to be satisfied.
          </p>

          <div className="trick-box">
            <div className="trick-title">Speaker Trick-Box: How freqMap &amp; uniqueCharCount Work</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Expansion (<code className="ds-code">windowEnd</code>):</strong>{" "}
                If <code className="ds-code">ch</code> is in <code className="ds-code">freqMap</code>,
                decrement its count. Only when count hits <code className="ds-code">0</code>{" "}
                (exact requirement met!) do we do <code className="ds-code">uniqueCharCount--</code>.
              </li>
              <li>
                <strong className="ds-strong">Negative counts are normal!</strong>{" "}
                If <code className="ds-code">t = &quot;ABC&quot;</code> and the window has two{" "}
                <code className="ds-code">&apos;A&apos;</code>s, <code className="ds-code">freqMap[&apos;A&apos;] = -1</code>.
                That means we have 1 spare <code className="ds-code">&apos;A&apos;</code> we can
                safely drop while shrinking!
              </li>
              <li>
                <strong className="ds-strong">Shrinking (<code className="ds-code">windowStart</code>):</strong>{" "}
                While <code className="ds-code">uniqueCharCount == 0</code>, the window is{" "}
                <strong className="ds-strong">valid</strong> — update{" "}
                <code className="ds-code">minLen</code> &amp; <code className="ds-code">startIndex</code>,
                then increment <code className="ds-code">freqMap[ch]</code>. Only when count
                becomes <code className="ds-code">&gt; 0</code> does{" "}
                <code className="ds-code">uniqueCharCount++</code> (window becomes invalid).
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry-Run: s = &quot;ADOBECODEBANC&quot;, t = &quot;ABC&quot;</h3>
          <div className="ds-steps">
            {[
              { s: "Init", d: "freqMap = {A:1, B:1, C:1}, uniqueCharCount = 3, minLen = ∞." },
              { s: "end=0..5", d: "Expand to 'C' at idx 5: A→0, B→0, C→0 ⇒ uniqueCharCount = 0! Window [0..5] = \"ADOBEC\" (len 6)." },
              { s: "Shrink 1", d: "Pop s[0]='A': freqMap['A']=1 > 0 ⇒ uniqueCharCount = 1. windowStart becomes 1." },
              { s: "end=6..10", d: "Expand through \"ODEBA\": extra B (B→-1), then 'A' at idx 10 (A→0) ⇒ uniqueCharCount = 0!" },
              { s: "Shrink 2", d: "Pop D,O,B(B→0, still 0!),E,C(C→1 > 0 ⇒ stop!). Best window [6..10] or wait: len 6 at [5..10] \"CODEBA\"." },
              { s: "end=11..12", d: "Expand to 'C' at idx 12 (C→0) ⇒ uniqueCharCount = 0. Shrink s[6..9]: pop O,D,E,B(B→1 ⇒ stop!)." },
              { s: "Result", d: "Window [9..12] = \"BANC\" has len 4 < 6! Return s.substring(9, 13) = \"BANC\"." },
            ].map((item) => (
              <div className="ds-step" key={item.s}>
                <div className="ds-step-num">{item.s}</div>
                <div className="ds-step-text">{item.d}</div>
              </div>
            ))}
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// ShashCode Lecture 86: O(M + 2N) ~ O(N + M) Time, O(M) Space</span>{"\n"}
              <span className="kw">public</span> <span className="type">String</span> <span className="fn">minWindow</span>(<span className="type">String</span> s, <span className="type">String</span> t) {"{\n"}
              {"  "}<span className="type">HashMap</span>&lt;<span className="type">Character</span>, <span className="type">Integer</span>&gt; freqMap = <span className="kw">new</span> <span className="type">HashMap</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; t.<span className="fn">length</span>(); i++) {"{\n"}
              {"    "}<span className="kw">char</span> ch = t.<span className="fn">charAt</span>(i);{"\n"}
              {"    "}freqMap.<span className="fn">put</span>(ch, freqMap.<span className="fn">getOrDefault</span>(ch, <span className="num">0</span>) + <span className="num">1</span>);{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">int</span> uniqueCharCount = freqMap.<span className="fn">size</span>();{"\n"}
              {"  "}<span className="kw">int</span> startIndex = -<span className="num">1</span>, windowStart = <span className="num">0</span>, windowEnd = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">int</span> minLen = <span className="type">Integer</span>.MAX_VALUE, n = s.<span className="fn">length</span>();{"\n\n"}
              {"  "}<span className="kw">while</span> (windowEnd &lt; n) {"{\n"}
              {"    "}<span className="cm">// Expansion Phase</span>{"\n"}
              {"    "}<span className="kw">char</span> ch = s.<span className="fn">charAt</span>(windowEnd);{"\n"}
              {"    "}<span className="kw">if</span> (freqMap.<span className="fn">containsKey</span>(ch)) {"{\n"}
              {"      "}freqMap.<span className="fn">put</span>(ch, freqMap.<span className="fn">get</span>(ch) - <span className="num">1</span>);{"\n"}
              {"      "}<span className="kw">if</span> (freqMap.<span className="fn">get</span>(ch) == <span className="num">0</span>) uniqueCharCount--;{"\n"}
              {"    }\n"}
              {"    "}<span className="cm">// Shrinking Phase</span>{"\n"}
              {"    "}<span className="kw">while</span> (uniqueCharCount == <span className="num">0</span>) {"{\n"}
              {"      "}<span className="kw">int</span> len = windowEnd - windowStart + <span className="num">1</span>;{"\n"}
              {"      "}<span className="kw">if</span> (len &lt; minLen) {"{"} minLen = len; startIndex = windowStart; {"}\n"}
              {"      "}ch = s.<span className="fn">charAt</span>(windowStart);{"\n"}
              {"      "}<span className="kw">if</span> (freqMap.<span className="fn">containsKey</span>(ch)) {"{\n"}
              {"        "}freqMap.<span className="fn">put</span>(ch, freqMap.<span className="fn">get</span>(ch) + <span className="num">1</span>);{"\n"}
              {"        "}<span className="kw">if</span> (freqMap.<span className="fn">get</span>(ch) &gt; <span className="num">0</span>) uniqueCharCount++;{"\n"}
              {"      }\n"}
              {"      "}windowStart++;{"\n"}
              {"    }\n"}
              {"    "}windowEnd++;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> startIndex == -<span className="num">1</span> ? <span className="str">&quot;&quot;</span> : s.<span className="fn">substring</span>(startIndex, startIndex + minLen);{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
