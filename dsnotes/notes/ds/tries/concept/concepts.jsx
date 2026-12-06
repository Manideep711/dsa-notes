import React from "react";
import { tokens } from "../../../../tokens";

export const trieConceptsTab = {
  id: "trieConcepts",
  label: "Trie Basics",
  colorVar: tokens.accent5,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "tr1",
      labelText: "Section 01",
      labelColor: tokens.accent5,
      title: "Why Trie (Prefix Tree)?",
      navLabel: "Why Trie?",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Trie</strong> (pronounced <em>try</em>, from
            re<strong>trie</strong>val) is a linked, <code className="ds-code">n</code>-ary
            tree structure used to store and retrieve keys (strings or bit sequences)
            efficiently. Like a linked list where one node fans out to multiple next
            nodes, words sharing a common prefix share the same ancestor path from{" "}
            <code className="ds-code">root</code>.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">TRIE VS. HASHSET</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                A <code className="ds-code">HashSet</code> checks exact membership in{" "}
                <code className="ds-code">O(L)</code>, but{" "}
                <strong className="ds-strong">cannot</strong> answer{" "}
                <code className="ds-code">startsWith("pre")</code> or{" "}
                <code className="ds-code">countPrefix("pre")</code> without scanning all{" "}
                <code className="ds-code">N</code> strings.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent5 }}>SHARED PREFIX MEMORY</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Inserting <code className="ds-code">"app"</code>,{" "}
                <code className="ds-code">"apples"</code>,{" "}
                <code className="ds-code">"apps"</code>,{" "}
                <code className="ds-code">"map"</code>, and{" "}
                <code className="ds-code">"mat"</code> packs{" "}
                <strong className="ds-strong">19 total characters into only 11 char nodes</strong>{" "}
                (+ 1 root) — ideal for autocomplete, spell-checkers, and IP routing.
              </p>
            </div>
          </div>

          <div className="trick-box">
            <div className="trick-title">ShashCode Interview &amp; Design Tips</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Google Go-To Question:</strong>{" "}
                <em>"Implement Trie (Prefix Tree)"</em> is one of Google's most frequent
                direct interview asks — nothing fancy, just clean OOP design.
              </li>
              <li>
                <strong className="ds-strong">Root Stores No Data:</strong> The{" "}
                <code className="ds-code">root</code> node only acts as a dummy entry
                pointer holding a <code className="ds-code">TrieNode[26]</code> array
                (all <code className="ds-code">null</code> initially) and{" "}
                <code className="ds-code">isEnd = false</code>.
              </li>
              <li>
                <strong className="ds-strong">Never Mutate Root:</strong> Always start
                traversals with <code className="ds-code">TrieNode temp = root;</code>{" "}
                so you never lose the tree head.
              </li>
            </ul>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 460 220" width="100%" style={{ maxWidth: 460, height: "auto" }}>
              <line x1="230" y1="32" x2="155" y2="85" stroke="#3f3f46" strokeWidth="2" />
              <line x1="230" y1="32" x2="325" y2="85" stroke="#3f3f46" strokeWidth="2" />
              <line x1="155" y1="85" x2="155" y2="138" stroke="#3f3f46" strokeWidth="2" />
              <line x1="155" y1="138" x2="105" y2="190" stroke={tokens.accent5} strokeWidth="2" />
              <line x1="155" y1="138" x2="205" y2="190" stroke={tokens.accent3} strokeWidth="2" />
              <line x1="325" y1="85" x2="325" y2="138" stroke="#3f3f46" strokeWidth="2" />
              <line x1="325" y1="138" x2="325" y2="190" stroke={tokens.accent2} strokeWidth="2" />

              {[
                { x: 230, y: 32, ch: "root", c: tokens.muted, end: false },
                { x: 155, y: 85, ch: "c", c: tokens.text, end: false },
                { x: 325, y: 85, ch: "d", c: tokens.text, end: false },
                { x: 155, y: 138, ch: "a", c: tokens.text, end: false },
                { x: 105, y: 190, ch: "r*", c: tokens.accent5, end: true },
                { x: 205, y: 190, ch: "t*", c: tokens.accent3, end: true },
                { x: 325, y: 138, ch: "o", c: tokens.text, end: false },
                { x: 325, y: 190, ch: "g*", c: tokens.accent2, end: true },
              ].map((n, i) => (
                <g key={i}>
                  <circle cx={n.x} cy={n.y} r="18" fill={n.end ? `${n.c}22` : "#18181c"} stroke={n.end ? n.c : "#3f3f46"} strokeWidth="2" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill={n.end ? n.c : "#e4e4e7"} fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">{n.ch}</text>
                </g>
              ))}
            </svg>
            <figcaption>
              Trie storing "car", "cat", "dog" (* marks isEnd = true)
            </figcaption>
          </figure>

          <h3 className="ds-h3">Search vs. StartsWith — The Two Failure Modes</h3>
          <p className="ds-p">
            Suppose <code className="ds-code">"app"</code> is inserted into the Trie:
          </p>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Query</th>
                <th>Traversal Path</th>
                <th>Result</th>
                <th>Why?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">search("app")</code></td>
                <td><code className="ds-code">root → a → p → p</code></td>
                <td><span className="tc tc-1">true</span></td>
                <td>All nodes exist AND <code className="ds-code">isEnd == true</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">search("ap")</code></td>
                <td><code className="ds-code">root → a → p</code></td>
                <td><span className="tc tc-bad">false</span></td>
                <td>Loop finishes, but <code className="ds-code">isEnd == false</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">search("am")</code></td>
                <td><code className="ds-code">root → a → null</code></td>
                <td><span className="tc tc-bad">false</span></td>
                <td>Early exit inside loop (<code className="ds-code">children['m'-'a'] == null</code>)</td>
              </tr>
              <tr>
                <td><code className="ds-code">startsWith("ap")</code></td>
                <td><code className="ds-code">root → a → p</code></td>
                <td><span className="tc tc-1">true</span></td>
                <td>Non-null path exists (doesn't check <code className="ds-code">isEnd</code>)</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "tr2",
      labelText: "Section 02",
      labelColor: tokens.accent5,
      title: "Insert, Search, StartsWith & Prefix Count (Java)",
      navLabel: "Core Operations",
      render: () => (
        <>
          <p className="ds-p">
            Trie is often considered hard only when implemented monolithically. By putting
            modular helper methods on <code className="ds-code">TrieNode</code> (
            <code className="ds-code">containsChar</code>,{" "}
            <code className="ds-code">add</code>,{" "}
            <code className="ds-code">getChar</code>,{" "}
            <code className="ds-code">markWordEnd</code>,{" "}
            <code className="ds-code">isWord</code>) and mapping lowercase letters via
            ASCII subtraction <code className="ds-code">ch - 'a'</code> (<code className="ds-code">0..25</code>),
            every operation becomes clean and readable.
          </p>

          <div className="callout proof">
            <div className="callout-label">Prefix Count Extension</div>
            Adding <code className="ds-code">int prefixCount = 0;</code> to each{" "}
            <code className="ds-code">TrieNode</code> and incrementing it on every character
            step during <code className="ds-code">insert()</code> lets you answer{" "}
            <code className="ds-code">countPrefix(prefix)</code> in{" "}
            <span className="tc tc-n">O(L)</span> without any extra subtree traversal.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">TrieNode</span> {"{\n"}
              {"  "}<span className="type">TrieNode</span>[] children = <span className="kw">new</span> <span className="type">TrieNode</span>[<span className="num">26</span>];{"\n"}
              {"  "}<span className="kw">boolean</span> isEnd = <span className="kw">false</span>;{"\n"}
              {"  "}<span className="kw">int</span> prefixCount = <span className="num">0</span>;{"\n\n"}
              {"  "}<span className="kw">boolean</span> <span className="fn">containsChar</span>(<span className="kw">char</span> ch) {"{ "}
              <span className="kw">return</span> children[ch - <span className="str">'a'</span>] != <span className="kw">null</span>; {"}\n"}
              {"  "}<span className="kw">void</span> <span className="fn">add</span>(<span className="kw">char</span> ch) {"{ "}
              children[ch - <span className="str">'a'</span>] = <span className="kw">new</span> <span className="type">TrieNode</span>(); {"}\n"}
              {"  "}<span className="type">TrieNode</span> <span className="fn">getChar</span>(<span className="kw">char</span> ch) {"{ "}
              <span className="kw">return</span> children[ch - <span className="str">'a'</span>]; {"}\n"}
              {"  "}<span className="kw">void</span> <span className="fn">markWordEnd</span>() {"{ "}
              isEnd = <span className="kw">true</span>; {"}\n"}
              {"  "}<span className="kw">boolean</span> <span className="fn">isWord</span>() {"{ "}
              <span className="kw">return</span> isEnd; {"}\n"}
              {"}\n\n"}
              <span className="kw">class</span> <span className="type">Trie</span> {"{\n"}
              {"  "}<span className="kw">private final</span> <span className="type">TrieNode</span> root = <span className="kw">new</span> <span className="type">TrieNode</span>();{"\n\n"}
              {"  "}<span className="kw">public void</span> <span className="fn">insert</span>(<span className="type">String</span> word) {"{\n"}
              {"    "}<span className="type">TrieNode</span> temp = root;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">char</span> ch : word.<span className="fn">toCharArray</span>()) {"{\n"}
              {"      "}<span className="kw">if</span> (!temp.<span className="fn">containsChar</span>(ch)) temp.<span className="fn">add</span>(ch);{"\n"}
              {"      "}temp = temp.<span className="fn">getChar</span>(ch);{"\n"}
              {"      "}temp.prefixCount++;{"\n"}
              {"    }\n"}
              {"    "}temp.<span className="fn">markWordEnd</span>();{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">public boolean</span> <span className="fn">search</span>(<span className="type">String</span> word) {"{\n"}
              {"    "}<span className="type">TrieNode</span> node = <span className="fn">findNode</span>(word);{"\n"}
              {"    "}<span className="kw">return</span> node != <span className="kw">null</span> &amp;&amp; node.<span className="fn">isWord</span>();{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">public boolean</span> <span className="fn">startsWith</span>(<span className="type">String</span> prefix) {"{\n"}
              {"    "}<span className="kw">return</span> <span className="fn">findNode</span>(prefix) != <span className="kw">null</span>;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">public int</span> <span className="fn">countPrefix</span>(<span className="type">String</span> prefix) {"{\n"}
              {"    "}<span className="type">TrieNode</span> node = <span className="fn">findNode</span>(prefix);{"\n"}
              {"    "}<span className="kw">return</span> node == <span className="kw">null</span> ? <span className="num">0</span> : node.prefixCount;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">private</span> <span className="type">TrieNode</span> <span className="fn">findNode</span>(<span className="type">String</span> s) {"{\n"}
              {"    "}<span className="type">TrieNode</span> temp = root;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">char</span> ch : s.<span className="fn">toCharArray</span>()) {"{\n"}
              {"      "}<span className="kw">if</span> (!temp.<span className="fn">containsChar</span>(ch)) <span className="kw">return null</span>;{"\n"}
              {"      "}temp = temp.<span className="fn">getChar</span>(ch);{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">return</span> temp;{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Operation</th>
                <th>Time Complexity</th>
                <th>Auxiliary Space</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">insert(word)</code></td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td><span className="tc tc-n">O(N)</span> worst-case</td>
                <td><code className="ds-code">N = word.length()</code>; shared prefixes reuse nodes</td>
              </tr>
              <tr>
                <td><code className="ds-code">search(word)</code></td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Must check <code className="ds-code">node != null &amp;&amp; node.isWord()</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">startsWith(prefix)</code></td>
                <td><span className="tc tc-n">O(M)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><code className="ds-code">M = prefix.length()</code>; only checks non-null path</td>
              </tr>
            </tbody>
          </table>

          <div className="callout info">
            <div className="callout-label">Try It Live</div>
            Open <strong>Algorithm Lab → Trie Search</strong> in the topbar to test{" "}
            <code className="ds-code">"car"</code>, <code className="ds-code">"cap"</code>, and{" "}
            <code className="ds-code">"do"</code> character-by-character!
          </div>
        </>
      ),
    },
  ],
};
