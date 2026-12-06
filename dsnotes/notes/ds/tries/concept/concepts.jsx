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
            re<strong>trie</strong>val) is an <code className="ds-code">n</code>-ary tree
            where each edge/node represents a single character. Words sharing a common
            prefix share the same ancestor path from the root.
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
                Inserting <code className="ds-code">"car"</code>,{" "}
                <code className="ds-code">"card"</code>, and{" "}
                <code className="ds-code">"cat"</code> stores{" "}
                <code className="ds-code">"c → a"</code> only once — ideal for
                autocomplete, spell-checkers, and IP routing.
              </p>
            </div>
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
            Adding a <code className="ds-code">prefixCount</code> integer to each{" "}
            <code className="ds-code">TrieNode</code> lets you answer{" "}
            <code className="ds-code">countWordsStartingWith(prefix)</code> in{" "}
            <span className="tc tc-n">O(L)</span> without any extra traversal.
          </p>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">TrieNode</span> {"{\n"}
              {"  "}<span className="type">TrieNode</span>[] children = <span className="kw">new</span> <span className="type">TrieNode</span>[<span className="num">26</span>];{"\n"}
              {"  "}<span className="kw">boolean</span> isEnd = <span className="kw">false</span>;{"\n"}
              {"  "}<span className="kw">int</span> prefixCount = <span className="num">0</span>;{"\n"}
              {"}\n\n"}
              <span className="kw">class</span> <span className="type">Trie</span> {"{\n"}
              {"  "}<span className="kw">private final</span> <span className="type">TrieNode</span> root = <span className="kw">new</span> <span className="type">TrieNode</span>();{"\n\n"}
              {"  "}<span className="kw">public void</span> <span className="fn">insert</span>(<span className="type">String</span> word) {"{\n"}
              {"    "}<span className="type">TrieNode</span> curr = root;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">char</span> ch : word.<span className="fn">toCharArray</span>()) {"{\n"}
              {"      "}<span className="kw">int</span> idx = ch - <span className="str">'a'</span>;{"\n"}
              {"      "}<span className="kw">if</span> (curr.children[idx] == <span className="kw">null</span>) curr.children[idx] = <span className="kw">new</span> <span className="type">TrieNode</span>();{"\n"}
              {"      "}curr = curr.children[idx];{"\n"}
              {"      "}curr.prefixCount++;{"\n"}
              {"    }\n"}
              {"    "}curr.isEnd = <span className="kw">true</span>;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">public boolean</span> <span className="fn">search</span>(<span className="type">String</span> word) {"{\n"}
              {"    "}<span className="type">TrieNode</span> node = <span className="fn">findNode</span>(word);{"\n"}
              {"    "}<span className="kw">return</span> node != <span className="kw">null</span> &amp;&amp; node.isEnd;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">public boolean</span> <span className="fn">startsWith</span>(<span className="type">String</span> prefix) {"{\n"}
              {"    "}<span className="kw">return</span> <span className="fn">findNode</span>(prefix) != <span className="kw">null</span>;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">public int</span> <span className="fn">countPrefix</span>(<span className="type">String</span> prefix) {"{\n"}
              {"    "}<span className="type">TrieNode</span> node = <span className="fn">findNode</span>(prefix);{"\n"}
              {"    "}<span className="kw">return</span> node == <span className="kw">null</span> ? <span className="num">0</span> : node.prefixCount;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">private</span> <span className="type">TrieNode</span> <span className="fn">findNode</span>(<span className="type">String</span> s) {"{\n"}
              {"    "}<span className="type">TrieNode</span> curr = root;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">char</span> ch : s.<span className="fn">toCharArray</span>()) {"{\n"}
              {"      "}<span className="kw">int</span> idx = ch - <span className="str">'a'</span>;{"\n"}
              {"      "}<span className="kw">if</span> (curr.children[idx] == <span className="kw">null</span>) <span className="kw">return null</span>;{"\n"}
              {"      "}curr = curr.children[idx];{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">return</span> curr;{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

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
