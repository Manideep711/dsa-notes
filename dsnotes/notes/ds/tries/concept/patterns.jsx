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
              <h4 className="ds-h4">LONGEST COMMON PREFIX (#211)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Insert all strings into the Trie. Walk down from{" "}
                <code className="ds-code">root</code> while the current node has{" "}
                <strong className="ds-strong">exactly 1 child</strong> and{" "}
                <code className="ds-code">!curr.isEnd</code> (or{" "}
                <code className="ds-code">prefixCount == N</code>).
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>COUNT DISTINCT SUBSTRINGS (#212)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Every substring is a <strong className="ds-strong">prefix of some suffix</strong>.
                Insert all suffixes <code className="ds-code">s[i..n-1]</code> into a Trie;
                every <strong className="ds-strong">newly created node</strong> represents
                one unique substring (+1 for empty string).
              </p>
            </div>
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "tp2",
      labelText: "Section 02",
      labelColor: tokens.accent4,
      title: "Maximum XOR of Two Numbers (Bitwise Trie — #213)",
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
            Instead of 26 lowercase letters, each node has only{" "}
            <strong className="ds-strong">2 children</strong> (<code className="ds-code">0</code>{" "}
            and <code className="ds-code">1</code>). Insert the 31-bit binary
            representation of each number from <strong className="ds-strong">MSB (bit 30) down to LSB (bit 0)</strong>.
          </p>

          <div className="callout proof">
            <div className="callout-label">Greedy Bit Selection</div>
            To maximize <code className="ds-code">x ^ y</code>, we want the highest
            possible bit to be <code className="ds-code">1</code>. So at bit{" "}
            <code className="ds-code">b</code> of <code className="ds-code">x</code>,
            always try to take branch <code className="ds-code">1 - b</code> (opposite bit).
            If it exists, add <code className="ds-code">(1 &lt;&lt; b)</code> to the answer;
            otherwise fall back to branch <code className="ds-code">b</code>.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">BitTrie</span> {"{\n"}
              {"  "}<span className="type">BitTrie</span>[] child = <span className="kw">new</span> <span className="type">BitTrie</span>[<span className="num">2</span>];{"\n\n"}
              {"  "}<span className="kw">void</span> <span className="fn">insert</span>(<span className="kw">int</span> num) {"{\n"}
              {"    "}<span className="type">BitTrie</span> curr = <span className="kw">this</span>;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">30</span>; i &gt;= <span className="num">0</span>; i--) {"{\n"}
              {"      "}<span className="kw">int</span> bit = (num &gt;&gt; i) &amp; <span className="num">1</span>;{"\n"}
              {"      "}<span className="kw">if</span> (curr.child[bit] == <span className="kw">null</span>) curr.child[bit] = <span className="kw">new</span> <span className="type">BitTrie</span>();{"\n"}
              {"      "}curr = curr.child[bit];{"\n"}
              {"    }\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">int</span> <span className="fn">maxXor</span>(<span className="kw">int</span> num) {"{\n"}
              {"    "}<span className="type">BitTrie</span> curr = <span className="kw">this</span>;{"\n"}
              {"    "}<span className="kw">int</span> res = <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">30</span>; i &gt;= <span className="num">0</span>; i--) {"{\n"}
              {"      "}<span className="kw">int</span> bit = (num &gt;&gt; i) &amp; <span className="num">1</span>;{"\n"}
              {"      "}<span className="kw">int</span> want = <span className="num">1</span> - bit;{"\n"}
              {"      "}<span className="kw">if</span> (curr.child[want] != <span className="kw">null</span>) {"{\n"}
              {"        "}res |= (<span className="num">1</span> &lt;&lt; i);{"\n"}
              {"        "}curr = curr.child[want];{"\n"}
              {"      "}<span className="kw">{"}"} else</span> {"{\n"}
              {"        "}curr = curr.child[bit];{"\n"}
              {"      }\n"}
              {"    }\n"}
              {"    "}<span className="kw">return</span> res;{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
