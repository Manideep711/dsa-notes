import React from "react";
import { tokens } from "../../../../tokens";

export const swQuestionsTab = {
  id: "swQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    // ─── Question 01: Longest Substring Without Repeating Characters ─────────
    {
      id: "swiq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "Longest Substring Without Repeating Characters (LC 3)",
      navLabel: "No-Repeat Substring",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given a string <code className="ds-code">s</code>, find the length of the{" "}
            <strong className="ds-strong">longest substring</strong> without repeating
            characters.
          </div>

          <h3 className="ds-h3">Progression — Brute Force → HashSet → HashMap Jump</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>1. Brute Force — O(n²)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Start at every index <code className="ds-code">i</code>, expand{" "}
                <code className="ds-code">j</code> while inserting characters into a{" "}
                <code className="ds-code">HashSet</code>, and break on the first duplicate.
                Rebuilding from scratch for every <code className="ds-code">i</code> wastes work.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent2}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>2. Variable Window + HashSet — O(2n)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Keep <code className="ds-code">windowStart</code> and{" "}
                <code className="ds-code">windowEnd</code>. When a duplicate appears, shrink{" "}
                <code className="ds-code">windowStart++</code> inside a{" "}
                <code className="ds-code">while</code> loop, removing characters one by one until
                the duplicate is gone.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Optimal Intuition — One-Shot Jump with HashMap (O(n))</h3>
          <p className="ds-p">
            Because we want a <strong className="ds-strong">contiguous substring</strong> of
            unknown maximum length, this is a{" "}
            <strong className="ds-strong">Variable-Length Sliding Window</strong> problem. In the
            HashSet approach, if <code className="ds-code">s = &quot;abcdcdea&quot;</code> and we
            hit the second <code className="ds-code">&apos;c&apos;</code> at index 4, we already
            know the previous <code className="ds-code">&apos;c&apos;</code> was at index 2 — why
            delete <code className="ds-code">&apos;a&apos;</code>,{" "}
            <code className="ds-code">&apos;b&apos;</code>, and{" "}
            <code className="ds-code">&apos;c&apos;</code> one by one?
          </p>
          <p className="ds-p">
            Instead, store <code className="ds-code">char → lastSeenIndex</code> in a{" "}
            <code className="ds-code">HashMap</code>. The moment a duplicate is found, jump{" "}
            <code className="ds-code">windowStart</code> directly to{" "}
            <code className="ds-code">map.get(c) + 1</code> in{" "}
            <span className="tc tc-1">O(1)</span>!
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 660 175" width="100%" style={{ maxWidth: 660 }}>
              <text x="330" y="18" textAnchor="middle" fill="var(--text2)" fontSize="11" fontWeight="600">
                s = &quot;abcdcdea&quot; — One-Shot Jump vs Out-of-Bounds Duplicate Check
              </text>

              {["a", "b", "c", "d", "c", "d", "e", "a"].map((ch, idx) => {
                const x = 44 + idx * 72;
                const isOldA = idx === 0;
                const isNewWin = idx >= 4 && idx <= 7;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="40"
                      width="58"
                      height="42"
                      rx="6"
                      fill={
                        isNewWin
                          ? "rgba(16,185,129,0.18)"
                          : isOldA
                          ? "rgba(239,68,68,0.15)"
                          : "var(--surface2)"
                      }
                      stroke={
                        isNewWin
                          ? "var(--accent3)"
                          : isOldA
                          ? "var(--danger)"
                          : "var(--border)"
                      }
                      strokeWidth={isNewWin || isOldA ? "1.8" : "1"}
                    />
                    <text x={x + 29} y="66" textAnchor="middle" fill="var(--text)" fontSize="15" fontWeight="700">
                      {ch}
                    </text>
                    <text x={x + 29} y="98" textAnchor="middle" fill="var(--text3)" fontSize="10">
                      idx {idx}
                    </text>
                  </g>
                );
              })}

              {/* Jump arrow from idx 0..2 to idx 3 */}
              <path
                d="M 216 112 Q 252 136 288 112"
                fill="none"
                stroke="var(--accent2)"
                strokeWidth="1.8"
                strokeDasharray="4,2"
              />
              <text x="252" y="142" textAnchor="middle" fill="var(--accent2)" fontSize="10" fontWeight="700">
                hit &apos;c&apos; at 4 → jump start to 2+1=3
              </text>

              {/* Window bracket [4..7] */}
              <rect x="328" y="34" width="282" height="54" rx="8" fill="none" stroke="var(--accent3)" strokeWidth="2" strokeDasharray="5,3" />
              <text x="469" y="162" textAnchor="middle" fill="var(--accent3)" fontSize="10.5" fontWeight="700">
                At idx 7 (&apos;a&apos;): map.get(&apos;a&apos;)=0 &lt; windowStart=4 → ignore stale &apos;a&apos;!
              </text>
            </svg>
          </div>

          <div className="callout warn">
            <div className="callout-label">Critical Edge Case — Stale Entries in HashMap</div>
            Because we jump <code className="ds-code">windowStart</code> without deleting earlier
            characters from the map, old entries stay in the map! For{" "}
            <code className="ds-code">&quot;abcdcdea&quot;</code>, when{" "}
            <code className="ds-code">windowEnd = 7</code> sees{" "}
            <code className="ds-code">&apos;a&apos;</code>,{" "}
            <code className="ds-code">map.get(&apos;a&apos;)</code> returns{" "}
            <code className="ds-code">0</code>, which is{" "}
            <strong className="ds-strong">less than</strong>{" "}
            <code className="ds-code">windowStart = 4</code>. Always guard with{" "}
            <code className="ds-code">map.get(c) &gt;= windowStart</code> so{" "}
            <code className="ds-code">windowStart</code> never jumps backward!
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips &amp; Dry Run (s = &quot;abcdcdea&quot;)</div>
            <ul className="ds-ul" style={{ marginBottom: 10 }}>
              <li>
                <strong className="ds-strong">Max-length rule:</strong> In variable sliding
                window, when finding the <em>longest</em> valid window, update{" "}
                <code className="ds-code">maxLen</code> during the{" "}
                <strong className="ds-strong">expansion phase</strong> (after resolving duplicates).
              </li>
              <li>
                <strong className="ds-strong">Always overwrite index:</strong> Even if{" "}
                <code className="ds-code">c</code> was stale, always run{" "}
                <code className="ds-code">map.put(c, windowEnd)</code> so future duplicates see
                the latest index.
              </li>
            </ul>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>windowEnd</th>
                  <th>char</th>
                  <th>In Map &amp; ≥ start?</th>
                  <th>windowStart</th>
                  <th>Window</th>
                  <th>maxLen</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["0", "a", "No", "0", '"a"', "1"],
                  ["1", "b", "No", "0", '"ab"', "2"],
                  ["2", "c", "No", "0", '"abc"', "3"],
                  ["3", "d", "No", "0", '"abcd"', "4"],
                  ["4", "c", "Yes (idx 2 ≥ 0) → jump 2+1", "3", '"dc"', "4"],
                  ["5", "d", "Yes (idx 3 ≥ 3) → jump 3+1", "4", '"cd"', "4"],
                  ["6", "e", "No", "4", '"cde"', "4"],
                  ["7", "a", "In map (idx 0 < 4) → stale, ignore", "4", '"cdea"', "4 ✓"],
                ].map(([we, ch, chk, ws, win, ml]) => (
                  <tr key={we}>
                    <td><code className="ds-code">{we}</code></td>
                    <td><code className="ds-code">{ch}</code></td>
                    <td style={{ color: "#c8d3e0", fontSize: 12 }}>{chk}</td>
                    <td><code className="ds-code">{ws}</code></td>
                    <td style={{ color: "#c8d3e0" }}>{win}</td>
                    <td><strong className="ds-strong" style={{ color: tokens.accent3 }}>{ml}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span> <span class="fn">lengthOfLongestSubstring</span>(<span class="type">String</span> s) {
        <span class="kw">int</span> windowStart = <span class="num">0</span>, maxLen = <span class="num">0</span>;
        <span class="type">HashMap</span>&lt;<span class="type">Character</span>, <span class="type">Integer</span>&gt; map = <span class="kw">new</span> <span class="type">HashMap</span>&lt;&gt;();

        <span class="kw">for</span> (<span class="kw">int</span> windowEnd = <span class="num">0</span>; windowEnd &lt; s.<span class="fn">length</span>(); windowEnd++) {
            <span class="kw">char</span> c = s.<span class="fn">charAt</span>(windowEnd);

            <span class="cm">// Jump windowStart only if previous occurrence is inside current window</span>
            <span class="kw">if</span> (map.<span class="fn">containsKey</span>(c) &amp;&amp; map.<span class="fn">get</span>(c) &gt;= windowStart) {
                windowStart = map.<span class="fn">get</span>(c) + <span class="num">1</span>;
            }

            map.<span class="fn">put</span>(c, windowEnd); <span class="cm">// always record latest index</span>
            maxLen = <span class="type">Math</span>.<span class="fn">max</span>(maxLen, windowEnd - windowStart + <span class="num">1</span>);
        }
        <span class="kw">return</span> maxLen;
    }
}`}} /></pre>

          <table className="ds-tbl">
            <thead><tr><th>Approach</th><th>Time</th><th>Space</th></tr></thead>
            <tbody>
              <tr>
                <td>Brute Force (all substrings)</td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-n">O(min(n, Σ))</span></td>
              </tr>
              <tr>
                <td>Sliding Window + HashSet</td>
                <td><span className="tc tc-n">O(2n)</span></td>
                <td><span className="tc tc-n">O(min(n, Σ))</span></td>
              </tr>
              <tr>
                <td>Sliding Window + HashMap Jump (Optimal)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-n">O(min(n, Σ))</span></td>
              </tr>
            </tbody>
          </table>
          <p className="ds-p" style={{ color: "#64748b", fontSize: 13 }}>
            Σ = size of character set (at most 128 for ASCII).
          </p>
        </>
      ),
    },

    // ─── Question 02: Minimum Window Substring (LC 76) ──────────────────────
    {
      id: "swiq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Minimum Window Substring (LC 76)",
      navLabel: "Min Window Substring",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given two strings <code className="ds-code">s</code> (length <code className="ds-code">n</code>)
            and <code className="ds-code">t</code> (length <code className="ds-code">m</code>),
            return the <strong className="ds-strong">minimum window substring</strong> of{" "}
            <code className="ds-code">s</code> such that every character in{" "}
            <code className="ds-code">t</code> (including duplicates) is included in the window.
            If no such substring exists, return <code className="ds-code">&quot;&quot;</code>.
          </div>

          <h3 className="ds-h3">Brute Force vs Optimal Progression</h3>
          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Brute Force — O(n² · m):</strong> For each start
                index <code className="ds-code">i</code>, clone <code className="ds-code">t</code>
                &apos;s frequency map, expand <code className="ds-code">j</code> until all counts
                hit <code className="ds-code">0</code>, record minimum length, and break.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Optimal — Variable Sliding Window O(n + m):</strong>{" "}
                Use a <strong className="ds-strong">single</strong>{" "}
                <code className="ds-code">HashMap</code> for <code className="ds-code">t</code>{" "}
                plus a <code className="ds-code">uniqueCharCount</code> counter. Expand until
                valid, then shrink while valid to minimize the window!
              </div>
            </li>
          </ol>

          <h3 className="ds-h3">Core Intuition — Single HashMap 3-State Trick</h3>
          <p className="ds-p">
            Populate <code className="ds-code">freqMap</code> with characters of{" "}
            <code className="ds-code">t</code> and set{" "}
            <code className="ds-code">uniqueCharCount = freqMap.size()</code>. As{" "}
            <code className="ds-code">windowEnd</code> expands, decrement{" "}
            <code className="ds-code">freqMap[ch]</code>; as{" "}
            <code className="ds-code">windowStart</code> shrinks, increment{" "}
            <code className="ds-code">freqMap[ch]</code>. Every key in{" "}
            <code className="ds-code">freqMap</code> has three exact meanings:
          </p>

          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>freq == 0 (Exact Match)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Window has the <strong className="ds-strong">exact</strong> count of this
                character required by <code className="ds-code">t</code>. On hitting{" "}
                <code className="ds-code">0</code> during expansion, decrement{" "}
                <code className="ds-code">uniqueCharCount</code>.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent2}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>freq &lt; 0 (Surplus)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Window has <strong className="ds-strong">extra</strong> copies (e.g.,{" "}
                <code className="ds-code">-2</code> means 2 extra). Safe to shrink without losing
                validity!
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>freq &gt; 0 (Deficit)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Window is <strong className="ds-strong">missing</strong> copies of this character.
                On rising above <code className="ds-code">0</code> during shrinking, increment{" "}
                <code className="ds-code">uniqueCharCount</code> — window is now invalid.
              </p>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg viewBox="0 0 660 165" width="100%" style={{ maxWidth: 660 }}>
              <text x="330" y="18" textAnchor="middle" fill="var(--text2)" fontSize="11" fontWeight="600">
                s = &quot;ADOBECODEBANC&quot;, t = &quot;ABC&quot; — Shrinking to Minimum Valid Window
              </text>

              {"ADOBECODEBANC".split("").map((ch, idx) => {
                const x = 22 + idx * 48;
                const inBest = idx >= 9 && idx <= 12;
                const inFirst = idx >= 0 && idx <= 5;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="38"
                      width="42"
                      height="38"
                      rx="5"
                      fill={
                        inBest
                          ? "rgba(16,185,129,0.22)"
                          : inFirst
                          ? "rgba(59,130,246,0.14)"
                          : "var(--surface2)"
                      }
                      stroke={
                        inBest
                          ? "var(--accent3)"
                          : inFirst
                          ? "var(--accent2)"
                          : "var(--border)"
                      }
                      strokeWidth={inBest ? "2" : "1"}
                    />
                    <text x={x + 21} y="62" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
                      {ch}
                    </text>
                    <text x={x + 21} y="92" textAnchor="middle" fill="var(--text3)" fontSize="9.5">
                      {idx}
                    </text>
                  </g>
                );
              })}

              {/* First valid window [0..5] */}
              <rect x="18" y="33" width="286" height="48" rx="7" fill="none" stroke="var(--accent2)" strokeWidth="1.5" strokeDasharray="4,3" />
              <text x="161" y="114" textAnchor="middle" fill="var(--accent2)" fontSize="10.5" fontWeight="600">
                1st valid: &quot;ADOBEC&quot; (len 6)
              </text>

              {/* Best window [9..12] */}
              <rect x="450" y="33" width="194" height="48" rx="7" fill="none" stroke="var(--accent3)" strokeWidth="2" />
              <text x="547" y="114" textAnchor="middle" fill="var(--accent3)" fontSize="10.5" fontWeight="700">
                Min window: &quot;BANC&quot; (len 4)
              </text>
              <text x="547" y="134" textAnchor="middle" fill="var(--text2)" fontSize="10">
                startIndex = 9, minLen = 4 → s.substring(9, 13)
              </text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips &amp; Edge Cases</div>
            <ul className="ds-ul" style={{ marginBottom: 10 }}>
              <li>
                <strong className="ds-strong">Min-length rule:</strong> Unlike max-length
                problems, update <code className="ds-code">minLen</code> inside the{" "}
                <strong className="ds-strong">shrinking phase</strong> (
                <code className="ds-code">while (uniqueCharCount == 0)</code>).
              </li>
              <li>
                <strong className="ds-strong">Track indices, slice once:</strong> Store{" "}
                <code className="ds-code">startIndex = -1</code> and{" "}
                <code className="ds-code">minLen = Integer.MAX_VALUE</code>. Only call{" "}
                <code className="ds-code">s.substring(startIndex, startIndex + minLen)</code> at
                the very end; if <code className="ds-code">startIndex == -1</code>, return{" "}
                <code className="ds-code">&quot;&quot;</code>.
              </li>
              <li>
                <strong className="ds-strong">Upper + lowercase letters:</strong>{" "}
                <code className="ds-code">HashMap</code> handles both{" "}
                <code className="ds-code">&apos;A&apos;-&apos;Z&apos;</code> (65–90) and{" "}
                <code className="ds-code">&apos;a&apos;-&apos;z&apos;</code> (97–122) cleanly without
                index-offset bugs.
              </li>
            </ul>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>Phase</th>
                  <th>Window [start..end]</th>
                  <th>freqMap (A, B, C)</th>
                  <th>uniqueCount</th>
                  <th>Best</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Expand to 5", '"ADOBEC" [0..5]', "A:0, B:0, C:0", "0 (valid!)", '"ADOBEC" (6)'],
                  ["Shrink 0 ('A')", '"DOBEC" [1..5]', "A:1, B:0, C:0", "1 (invalid)", '"ADOBEC" (6)'],
                  ["Expand to 10", '"DOBECODEBA" [1..10]', "A:0, B:-1, C:0", "0 (valid!)", '"ADOBEC" (6)'],
                  ["Shrink to 5 ('C')", '"ODEBA" [6..10]', "A:0, B:0, C:1", "1 (invalid)", '"CODEBA" (6)'],
                  ["Expand to 12", '"ODEBANC" [6..12]', "A:0, B:0, C:0", "0 (valid!)", '"ODEBANC" (7)'],
                  ["Shrink to 9 ('B')", '"BANC" [9..12]', "A:0, B:0, C:0 → B:1", "0 → 1", '"BANC" (4) ✓'],
                ].map(([ph, win, fm, uc, best]) => (
                  <tr key={ph}>
                    <td style={{ color: "#c8d3e0", fontSize: 12 }}>{ph}</td>
                    <td><code className="ds-code">{win}</code></td>
                    <td style={{ color: "#c8d3e0", fontSize: 12 }}>{fm}</td>
                    <td><code className="ds-code">{uc}</code></td>
                    <td><strong className="ds-strong" style={{ color: tokens.accent3 }}>{best}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public</span> <span class="type">String</span> <span class="fn">minWindow</span>(<span class="type">String</span> s, <span class="type">String</span> t) {
        <span class="type">HashMap</span>&lt;<span class="type">Character</span>, <span class="type">Integer</span>&gt; freqMap = <span class="kw">new</span> <span class="type">HashMap</span>&lt;&gt;();
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; t.<span class="fn">length</span>(); i++) {
            <span class="kw">char</span> ch = t.<span class="fn">charAt</span>(i);
            freqMap.<span class="fn">put</span>(ch, freqMap.<span class="fn">getOrDefault</span>(ch, <span class="num">0</span>) + <span class="num">1</span>);
        }

        <span class="kw">int</span> uniqueCharCount = freqMap.<span class="fn">size</span>();
        <span class="kw">int</span> startIndex = -<span class="num">1</span>, minLen = <span class="type">Integer</span>.MAX_VALUE;
        <span class="kw">int</span> windowStart = <span class="num">0</span>, n = s.<span class="fn">length</span>();

        <span class="kw">for</span> (<span class="kw">int</span> windowEnd = <span class="num">0</span>; windowEnd &lt; n; windowEnd++) {
            <span class="kw">char</span> ch = s.<span class="fn">charAt</span>(windowEnd);
            <span class="kw">if</span> (freqMap.<span class="fn">containsKey</span>(ch)) {
                freqMap.<span class="fn">put</span>(ch, freqMap.<span class="fn">get</span>(ch) - <span class="num">1</span>);
                <span className="kw">if</span> (freqMap.<span class="fn">get</span>(ch) == <span class="num">0</span>) uniqueCharCount--;
            }

            <span class="cm">// Shrinking phase: window is valid whenever uniqueCharCount == 0</span>
            <span class="kw">while</span> (uniqueCharCount == <span class="num">0</span>) {
                <span class="kw">int</span> len = windowEnd - windowStart + <span class="num">1</span>;
                <span class="kw">if</span> (len &lt; minLen) {
                    minLen = len;
                    startIndex = windowStart;
                }
                <span class="kw">char</span> leftChar = s.<span class="fn">charAt</span>(windowStart++);
                <span class="kw">if</span> (freqMap.<span class="fn">containsKey</span>(leftChar)) {
                    freqMap.<span class="fn">put</span>(leftChar, freqMap.<span class="fn">get</span>(leftChar) + <span class="num">1</span>);
                    <span class="kw">if</span> (freqMap.<span class="fn">get</span>(leftChar) &gt; <span class="num">0</span>) uniqueCharCount++;
                }
            }
        }
        <span class="kw">return</span> startIndex == -<span class="num">1</span> ? <span class="str">""</span> : s.<span class="fn">substring</span>(startIndex, startIndex + minLen);
    }
}`}} /></pre>

          <div className="callout proof">
            <div className="callout-label">Why O(n + m) and NOT O(n²)?</div>
            The inner <code className="ds-code">while</code> loop is{" "}
            <strong className="ds-strong">dependent</strong> on the outer loop: both{" "}
            <code className="ds-code">windowEnd</code> and{" "}
            <code className="ds-code">windowStart</code> only ever move forward from{" "}
            <code className="ds-code">0</code> to <code className="ds-code">n</code>. Each
            character is visited at most twice → <span className="tc tc-n">O(2n + m)</span> ={" "}
            <span className="tc tc-n">O(n + m)</span>.
          </div>

          <table className="ds-tbl">
            <thead><tr><th>Approach</th><th>Time</th><th>Space</th></tr></thead>
            <tbody>
              <tr>
                <td>Brute Force (all substrings)</td>
                <td><span className="tc tc-bad">O(n² · m)</span></td>
                <td><span className="tc tc-n">O(m)</span></td>
              </tr>
              <tr>
                <td>Sliding Window + Single HashMap</td>
                <td><span className="tc tc-n">O(n + m)</span></td>
                <td><span className="tc tc-n">O(k)</span></td>
              </tr>
            </tbody>
          </table>
          <p className="ds-p" style={{ color: "#64748b", fontSize: 13 }}>
            k = number of unique characters in t (k ≤ m, bounded by character set size).
          </p>
        </>
      ),
    },

    // ─── Question 03: Container With Most Water (LC 11) ─────────────────────
    {
      id: "swiq3",
      labelText: "Question 03",
      labelColor: tokens.accent5,
      title: "Container With Most Water (LC 11)",
      navLabel: "Most Water (LC 11)",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an integer array <code className="ds-code">height</code> of length{" "}
            <code className="ds-code">n</code>, find two vertical lines that together with the
            x-axis form a container storing the <strong className="ds-strong">maximum water</strong>.
            You may not slant the container.
          </div>

          <h3 className="ds-h3">Brute Force vs Optimal Progression</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>Brute Force — O(n²)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Check every pair <code className="ds-code">(i, j)</code> with{" "}
                <code className="ds-code">i &lt; j</code> and compute{" "}
                <code className="ds-code">(j - i) * min(height[i], height[j])</code>. Correct,
                but times out for <code className="ds-code">n = 10⁵</code>.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Two Pointers — O(n)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Place <code className="ds-code">i = 0</code> and{" "}
                <code className="ds-code">j = n - 1</code> at the extreme ends to maximize width,
                then always move the <strong className="ds-strong">shorter</strong> wall inward.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — Why Move the Shorter Wall?</h3>
          <p className="ds-p">
            If you fill a tilted bucket, water always overflows from the{" "}
            <strong className="ds-strong">shorter wall</strong>. So the water held by walls{" "}
            <code className="ds-code">i</code> and <code className="ds-code">j</code> is:
          </p>
          <p className="ds-p">
            <code className="ds-code">area = (j - i) * Math.min(height[i], height[j])</code>
          </p>
          <p className="ds-p">
            Starting at <code className="ds-code">i = 0, j = n - 1</code> gives the{" "}
            <strong className="ds-strong">maximum possible width</strong>. As we step inward,
            width strictly shrinks — so the only way to beat our best area is to find a{" "}
            <strong className="ds-strong">taller minimum wall</strong>. Moving the taller pointer
            inward can <em>never</em> help because the water level is still capped by the shorter
            wall while the width shrinks. Moving the <strong className="ds-strong">shorter</strong>{" "}
            pointer is our only chance at a taller wall!
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 640 190" width="100%" style={{ maxWidth: 640 }}>
              <text x="320" y="18" textAnchor="middle" fill="var(--text2)" fontSize="11" fontWeight="600">
                height = [1, 8, 6, 2, 5, 4, 8, 3, 7] — Max Area = (8 - 1) × min(8, 7) = 49
              </text>

              {/* Water fill between idx 1 and idx 8 at height 7 */}
              <rect x="128" y="54" width="420" height="104" fill="rgba(59,130,246,0.16)" stroke="var(--accent2)" strokeWidth="1" strokeDasharray="4,3" />

              {[1, 8, 6, 2, 5, 4, 8, 3, 7].map((h, idx) => {
                const x = 68 + idx * 60;
                const barH = h * 15;
                const y = 158 - barH;
                const isBest = idx === 1 || idx === 8;
                return (
                  <g key={idx}>
                    <rect
                      x={x - 10}
                      y={y}
                      width="20"
                      height={barH}
                      rx="3"
                      fill={isBest ? "var(--accent3)" : "var(--surface2)"}
                      stroke={isBest ? "var(--accent3)" : "var(--border)"}
                      strokeWidth="1.5"
                    />
                    <text x={x} y={y - 5} textAnchor="middle" fill={isBest ? "var(--accent3)" : "var(--text2)"} fontSize="10.5" fontWeight="700">
                      {h}
                    </text>
                    <text x={x} y="174" textAnchor="middle" fill="var(--text3)" fontSize="10">
                      {idx}
                    </text>
                  </g>
                );
              })}

              <text x="128" y="186" textAnchor="middle" fill="var(--accent3)" fontSize="10.5" fontWeight="700">
                i = 1
              </text>
              <text x="548" y="186" textAnchor="middle" fill="var(--accent3)" fontSize="10.5" fontWeight="700">
                j = 8
              </text>
              <text x="338" y="108" textAnchor="middle" fill="var(--accent2)" fontSize="12" fontWeight="700">
                Area = 7 × 7 = 49
              </text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Edge Cases &amp; Dry Run ([1, 8, 6, 2, 5, 4, 8, 3, 7])</div>
            <ul className="ds-ul" style={{ marginBottom: 10 }}>
              <li>
                <strong className="ds-strong">Stopping condition (<code className="ds-code">i &lt; j</code>):</strong>{" "}
                A single pillar (<code className="ds-code">i == j</code>) has width 0 and cannot
                hold any water.
              </li>
              <li>
                <strong className="ds-strong">Equal heights:</strong> When{" "}
                <code className="ds-code">height[i] == height[j]</code>, moving either pointer is
                safe (e.g. <code className="ds-code">height[i] &lt;= height[j] ? i++ : j--</code>).
              </li>
            </ul>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>i</th>
                  <th>j</th>
                  <th>height[i], height[j]</th>
                  <th>Width (j-i)</th>
                  <th>Area</th>
                  <th>Move</th>
                  <th>ans</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["0", "8", "1, 7", "8", "8 × 1 = 8", "i++ (1 ≤ 7)", "8"],
                  ["1", "8", "8, 7", "7", "7 × 7 = 49", "j-- (7 < 8)", "49 ✓"],
                  ["1", "7", "8, 3", "6", "6 × 3 = 18", "j-- (3 < 8)", "49"],
                  ["1", "6", "8, 8", "5", "5 × 8 = 40", "i++ (8 ≤ 8)", "49"],
                  ["2", "6", "6, 8", "4", "4 × 6 = 24", "i++ (6 ≤ 8)", "49"],
                  ["3", "6", "2, 8", "3", "3 × 2 = 6", "i++ (2 ≤ 8)", "49"],
                  ["4", "6", "5, 8", "2", "2 × 5 = 10", "i++ (5 ≤ 8)", "49"],
                  ["5", "6", "4, 8", "1", "1 × 4 = 4", "i++ → i==j stop", "49"],
                ].map(([i, j, hs, w, ar, mv, ans]) => (
                  <tr key={`${i}-${j}`}>
                    <td><code className="ds-code">{i}</code></td>
                    <td><code className="ds-code">{j}</code></td>
                    <td style={{ color: "#c8d3e0" }}>{hs}</td>
                    <td><code className="ds-code">{w}</code></td>
                    <td style={{ color: "#c8d3e0" }}>{ar}</td>
                    <td style={{ color: "#64748b", fontSize: 12 }}>{mv}</td>
                    <td><strong className="ds-strong" style={{ color: tokens.accent3 }}>{ans}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span> <span class="fn">maxArea</span>(<span class="kw">int</span>[] height) {
        <span class="kw">int</span> i = <span class="num">0</span>, j = height.length - <span class="num">1</span>;
        <span class="kw">int</span> ans = <span class="num">0</span>;

        <span class="kw">while</span> (i &lt; j) {
            <span class="kw">int</span> width = j - i;
            <span class="kw">int</span> minHeight = <span class="type">Math</span>.<span class="fn">min</span>(height[i], height[j]);
            ans = <span class="type">Math</span>.<span class="fn">max</span>(ans, width * minHeight);

            <span class="cm">// Always move the shorter wall inward</span>
            <span class="kw">if</span> (height[i] &lt;= height[j]) {
                i++;
            } <span class="kw">else</span> {
                j--;
            }
        }
        <span class="kw">return</span> ans;
    }
}`}} /></pre>

          <table className="ds-tbl">
            <thead><tr><th>Approach</th><th>Time</th><th>Space</th></tr></thead>
            <tbody>
              <tr>
                <td>Brute Force (all pairs)</td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Two Pointers (Optimal)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 04: Trapping Rain Water (LC 42) ───────────────────────────
    {
      id: "swiq4",
      labelText: "Question 04",
      labelColor: tokens.accent5,
      title: "Trapping Rain Water (LC 42)",
      navLabel: "Trapping Rain Water",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given <code className="ds-code">n</code> non-negative integers representing an
            elevation map where the width of each bar is <code className="ds-code">1</code>,
            compute how much <strong className="ds-strong">water it can trap</strong> after raining.
          </div>

          <h3 className="ds-h3">Progression — Brute Force → Prefix/Suffix Arrays → Two Pointers</h3>
          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Brute Force — O(n²) time, O(1) space:</strong> For
                each index <code className="ds-code">i</code>, scan left for{" "}
                <code className="ds-code">leftMax</code> and right for{" "}
                <code className="ds-code">rightMax</code>. Water above{" "}
                <code className="ds-code">i</code> ={" "}
                <code className="ds-code">min(leftMax, rightMax) - height[i]</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Prefix / Suffix Max Arrays — O(n) time, O(n) space:</strong>{" "}
                Precompute <code className="ds-code">leftMax[i]</code> left-to-right and{" "}
                <code className="ds-code">rightMax[i]</code> right-to-left in two passes, then sum{" "}
                <code className="ds-code">min(leftMax[i], rightMax[i]) - height[i]</code> in a
                third pass (<span className="tc tc-n">O(3n)</span> time,{" "}
                <span className="tc tc-n">O(2n)</span> space).
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Two Pointers (Optimal) — O(n) time, O(1) space:</strong>{" "}
                Track <code className="ds-code">leftMax</code> and{" "}
                <code className="ds-code">rightMax</code> on the fly from both ends, always
                processing whichever side has the <strong className="ds-strong">smaller</strong>{" "}
                max!
              </div>
            </li>
          </ol>

          <h3 className="ds-h3">Core Intuition — Why O(1) Space Two Pointers Works</h3>
          <p className="ds-p">
            For any bar <code className="ds-code">i</code>, water is bounded by{" "}
            <code className="ds-code">min(leftMax, rightMax)</code>. If{" "}
            <code className="ds-code">leftMax &lt; rightMax</code>, we don&apos;t need to know the
            exact maximum to the right of <code className="ds-code">l</code> — because{" "}
            <code className="ds-code">rightMax</code> is <em>already</em> taller than{" "}
            <code className="ds-code">leftMax</code>, the bottleneck at{" "}
            <code className="ds-code">l</code> is{" "}
            <strong className="ds-strong">guaranteed</strong> to be{" "}
            <code className="ds-code">leftMax</code>! Symmetrically, when{" "}
            <code className="ds-code">rightMax &lt;= leftMax</code>, the bottleneck at{" "}
            <code className="ds-code">r</code> is guaranteed to be{" "}
            <code className="ds-code">rightMax</code>.
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 640 190" width="100%" style={{ maxWidth: 640 }}>
              <text x="320" y="18" textAnchor="middle" fill="var(--text2)" fontSize="11" fontWeight="600">
                height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1] — Trapped Water = 1 + 1 + 2 + 1 + 1 = 6
              </text>

              {[
                { h: 0, w: 0 },
                { h: 1, w: 0 },
                { h: 0, w: 1 },
                { h: 2, w: 0 },
                { h: 1, w: 1 },
                { h: 0, w: 2 },
                { h: 1, w: 1 },
                { h: 3, w: 0 },
                { h: 2, w: 0 },
                { h: 1, w: 1 },
                { h: 2, w: 0 },
                { h: 1, w: 0 },
              ].map((cell, idx) => {
                const x = 52 + idx * 46;
                const unit = 32;
                const barH = cell.h * unit;
                const waterH = cell.w * unit;
                const barY = 152 - barH;
                const waterY = barY - waterH;
                return (
                  <g key={idx}>
                    {cell.w > 0 && (
                      <rect
                        x={x}
                        y={waterY}
                        width="38"
                        height={waterH}
                        fill="rgba(59,130,246,0.35)"
                        stroke="var(--accent2)"
                        strokeWidth="1"
                      />
                    )}
                    {cell.w > 0 && (
                      <text x={x + 19} y={waterY + waterH / 2 + 4} textAnchor="middle" fill="var(--accent2)" fontSize="11" fontWeight="700">
                        +{cell.w}
                      </text>
                    )}
                    {cell.h > 0 && (
                      <rect
                        x={x}
                        y={barY}
                        width="38"
                        height={barH}
                        rx="2"
                        fill="var(--surface2)"
                        stroke="var(--border)"
                        strokeWidth="1.4"
                      />
                    )}
                    <text x={x + 19} y="168" textAnchor="middle" fill="var(--text3)" fontSize="10">
                      {cell.h}
                    </text>
                    <text x={x + 19} y="182" textAnchor="middle" fill="var(--text3)" fontSize="9">
                      [{idx}]
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="callout proof">
            <div className="callout-label">Trick — Always Include height[i] in Max!</div>
            If you exclude the current bar when computing <code className="ds-code">leftMax</code>{" "}
            and <code className="ds-code">rightMax</code>,{" "}
            <code className="ds-code">min(leftMax, rightMax) - height[i]</code> can be{" "}
            <strong className="ds-strong">negative</strong> (e.g., at peaks or edges), forcing
            extra <code className="ds-code">if/else</code> checks. Updating{" "}
            <code className="ds-code">leftMax = max(leftMax, height[l])</code> <em>before</em>{" "}
            subtracting <code className="ds-code">height[l]</code> guarantees the result is always{" "}
            <code className="ds-code">&gt;= 0</code>!
          </div>

          <div className="trick-box">
            <div className="trick-title">Two-Pointer Dry Run ([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])</div>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>l, r</th>
                  <th>leftMax</th>
                  <th>rightMax</th>
                  <th>Smaller Side</th>
                  <th>Water Added</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["0, 11", "0", "1", "left (0 < 1)", "0 - 0 = 0 (l→1)", "0"],
                  ["1, 11", "1", "1", "right (1 ≤ 1)", "1 - 1 = 0 (r→10)", "0"],
                  ["1, 10", "1", "2", "left (1 < 2)", "1 - 1 = 0 (l→2)", "0"],
                  ["2, 10", "1", "2", "left (1 < 2)", "1 - 0 = 1 (l→3)", "1"],
                  ["3, 10", "2", "2", "right (2 ≤ 2)", "2 - 2 = 0 (r→9)", "1"],
                  ["3, 9", "2", "2", "right (2 ≤ 2)", "2 - 1 = 1 (r→8)", "2"],
                  ["3, 8", "2", "2", "right (2 ≤ 2)", "2 - 2 = 0 (r→7)", "2"],
                  ["3, 7", "2", "3", "left (2 < 3)", "2 - 2 = 0 (l→4)", "2"],
                  ["4, 7", "2", "3", "left (2 < 3)", "2 - 1 = 1 (l→5)", "3"],
                  ["5, 7", "2", "3", "left (2 < 3)", "2 - 0 = 2 (l→6)", "5"],
                  ["6, 7", "2", "3", "left (2 < 3)", "2 - 1 = 1 (l→7, stop)", "6 ✓"],
                ].map(([lr, lm, rm, side, add, tot]) => (
                  <tr key={lr}>
                    <td><code className="ds-code">{lr}</code></td>
                    <td><code className="ds-code">{lm}</code></td>
                    <td><code className="ds-code">{rm}</code></td>
                    <td style={{ color: "#c8d3e0", fontSize: 12 }}>{side}</td>
                    <td style={{ color: "#c8d3e0", fontSize: 12 }}>{add}</td>
                    <td><strong className="ds-strong" style={{ color: tokens.accent3 }}>{tot}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span> <span class="fn">trap</span>(<span class="kw">int</span>[] height) {
        <span class="kw">int</span> l = <span class="num">0</span>, r = height.length - <span class="num">1</span>;
        <span class="kw">int</span> leftMax = <span class="num">0</span>, rightMax = <span class="num">0</span>;
        <span class="kw">int</span> ans = <span class="num">0</span>;

        <span class="kw">while</span> (l &lt; r) {
            leftMax = <span class="type">Math</span>.<span class="fn">max</span>(leftMax, height[l]);
            rightMax = <span class="type">Math</span>.<span class="fn">max</span>(rightMax, height[r]);

            <span class="kw">if</span> (leftMax &lt; rightMax) {
                ans += leftMax - height[l];
                l++;
            } <span class="kw">else</span> {
                ans += rightMax - height[r];
                r--;
            }
        }
        <span class="kw">return</span> ans;
    }
}`}} /></pre>

          <table className="ds-tbl">
            <thead><tr><th>Approach</th><th>Time</th><th>Space</th></tr></thead>
            <tbody>
              <tr>
                <td>Brute Force (scan per bar)</td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Prefix &amp; Suffix Max Arrays</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
              </tr>
              <tr>
                <td>Two Pointers (Optimal)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 05: First Negative Integer in Every Window of Size K ──────
    {
      id: "swiq5",
      labelText: "Question 05",
      labelColor: tokens.accent5,
      title: "First Negative Integer in Every Window of Size K",
      navLabel: "First Negative in Window",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an array <code className="ds-code">A</code> of size{" "}
            <code className="ds-code">N</code> and a positive integer{" "}
            <code className="ds-code">K</code>, find the{" "}
            <strong className="ds-strong">first negative integer</strong> for each contiguous
            subarray (window) of size <code className="ds-code">K</code>. If a window contains no
            negative integer, output <code className="ds-code">0</code> for that window.
          </div>

          <h3 className="ds-h3">Brute Force vs Optimal Progression</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>Brute Force — O(N · K)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                For each window start <code className="ds-code">i</code> from{" "}
                <code className="ds-code">0</code> to <code className="ds-code">N - K</code>, scan{" "}
                <code className="ds-code">j = 0 .. K - 1</code> and break on the first{" "}
                <code className="ds-code">A[i + j] &lt; 0</code>. Re-scanning overlapping elements
                wastes work.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Fixed Window + Queue — O(N)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Only <strong className="ds-strong">negative</strong> elements matter, and their{" "}
                <strong className="ds-strong">FIFO order</strong> matters! Push negatives at the
                rear as the window expands and pop from the front when they slide out.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — Why a Queue?</h3>
          <p className="ds-p">
            There are exactly <code className="ds-code">N - K + 1</code> windows of size{" "}
            <code className="ds-code">K</code>. As the fixed window slides right by 1:
          </p>
          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">First window [0 .. K - 1]:</strong> Enqueue every{" "}
                <code className="ds-code">A[idx] &lt; 0</code> into{" "}
                <code className="ds-code">q</code>. The first answer is{" "}
                <code className="ds-code">q.isEmpty() ? 0 : q.peek()</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Slide from i = 1 to N - K:</strong>
                <br />• <strong className="ds-strong">Remove outgoing</strong>{" "}
                <code className="ds-code">A[i - 1]</code>: if{" "}
                <code className="ds-code">!q.isEmpty() &amp;&amp; q.peek() == A[i - 1]</code>, call{" "}
                <code className="ds-code">q.poll()</code>.
                <br />• <strong className="ds-strong">Add incoming</strong>{" "}
                <code className="ds-code">A[i + K - 1]</code>: if negative, call{" "}
                <code className="ds-code">q.offer(A[i + K - 1])</code>.
                <br />• Record <code className="ds-code">res[i] = q.isEmpty() ? 0 : q.peek()</code>.
              </div>
            </li>
          </ol>

          <div className="diagram-wrap">
            <svg viewBox="0 0 660 165" width="100%" style={{ maxWidth: 660 }}>
              <text x="330" y="18" textAnchor="middle" fill="var(--text2)" fontSize="11" fontWeight="600">
                A = [12, -1, -7, 8, -15, 30, 16, 28], K = 3 → 6 windows
              </text>

              {[12, -1, -7, 8, -15, 30, 16, 28].map((val, idx) => {
                const x = 44 + idx * 72;
                const isNeg = val < 0;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="38"
                      width="58"
                      height="40"
                      rx="6"
                      fill={isNeg ? "rgba(239,68,68,0.16)" : "var(--surface2)"}
                      stroke={isNeg ? "var(--danger)" : "var(--border)"}
                      strokeWidth={isNeg ? "1.6" : "1"}
                    />
                    <text x={x + 29} y="63" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
                      {val}
                    </text>
                    <text x={x + 29} y="94" textAnchor="middle" fill="var(--text3)" fontSize="10">
                      idx {idx}
                    </text>
                  </g>
                );
              })}

              <rect x="112" y="33" width="210" height="50" rx="8" fill="none" stroke="var(--accent3)" strokeWidth="2" strokeDasharray="5,3" />
              <text x="217" y="116" textAnchor="middle" fill="var(--accent3)" fontSize="10.5" fontWeight="700">
                Window [1..3]: Queue = [-1, -7] → front = -1
              </text>
              <text x="330" y="142" textAnchor="middle" fill="var(--accent2)" fontSize="10.5" fontWeight="600">
                Output: [-1, -1, -7, -15, -15, 0]
              </text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips &amp; Dry Run (A = [12, -1, -7, 8, -15, 30, 16, 28], K = 3)</div>
            <ul className="ds-ul" style={{ marginBottom: 10 }}>
              <li>
                <strong className="ds-strong">Output array ≠ auxiliary space:</strong> Returning an
                array of size <code className="ds-code">N - K + 1</code> is required by the problem.
                The algorithm&apos;s auxiliary space is <span className="tc tc-n">O(K)</span> (at
                most <code className="ds-code">K</code> negatives in the queue at once).
              </li>
              <li>
                <strong className="ds-strong">Duplicate negative values:</strong> Checking{" "}
                <code className="ds-code">q.peek() == A[i - 1]</code> still works even with
                duplicates because the <em>earlier</em> occurrence is always at the front of the FIFO
                queue!
              </li>
            </ul>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>Window</th>
                  <th>Out</th>
                  <th>In</th>
                  <th>Queue (front → rear)</th>
                  <th>First Neg</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["[12, -1, -7]", "—", "init", "[-1, -7]", "-1"],
                  ["[-1, -7, 8]", "12", "8", "[-1, -7]", "-1"],
                  ["[-7, 8, -15]", "-1 (pop)", "-15 (push)", "[-7, -15]", "-7"],
                  ["[8, -15, 30]", "-7 (pop)", "30", "[-15]", "-15"],
                  ["[-15, 30, 16]", "8", "16", "[-15]", "-15"],
                  ["[30, 16, 28]", "-15 (pop)", "28", "[] (empty)", "0"],
                ].map(([win, out, inc, q, ans]) => (
                  <tr key={win}>
                    <td><code className="ds-code">{win}</code></td>
                    <td style={{ color: "#f43f5e", fontSize: 12 }}>{out}</td>
                    <td style={{ color: "#10b981", fontSize: 12 }}>{inc}</td>
                    <td><code className="ds-code">{q}</code></td>
                    <td><strong className="ds-strong" style={{ color: tokens.accent3 }}>{ans}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">class</span> <span class="type">Compute</span> {
    <span class="kw">public long</span>[] <span class="fn">printFirstNegativeInteger</span>(<span class="kw">long</span>[] A, <span class="kw">int</span> N, <span class="kw">int</span> K) {
        <span class="type">Queue</span>&lt;<span class="type">Long</span>&gt; q = <span class="kw">new</span> <span class="type">LinkedList</span>&lt;&gt;();
        <span class="kw">long</span>[] res = <span class="kw">new long</span>[N - K + <span class="num">1</span>];

        <span class="cm">// 1. Process first window [0 .. K - 1]</span>
        <span class="kw">for</span> (<span class="kw">int</span> idx = <span class="num">0</span>; idx &lt; K; idx++) {
            <span class="kw">if</span> (A[idx] &lt; <span class="num">0</span>) q.<span class="fn">offer</span>(A[idx]);
        }
        res[<span class="num">0</span>] = q.<span class="fn">isEmpty</span>() ? <span class="num">0</span> : q.<span class="fn">peek</span>();

        <span class="cm">// 2. Slide window from i = 1 to N - K</span>
        <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i &lt;= N - K; i++) {
            <span class="cm">// Remove outgoing element if it was at the front</span>
            <span class="kw">if</span> (!q.<span class="fn">isEmpty</span>() &amp;&amp; q.<span class="fn">peek</span>() == A[i - <span class="num">1</span>]) {
                q.<span class="fn">poll</span>();
            }
            <span class="cm">// Add incoming element if negative</span>
            <span class="kw">if</span> (A[i + K - <span class="num">1</span>] &lt; <span class="num">0</span>) {
                q.<span class="fn">offer</span>(A[i + K - <span class="num">1</span>]);
            }
            res[i] = q.<span class="fn">isEmpty</span>() ? <span class="num">0</span> : q.<span class="fn">peek</span>();
        }
        <span class="kw">return</span> res;
    }
}`}} /></pre>

          <table className="ds-tbl">
            <thead><tr><th>Approach</th><th>Time</th><th>Space (Aux)</th></tr></thead>
            <tbody>
              <tr>
                <td>Brute Force (nested loops)</td>
                <td><span className="tc tc-bad">O(N · K)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Fixed Sliding Window + Queue (Optimal)</td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td><span className="tc tc-n">O(K)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 06: Longest Substring with K Unique Characters ────────────
    {
      id: "swiq6",
      labelText: "Question 06",
      labelColor: tokens.accent5,
      title: "Longest Substring with K Unique Characters",
      navLabel: "K Unique Substring",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given a lowercase string <code className="ds-code">s</code> and an integer{" "}
            <code className="ds-code">k</code>, return the length of the{" "}
            <strong className="ds-strong">longest substring</strong> that contains{" "}
            <strong className="ds-strong">exact</strong> <code className="ds-code">k</code> unique
            characters. If no such substring exists, return <code className="ds-code">-1</code>.
          </div>

          <h3 className="ds-h3">Brute Force vs Variable Sliding Window</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>Brute Force — O(n²)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Generate all substrings <code className="ds-code">s[i..j]</code>, track unique
                characters with a <code className="ds-code">HashSet</code> or{" "}
                <code className="ds-code">int[26]</code>, and update{" "}
                <code className="ds-code">maxLen</code> whenever unique count equals{" "}
                <code className="ds-code">k</code>.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Variable Window — O(n)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Expand <code className="ds-code">windowEnd</code> until{" "}
                <code className="ds-code">uniqueCount &gt; k</code>, then shrink{" "}
                <code className="ds-code">windowStart</code> until{" "}
                <code className="ds-code">uniqueCount == k</code> again. Update{" "}
                <code className="ds-code">maxLen</code> whenever{" "}
                <code className="ds-code">uniqueCount == k</code>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — Why HashSet Fails &amp; Exact-K Rules</h3>
          <p className="ds-p">
            Suppose <code className="ds-code">s = &quot;aabacbebebe&quot;</code> and{" "}
            <code className="ds-code">k = 3</code>. When shrinking, removing one{" "}
            <code className="ds-code">&apos;a&apos;</code> from{" "}
            <code className="ds-code">&quot;aabac&quot;</code> does <em>not</em> remove{" "}
            <code className="ds-code">&apos;a&apos;</code> from the window because two more{" "}
            <code className="ds-code">&apos;a&apos;</code>s remain! A{" "}
            <code className="ds-code">HashSet</code> cannot count duplicates — so we need a{" "}
            <strong className="ds-strong">frequency map</strong> (<code className="ds-code">int[26]</code>{" "}
            for lowercase English letters, or <code className="ds-code">HashMap</code> for general
            characters):
          </p>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Expand (<code className="ds-code">uniqueCount &lt;= k</code>):</strong>{" "}
              Increment <code className="ds-code">freq[ch]</code>. If it was{" "}
              <code className="ds-code">0</code> before incrementing, increment{" "}
              <code className="ds-code">uniqueCount</code>.
            </li>
            <li>
              <strong className="ds-strong">Record (<code className="ds-code">uniqueCount == k</code>):</strong>{" "}
              Update <code className="ds-code">maxLen = Math.max(maxLen, windowEnd - windowStart + 1)</code>.
              Do <em>not</em> shrink yet — more duplicates of existing characters can still extend
              the window!
            </li>
            <li>
              <strong className="ds-strong">Shrink (<code className="ds-code">uniqueCount &gt; k</code>):</strong>{" "}
              Decrement <code className="ds-code">freq[s[windowStart]]</code> and advance{" "}
              <code className="ds-code">windowStart++</code>. Only when a character&apos;s
              frequency hits <code className="ds-code">0</code> do we decrement{" "}
              <code className="ds-code">uniqueCount</code>.
            </li>
          </ul>

          <div className="diagram-wrap">
            <svg viewBox="0 0 660 165" width="100%" style={{ maxWidth: 660 }}>
              <text x="330" y="18" textAnchor="middle" fill="var(--text2)" fontSize="11" fontWeight="600">
                s = &quot;aabacbebebe&quot;, k = 3 — Longest Valid Window = &quot;cbebebe&quot; (length 7)
              </text>

              {"aabacbebebe".split("").map((ch, idx) => {
                const x = 32 + idx * 54;
                const inBest = idx >= 4;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="38"
                      width="44"
                      height="40"
                      rx="6"
                      fill={inBest ? "rgba(16,185,129,0.2)" : "var(--surface2)"}
                      stroke={inBest ? "var(--accent3)" : "var(--border)"}
                      strokeWidth={inBest ? "1.8" : "1"}
                    />
                    <text x={x + 22} y="63" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
                      {ch}
                    </text>
                    <text x={x + 22} y="94" textAnchor="middle" fill="var(--text3)" fontSize="9.5">
                      {idx}
                    </text>
                  </g>
                );
              })}

              <rect x="244" y="33" width="376" height="50" rx="8" fill="none" stroke="var(--accent3)" strokeWidth="2" />
              <text x="432" y="116" textAnchor="middle" fill="var(--accent3)" fontSize="11" fontWeight="700">
                &quot;cbebebe&quot; [4..10] → unique = {"{"}c, b, e{"}"} (size 3) → len = 7
              </text>
              <text x="136" y="116" textAnchor="middle" fill="var(--danger)" fontSize="10.5" fontWeight="600">
                Hit &apos;e&apos; at idx 5 → shrink [0..3]
              </text>
            </svg>
          </div>

          <div className="callout warn">
            <div className="callout-label">Critical Edge Case — Fewer Than K Unique Characters</div>
            If <code className="ds-code">s</code> has fewer than <code className="ds-code">k</code>{" "}
            distinct characters in total (e.g., <code className="ds-code">s = &quot;aaaa&quot;, k = 2</code>),{" "}
            <code className="ds-code">uniqueCount == k</code> is never reached. Initialize{" "}
            <code className="ds-code">maxLen = Integer.MIN_VALUE</code> (or{" "}
            <code className="ds-code">-1</code>) and return{" "}
            <code className="ds-code">maxLen == Integer.MIN_VALUE ? -1 : maxLen</code>!
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run (s = &quot;aabacbebebe&quot;, k = 3)</div>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>windowEnd</th>
                  <th>char</th>
                  <th>uniqueCount</th>
                  <th>Action</th>
                  <th>Window</th>
                  <th>maxLen</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["0..3", "a,a,b,a", "2 (< k)", "Expand", '"aaba"', "-1"],
                  ["4", "c", "3 (== k)", "Update maxLen", '"aabac"', "5"],
                  ["5", "b", "3 (== k)", "Update maxLen", '"aabacb"', "6"],
                  ["6", "e", "4 (> k)", "Shrink past idx 3 ('a'→0)", '"cbe"', "6"],
                  ["7..10", "b,e,b,e", "3 (== k)", "Expand & update", '"cbebebe"', "7 ✓"],
                ].map(([we, ch, uc, act, win, ml]) => (
                  <tr key={we}>
                    <td><code className="ds-code">{we}</code></td>
                    <td><code className="ds-code">{ch}</code></td>
                    <td><code className="ds-code">{uc}</code></td>
                    <td style={{ color: "#c8d3e0", fontSize: 12 }}>{act}</td>
                    <td><code className="ds-code">{win}</code></td>
                    <td><strong className="ds-strong" style={{ color: tokens.accent3 }}>{ml}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public int</span> <span class="fn">longestkSubstr</span>(<span class="type">String</span> s, <span class="kw">int</span> k) {
        <span class="kw">int</span> windowStart = <span class="num">0</span>, maxLen = <span class="type">Integer</span>.MIN_VALUE;
        <span class="kw">int</span> uniqueCount = <span class="num">0</span>, n = s.<span class="fn">length</span>();
        <span class="kw">int</span>[] freqHash = <span class="kw">new int</span>[<span class="num">26</span>]; <span class="cm">// or HashMap&lt;Character, Integer&gt;</span>

        <span class="kw">for</span> (<span class="kw">int</span> windowEnd = <span class="num">0</span>; windowEnd &lt; n; windowEnd++) {
            <span class="kw">int</span> idx = s.<span class="fn">charAt</span>(windowEnd) - <span class="str">'a'</span>;
            <span class="kw">if</span> (freqHash[idx] == <span class="num">0</span>) uniqueCount++;
            freqHash[idx]++;

            <span class="kw">if</span> (uniqueCount == k) {
                maxLen = <span class="type">Math</span>.<span class="fn">max</span>(maxLen, windowEnd - windowStart + <span class="num">1</span>);
            } <span class="kw">else if</span> (uniqueCount &gt; k) {
                <span class="cm">// Shrink until uniqueCount drops back to k</span>
                <span class="kw">while</span> (windowStart &lt; windowEnd &amp;&amp; uniqueCount &gt; k) {
                    <span class="kw">int</span> leftIdx = s.<span class="fn">charAt</span>(windowStart++) - <span class="str">'a'</span>;
                    freqHash[leftIdx]--;
                    <span class="kw">if</span> (freqHash[leftIdx] == <span class="num">0</span>) uniqueCount--;
                }
            }
        }
        <span class="kw">return</span> maxLen == <span class="type">Integer</span>.MIN_VALUE ? -<span class="num">1</span> : maxLen;
    }
}`}} /></pre>

          <table className="ds-tbl">
            <thead><tr><th>Approach</th><th>Time</th><th>Space (Aux)</th></tr></thead>
            <tbody>
              <tr>
                <td>Brute Force (all substrings)</td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Variable Window + int[26] (Optimal)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Variable Window + HashMap (General chars)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-n">O(k)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
