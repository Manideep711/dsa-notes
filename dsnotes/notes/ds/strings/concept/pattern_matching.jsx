import React from "react";
import { tokens } from "../../../../tokens";

export const stringMatchingTab = {
  id: "stringMatching",
  label: "Pattern Matching & KMP",
  colorVar: tokens.accent3,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "pm1",
      labelText: "Section 01",
      labelColor: tokens.accent3,
      title: "Brute-Force O(n·m) vs. Rolling Hash (Rabin-Karp)",
      navLabel: "Brute Force & Rabin-Karp",
      render: () => (
        <>
          <p className="ds-p">
            Given a <code className="ds-code">text</code> of length{" "}
            <code className="ds-code">n</code> and a{" "}
            <code className="ds-code">pattern</code> of length{" "}
            <code className="ds-code">m</code>, the naive approach slides the
            pattern one step at a time and compares up to{" "}
            <code className="ds-code">m</code> characters from scratch at every
            position.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent5 }}>
                BRUTE-FORCE TRAP: O(n · m)
              </h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                On <code className="ds-code">text = "aaaaaaaaab"</code> and{" "}
                <code className="ds-code">pat = "aaab"</code>, every window
                matches <code className="ds-code">m - 1</code> characters before
                failing on the last one, then rewinds{" "}
                <code className="ds-code">i</code> and repeats the exact same
                comparisons.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>
                RABIN-KARP: O(n + m) AVERAGE
              </h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Instead of comparing characters every time, convert the pattern
                and each <code className="ds-code">m</code>-length window into
                an integer <strong className="ds-strong">hash</strong>. Update
                the window hash in <span className="tc tc-1">O(1)</span> as it
                slides!
              </p>
            </div>
          </div>

          <h3 className="ds-h3">How Rolling Hash Works (Base-d Polynomial)</h3>
          <p className="ds-p">
            Treat a string <code className="ds-code">"abc"</code> like a
            base-<code className="ds-code">d</code> number (e.g.,{" "}
            <code className="ds-code">d = 256</code> or{" "}
            <code className="ds-code">31</code>) modulo a large prime{" "}
            <code className="ds-code">MOD = 1_000_000_007</code> to prevent
            integer overflow:
          </p>
          <div className="callout info">
            <div className="callout-label">Core Intuition — O(1) Window Slide</div>
            Suppose <code className="ds-code">h = d^(m-1) % MOD</code>. When the
            window slides right by 1 (dropping <code className="ds-code">outChar</code>{" "}
            and adding <code className="ds-code">inChar</code>):
            <br />
            <code className="ds-code">
              winHash = ((winHash - outChar * h) * d + inChar) % MOD
            </code>
            <br />
            If <code className="ds-code">winHash &lt; 0</code>, add{" "}
            <code className="ds-code">MOD</code> so it stays positive!
          </div>

          <div className="callout warn">
            <div className="callout-label">Spurious Hit Check (Crucial!)</div>
            Two different strings can produce the same hash modulo{" "}
            <code className="ds-code">MOD</code> — this is called a{" "}
            <strong className="ds-strong">Spurious Hit</strong> (hash collision).
            Therefore, whenever{" "}
            <code className="ds-code">winHash == patHash</code>, you{" "}
            <strong className="ds-strong">must</strong> verify character-by-character
            that <code className="ds-code">text[i .. i+m-1]</code> actually
            equals <code className="ds-code">pat</code>. In the worst case
            (many collisions), Rabin-Karp degrades to{" "}
            <span className="tc tc-bad">O(n · m)</span>.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">public int</span> <span className="fn">rabinKarp</span>(<span className="type">String</span> text, <span className="type">String</span> pat) {"{\n"}
              {"  "}<span className="kw">int</span> n = text.<span className="fn">length</span>(), m = pat.<span className="fn">length</span>();{"\n"}
              {"  "}<span className="kw">if</span> (m &gt; n) <span className="kw">return</span> -<span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">long</span> base = <span className="num">256</span>, mod = <span className="num">1_000_000_007L</span>;{"\n"}
              {"  "}<span className="kw">long</span> h = <span className="num">1</span>, patHash = <span className="num">0</span>, winHash = <span className="num">0</span>;{"\n\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; m - <span className="num">1</span>; i++) h = (h * base) % mod;{"\n\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; m; i++) {"{\n"}
              {"    "}patHash = (patHash * base + pat.<span className="fn">charAt</span>(i)) % mod;{"\n"}
              {"    "}winHash = (winHash * base + text.<span className="fn">charAt</span>(i)) % mod;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt;= n - m; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (patHash == winHash) {"{\n"}
              {"      "}<span className="cmt">// Guard against Spurious Hit: verify exact match</span>{"\n"}
              {"      "}<span className="kw">boolean</span> match = <span className="kw">true</span>;{"\n"}
              {"      "}<span className="kw">for</span> (<span className="kw">int</span> j = <span className="num">0</span>; j &lt; m; j++) {"{\n"}
              {"        "}<span className="kw">if</span> (text.<span className="fn">charAt</span>(i + j) != pat.<span className="fn">charAt</span>(j)) {"{ "}match = <span className="kw">false</span>; <span className="kw">break</span>; {"}\n"}
              {"      }\n"}
              {"      "}<span className="kw">if</span> (match) <span className="kw">return</span> i;{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">if</span> (i &lt; n - m) {"{\n"}
              {"      "}winHash = (winHash - text.<span className="fn">charAt</span>(i) * h) % mod;{"\n"}
              {"      "}winHash = (winHash * base + text.<span className="fn">charAt</span>(i + m)) % mod;{"\n"}
              {"      "}<span className="kw">if</span> (winHash &lt; <span className="num">0</span>) winHash += mod;{"\n"}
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
      id: "pm2",
      labelText: "Section 02",
      labelColor: tokens.accent3,
      title: "KMP Algorithm — LPS (Longest Prefix Suffix) Intuition",
      navLabel: "KMP & LPS Intuition",
      render: () => (
        <>
          <p className="ds-p">
            The <strong className="ds-strong">Knuth–Morris–Pratt (KMP)</strong>{" "}
            algorithm guarantees <span className="tc tc-n">O(n + m)</span>{" "}
            worst-case time by{" "}
            <strong className="ds-strong">never moving the text pointer <code>i</code> backward</strong>.
            Whenever a mismatch happens at <code className="ds-code">pat[j]</code>,
            we already know that <code className="ds-code">pat[0 .. j-1]</code>{" "}
            matched the text right before <code className="ds-code">i</code>.
            KMP uses that knowledge to skip redundant comparisons!
          </p>

          <div className="callout proof">
            <div className="callout-label">Core Intuition — What Is LPS[k]?</div>
            <code className="ds-code">lps[k]</code> is the length of the{" "}
            <strong className="ds-strong">Longest Proper Prefix</strong> of{" "}
            <code className="ds-code">pat[0 .. k]</code> that is also a{" "}
            <strong className="ds-strong">Suffix</strong> of{" "}
            <code className="ds-code">pat[0 .. k]</code>.
            <br />
            <em>("Proper" means the prefix cannot be the entire substring itself.)</em>
            <br />
            If <code className="ds-code">text[i] != pat[j]</code> (with{" "}
            <code className="ds-code">j &gt; 0</code>), the suffix of the
            matched window is identical to the prefix of length{" "}
            <code className="ds-code">lps[j - 1]</code> — so we keep{" "}
            <code className="ds-code">i</code> fixed and jump{" "}
            <code className="ds-code">j = lps[j - 1]</code>!
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 560 225" width="100%" style={{ maxWidth: 560, height: "auto" }}>
              <text x="280" y="20" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="12" fontWeight="700">
                LPS Table for pat = "ABABCABAB"
              </text>

              {/* Index row */}
              <text x="24" y="48" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">idx</text>
              <text x="24" y="76" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">pat</text>
              <text x="24" y="106" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">lps</text>

              {[
                { i: 0, ch: "A", lps: 0, hi: false },
                { i: 1, ch: "B", lps: 0, hi: false },
                { i: 2, ch: "A", lps: 1, hi: true },
                { i: 3, ch: "B", lps: 2, hi: true },
                { i: 4, ch: "C", lps: 0, hi: false },
                { i: 5, ch: "A", lps: 1, hi: false },
                { i: 6, ch: "B", lps: 2, hi: false },
                { i: 7, ch: "A", lps: 3, hi: false },
                { i: 8, ch: "B", lps: 4, hi: true },
              ].map((cell) => {
                const x = 68 + cell.i * 52;
                return (
                  <g key={cell.i}>
                    <text x={x + 20} y="48" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10.5">
                      {cell.i}
                    </text>
                    <rect
                      x={x}
                      y="56"
                      width="40"
                      height="26"
                      rx="4"
                      fill={cell.hi ? `${tokens.accent2}22` : "#18181c"}
                      stroke={cell.hi ? tokens.accent2 : "#3f3f46"}
                      strokeWidth="1.5"
                    />
                    <text x={x + 20} y="74" textAnchor="middle" fill={tokens.text} fontFamily="JetBrains Mono" fontSize="12.5" fontWeight="600">
                      {cell.ch}
                    </text>
                    <rect
                      x={x}
                      y="88"
                      width="40"
                      height="26"
                      rx="4"
                      fill={cell.lps > 0 ? `${tokens.accent3}22` : "#18181c"}
                      stroke={cell.lps > 0 ? tokens.accent3 : "#27272a"}
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + 20}
                      y="106"
                      textAnchor="middle"
                      fill={cell.lps > 0 ? tokens.accent3 : tokens.muted}
                      fontFamily="JetBrains Mono"
                      fontSize="12"
                      fontWeight="700"
                    >
                      {cell.lps}
                    </text>
                  </g>
                );
              })}

              {/* Highlight prefix == suffix at i=8 */}
              <path d="M 68 124 L 270 124" stroke={tokens.accent2} strokeWidth="2" />
              <text x="169" y="140" textAnchor="middle" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="10.5">
                Prefix "ABAB" (len 4)
              </text>

              <path d="M 328 124 L 530 124" stroke={tokens.accent3} strokeWidth="2" />
              <text x="429" y="140" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="10.5">
                Suffix "ABAB" (len 4)
              </text>

              {/* Mismatch jump box */}
              <rect x="44" y="158" width="472" height="52" rx="6" fill="#18181c" stroke="#27272a" strokeWidth="1.5" />
              <text x="280" y="179" textAnchor="middle" fill={tokens.text} fontFamily="JetBrains Mono" fontSize="11">
                Mismatch at j = 8 (text[i] != 'B')? Don't reset j = 0!
              </text>
              <text x="280" y="198" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="11">
                lps[7] = 3 ("ABA" already matched) → jump j = 3 and compare text[i] with pat[3]
              </text>
            </svg>
            <figcaption>
              Because "ABA" at the end of pat[0..7] equals "ABA" at the start, KMP snaps j from 8 → 3 without rewinding i
            </figcaption>
          </figure>

          <div className="trick-box">
            <div className="trick-title">Interview Tip — Building LPS Uses the Same Fallback!</div>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              Building <code className="ds-code">lps[]</code> is literally KMP
              matching the pattern against itself! Maintain{" "}
              <code className="ds-code">len</code> (length of previous longest
              prefix-suffix) and <code className="ds-code">i = 1</code>:
              <br />
              • If <code className="ds-code">pat[i] == pat[len]</code>: increment{" "}
              <code className="ds-code">len</code>, set{" "}
              <code className="ds-code">lps[i] = len</code>, advance{" "}
              <code className="ds-code">i++</code>.
              <br />
              • Else if <code className="ds-code">len != 0</code>: fall back{" "}
              <code className="ds-code">len = lps[len - 1]</code> (do{" "}
              <strong className="ds-strong">not</strong> increment{" "}
              <code className="ds-code">i</code> yet!).
              <br />
              • Else (<code className="ds-code">len == 0</code>):{" "}
              <code className="ds-code">lps[i] = 0</code>, advance{" "}
              <code className="ds-code">i++</code>.
            </p>
          </div>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "pm3",
      labelText: "Section 03",
      labelColor: tokens.accent3,
      title: "KMP Build & Search Implementation (Java) — O(n + m)",
      navLabel: "KMP Java Code & Complexity",
      render: () => (
        <>
          <p className="ds-p">
            Below is the complete, production-clean KMP implementation in Java
            returning all starting indices where <code className="ds-code">pat</code>{" "}
            occurs in <code className="ds-code">text</code>. Notice how after a
            full match (<code className="ds-code">j == m</code>), we also set{" "}
            <code className="ds-code">j = lps[j - 1]</code> so overlapping
            occurrences (like <code className="ds-code">"aba"</code> in{" "}
            <code className="ds-code">"ababa"</code>) are found seamlessly.
          </p>

          <pre className="ds-pre">
            <code>
              <span className="kw">private int</span>[] <span className="fn">buildLPS</span>(<span className="type">String</span> pat) {"{\n"}
              {"  "}<span className="kw">int</span> m = pat.<span className="fn">length</span>();{"\n"}
              {"  "}<span className="kw">int</span>[] lps = <span className="kw">new int</span>[m];{"\n"}
              {"  "}<span className="kw">int</span> len = <span className="num">0</span>;{" "}
              <span className="cmt">// length of previous longest prefix suffix</span>{"\n"}
              {"  "}<span className="kw">int</span> i = <span className="num">1</span>;{"\n\n"}
              {"  "}<span className="kw">while</span> (i &lt; m) {"{\n"}
              {"    "}<span className="kw">if</span> (pat.<span className="fn">charAt</span>(i) == pat.<span className="fn">charAt</span>(len)) {"{\n"}
              {"      "}len++;{"\n"}
              {"      "}lps[i] = len;{"\n"}
              {"      "}i++;{"\n"}
              {"    }"} <span className="kw">else if</span> (len != <span className="num">0</span>) {"{\n"}
              {"      "}len = lps[len - <span className="num">1</span>];{" "}
              <span className="cmt">// shrink prefix without advancing i</span>{"\n"}
              {"    }"} <span className="kw">else</span> {"{\n"}
              {"      "}lps[i] = <span className="num">0</span>;{"\n"}
              {"      "}i++;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> lps;{"\n"}
              {"}\n\n"}
              <span className="kw">public</span> <span className="type">List</span>&lt;<span className="type">Integer</span>&gt; <span className="fn">kmpSearch</span>(<span className="type">String</span> text, <span className="type">String</span> pat) {"{\n"}
              {"  "}<span className="type">List</span>&lt;<span className="type">Integer</span>&gt; matches = <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">int</span> n = text.<span className="fn">length</span>(), m = pat.<span className="fn">length</span>();{"\n"}
              {"  "}<span className="kw">if</span> (m == <span className="num">0</span> || m &gt; n) <span className="kw">return</span> matches;{"\n\n"}
              {"  "}<span className="kw">int</span>[] lps = <span className="fn">buildLPS</span>(pat);{"\n"}
              {"  "}<span className="kw">int</span> i = <span className="num">0</span>, j = <span className="num">0</span>;{"\n\n"}
              {"  "}<span className="kw">while</span> (i &lt; n) {"{\n"}
              {"    "}<span className="kw">if</span> (text.<span className="fn">charAt</span>(i) == pat.<span className="fn">charAt</span>(j)) {"{\n"}
              {"      "}i++;{"\n"}
              {"      "}j++;{"\n"}
              {"      "}<span className="kw">if</span> (j == m) {"{\n"}
              {"        "}matches.<span className="fn">add</span>(i - m);{"\n"}
              {"        "}j = lps[j - <span className="num">1</span>];{" "}
              <span className="cmt">// continue searching for overlapping hits</span>{"\n"}
              {"      }\n"}
              {"    }"} <span className="kw">else if</span> (j != <span className="num">0</span>) {"{\n"}
              {"      "}j = lps[j - <span className="num">1</span>];{"\n"}
              {"    }"} <span className="kw">else</span> {"{\n"}
              {"      "}i++;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> matches;{"\n"}
              {"}"}
            </code>
          </pre>

          <div className="callout proof">
            <div className="callout-label">Why Is KMP Strictly O(n + m)?</div>
            Even though <code className="ds-code">j = lps[j - 1]</code> can run
            multiple times at a single <code className="ds-code">i</code>,{" "}
            <code className="ds-code">j</code> only ever increases by{" "}
            <code className="ds-code">1</code> when{" "}
            <code className="ds-code">i</code> increases by{" "}
            <code className="ds-code">1</code> (at most{" "}
            <code className="ds-code">n</code> times total), and each fallback
            strictly decreases <code className="ds-code">j ≥ 0</code>. By
            amortized potential analysis, total loop iterations are at most{" "}
            <code className="ds-code">2n</code> for search and{" "}
            <code className="ds-code">2m</code> for <code className="ds-code">buildLPS</code>{" "}
            — guaranteed <span className="tc tc-n">O(n + m)</span>.
          </div>

          <h3 className="ds-h3">Pattern Matching Algorithm Comparison</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Avg Time</th>
                <th>Worst Time</th>
                <th>Extra Space</th>
                <th>Best Use Case</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Brute Force</strong></td>
                <td><span className="tc tc-n">O(n + m)</span></td>
                <td><span className="tc tc-bad">O(n · m)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Tiny patterns or random text</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Rabin-Karp</strong></td>
                <td><span className="tc tc-n">O(n + m)</span></td>
                <td><span className="tc tc-bad">O(n · m)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Multi-pattern / 2D grid / plagiarism check</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">KMP</strong></td>
                <td><span className="tc tc-n">O(n + m)</span></td>
                <td><span className="tc tc-n">O(n + m)</span></td>
                <td><span className="tc tc-n">O(m)</span></td>
                <td>Guaranteed linear single-pattern &amp; prefix-suffix problems</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
