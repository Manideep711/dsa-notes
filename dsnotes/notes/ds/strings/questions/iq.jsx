import React from "react";
import { tokens } from "../../../../tokens";

export const stringQuestionsTab = {
  id: "stringQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    // ═══════════════════════════════════════════════════════════════════════
    // QUESTION 1: Find All Anagrams in a String (LC 438)
    // ═══════════════════════════════════════════════════════════════════════
    {
      id: "siq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "Find All Anagrams in a String (LC 438)",
      navLabel: "Find All Anagrams",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given two lowercase English strings{" "}
            <code className="ds-code">s</code> (length{" "}
            <code className="ds-code">n</code>) and{" "}
            <code className="ds-code">p</code> (length{" "}
            <code className="ds-code">m</code>), return a list of all start
            indices of <code className="ds-code">p</code>&apos;s{" "}
            <strong className="ds-strong">anagrams</strong> in{" "}
            <code className="ds-code">s</code>. Two strings are anagrams if they
            contain the exact same characters with the exact same frequencies,
            in any order (e.g., <code className="ds-code">"abc"</code> and{" "}
            <code className="ds-code">"cba"</code>).
          </div>

          <h3 className="ds-h3">Brute Force → Optimal Progression</h3>
          <div className="prop-grid">
            <div
              className="prop-card"
              style={{ borderLeft: `3px solid ${tokens.accent5}` }}
            >
              <h4 className="ds-h4" style={{ color: tokens.accent5 }}>
                Brute Force: Sort Every Window — O(n · m log m)
              </h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Sort <code className="ds-code">p</code> once. For each{" "}
                <code className="ds-code">m</code>-length substring of{" "}
                <code className="ds-code">s</code>, extract and sort it, then
                compare. Re-sorting <code className="ds-code">m</code>{" "}
                characters at every position wastes work and times out on
                large inputs.
              </p>
            </div>
            <div
              className="prop-card"
              style={{ borderLeft: `3px solid ${tokens.accent3}` }}
            >
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>
                Optimal: Fixed Sliding Window + int[26] — O(n + m)
              </h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Order does not matter for anagrams — only{" "}
                <strong className="ds-strong">character counts</strong> matter!
                Slide a window of size <code className="ds-code">m</code>{" "}
                across <code className="ds-code">s</code>: add 1 incoming
                character, remove 1 outgoing character, and compare two{" "}
                <code className="ds-code">int[26]</code> arrays in{" "}
                <span className="tc tc-1">O(26) = O(1)</span>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — Why Sliding Window Works</h3>
          <p className="ds-p">
            Adjacent windows of length <code className="ds-code">m</code> share{" "}
            <code className="ds-code">m - 1</code> characters. Instead of
            rebuilding a frequency array from scratch for every window, we keep
            one running array <code className="ds-code">winFreq[26]</code>:
          </p>
          <ol className="ds-steps">
            <li>
              <div>
                If <code className="ds-code">s.length() &lt; p.length()</code>,
                no anagram can fit — return an empty list immediately.
              </div>
            </li>
            <li>
              <div>
                Build <code className="ds-code">pFreq[26]</code> for{" "}
                <code className="ds-code">p</code>.
              </div>
            </li>
            <li>
              <div>
                Expand the right edge <code className="ds-code">r</code> from{" "}
                <code className="ds-code">0</code> to{" "}
                <code className="ds-code">n - 1</code>: increment{" "}
                <code className="ds-code">winFreq[s.charAt(r) - &apos;a&apos;]</code>.
              </div>
            </li>
            <li>
              <div>
                Once the window exceeds size <code className="ds-code">m</code>{" "}
                (i.e. <code className="ds-code">r &gt;= m</code>), shrink the
                left edge by decrementing{" "}
                <code className="ds-code">
                  winFreq[s.charAt(r - m) - &apos;a&apos;]
                </code>
                .
              </div>
            </li>
            <li>
              <div>
                Whenever{" "}
                <code className="ds-code">Arrays.equals(pFreq, winFreq)</code>{" "}
                is <code className="ds-code">true</code>, record the window start
                index <code className="ds-code">r - m + 1</code>.
              </div>
            </li>
          </ol>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 640 165">
              <text
                x="18"
                y="24"
                fill="#94a3b8"
                fontSize="11"
                fontFamily="JetBrains Mono"
              >
                s = &quot;cbaebabacd&quot;, p = &quot;abc&quot; (m = 3)
              </text>
              {[
                { ch: "c", i: 0, bg: "#064e3b", stroke: "#10b981" },
                { ch: "b", i: 1, bg: "#064e3b", stroke: "#10b981" },
                { ch: "a", i: 2, bg: "#064e3b", stroke: "#10b981" },
                { ch: "e", i: 3, bg: "#1a1f2e", stroke: "#334155" },
                { ch: "b", i: 4, bg: "#1a1f2e", stroke: "#334155" },
                { ch: "a", i: 5, bg: "#1a1f2e", stroke: "#334155" },
                { ch: "b", i: 6, bg: "#064e3b", stroke: "#10b981" },
                { ch: "a", i: 7, bg: "#064e3b", stroke: "#10b981" },
                { ch: "c", i: 8, bg: "#064e3b", stroke: "#10b981" },
                { ch: "d", i: 9, bg: "#1a1f2e", stroke: "#334155" },
              ].map((cell) => {
                const x = 18 + cell.i * 58;
                return (
                  <g key={cell.i}>
                    <rect
                      x={x}
                      y="38"
                      width="48"
                      height="42"
                      rx="6"
                      fill={cell.bg}
                      stroke={cell.stroke}
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + 24}
                      y="64"
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="15"
                      fontFamily="JetBrains Mono"
                      fontWeight="bold"
                    >
                      {cell.ch}
                    </text>
                    <text
                      x={x + 24}
                      y="96"
                      textAnchor="middle"
                      fill="#64748b"
                      fontSize="10"
                      fontFamily="JetBrains Mono"
                    >
                      {cell.i}
                    </text>
                  </g>
                );
              })}
              <rect
                x="14"
                y="34"
                width="172"
                height="50"
                rx="8"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              <text
                x="100"
                y="122"
                textAnchor="middle"
                fill="#10b981"
                fontSize="11"
                fontFamily="JetBrains Mono"
              >
                &quot;cba&quot; → Match! idx 0
              </text>

              <rect
                x="362"
                y="34"
                width="172"
                height="50"
                rx="8"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              <text
                x="448"
                y="122"
                textAnchor="middle"
                fill="#10b981"
                fontSize="11"
                fontFamily="JetBrains Mono"
              >
                &quot;bac&quot; → Match! idx 6
              </text>

              <path
                d="M 100 132 Q 274 156 448 132"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text
                x="274"
                y="156"
                textAnchor="middle"
                fill="#60a5fa"
                fontSize="10"
                fontFamily="JetBrains Mono"
              >
                Each slide: +s[r], -s[r - m] in O(1)
              </text>
            </svg>
            <figcaption>
              Fixed window of size 3 slides across &quot;cbaebabacd&quot;.
              Matches occur at start indices 0 (&quot;cba&quot;) and 6
              (&quot;bac&quot;).
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">
              Dry Run — s = &quot;cbaebabacd&quot;, p = &quot;abc&quot;
            </div>
            <table className="ds-tbl" style={{ marginTop: 12 }}>
              <thead>
                <tr>
                  <th>r</th>
                  <th>In (+1)</th>
                  <th>Out (-1)</th>
                  <th>Window</th>
                  <th>winFreq == pFreq?</th>
                  <th>Result</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["0", "c", "—", "c", "No (len < 3)", "[]"],
                  ["1", "b", "—", "cb", "No (len < 3)", "[]"],
                  ["2", "a", "—", "cba", "Yes ✓", "[0]"],
                  ["3", "e", "c (idx 0)", "bae", "No", "[0]"],
                  ["4", "b", "b (idx 1)", "aeb", "No", "[0]"],
                  ["5", "a", "a (idx 2)", "eba", "No", "[0]"],
                  ["6", "b", "e (idx 3)", "bab", "No", "[0]"],
                  ["7", "a", "b (idx 4)", "aba", "No", "[0]"],
                  ["8", "c", "a (idx 5)", "bac", "Yes ✓", "[0, 6]"],
                  ["9", "d", "b (idx 6)", "acd", "No", "[0, 6]"],
                ].map(([r, inc, outc, win, eq, res]) => (
                  <tr key={r}>
                    <td style={{ color: tokens.accent }}>{r}</td>
                    <td style={{ color: "#10b981" }}>{inc}</td>
                    <td style={{ color: "#f43f5e" }}>{outc}</td>
                    <td>
                      <code className="ds-code">{win}</code>
                    </td>
                    <td
                      style={{
                        color: eq.startsWith("Yes") ? "#10b981" : "#94a3b8",
                        fontWeight: eq.startsWith("Yes") ? 600 : 400,
                      }}
                    >
                      {eq}
                    </td>
                    <td>
                      <code className="ds-code">{res}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="trick-box">
            <div className="trick-title">
              Interview Tips — Array vs. HashMap &amp; Edge Cases
            </div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">
                  Prefer <code className="ds-code">int[26]</code> over{" "}
                  <code className="ds-code">HashMap</code>:
                </strong>{" "}
                Avoids <code className="ds-code">Character</code> auto-boxing
                and hashing overhead; <code className="ds-code">Arrays.equals</code>{" "}
                checks 26 ints in <span className="tc tc-1">O(1)</span>.
              </li>
              <li>
                <strong className="ds-strong">General Unicode / ASCII:</strong>{" "}
                If the problem allows arbitrary characters, switch to{" "}
                <code className="ds-code">int[128]</code> (ASCII) or a{" "}
                <code className="ds-code">HashMap</code> with a{" "}
                <code className="ds-code">matched</code> counter so you never
                scan the full map on each step.
              </li>
              <li>
                <strong className="ds-strong">Guard <code className="ds-code">n &lt; m</code>:</strong>{" "}
                Always check <code className="ds-code">if (n &lt; m) return res;</code>{" "}
                before entering the loop.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">public</span>{" "}
              <span className="type">List</span>&lt;
              <span className="type">Integer</span>&gt;{" "}
              <span className="fn">findAnagrams</span>(
              <span className="type">String</span> s,{" "}
              <span className="type">String</span> p) {"{\n"}
              {"  "}
              <span className="type">List</span>&lt;
              <span className="type">Integer</span>&gt; res ={" "}
              <span className="kw">new</span>{" "}
              <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              {"  "}
              <span className="kw">int</span> n = s.<span className="fn">length</span>(), m = p.<span className="fn">length</span>();{"\n"}
              {"  "}
              <span className="kw">if</span> (n &lt; m) <span className="kw">return</span> res;{"\n\n"}
              {"  "}
              <span className="kw">int</span>[] pFreq = <span className="kw">new</span>{" "}
              <span className="kw">int</span>[<span className="num">26</span>];{"\n"}
              {"  "}
              <span className="kw">int</span>[] winFreq = <span className="kw">new</span>{" "}
              <span className="kw">int</span>[<span className="num">26</span>];{"\n"}
              {"  "}
              <span className="kw">for</span> (<span className="kw">int</span> i ={" "}
              <span className="num">0</span>; i &lt; m; i++) {"{\n"}
              {"    "}pFreq[p.<span className="fn">charAt</span>(i) -{" "}
              <span className="str">&apos;a&apos;</span>]++;{"\n"}
              {"  }\n\n"}
              {"  "}
              <span className="kw">for</span> (<span className="kw">int</span> r ={" "}
              <span className="num">0</span>; r &lt; n; r++) {"{\n"}
              {"    "}winFreq[s.<span className="fn">charAt</span>(r) -{" "}
              <span className="str">&apos;a&apos;</span>]++;{"\n"}
              {"    "}
              <span className="kw">if</span> (r &gt;= m) {"{\n"}
              {"      "}winFreq[s.<span className="fn">charAt</span>(r - m) -{" "}
              <span className="str">&apos;a&apos;</span>]--;{"\n"}
              {"    }\n"}
              {"    "}
              <span className="kw">if</span> (r &gt;= m - <span className="num">1</span>{" "}
              &amp;&amp; <span className="type">Arrays</span>.<span className="fn">equals</span>(pFreq, winFreq)) {"{\n"}
              {"      "}res.<span className="fn">add</span>(r - m + <span className="num">1</span>);{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}
              <span className="kw">return</span> res;{"\n"}
              {"}"}
            </code>
          </pre>

          <h3 className="ds-h3">Complexity Analysis</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time</th>
                <th>Space (Aux)</th>
                <th>Verdict</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sort every window</td>
                <td>
                  <span className="tc tc-bad">O(n · m log m)</span>
                </td>
                <td>O(m)</td>
                <td>TLE on large strings</td>
              </tr>
              <tr>
                <td>Fresh freq array per window</td>
                <td>
                  <span className="tc tc-bad">O(n · m)</span>
                </td>
                <td>O(1)</td>
                <td>Redundant work</td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">Sliding Window + int[26]</strong>
                </td>
                <td>
                  <span className="tc tc-n">O(n + m)</span>
                </td>
                <td>
                  <span className="tc tc-1">O(1)</span>
                </td>
                <td>Optimal ✓</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ═══════════════════════════════════════════════════════════════════════
    // QUESTION 2: Rabin-Karp Pattern Matching
    // ═══════════════════════════════════════════════════════════════════════
    {
      id: "siq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Rabin-Karp Pattern Matching (Rolling Hash)",
      navLabel: "Rabin-Karp Matching",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given a <code className="ds-code">text</code> of length{" "}
            <code className="ds-code">n</code> and a{" "}
            <code className="ds-code">pat</code> of length{" "}
            <code className="ds-code">m</code>, return the starting index of
            the <strong className="ds-strong">first occurrence</strong> of{" "}
            <code className="ds-code">pat</code> in{" "}
            <code className="ds-code">text</code>, or{" "}
            <code className="ds-code">-1</code> if it does not exist (LC 28).
          </div>

          <h3 className="ds-h3">Brute Force → Optimal Progression</h3>
          <div className="prop-grid">
            <div
              className="prop-card"
              style={{ borderLeft: `3px solid ${tokens.accent5}` }}
            >
              <h4 className="ds-h4" style={{ color: tokens.accent5 }}>
                Naive Approach — O(n · m)
              </h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                At every index <code className="ds-code">i</code>, compare up to{" "}
                <code className="ds-code">m</code> characters one by one. If{" "}
                <code className="ds-code">m - 1</code> characters match and only
                the last one fails, you still slide by 1 and re-compare from
                scratch.
              </p>
            </div>
            <div
              className="prop-card"
              style={{ borderLeft: `3px solid ${tokens.accent3}` }}
            >
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>
                Rabin-Karp — O(n + m) Average
              </h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Turn <code className="ds-code">pat</code> and each{" "}
                <code className="ds-code">m</code>-length window into an integer{" "}
                <strong className="ds-strong">hash code</strong>. Compare two
                integers in <span className="tc tc-1">O(1)</span>, and only
                verify character-by-character when the hashes actually match!
              </p>
            </div>
          </div>

          <h3 className="ds-h3">
            Core Intuition — Base-256 Rolling Hash &amp; Spurious Hits
          </h3>
          <p className="ds-p">
            Treat an <code className="ds-code">m</code>-character string as a
            base-<code className="ds-code">256</code> number (covering all ASCII
            characters, not just 26 letters). For{" "}
            <code className="ds-code">&quot;abcd&quot;</code>:
          </p>
          <div className="callout proof">
            <div className="callout-label">Polynomial Hash Formula</div>
            <code className="ds-code">
              hash(&quot;abcd&quot;) = (a·256³ + b·256² + c·256¹ + d·256⁰) % mod
            </code>
            <br />
            We precompute{" "}
            <code className="ds-code">h = 256^(m-1) % mod</code> so we can drop
            the leftmost character in <span className="tc tc-1">O(1)</span> when
            sliding from window <code className="ds-code">i</code> to{" "}
            <code className="ds-code">i + 1</code>:
            <br />
            <code className="ds-code">
              wh = ((wh - text[i] * h) * 256 + text[i + m]) % mod
            </code>
          </div>

          <div className="callout warn">
            <div className="callout-label">
              Spurious Hits (Hash Collisions)
            </div>
            Because we take <code className="ds-code">% mod</code> to prevent
            integer overflow, two completely different strings can occasionally
            produce the <strong className="ds-strong">same hash</strong>. This
            is called a <strong className="ds-strong">Spurious Hit</strong>.
            Therefore, whenever <code className="ds-code">wh == ph</code>, you{" "}
            <strong className="ds-strong">must</strong> loop over the{" "}
            <code className="ds-code">m</code> characters to confirm an exact
            match.
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 640 165">
              <text
                x="18"
                y="22"
                fill="#94a3b8"
                fontSize="11"
                fontFamily="JetBrains Mono"
              >
                text = &quot;ababcd&quot;, pat = &quot;abcd&quot; (m = 4, base = 256, mod = 1001, h = 256³ % 1001 = 5)
              </text>
              {[
                { ch: "a", i: 0, fill: "#3f1d2b", stroke: "#f43f5e" },
                { ch: "b", i: 1, fill: "#1a1f2e", stroke: "#3b82f6" },
                { ch: "a", i: 2, fill: "#1a1f2e", stroke: "#3b82f6" },
                { ch: "b", i: 3, fill: "#1a1f2e", stroke: "#3b82f6" },
                { ch: "c", i: 4, fill: "#064e3b", stroke: "#10b981" },
                { ch: "d", i: 5, fill: "#1a1f2e", stroke: "#334155" },
              ].map((cell) => {
                const x = 30 + cell.i * 74;
                return (
                  <g key={cell.i}>
                    <rect
                      x={x}
                      y="38"
                      width="56"
                      height="42"
                      rx="6"
                      fill={cell.fill}
                      stroke={cell.stroke}
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + 28}
                      y="64"
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="15"
                      fontFamily="JetBrains Mono"
                      fontWeight="bold"
                    >
                      {cell.ch}
                    </text>
                    <text
                      x={x + 28}
                      y="96"
                      textAnchor="middle"
                      fill="#64748b"
                      fontSize="10"
                      fontFamily="JetBrains Mono"
                    >
                      idx {cell.i}
                    </text>
                  </g>
                );
              })}
              <text
                x="58"
                y="120"
                textAnchor="middle"
                fill="#f43f5e"
                fontSize="11"
                fontFamily="JetBrains Mono"
              >
                - (97 · h)
              </text>
              <text
                x="354"
                y="120"
                textAnchor="middle"
                fill="#10b981"
                fontSize="11"
                fontFamily="JetBrains Mono"
              >
                + &apos;c&apos; (99)
              </text>
              <path
                d="M 58 128 Q 206 155 354 128"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="1.5"
              />
              <text
                x="206"
                y="156"
                textAnchor="middle"
                fill="#60a5fa"
                fontSize="11"
                fontFamily="JetBrains Mono"
              >
                wh = 2 → drop &apos;a&apos;, × 256, add &apos;c&apos; → wh = 75
              </text>
            </svg>
            <figcaption>
              Rolling hash updates window &quot;abab&quot; (hash 2) to
              &quot;babc&quot; (hash 75) in O(1) without recomputing the
              middle characters.
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">
              Dry Run — text = &quot;ababcd&quot;, pat = &quot;abcd&quot; (mod = 1001, h = 5, patHash = 11)
            </div>
            <table className="ds-tbl" style={{ marginTop: 12 }}>
              <thead>
                <tr>
                  <th>i</th>
                  <th>Window</th>
                  <th>Rolling Calculation</th>
                  <th>winHash</th>
                  <th>winHash == 11?</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [
                    "0",
                    "abab",
                    "(97·5 + 98·88 + 97·54 + 98) % 1001",
                    "2",
                    "No",
                    "Roll to i = 1",
                  ],
                  [
                    "1",
                    "babc",
                    "((2 - 97·5)·256 + 99) % 1001",
                    "75",
                    "No",
                    "Roll to i = 2",
                  ],
                  [
                    "2",
                    "abcd",
                    "((75 - 98·5)·256 + 100) % 1001",
                    "11",
                    "Yes ✓",
                    "Verify chars → Return 2",
                  ],
                ].map(([i, win, calc, wh, eq, act]) => (
                  <tr key={i}>
                    <td style={{ color: tokens.accent }}>{i}</td>
                    <td>
                      <code className="ds-code">{win}</code>
                    </td>
                    <td style={{ fontSize: 12, color: "#c8d3e0" }}>{calc}</td>
                    <td style={{ color: tokens.accent3, fontWeight: 600 }}>
                      {wh}
                    </td>
                    <td
                      style={{
                        color: eq.startsWith("Yes") ? "#10b981" : "#94a3b8",
                      }}
                    >
                      {eq}
                    </td>
                    <td style={{ fontSize: 12 }}>{act}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="trick-box">
            <div className="trick-title">
              Interview Tips — Negative Modulo &amp; Overflow
            </div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Fix negative modulo in Java:</strong>{" "}
                Subtracting <code className="ds-code">text.charAt(i) * h</code>{" "}
                can make <code className="ds-code">wh</code> negative, and Java&apos;s{" "}
                <code className="ds-code">%</code> preserves the negative sign.
                Always add{" "}
                <code className="ds-code">if (wh &lt; 0) wh += mod;</code>.
              </li>
              <li>
                <strong className="ds-strong">Use <code className="ds-code">long</code> + large prime <code className="ds-code">mod</code>:</strong>{" "}
                In production/interviews, pick{" "}
                <code className="ds-code">mod = 1_000_000_007L</code> with{" "}
                <code className="ds-code">long</code> arithmetic so{" "}
                <code className="ds-code">wh * base</code> never overflows and
                spurious hits are virtually zero.
              </li>
              <li>
                <strong className="ds-strong">Bounds guard on roll:</strong>{" "}
                Only compute the next window hash when{" "}
                <code className="ds-code">i &lt; n - m</code>, otherwise{" "}
                <code className="ds-code">text.charAt(i + m)</code> throws{" "}
                <code className="ds-code">StringIndexOutOfBoundsException</code>.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">public int</span>{" "}
              <span className="fn">strStrRabinKarp</span>(
              <span className="type">String</span> text,{" "}
              <span className="type">String</span> pat) {"{\n"}
              {"  "}
              <span className="kw">int</span> n = text.<span className="fn">length</span>(), m = pat.<span className="fn">length</span>();{"\n"}
              {"  "}
              <span className="kw">if</span> (m &gt; n) <span className="kw">return</span> -<span className="num">1</span>;{"\n\n"}
              {"  "}
              <span className="kw">long</span> base = <span className="num">256</span>, mod = <span className="num">1_000_000_007L</span>;{"\n"}
              {"  "}
              <span className="kw">long</span> h = <span className="num">1</span>, ph = <span className="num">0</span>, wh = <span className="num">0</span>;{"\n"}
              {"  "}
              <span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; m - <span className="num">1</span>; i++) {"{\n"}
              {"    "}h = (h * base) % mod;{"\n"}
              {"  }\n"}
              {"  "}
              <span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; m; i++) {"{\n"}
              {"    "}ph = (ph * base + pat.<span className="fn">charAt</span>(i)) % mod;{"\n"}
              {"    "}wh = (wh * base + text.<span className="fn">charAt</span>(i)) % mod;{"\n"}
              {"  }\n\n"}
              {"  "}
              <span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt;= n - m; i++) {"{\n"}
              {"    "}
              <span className="kw">if</span> (wh == ph) {"{\n"}
              {"      "}
              <span className="kw">int</span> j = <span className="num">0</span>;{"\n"}
              {"      "}
              <span className="kw">while</span> (j &lt; m &amp;&amp; text.<span className="fn">charAt</span>(i + j) == pat.<span className="fn">charAt</span>(j)) j++;{"\n"}
              {"      "}
              <span className="kw">if</span> (j == m) <span className="kw">return</span> i;{"\n"}
              {"    }\n"}
              {"    "}
              <span className="kw">if</span> (i &lt; n - m) {"{\n"}
              {"      "}wh = (wh - text.<span className="fn">charAt</span>(i) * h) % mod;{"\n"}
              {"      "}wh = (wh * base + text.<span className="fn">charAt</span>(i + m)) % mod;{"\n"}
              {"      "}
              <span className="kw">if</span> (wh &lt; <span className="num">0</span>) wh += mod;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}
              <span className="kw">return</span> -<span className="num">1</span>;{"\n"}
              {"}"}
            </code>
          </pre>

          <h3 className="ds-h3">Complexity Analysis</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Case</th>
                <th>Time</th>
                <th>Space</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Naive Brute Force</td>
                <td>
                  <span className="tc tc-bad">O(n · m)</span>
                </td>
                <td>
                  <span className="tc tc-1">O(1)</span>
                </td>
                <td>Re-checks overlapping chars</td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">Rabin-Karp (Average)</strong>
                </td>
                <td>
                  <span className="tc tc-n">O(n + m)</span>
                </td>
                <td>
                  <span className="tc tc-1">O(1)</span>
                </td>
                <td>O(1) per slide with large prime mod</td>
              </tr>
              <tr>
                <td>Rabin-Karp (Worst Case)</td>
                <td>
                  <span className="tc tc-bad">O(n · m)</span>
                </td>
                <td>
                  <span className="tc tc-1">O(1)</span>
                </td>
                <td>Every window is a spurious hit</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ═══════════════════════════════════════════════════════════════════════
    // QUESTION 3: KMP Algorithm (LPS Array + O(n + m) Search)
    // ═══════════════════════════════════════════════════════════════════════
    {
      id: "siq3",
      labelText: "Question 03",
      labelColor: tokens.accent5,
      title: "KMP Algorithm (LPS Array & O(n + m) Search)",
      navLabel: "KMP & LPS Array",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given a <code className="ds-code">text</code> of length{" "}
            <code className="ds-code">n</code> and a{" "}
            <code className="ds-code">pat</code> of length{" "}
            <code className="ds-code">m</code>, find the starting index of the
            first occurrence of <code className="ds-code">pat</code> in{" "}
            <code className="ds-code">text</code> (or{" "}
            <code className="ds-code">-1</code>) in{" "}
            <strong className="ds-strong">guaranteed worst-case O(n + m)</strong>{" "}
            time — with no hash collisions.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal Progression</h3>
          <div className="prop-grid">
            <div
              className="prop-card"
              style={{ borderLeft: `3px solid ${tokens.accent5}` }}
            >
              <h4 className="ds-h4" style={{ color: tokens.accent5 }}>
                Brute Force Rewind — O(n · m)
              </h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Matching <code className="ds-code">&quot;abababc&quot;</code>{" "}
                against <code className="ds-code">&quot;ababc&quot;</code>:
                after matching <code className="ds-code">&quot;abab&quot;</code>{" "}
                and failing on <code className="ds-code">&apos;a&apos; != &apos;c&apos;</code>,
                naive resets <code className="ds-code">j = 0</code> and rewinds{" "}
                <code className="ds-code">i</code>, throwing away the fact that
                we already saw <code className="ds-code">&quot;ab&quot;</code>!
              </p>
            </div>
            <div
              className="prop-card"
              style={{ borderLeft: `3px solid ${tokens.accent3}` }}
            >
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>
                KMP Smart Fallback — O(n + m)
              </h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <code className="ds-code">i</code>{" "}
                <strong className="ds-strong">never moves backward</strong>! On
                a mismatch at <code className="ds-code">j</code>, KMP jumps{" "}
                <code className="ds-code">j = lps[j - 1]</code>, reusing the
                longest prefix of <code className="ds-code">pat</code> that
                already matched the suffix just before{" "}
                <code className="ds-code">j</code>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">
            Core Intuition — What Is the LPS Array?
          </h3>
          <p className="ds-p">
            <strong className="ds-strong">LPS</strong> stands for{" "}
            <strong className="ds-strong">
              Longest Proper Prefix which is also a Suffix
            </strong>
            . &quot;Proper&quot; means we never count the entire string itself
            (for <code className="ds-code">&quot;sha&quot;</code>, proper
            prefixes are <code className="ds-code">&quot;s&quot;</code> and{" "}
            <code className="ds-code">&quot;sh&quot;</code>, not{" "}
            <code className="ds-code">&quot;sha&quot;</code>).
          </p>
          <p className="ds-p">
            For <code className="ds-code">pat = &quot;ababc&quot;</code>,
            consider <code className="ds-code">&quot;abab&quot;</code> (indices{" "}
            <code className="ds-code">0..3</code>): its proper prefixes are{" "}
            <code className="ds-code">a, ab, aba</code> and its proper suffixes
            are <code className="ds-code">b, ab, bab</code>. The longest match
            is <code className="ds-code">&quot;ab&quot;</code> (length{" "}
            <strong className="ds-strong">2</strong>), so{" "}
            <code className="ds-code">lps[3] = 2</code>.
          </p>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 640 185">
              <text
                x="20"
                y="22"
                fill="#94a3b8"
                fontSize="11"
                fontFamily="JetBrains Mono"
              >
                text = &quot;abababc&quot;, pat = &quot;ababc&quot;, lps = [0, 0, 1, 2, 0]
              </text>
              {["a", "b", "a", "b", "a", "b", "c"].map((ch, idx) => {
                const x = 30 + idx * 72;
                const mismatch = idx === 4;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="36"
                      width="52"
                      height="36"
                      rx="6"
                      fill={mismatch ? "#3f1d2b" : "#1a1f2e"}
                      stroke={mismatch ? "#f43f5e" : "#3b82f6"}
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + 26}
                      y="59"
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="14"
                      fontFamily="JetBrains Mono"
                      fontWeight="bold"
                    >
                      {ch}
                    </text>
                  </g>
                );
              })}
              <text
                x="344"
                y="26"
                textAnchor="middle"
                fill="#f43f5e"
                fontSize="10"
                fontFamily="JetBrains Mono"
              >
                i = 4 (stays!)
              </text>

              {["a", "b", "a", "b", "c"].map((ch, idx) => {
                const x = 30 + idx * 72;
                const lpsVal = [0, 0, 1, 2, 0][idx];
                const isTarget = idx === 2;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="98"
                      width="52"
                      height="36"
                      rx="6"
                      fill={isTarget ? "#064e3b" : "#1a1f2e"}
                      stroke={
                        idx === 4
                          ? "#f43f5e"
                          : isTarget
                          ? "#10b981"
                          : "#475569"
                      }
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + 26}
                      y="121"
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="14"
                      fontFamily="JetBrains Mono"
                      fontWeight="bold"
                    >
                      {ch}
                    </text>
                    <text
                      x={x + 26}
                      y="150"
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="10"
                      fontFamily="JetBrains Mono"
                    >
                      lps[{idx}]={lpsVal}
                    </text>
                  </g>
                );
              })}

              <path
                d="M 344 134 Q 272 178 200 134"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
              />
              <text
                x="272"
                y="174"
                textAnchor="middle"
                fill="#10b981"
                fontSize="11"
                fontFamily="JetBrains Mono"
              >
                Mismatch at j=4 → j = lps[3] = 2 (skip &quot;ab&quot;!)
              </text>
            </svg>
            <figcaption>
              At i = 4, &apos;a&apos; != &apos;c&apos;. Instead of resetting j
              to 0, KMP sets j = lps[3] = 2 and immediately matches
              text[4]=&apos;a&apos; with pat[2]=&apos;a&apos;.
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">
              Dry Run Part A — Building LPS for pat = &quot;ababc&quot; in O(m)
            </div>
            <table className="ds-tbl" style={{ marginTop: 12 }}>
              <thead>
                <tr>
                  <th>i</th>
                  <th>len</th>
                  <th>pat[i] vs pat[len]</th>
                  <th>Action</th>
                  <th>lps[]</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["—", "0", "Init (single char)", "lps[0] = 0, i = 1", "[0,0,0,0,0]"],
                  ["1", "0", "b != a", "len == 0 → lps[1]=0, i++", "[0,0,0,0,0]"],
                  ["2", "0", "a == a", "len++ (1), lps[2]=1, i++", "[0,0,1,0,0]"],
                  ["3", "1", "b == b", "len++ (2), lps[3]=2, i++", "[0,0,1,2,0]"],
                  ["4", "2", "c != a", "len != 0 → len = lps[1] = 0", "[0,0,1,2,0]"],
                  ["4", "0", "c != a", "len == 0 → lps[4]=0, i++", "[0,0,1,2,0]"],
                ].map(([i, len, cmp, act, arr], idx) => (
                  <tr key={idx}>
                    <td style={{ color: tokens.accent }}>{i}</td>
                    <td style={{ color: tokens.accent2 }}>{len}</td>
                    <td>
                      <code className="ds-code">{cmp}</code>
                    </td>
                    <td style={{ fontSize: 12, color: "#c8d3e0" }}>{act}</td>
                    <td>
                      <code className="ds-code">{arr}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="trick-box">
            <div className="trick-title">
              Dry Run Part B — Searching text = &quot;abababc&quot; for pat = &quot;ababc&quot;
            </div>
            <table className="ds-tbl" style={{ marginTop: 12 }}>
              <thead>
                <tr>
                  <th>i</th>
                  <th>j</th>
                  <th>text[i] vs pat[j]</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["0..3", "0..3", "a==a, b==b, a==a, b==b", "Advance i & j to 4"],
                  ["4", "4", "a != c (Mismatch!)", "j != 0 → j = lps[3] = 2 (i stays 4!)"],
                  ["4", "2", "a == a", "Match! i=5, j=3"],
                  ["5", "3", "b == b", "Match! i=6, j=4"],
                  ["6", "4", "c == c", "Match! i=7, j=5 == m → Return 7 - 5 = 2 ✓"],
                ].map(([i, j, cmp, act], idx) => (
                  <tr key={idx}>
                    <td style={{ color: tokens.accent }}>{i}</td>
                    <td style={{ color: tokens.accent2 }}>{j}</td>
                    <td>
                      <code className="ds-code">{cmp}</code>
                    </td>
                    <td
                      style={{
                        fontSize: 12,
                        color: act.includes("✓") ? "#10b981" : "#c8d3e0",
                        fontWeight: act.includes("✓") ? 600 : 400,
                      }}
                    >
                      {act}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="trick-box">
            <div className="trick-title">
              Interview Tips — Why KMP Is Guaranteed O(n + m)
            </div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">
                  Why <code className="ds-code">len = lps[len - 1]</code> and not{" "}
                  <code className="ds-code">len = 0</code>?
                </strong>{" "}
                If <code className="ds-code">pat[i] != pat[len]</code>, a shorter
                proper prefix inside <code className="ds-code">pat[0..len-1]</code>{" "}
                might still match <code className="ds-code">pat[i]</code> (e.g.{" "}
                <code className="ds-code">&quot;aaacaaaa&quot;</code>). Jumping
                to <code className="ds-code">lps[len - 1]</code> checks the next
                longest candidate without skipping valid prefixes.
              </li>
              <li>
                <strong className="ds-strong">Amortized O(n) proof:</strong>{" "}
                <code className="ds-code">i</code> only increments (at most{" "}
                <code className="ds-code">n</code> times).{" "}
                <code className="ds-code">j</code> only increments when{" "}
                <code className="ds-code">i</code> increments, and each fallback{" "}
                <code className="ds-code">j = lps[j - 1]</code> strictly
                decreases <code className="ds-code">j &gt;= 0</code> — so{" "}
                <code className="ds-code">j</code> can fall back at most{" "}
                <code className="ds-code">n</code> times total!
              </li>
              <li>
                <strong className="ds-strong">Find ALL occurrences:</strong> To
                collect every match instead of returning the first, record{" "}
                <code className="ds-code">i - m</code> when{" "}
                <code className="ds-code">j == m</code> and set{" "}
                <code className="ds-code">j = lps[j - 1]</code> to keep going.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">public int</span>{" "}
              <span className="fn">strStrKMP</span>(
              <span className="type">String</span> text,{" "}
              <span className="type">String</span> pat) {"{\n"}
              {"  "}
              <span className="kw">int</span> n = text.<span className="fn">length</span>(), m = pat.<span className="fn">length</span>();{"\n"}
              {"  "}
              <span className="kw">if</span> (m == <span className="num">0</span>) <span className="kw">return</span> <span className="num">0</span>;{"\n"}
              {"  "}
              <span className="kw">int</span>[] lps = <span className="fn">buildLPS</span>(pat);{"\n\n"}
              {"  "}
              <span className="kw">int</span> i = <span className="num">0</span>, j = <span className="num">0</span>;{"\n"}
              {"  "}
              <span className="kw">while</span> (i &lt; n) {"{\n"}
              {"    "}
              <span className="kw">if</span> (text.<span className="fn">charAt</span>(i) == pat.<span className="fn">charAt</span>(j)) {"{\n"}
              {"      "}i++; j++;{"\n"}
              {"      "}
              <span className="kw">if</span> (j == m) <span className="kw">return</span> i - m;{"\n"}
              {"    }"} <span className="kw">else if</span> (j != <span className="num">0</span>) {"{\n"}
              {"      "}j = lps[j - <span className="num">1</span>];{"\n"}
              {"    }"} <span className="kw">else</span> {"{\n"}
              {"      "}i++;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}
              <span className="kw">return</span> -<span className="num">1</span>;{"\n"}
              {"}\n\n"}
              <span className="kw">private int</span>[]{" "}
              <span className="fn">buildLPS</span>(
              <span className="type">String</span> pat) {"{\n"}
              {"  "}
              <span className="kw">int</span> m = pat.<span className="fn">length</span>();{"\n"}
              {"  "}
              <span className="kw">int</span>[] lps = <span className="kw">new</span>{" "}
              <span className="kw">int</span>[m];{"\n"}
              {"  "}
              <span className="kw">int</span> len = <span className="num">0</span>, i = <span className="num">1</span>;{"\n"}
              {"  "}
              <span className="kw">while</span> (i &lt; m) {"{\n"}
              {"    "}
              <span className="kw">if</span> (pat.<span className="fn">charAt</span>(i) == pat.<span className="fn">charAt</span>(len)) {"{\n"}
              {"      "}lps[i++] = ++len;{"\n"}
              {"    }"} <span className="kw">else if</span> (len != <span className="num">0</span>) {"{\n"}
              {"      "}len = lps[len - <span className="num">1</span>];{"\n"}
              {"    }"} <span className="kw">else</span> {"{\n"}
              {"      "}lps[i++] = <span className="num">0</span>;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}
              <span className="kw">return</span> lps;{"\n"}
              {"}"}
            </code>
          </pre>

          <h3 className="ds-h3">Complexity Analysis</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Time (Worst)</th>
                <th>Space</th>
                <th>Key Tradeoff</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Brute Force</td>
                <td>
                  <span className="tc tc-bad">O(n · m)</span>
                </td>
                <td>
                  <span className="tc tc-1">O(1)</span>
                </td>
                <td>Simple, rewinds on mismatch</td>
              </tr>
              <tr>
                <td>Rabin-Karp</td>
                <td>
                  <span className="tc tc-bad">O(n · m)</span>{" "}
                  <span style={{ fontSize: 12, color: "#94a3b8" }}>
                    (O(n+m) avg)
                  </span>
                </td>
                <td>
                  <span className="tc tc-1">O(1)</span>
                </td>
                <td>Great for multi-pattern search</td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">KMP (LPS + Search)</strong>
                </td>
                <td>
                  <span className="tc tc-n">O(n + m)</span>
                </td>
                <td>
                  <span className="tc tc-n">O(m)</span>
                </td>
                <td>Guaranteed linear, zero collisions ✓</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ═══════════════════════════════════════════════════════════════════════
    // QUESTION 4: Roman to Integer (LC 13) & Reverse Words in a String (LC 151)
    // ═══════════════════════════════════════════════════════════════════════
    {
      id: "siq4",
      labelText: "Question 04",
      labelColor: tokens.accent5,
      title: "Roman to Integer (LC 13) & Reverse Words in a String (LC 151)",
      navLabel: "Roman & Reverse Words",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problems</div>
            <strong className="ds-strong">Part A (LC 13):</strong> Given a
            valid Roman numeral string <code className="ds-code">s</code>,
            convert it to an integer.
            <br />
            <strong className="ds-strong">Part B (LC 151):</strong> Given an
            input string <code className="ds-code">s</code>, reverse the order
            of words while trimming leading/trailing spaces and collapsing
            multiple spaces into a single space.
          </div>

          <h3 className="ds-h3">
            Part A: Roman to Integer — Subtractive{" "}
            <code className="ds-code">val &lt; nextVal</code> Trick
          </h3>
          <p className="ds-p">
            Roman numerals are normally additive left-to-right (
            <code className="ds-code">II = 1 + 1 = 2</code>,{" "}
            <code className="ds-code">VI = 5 + 1 = 6</code>). The only
            exception is when a smaller symbol precedes a larger one (
            <code className="ds-code">IV = 4</code>,{" "}
            <code className="ds-code">IX = 9</code>,{" "}
            <code className="ds-code">XL = 40</code>,{" "}
            <code className="ds-code">XC = 90</code>,{" "}
            <code className="ds-code">CD = 400</code>,{" "}
            <code className="ds-code">CM = 900</code>). Instead of writing 6
            special-case string checks, use one universal rule:
          </p>
          <div className="callout proof">
            <div className="callout-label">Universal Rule</div>
            At index <code className="ds-code">i</code>, compare{" "}
            <code className="ds-code">val = map[s[i]]</code> with{" "}
            <code className="ds-code">nextVal = map[s[i + 1]]</code>. If{" "}
            <code className="ds-code">val &lt; nextVal</code>, add{" "}
            <code className="ds-code">nextVal - val</code> and jump{" "}
            <code className="ds-code">i += 2</code> (or equivalently{" "}
            <code className="ds-code">res -= val</code> and let the next step
            add <code className="ds-code">nextVal</code>). Otherwise,{" "}
            <code className="ds-code">res += val</code>.
          </div>

          <div className="prop-grid">
            <div
              className="prop-card"
              style={{ borderLeft: `3px solid ${tokens.accent5}` }}
            >
              <h4 className="ds-h4" style={{ color: tokens.accent5 }}>
                HashMap&lt;Character, Integer&gt; — Works, Extra Overhead
              </h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Stores 7 entries in a <code className="ds-code">HashMap</code>.
                Every lookup boxes <code className="ds-code">char</code> into{" "}
                <code className="ds-code">Character</code> and computes a hash.
              </p>
            </div>
            <div
              className="prop-card"
              style={{ borderLeft: `3px solid ${tokens.accent3}` }}
            >
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>
                int[128] ASCII Lookup — Direct &amp; Zero Boxing
              </h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Allocate <code className="ds-code">int[128] roman</code> and
                assign <code className="ds-code">roman[&apos;I&apos;] = 1</code>{" "}
                … <code className="ds-code">roman[&apos;M&apos;] = 1000</code>.
                Indexing by <code className="ds-code">char</code> is a single{" "}
                <span className="tc tc-1">O(1)</span> array read!
              </p>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 640 165">
              <text
                x="20"
                y="22"
                fill="#94a3b8"
                fontSize="11"
                fontFamily="JetBrains Mono"
              >
                s = &quot;MCMXCIV&quot; → 1000 + (1000 - 100) + (100 - 10) + (5 - 1) = 1994
              </text>
              {[
                { ch: "M", val: "1000", op: "+1000", col: "#10b981", bg: "#064e3b" },
                { ch: "C", val: "100", op: "-100", col: "#f43f5e", bg: "#3f1d2b" },
                { ch: "M", val: "1000", op: "+1000", col: "#10b981", bg: "#064e3b" },
                { ch: "X", val: "10", op: "-10", col: "#f43f5e", bg: "#3f1d2b" },
                { ch: "C", val: "100", op: "+100", col: "#10b981", bg: "#064e3b" },
                { ch: "I", val: "1", op: "-1", col: "#f43f5e", bg: "#3f1d2b" },
                { ch: "V", val: "5", op: "+5", col: "#10b981", bg: "#064e3b" },
              ].map((cell, idx) => {
                const x = 24 + idx * 86;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="38"
                      width="66"
                      height="44"
                      rx="6"
                      fill={cell.bg}
                      stroke={cell.col}
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + 33}
                      y="58"
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="15"
                      fontFamily="JetBrains Mono"
                      fontWeight="bold"
                    >
                      {cell.ch}
                    </text>
                    <text
                      x={x + 33}
                      y="74"
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="10"
                      fontFamily="JetBrains Mono"
                    >
                      {cell.val}
                    </text>
                    <text
                      x={x + 33}
                      y="104"
                      textAnchor="middle"
                      fill={cell.col}
                      fontSize="11"
                      fontFamily="JetBrains Mono"
                      fontWeight="bold"
                    >
                      {cell.op}
                    </text>
                  </g>
                );
              })}
              <text
                x="320"
                y="142"
                textAnchor="middle"
                fill="#60a5fa"
                fontSize="11"
                fontFamily="JetBrains Mono"
              >
                Whenever val &lt; nextVal (C&lt;M, X&lt;C, I&lt;V), subtract val; otherwise add val.
              </text>
            </svg>
            <figcaption>
              Dry run on &quot;MCMXCIV&quot;: 1000 - 100 + 1000 - 10 + 100 - 1 +
              5 = 1994.
            </figcaption>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">public int</span>{" "}
              <span className="fn">romanToInt</span>(
              <span className="type">String</span> s) {"{\n"}
              {"  "}
              <span className="kw">int</span>[] roman = <span className="kw">new int</span>[<span className="num">128</span>];{"\n"}
              {"  "}roman[<span className="str">&apos;I&apos;</span>] = <span className="num">1</span>;   roman[<span className="str">&apos;V&apos;</span>] = <span className="num">5</span>;{"\n"}
              {"  "}roman[<span className="str">&apos;X&apos;</span>] = <span className="num">10</span>;  roman[<span className="str">&apos;L&apos;</span>] = <span className="num">50</span>;{"\n"}
              {"  "}roman[<span className="str">&apos;C&apos;</span>] = <span className="num">100</span>; roman[<span className="str">&apos;D&apos;</span>] = <span className="num">500</span>;{"\n"}
              {"  "}roman[<span className="str">&apos;M&apos;</span>] = <span className="num">1000</span>;{"\n\n"}
              {"  "}
              <span className="kw">int</span> res = <span className="num">0</span>, n = s.<span className="fn">length</span>();{"\n"}
              {"  "}
              <span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{\n"}
              {"    "}
              <span className="kw">int</span> val = roman[s.<span className="fn">charAt</span>(i)];{"\n"}
              {"    "}
              <span className="kw">if</span> (i + <span className="num">1</span> &lt; n &amp;&amp; val &lt; roman[s.<span className="fn">charAt</span>(i + <span className="num">1</span>)]) {"{\n"}
              {"      "}res -= val;{"\n"}
              {"    }"} <span className="kw">else</span> {"{\n"}
              {"      "}res += val;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}
              <span className="kw">return</span> res;{"\n"}
              {"}"}
            </code>
          </pre>

          <h3 className="ds-h3">
            Part B: Reverse Words in a String (LC 151) — In-Place Cleanup
          </h3>
          <p className="ds-p">
            Using <code className="ds-code">s.trim().split(&quot;\\s+&quot;)</code>{" "}
            is a quick one-liner, but regex splitting allocates extra arrays and
            strings. For an <strong className="ds-strong">in-place</strong>{" "}
            <span className="tc tc-1">O(1)</span> auxiliary-space solution (in
            languages with mutable strings, or on <code className="ds-code">char[]</code>{" "}
            in Java), apply the{" "}
            <strong className="ds-strong">3-step reverse + two-pointer cleanup</strong>:
          </p>
          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Reverse the entire array</strong>{" "}
                from <code className="ds-code">0</code> to{" "}
                <code className="ds-code">n - 1</code>. Now the words are in
                reversed order, though each word&apos;s letters are backwards.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Reverse each word</strong>{" "}
                individually using two pointers (<code className="ds-code">start</code>{" "}
                to <code className="ds-code">end - 1</code>).
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Clean extra spaces in-place</strong>{" "}
                with slow/fast pointers (<code className="ds-code">w</code>{" "}
                write, <code className="ds-code">r</code> read): skip leading
                spaces, copy word characters, and insert at most one{" "}
                <code className="ds-code">&apos; &apos;</code> between words.
              </div>
            </li>
          </ol>

          <div className="trick-box">
            <div className="trick-title">
              Dry Run — s = &quot;  hello   world  &quot;
            </div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">1. Reverse all:</strong>{" "}
                <code className="ds-code">&quot;  dlrow   olleh  &quot;</code>
              </li>
              <li>
                <strong className="ds-strong">2. Reverse each word:</strong>{" "}
                <code className="ds-code">&quot;  world   hello  &quot;</code>
              </li>
              <li>
                <strong className="ds-strong">3. Two-pointer space cleanup:</strong>{" "}
                <code className="ds-code">&quot;world hello&quot;</code> (write
                pointer <code className="ds-code">w = 11</code>)
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">public</span>{" "}
              <span className="type">String</span>{" "}
              <span className="fn">reverseWords</span>(
              <span className="type">String</span> s) {"{\n"}
              {"  "}
              <span className="kw">char</span>[] a = s.<span className="fn">toCharArray</span>();{"\n"}
              {"  "}
              <span className="kw">int</span> n = a.length;{"\n"}
              {"  "}
              <span className="fn">reverse</span>(a, <span className="num">0</span>, n - <span className="num">1</span>);{"\n\n"}
              {"  "}
              <span className="kw">int</span> w = <span className="num">0</span>, r = <span className="num">0</span>;{"\n"}
              {"  "}
              <span className="kw">while</span> (r &lt; n) {"{\n"}
              {"    "}
              <span className="kw">while</span> (r &lt; n &amp;&amp; a[r] == <span className="str">&apos; &apos;</span>) r++;{"\n"}
              {"    "}
              <span className="kw">if</span> (r &gt;= n) <span className="kw">break</span>;{"\n"}
              {"    "}
              <span className="kw">if</span> (w &gt; <span className="num">0</span>) a[w++] = <span className="str">&apos; &apos;</span>;{"\n"}
              {"    "}
              <span className="kw">int</span> wordStart = w;{"\n"}
              {"    "}
              <span className="kw">while</span> (r &lt; n &amp;&amp; a[r] != <span className="str">&apos; &apos;</span>) a[w++] = a[r++];{"\n"}
              {"    "}
              <span className="fn">reverse</span>(a, wordStart, w - <span className="num">1</span>);{"\n"}
              {"  }\n"}
              {"  "}
              <span className="kw">return new</span> <span className="type">String</span>(a, <span className="num">0</span>, w);{"\n"}
              {"}\n\n"}
              <span className="kw">private void</span>{" "}
              <span className="fn">reverse</span>(<span className="kw">char</span>[] a, <span className="kw">int</span> l, <span className="kw">int</span> r) {"{\n"}
              {"  "}
              <span className="kw">while</span> (l &lt; r) {"{\n"}
              {"    "}
              <span className="kw">char</span> tmp = a[l]; a[l++] = a[r]; a[r--] = tmp;{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          <h3 className="ds-h3">Complexity Analysis</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Time</th>
                <th>Space (Aux)</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Roman to Integer (int[128])</td>
                <td>
                  <span className="tc tc-n">O(n)</span>
                </td>
                <td>
                  <span className="tc tc-1">O(1)</span>
                </td>
                <td>Fixed 128-int ASCII table, zero boxing</td>
              </tr>
              <tr>
                <td>Reverse Words (In-Place char[])</td>
                <td>
                  <span className="tc tc-n">O(n)</span>
                </td>
                <td>
                  <span className="tc tc-1">O(1)</span>*
                </td>
                <td>*O(1) on mutable char[]; O(n) in Java due to immutable String</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
