import React from "react";
import { tokens } from "../../../../tokens";

export const triePatternsTab = {
  id: "triePatterns",
  label: "Trie Patterns & Bit XOR",
  colorVar: tokens.accent4,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "tp1",
      labelText: "Section 01",
      labelColor: tokens.accent4,
      title: "Longest Common Prefix & Distinct Substrings",
      navLabel: "Prefix & Substrings",
      render: () => (
        <>
          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">LONGEST COMMON PREFIX (LC 14)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Insert all <code className="ds-code">N</code> strings while incrementing{" "}
                <code className="ds-code">count</code> on each visited node. Walk{" "}
                <code className="ds-code">strs[0]</code> from <code className="ds-code">root</code>{" "}
                and keep extending while <code className="ds-code">node.count == N</code>;
                the moment it drops below <code className="ds-code">N</code>,{" "}
                <code className="ds-code">break</code>!
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>COUNT DISTINCT SUBSTRINGS (LC 1698)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Every substring is a <strong className="ds-strong">prefix of some suffix</strong>.
                Insert all suffixes <code className="ds-code">s[i..n-1]</code> into a Trie;
                every <strong className="ds-strong">newly created node</strong> represents
                one unique non-empty substring (+1 if empty string <code className="ds-code">""</code> is counted).
              </p>
            </div>
          </div>

          <h3 className="ds-h3">1. Longest Common Prefix — Dry Run &amp; Java</h3>
          <p className="ds-p">
            For <code className="ds-code">strs = ["flower", "flow", "flight"]</code> (
            <code className="ds-code">N = 3</code>):
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Character (along <code className="ds-code">strs[0]</code>)</th>
                <th>Node <code className="ds-code">count</code></th>
                <th><code className="ds-code">count == N (3)</code>?</th>
                <th>LCP Length</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">'f'</code></td>
                <td><code className="ds-code">3</code> (flower, flow, flight)</td>
                <td><span className="tc tc-1">Yes</span></td>
                <td><code className="ds-code">1</code> (<code className="ds-code">"f"</code>)</td>
              </tr>
              <tr>
                <td><code className="ds-code">'l'</code></td>
                <td><code className="ds-code">3</code> (flower, flow, flight)</td>
                <td><span className="tc tc-1">Yes</span></td>
                <td><code className="ds-code">2</code> (<code className="ds-code">"fl"</code>)</td>
              </tr>
              <tr>
                <td><code className="ds-code">'o'</code></td>
                <td><code className="ds-code">2</code> (flower, flow; flight branched to <code className="ds-code">'i'</code>)</td>
                <td><span className="tc tc-bad">No → break</span></td>
                <td>Return <code className="ds-code">"fl"</code></td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="kw">public</span> <span className="type">String</span> <span className="fn">longestCommonPrefix</span>(<span className="type">String</span>[] strs) {"{\n"}
              {"  "}<span className="type">TrieNode</span> root = <span className="kw">new</span> <span className="type">TrieNode</span>();{"\n"}
              {"  "}<span className="kw">for</span> (<span className="type">String</span> word : strs) {"{\n"}
              {"    "}<span className="type">TrieNode</span> temp = root;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">char</span> ch : word.<span className="fn">toCharArray</span>()) {"{\n"}
              {"      "}<span className="kw">if</span> (!temp.<span className="fn">containsChar</span>(ch)) temp.<span className="fn">add</span>(ch);{"\n"}
              {"      "}temp = temp.<span className="fn">getChar</span>(ch);{"\n"}
              {"      "}temp.<span className="fn">incrementCount</span>();{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="type">TrieNode</span> temp = root;{"\n"}
              {"  "}<span className="kw">int</span> n = strs.length, lcpLen = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">char</span> ch : strs[<span className="num">0</span>].<span className="fn">toCharArray</span>()) {"{\n"}
              {"    "}temp = temp.<span className="fn">getChar</span>(ch);{"\n"}
              {"    "}<span className="kw">if</span> (temp.count != n) <span className="kw">break</span>;{"\n"}
              {"    "}lcpLen++;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> strs[<span className="num">0</span>].<span className="fn">substring</span>(<span className="num">0</span>, lcpLen);{"\n"}
              {"}"}
            </code>
          </pre>

          <div className="callout warn">
            <div className="callout-label">ShashCode Interview Tip — LCP</div>
            Trie solves LCP in <span className="tc tc-n">O(N · L + K)</span> time, where{" "}
            <code className="ds-code">L</code> is average string length and{" "}
            <code className="ds-code">K</code> is LCP length. However,{" "}
            <strong className="ds-strong">in an interview, don't use a Trie for static LCP</strong>:
            Binary Search on Answer or Vertical Scanning achieves{" "}
            <span className="tc tc-1">O(1)</span> extra space without allocating 26-pointer nodes!
            Also watch out for empty strings (<code className="ds-code">strs[i].length() == 0</code>),
            which cleanly return <code className="ds-code">""</code>.
          </div>

          <h3 className="ds-h3">2. Count Distinct Substrings — Dry Run &amp; Java</h3>
          <div className="callout info">
            <div className="callout-label">Substring vs. Subsequence</div>
            A <strong className="ds-strong">substring</strong> must be{" "}
            <strong className="ds-strong">contiguous</strong> (order + continuity). For{" "}
            <code className="ds-code">"abc"</code>, <code className="ds-code">"ab"</code> is
            a substring, whereas <code className="ds-code">"ac"</code> (skipping{" "}
            <code className="ds-code">'b'</code>) is a <em>subsequence</em>, not a substring.
          </div>

          <p className="ds-p">
            Dry run for <code className="ds-code">s = "aabbaba"</code> (<code className="ds-code">n = 7</code>).
            Notice we <strong className="ds-strong">do not need</strong>{" "}
            <code className="ds-code">isEnd</code> or <code className="ds-code">prefixCount</code>{" "}
            on <code className="ds-code">TrieNode</code> — only{" "}
            <code className="ds-code">count++</code> whenever a brand-new node is allocated:
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Start <code className="ds-code">i</code></th>
                <th>Suffix <code className="ds-code">s[i..n-1]</code></th>
                <th>Existing Prefix Skipped</th>
                <th>New Nodes Added</th>
                <th>Running Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">"aabbaba"</code></td>
                <td>—</td>
                <td><code className="ds-code">+7</code></td>
                <td><code className="ds-code">7</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">"abbaba"</code></td>
                <td><code className="ds-code">"a"</code></td>
                <td><code className="ds-code">+5</code> (<code className="ds-code">b-b-a-b-a</code>)</td>
                <td><code className="ds-code">12</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">2</code></td>
                <td><code className="ds-code">"bbaba"</code></td>
                <td>—</td>
                <td><code className="ds-code">+5</code> (<code className="ds-code">b-b-a-b-a</code>)</td>
                <td><code className="ds-code">17</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">3</code></td>
                <td><code className="ds-code">"baba"</code></td>
                <td><code className="ds-code">"b"</code></td>
                <td><code className="ds-code">+3</code> (<code className="ds-code">a-b-a</code>)</td>
                <td><code className="ds-code">20</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">4</code></td>
                <td><code className="ds-code">"aba"</code></td>
                <td><code className="ds-code">"ab"</code></td>
                <td><code className="ds-code">+1</code> (<code className="ds-code">a</code>)</td>
                <td><code className="ds-code">21</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">5</code></td>
                <td><code className="ds-code">"ba"</code></td>
                <td><code className="ds-code">"ba"</code></td>
                <td><code className="ds-code">+0</code></td>
                <td><code className="ds-code">21</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">6</code></td>
                <td><code className="ds-code">"a"</code></td>
                <td><code className="ds-code">"a"</code></td>
                <td><code className="ds-code">+0</code></td>
                <td><strong className="ds-strong">21</strong></td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="kw">public int</span> <span className="fn">countDistinct</span>(<span className="type">String</span> s) {"{\n"}
              {"  "}<span className="type">TrieNode</span> root = <span className="kw">new</span> <span className="type">TrieNode</span>();{"\n"}
              {"  "}<span className="kw">int</span> n = s.<span className="fn">length</span>(), count = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{\n"}
              {"    "}<span className="type">TrieNode</span> temp = root;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> j = i; j &lt; n; j++) {"{\n"}
              {"      "}<span className="kw">char</span> ch = s.<span className="fn">charAt</span>(j);{"\n"}
              {"      "}<span className="kw">if</span> (!temp.<span className="fn">containsChar</span>(ch)) {"{\n"}
              {"        "}temp.<span className="fn">add</span>(ch);{"\n"}
              {"        "}count++;{"\n"}
              {"      }\n"}
              {"      "}temp = temp.<span className="fn">getChar</span>(ch);{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> count; <span className="cm">// + 1 if empty substring "" is required</span>{"\n"}
              {"}"}
            </code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Complexity &amp; O(N) Follow-Up</div>
            Inserting all suffixes takes <span className="tc tc-bad">O(N²)</span> time and{" "}
            <span className="tc tc-bad">O(N²)</span> worst-case space (far better than{" "}
            <code className="ds-code">HashSet</code> substring slicing which incurs{" "}
            <code className="ds-code">O(N³)</code>). Follow-up: solving this in{" "}
            <span className="tc tc-n">O(N)</span> is <em>not</em> possible with a standard
            Trie — it requires a <strong className="ds-strong">Suffix Automaton (SAM)</strong>{" "}
            or <strong className="ds-strong">Suffix Array + LCP (Kasai's algorithm)</strong>.
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "tp2",
      labelText: "Section 02",
      labelColor: tokens.accent4,
      title: "Maximum XOR of Two Numbers (Bitwise Trie — LC 421)",
      navLabel: "Max XOR Bitwise Trie",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">LeetCode 421 — Medium/Hard</div>
            Given an integer array <code className="ds-code">nums</code>, find the{" "}
            <strong className="ds-strong">maximum XOR</strong> of any two elements{" "}
            <code className="ds-code">nums[i] ^ nums[j]</code> in{" "}
            <span className="tc tc-n">O(32 · N)</span> time.
          </div>

          <p className="ds-p">
            XOR yields <code className="ds-code">1</code> only when two bits are{" "}
            <strong className="ds-strong">different</strong> (<code className="ds-code">0 ^ 1 = 1</code>,{" "}
            <code className="ds-code">1 ^ 0 = 1</code>) and <code className="ds-code">0</code>{" "}
            when they match. Instead of 26 lowercase letters, each node has only{" "}
            <strong className="ds-strong">2 children</strong> (<code className="ds-code">0</code>{" "}
            and <code className="ds-code">1</code>). Insert the binary representation of
            each number from <strong className="ds-strong">MSB (bit 31/30) down to LSB (bit 0)</strong>.
          </p>

          <div className="callout proof">
            <div className="callout-label">Greedy Bit Selection</div>
            To maximize <code className="ds-code">a ^ b</code>, we want as many{" "}
            <code className="ds-code">1</code>s on the <strong className="ds-strong">leftmost (MSB)</strong>{" "}
            side as possible (e.g. <code className="ds-code">2⁴ = 16</code> beats{" "}
            <code className="ds-code">2⁰ = 1</code>). At bit <code className="ds-code">b</code>{" "}
            of <code className="ds-code">num</code>, always try to take branch{" "}
            <code className="ds-code">1 - b</code> (the opposite bit). If it exists, set{" "}
            <code className="ds-code">res |= (1 &lt;&lt; i)</code>; otherwise,{" "}
            <em>"you are bound to take <code className="ds-code">b</code>"</em> (no{" "}
            <code className="ds-code">res |=</code> needed since XOR bit is <code className="ds-code">0</code>).
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 480 200" width="100%" style={{ maxWidth: 480, height: "auto" }}>
              {/* Edges */}
              <line x1="240" y1="28" x2="140" y2="75" stroke="#3f3f46" strokeWidth="2" />
              <line x1="240" y1="28" x2="340" y2="75" stroke={tokens.accent4} strokeWidth="2.5" />
              <line x1="140" y1="75" x2="90" y2="125" stroke="#3f3f46" strokeWidth="2" />
              <line x1="140" y1="75" x2="190" y2="125" stroke="#3f3f46" strokeWidth="2" />
              <line x1="340" y1="75" x2="340" y2="125" stroke={tokens.accent4} strokeWidth="2.5" />
              <line x1="340" y1="125" x2="340" y2="172" stroke={tokens.accent4} strokeWidth="2.5" />
              <line x1="90" y1="125" x2="90" y2="172" stroke="#3f3f46" strokeWidth="2" />

              {/* Edge labels */}
              <text x="178" y="48" fill="#a1a1aa" fontFamily="JetBrains Mono" fontSize="11">0</text>
              <text x="296" y="48" fill={tokens.accent4} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">1 (want)</text>
              <text x="104" y="100" fill="#a1a1aa" fontFamily="JetBrains Mono" fontSize="11">0</text>
              <text x="172" y="100" fill="#a1a1aa" fontFamily="JetBrains Mono" fontSize="11">1</text>
              <text x="352" y="104" fill={tokens.accent4} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">1 (want)</text>
              <text x="352" y="152" fill={tokens.accent4} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">0 (want)</text>

              {[
                { x: 240, y: 28, lbl: "root", c: tokens.muted, hi: false },
                { x: 140, y: 75, lbl: "0", c: tokens.text, hi: false },
                { x: 340, y: 75, lbl: "1", c: tokens.accent4, hi: true },
                { x: 90, y: 125, lbl: "0", c: tokens.text, hi: false },
                { x: 190, y: 125, lbl: "1", c: tokens.text, hi: false },
                { x: 340, y: 125, lbl: "1", c: tokens.accent4, hi: true },
                { x: 90, y: 172, lbl: "..5", c: tokens.muted, hi: false },
                { x: 340, y: 172, lbl: "001", c: tokens.accent4, hi: true },
              ].map((n, i) => (
                <g key={i}>
                  <circle cx={n.x} cy={n.y} r="17" fill={n.hi ? `${n.c}22` : "#18181c"} stroke={n.hi ? n.c : "#3f3f46"} strokeWidth="2" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill={n.hi ? n.c : "#e4e4e7"} fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">{n.lbl}</text>
                </g>
              ))}
            </svg>
            <figcaption>
              Querying 5 (00101) greedily picks opposite MSB bits 1 → 1 → 0 to match 25 (11001) → XOR = 11100 (28)
            </figcaption>
          </figure>

          <h3 className="ds-h3">Dry Run: <code className="ds-code">nums = [3, 10, 5, 25, 2, 8]</code> (5-Bit View)</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Query <code className="ds-code">num</code></th>
                <th>5-Bit Binary</th>
                <th>Best Partner Chosen</th>
                <th>XOR Binary</th>
                <th>XOR Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">3</code></td>
                <td><code className="ds-code">00011</code></td>
                <td><code className="ds-code">25 (11001)</code></td>
                <td><code className="ds-code">11010</code></td>
                <td><code className="ds-code">26</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">10</code></td>
                <td><code className="ds-code">01010</code></td>
                <td><code className="ds-code">25 (11001)</code></td>
                <td><code className="ds-code">10011</code></td>
                <td><code className="ds-code">19</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">5</code></td>
                <td><code className="ds-code">00101</code></td>
                <td><code className="ds-code">25 (11001)</code></td>
                <td><code className="ds-code">11100</code></td>
                <td><span className="tc tc-1">28 (Max!)</span></td>
              </tr>
              <tr>
                <td><code className="ds-code">25</code></td>
                <td><code className="ds-code">11001</code></td>
                <td><code className="ds-code">5 (00101)</code></td>
                <td><code className="ds-code">11100</code></td>
                <td><code className="ds-code">28</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">2</code></td>
                <td><code className="ds-code">00010</code></td>
                <td><code className="ds-code">25 (11001)</code></td>
                <td><code className="ds-code">11011</code></td>
                <td><code className="ds-code">27</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">8</code></td>
                <td><code className="ds-code">01000</code></td>
                <td><code className="ds-code">25 (11001)</code></td>
                <td><code className="ds-code">10001</code></td>
                <td><code className="ds-code">17</code></td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">BitTrie</span> {"{\n"}
              {"  "}<span className="type">BitTrie</span>[] child = <span className="kw">new</span> <span className="type">BitTrie</span>[<span className="num">2</span>];{"\n\n"}
              {"  "}<span className="kw">void</span> <span className="fn">insert</span>(<span className="kw">int</span> num) {"{\n"}
              {"    "}<span className="type">BitTrie</span> curr = <span className="kw">this</span>;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">31</span>; i &gt;= <span className="num">0</span>; i--) {"{\n"}
              {"      "}<span className="kw">int</span> bit = (num &gt;&gt; i) &amp; <span className="num">1</span>;{"\n"}
              {"      "}<span className="kw">if</span> (curr.child[bit] == <span className="kw">null</span>) curr.child[bit] = <span className="kw">new</span> <span className="type">BitTrie</span>();{"\n"}
              {"      "}curr = curr.child[bit];{"\n"}
              {"    }\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">int</span> <span className="fn">maxXor</span>(<span className="kw">int</span> num) {"{\n"}
              {"    "}<span className="type">BitTrie</span> curr = <span className="kw">this</span>;{"\n"}
              {"    "}<span className="kw">int</span> res = <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">31</span>; i &gt;= <span className="num">0</span>; i--) {"{\n"}
              {"      "}<span className="kw">int</span> bit = (num &gt;&gt; i) &amp; <span className="num">1</span>;{"\n"}
              {"      "}<span className="kw">int</span> want = <span className="num">1</span> - bit; <span className="cm">// opposite bit</span>{"\n"}
              {"      "}<span className="kw">if</span> (curr.child[want] != <span className="kw">null</span>) {"{\n"}
              {"        "}res |= (<span className="num">1</span> &lt;&lt; i);{"\n"}
              {"        "}curr = curr.child[want];{"\n"}
              {"      "}<span className="kw">{"}"} else</span> {"{\n"}
              {"        "}curr = curr.child[bit]; <span className="cm">// bound to take same bit</span>{"\n"}
              {"      }\n"}
              {"    }\n"}
              {"    "}<span className="kw">return</span> res;{"\n"}
              {"  }\n"}
              {"}\n\n"}
              <span className="kw">public int</span> <span className="fn">findMaximumXOR</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="type">BitTrie</span> root = <span className="kw">new</span> <span className="type">BitTrie</span>();{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> num : nums) root.<span className="fn">insert</span>(num);{"\n"}
              {"  "}<span className="kw">int</span> maxXor = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> num : nums) maxXor = <span className="type">Math</span>.<span className="fn">max</span>(maxXor, root.<span className="fn">maxXor</span>(num));{"\n"}
              {"  "}<span className="kw">return</span> maxXor;{"\n"}
              {"}"}
            </code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Complexity Breakdown</div>
            Inserting <code className="ds-code">N</code> 32-bit integers takes{" "}
            <code className="ds-code">O(32 · N)</code> and querying <code className="ds-code">N</code>{" "}
            times takes <code className="ds-code">O(32 · N)</code>, giving{" "}
            <code className="ds-code">O(2 · 32 · N)</code> ={" "}
            <span className="tc tc-n">O(32 · N)</span> time and{" "}
            <span className="tc tc-n">O(32 · N)</span> space. (For non-negative{" "}
            <code className="ds-code">nums[i] &lt;= 2³¹ - 1</code>, starting at bit{" "}
            <code className="ds-code">30</code> also works.)
          </div>
        </>
      ),
    },
  ],
};
