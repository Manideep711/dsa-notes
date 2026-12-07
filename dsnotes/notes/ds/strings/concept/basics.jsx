import React from "react";
import { tokens } from "../../../../tokens";

export const stringBasicsTab = {
  id: "stringBasics",
  label: "String Basics",
  colorVar: tokens.accent2,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "str1",
      labelText: "Section 01",
      labelColor: tokens.accent2,
      title: "String Pool, Immutability & the O(n²) Concatenation Trap",
      navLabel: "Immutability & StringBuilder",
      render: () => (
        <>
          <p className="ds-p">
            In Java, a <code className="ds-code">String</code> is{" "}
            <strong className="ds-strong">immutable</strong> — once created, its
            characters can never be modified in place. Every operation that
            appears to "change" a <code className="ds-code">String</code> (such
            as <code className="ds-code">+</code>,{" "}
            <code className="ds-code">substring()</code>, or{" "}
            <code className="ds-code">toLowerCase()</code>) actually allocates a
            brand-new <code className="ds-code">String</code> object in memory.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">STRING CONSTANT POOL (SCP)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                String literals like <code className="ds-code">String a = "dsa";</code>{" "}
                are interned in a special heap region called the{" "}
                <strong className="ds-strong">String Pool</strong>. If{" "}
                <code className="ds-code">String b = "dsa";</code> is declared,
                both <code className="ds-code">a</code> and{" "}
                <code className="ds-code">b</code> point to the exact same object.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>
                == VS .equals()
              </h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <code className="ds-code">==</code> checks{" "}
                <strong className="ds-strong">reference equality</strong> (same
                memory address), whereas{" "}
                <code className="ds-code">.equals()</code> checks{" "}
                <strong className="ds-strong">character content</strong>. Using{" "}
                <code className="ds-code">new String("dsa")</code> forces a fresh
                heap object outside the pool, so{" "}
                <code className="ds-code">a == c</code> is{" "}
                <code className="ds-code">false</code> even though{" "}
                <code className="ds-code">a.equals(c)</code> is{" "}
                <code className="ds-code">true</code>.
              </p>
            </div>
          </div>

          <div className="callout warn">
            <div className="callout-label">Core Intuition — Why Loop Concatenation Is O(n²)</div>
            Writing <code className="ds-code">res += ch</code> inside a loop of
            length <code className="ds-code">n</code> does <strong className="ds-strong">not</strong>{" "}
            append in <code className="ds-code">O(1)</code>. At step{" "}
            <code className="ds-code">k</code>, Java copies all{" "}
            <code className="ds-code">k - 1</code> existing characters plus the
            new one into a new array. Total work:{" "}
            <code className="ds-code">1 + 2 + 3 + … + n = n(n + 1)/2</code>{" "}
            <span className="tc tc-bad">O(n²)</span> time and memory churn!
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 560 190" width="100%" style={{ maxWidth: 560, height: "auto" }}>
              {/* Left side: String += */}
              <text x="130" y="22" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="12" fontWeight="700">
                String += ch  →  O(n²) copies
              </text>
              {[
                { y: 38, w: 34, txt: '"a"' },
                { y: 70, w: 58, txt: '"ab"' },
                { y: 102, w: 82, txt: '"abc"' },
                { y: 134, w: 108, txt: '"abcd"' },
              ].map((row, idx) => (
                <g key={idx}>
                  <rect x="35" y={row.y} width={row.w} height="22" rx="4" fill="#18181c" stroke={tokens.accent5} strokeWidth="1.5" />
                  <text x={35 + row.w / 2} y={row.y + 15} textAnchor="middle" fill={tokens.text} fontFamily="JetBrains Mono" fontSize="11">
                    {row.txt}
                  </text>
                  <text x={45 + row.w} y={row.y + 15} fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10">
                    new alloc ({idx + 1} chars)
                  </text>
                </g>
              ))}

              {/* Divider */}
              <line x1="275" y1="16" x2="275" y2="174" stroke="#27272a" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Right side: StringBuilder */}
              <text x="420" y="22" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="12" fontWeight="700">
                StringBuilder  →  O(n) amortized
              </text>
              <text x="420" y="48" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10.5">
                Single mutable buffer (doubles only when full)
              </text>
              {["a", "b", "c", "d", " ", " ", " ", " "].map((ch, idx) => {
                const x = 304 + idx * 29;
                const filled = ch !== " ";
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="68"
                      width="26"
                      height="32"
                      rx="4"
                      fill={filled ? `${tokens.accent3}22` : "#18181c"}
                      stroke={filled ? tokens.accent3 : "#3f3f46"}
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + 13}
                      y="88"
                      textAnchor="middle"
                      fill={filled ? tokens.accent3 : tokens.muted}
                      fontFamily="JetBrains Mono"
                      fontSize="12"
                      fontWeight="600"
                    >
                      {filled ? ch : "·"}
                    </text>
                  </g>
                );
              })}
              <text x="420" y="128" textAnchor="middle" fill={tokens.textSecondary} fontFamily="JetBrains Mono" fontSize="11">
                append() writes at index size++ in O(1)
              </text>
              <text x="420" y="150" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10.5">
                toString() copies once at the very end → O(n)
              </text>
            </svg>
            <figcaption>
              Immutable String concatenation allocates n intermediate copies vs. StringBuilder's mutable buffer
            </figcaption>
          </figure>

          <div className="trick-box">
            <div className="trick-title">Interview Tip</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                Always use <code className="ds-code">StringBuilder</code> when
                building or reversing strings in a loop.
              </li>
              <li>
                Always compare string values with{" "}
                <code className="ds-code">s1.equals(s2)</code>, never{" "}
                <code className="ds-code">s1 == s2</code>.
              </li>
              <li>
                <strong className="ds-strong">Pro Tip:</strong>{" "}
                <code className="ds-code">StringBuilder</code> is faster than{" "}
                <code className="ds-code">StringBuffer</code> in single-threaded
                DSA problems because it has no synchronization overhead.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="type">String</span> a = <span className="str">"hello"</span>;{"\n"}
              <span className="type">String</span> b = <span className="str">"hello"</span>;{"          "}
              <span className="cmt">// Same String Pool reference</span>{"\n"}
              <span className="type">String</span> c = <span className="kw">new</span> <span className="type">String</span>(<span className="str">"hello"</span>);{" "}
              <span className="cmt">// New Heap object</span>{"\n\n"}
              System.out.<span className="fn">println</span>(a == b);{"       "}
              <span className="cmt">// true  (same address)</span>{"\n"}
              System.out.<span className="fn">println</span>(a == c);{"       "}
              <span className="cmt">// false (different address)</span>{"\n"}
              System.out.<span className="fn">println</span>(a.<span className="fn">equals</span>(c));{" "}
              <span className="cmt">// true  (same characters)</span>{"\n\n"}
              <span className="cmt">// O(n) String building</span>{"\n"}
              <span className="type">StringBuilder</span> sb = <span className="kw">new</span> <span className="type">StringBuilder</span>();{"\n"}
              <span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{\n"}
              {"  "}sb.<span className="fn">append</span>((<span className="kw">char</span>)(<span className="str">'a'</span> + (i % <span className="num">26</span>)));{"\n"}
              {"}\n"}
              <span className="type">String</span> result = sb.<span className="fn">toString</span>();
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "str2",
      labelText: "Section 02",
      labelColor: tokens.accent2,
      title: "Frequency Array int[26] — Anagrams & Isomorphic Strings",
      navLabel: "Frequency Array & Isomorphic",
      render: () => (
        <>
          <p className="ds-p">
            When a problem restricts characters to lowercase English letters (
            <code className="ds-code">'a'</code> to{" "}
            <code className="ds-code">'z'</code>), a fixed array{" "}
            <code className="ds-code">int[] freq = new int[26]</code> is strictly
            superior to a <code className="ds-code">HashMap&lt;Character, Integer&gt;</code>.
            Using ASCII subtraction <code className="ds-code">ch - 'a'</code>{" "}
            maps <code className="ds-code">'a' → 0</code>,{" "}
            <code className="ds-code">'b' → 1</code>, …,{" "}
            <code className="ds-code">'z' → 25</code> with zero object boxing
            and guaranteed <span className="tc tc-1">O(1)</span> space.
          </p>

          <h3 className="ds-h3">Pattern A: Valid Anagram (Balance Counter)</h3>
          <p className="ds-p">
            Two strings <code className="ds-code">s</code> and{" "}
            <code className="ds-code">t</code> are anagrams if they have the
            exact same character frequencies. Instead of building two arrays,
            use a <strong className="ds-strong">single pass</strong>: increment{" "}
            <code className="ds-code">freq[s.charAt(i) - 'a']++</code> and
            decrement <code className="ds-code">freq[t.charAt(i) - 'a']--</code>.
            If every slot ends at <code className="ds-code">0</code>, they are
            anagrams.
          </p>

          <h3 className="ds-h3">Pattern B: Isomorphic Strings (Two-Way Bijection)</h3>
          <p className="ds-p">
            Strings <code className="ds-code">s</code> and{" "}
            <code className="ds-code">t</code> are isomorphic if every
            character in <code className="ds-code">s</code> can be uniquely
            mapped to a character in <code className="ds-code">t</code>{" "}
            preserving order — and <strong className="ds-strong">no two characters may map to the same character</strong>.
          </p>

          <div className="callout info">
            <div className="callout-label">Core Intuition — Why One Map Fails</div>
            Consider <code className="ds-code">s = "ab"</code> and{" "}
            <code className="ds-code">t = "aa"</code>. A single map{" "}
            <code className="ds-code">s → t</code> sets{" "}
            <code className="ds-code">'a' → 'a'</code> and then{" "}
            <code className="ds-code">'b' → 'a'</code> without noticing any
            conflict! You need a <strong className="ds-strong">bijection</strong>{" "}
            (1-to-1 onto mapping): track{" "}
            <code className="ds-code">lastSeenS[256]</code> and{" "}
            <code className="ds-code">lastSeenT[256]</code>. If{" "}
            <code className="ds-code">lastSeenS[c1] != lastSeenT[c2]</code>,
            their previous occurrences didn't align — return{" "}
            <code className="ds-code">false</code> immediately.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cmt">// 1. Valid Anagram — O(n) time, O(1) space (26 ints)</span>{"\n"}
              <span className="kw">public boolean</span> <span className="fn">isAnagram</span>(<span className="type">String</span> s, <span className="type">String</span> t) {"{\n"}
              {"  "}<span className="kw">if</span> (s.<span className="fn">length</span>() != t.<span className="fn">length</span>()) <span className="kw">return false</span>;{"\n"}
              {"  "}<span className="kw">int</span>[] freq = <span className="kw">new int</span>[<span className="num">26</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; s.<span className="fn">length</span>(); i++) {"{\n"}
              {"    "}freq[s.<span className="fn">charAt</span>(i) - <span className="str">'a'</span>]++;{"\n"}
              {"    "}freq[t.<span className="fn">charAt</span>(i) - <span className="str">'a'</span>]--;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> count : freq) {"{\n"}
              {"    "}<span className="kw">if</span> (count != <span className="num">0</span>) <span className="kw">return false</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return true</span>;{"\n"}
              {"}\n\n"}
              <span className="cmt">// 2. Isomorphic Strings — O(n) time, O(1) space (256 ASCII)</span>{"\n"}
              <span className="kw">public boolean</span> <span className="fn">isIsomorphic</span>(<span className="type">String</span> s, <span className="type">String</span> t) {"{\n"}
              {"  "}<span className="kw">if</span> (s.<span className="fn">length</span>() != t.<span className="fn">length</span>()) <span className="kw">return false</span>;{"\n"}
              {"  "}<span className="kw">int</span>[] mapS = <span className="kw">new int</span>[<span className="num">256</span>];{"\n"}
              {"  "}<span className="kw">int</span>[] mapT = <span className="kw">new int</span>[<span className="num">256</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; s.<span className="fn">length</span>(); i++) {"{\n"}
              {"    "}<span className="kw">char</span> c1 = s.<span className="fn">charAt</span>(i), c2 = t.<span className="fn">charAt</span>(i);{"\n"}
              {"    "}<span className="kw">if</span> (mapS[c1] != mapT[c2]) <span className="kw">return false</span>;{"\n"}
              {"    "}mapS[c1] = i + <span className="num">1</span>;{" "}
              <span className="cmt">// i + 1 avoids default 0 collision</span>{"\n"}
              {"    "}mapT[c2] = i + <span className="num">1</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return true</span>;{"\n"}
              {"}"}
            </code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Pro Tip — Why Store i + 1?</div>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              Java initializes <code className="ds-code">int[]</code> to{" "}
              <code className="ds-code">0</code>. If you stored{" "}
              <code className="ds-code">i</code> directly, index{" "}
              <code className="ds-code">0</code> would be indistinguishable from
              "unseen". Storing <code className="ds-code">i + 1</code> lets{" "}
              <code className="ds-code">0</code> cleanly represent "never seen
              before" without needing <code className="ds-code">Arrays.fill(..., -1)</code>.
            </p>
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "str3",
      labelText: "Section 03",
      labelColor: tokens.accent2,
      title: "Longest Palindromic Substring (Expand Around Center)",
      navLabel: "Expand Around Center",
      render: () => (
        <>
          <p className="ds-p">
            A palindrome reads the same forwards and backwards because it{" "}
            <strong className="ds-strong">mirrors around its center</strong>.
            Checking every substring <code className="ds-code">(i, j)</code>{" "}
            from the outside in takes{" "}
            <span className="tc tc-bad">O(n³)</span>, and 2D DP takes{" "}
            <code className="ds-code">O(n²)</code> space. Instead, we can{" "}
            <strong className="ds-strong">expand outward from every possible center</strong>{" "}
            in <span className="tc tc-nlogn">O(n²)</span> time and{" "}
            <span className="tc tc-1">O(1)</span> auxiliary space!
          </p>

          <div className="callout proof">
            <div className="callout-label">Core Intuition — 2n - 1 Centers</div>
            Why <code className="ds-code">2n - 1</code> centers and not{" "}
            <code className="ds-code">n</code>? Because a palindrome can have
            either an <strong className="ds-strong">odd length</strong> (center
            is a single character, e.g. <code className="ds-code">"aba"</code>{" "}
            centered at <code className="ds-code">'b'</code>) or an{" "}
            <strong className="ds-strong">even length</strong> (center lies{" "}
            <em>between</em> two characters, e.g.{" "}
            <code className="ds-code">"abba"</code> centered between the two{" "}
            <code className="ds-code">'b'</code>s). At each index{" "}
            <code className="ds-code">i</code>, we run{" "}
            <code className="ds-code">expand(s, i, i)</code> and{" "}
            <code className="ds-code">expand(s, i, i + 1)</code>.
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 165" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              {/* Odd center example: b a b a d */}
              <text x="130" y="20" textAnchor="middle" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="11.5" fontWeight="700">
                Odd Center: expand(i, i)
              </text>
              {["b", "a", "b", "a", "d"].map((ch, idx) => {
                const x = 35 + idx * 40;
                const active = idx <= 2;
                const center = idx === 1;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="36"
                      width="34"
                      height="32"
                      rx="5"
                      fill={center ? `${tokens.accent2}33` : active ? `${tokens.accent3}22` : "#18181c"}
                      stroke={center ? tokens.accent2 : active ? tokens.accent3 : "#3f3f46"}
                      strokeWidth="1.5"
                    />
                    <text x={x + 17} y="56" textAnchor="middle" fill={tokens.text} fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">
                      {ch}
                    </text>
                  </g>
                );
              })}
              {/* Expansion arrows */}
              <path d="M 92 78 L 52 78" stroke={tokens.accent3} strokeWidth="1.8" markerEnd="url(#arrowG)" />
              <path d="M 92 78 L 132 78" stroke={tokens.accent3} strokeWidth="1.8" />
              <text x="92" y="98" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="10.5">
                L=0, R=2 → "bab" (len 3)
              </text>

              {/* Even center example: c b b d */}
              <text x="405" y="20" textAnchor="middle" fill={tokens.accent4} fontFamily="JetBrains Mono" fontSize="11.5" fontWeight="700">
                Even Center: expand(i, i+1)
              </text>
              {["c", "b", "b", "d"].map((ch, idx) => {
                const x = 325 + idx * 40;
                const active = idx === 1 || idx === 2;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y="36"
                      width="34"
                      height="32"
                      rx="5"
                      fill={active ? `${tokens.accent4}28` : "#18181c"}
                      stroke={active ? tokens.accent4 : "#3f3f46"}
                      strokeWidth="1.5"
                    />
                    <text x={x + 17} y="56" textAnchor="middle" fill={tokens.text} fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">
                      {ch}
                    </text>
                  </g>
                );
              })}
              <line x1="402" y1="30" x2="402" y2="74" stroke={tokens.accent4} strokeWidth="1.5" strokeDasharray="3 2" />
              <text x="405" y="98" textAnchor="middle" fill={tokens.accent4} fontFamily="JetBrains Mono" fontSize="10.5">
                L=1, R=2 → "bb" (len 2)
              </text>

              {/* Formula box */}
              <rect x="70" y="118" width="400" height="34" rx="6" fill="#18181c" stroke="#27272a" strokeWidth="1.5" />
              <text x="270" y="139" textAnchor="middle" fill={tokens.textSecondary} fontFamily="JetBrains Mono" fontSize="11">
                After loop stops (L &amp; R overshot by 1): length = R - L - 1
              </text>
            </svg>
            <figcaption>
              Expanding outward from single-character (odd) and gap (even) centers
            </figcaption>
          </figure>

          <pre className="ds-pre">
            <code>
              <span className="kw">public</span> <span className="type">String</span> <span className="fn">longestPalindrome</span>(<span className="type">String</span> s) {"{\n"}
              {"  "}<span className="kw">if</span> (s == <span className="kw">null</span> || s.<span className="fn">length</span>() &lt; <span className="num">1</span>) <span className="kw">return</span> <span className="str">""</span>;{"\n"}
              {"  "}<span className="kw">int</span> start = <span className="num">0</span>, maxLen = <span className="num">0</span>;{"\n\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; s.<span className="fn">length</span>(); i++) {"{\n"}
              {"    "}<span className="kw">int</span> len1 = <span className="fn">expand</span>(s, i, i);{"     "}
              <span className="cmt">// Odd-length palindrome</span>{"\n"}
              {"    "}<span className="kw">int</span> len2 = <span className="fn">expand</span>(s, i, i + <span className="num">1</span>);{" "}
              <span className="cmt">// Even-length palindrome</span>{"\n"}
              {"    "}<span className="kw">int</span> len = Math.<span className="fn">max</span>(len1, len2);{"\n"}
              {"    "}<span className="kw">if</span> (len &gt; maxLen) {"{\n"}
              {"      "}maxLen = len;{"\n"}
              {"      "}start = i - (len - <span className="num">1</span>) / <span className="num">2</span>;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> s.<span className="fn">substring</span>(start, start + maxLen);{"\n"}
              {"}\n\n"}
              <span className="kw">private int</span> <span className="fn">expand</span>(<span className="type">String</span> s, <span className="kw">int</span> left, <span className="kw">int</span> right) {"{\n"}
              {"  "}<span className="kw">while</span> (left &gt;= <span className="num">0</span> &amp;&amp; right &lt; s.<span className="fn">length</span>(){"\n"}
              {"         "}&amp;&amp; s.<span className="fn">charAt</span>(left) == s.<span className="fn">charAt</span>(right)) {"{\n"}
              {"    "}left--;{"\n"}
              {"    "}right++;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> right - left - <span className="num">1</span>;{"\n"}
              {"}"}
            </code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Interview Tip — Index Math Check</div>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              Verify <code className="ds-code">start = i - (len - 1) / 2</code>{" "}
              on both parities: for <code className="ds-code">"bab"</code> at{" "}
              <code className="ds-code">i = 1, len = 3</code> →{" "}
              <code className="ds-code">1 - (2)/2 = 0</code>. For{" "}
              <code className="ds-code">"abba"</code> at{" "}
              <code className="ds-code">i = 1, len = 4</code> →{" "}
              <code className="ds-code">1 - (3)/2 = 1 - 1 = 0</code>. Both
              start at <code className="ds-code">0</code>!
            </p>
          </div>
        </>
      ),
    },
  ],
};
