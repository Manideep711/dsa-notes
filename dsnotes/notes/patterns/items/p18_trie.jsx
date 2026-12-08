import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const TRIE_PROBLEMS = [
  {
    pattern: "Trie (Prefix Tree)",
    summary:
      "Store strings character-by-character along shared prefix paths so insert, exact word search, and prefix queries all run in O(L) time.",
    problems: [
      {
        id: "pat-tie-1",
        title: "208. Implement Trie (Prefix Tree)",
        url: "https://leetcode.com/problems/implement-trie-prefix-tree/",
        complexity: "O(L) per op · O(N · L) space",
        hint: "Each TrieNode holds TrieNode[26] children and a boolean isEnd flag to distinguish complete words from mere prefixes.",
        approach:
          "insert() creates missing child nodes along the word and sets cur.isEnd = true at the end. search() walks the path and checks cur.isEnd. startsWith() only checks that the path exists.",
        code: `class Trie {
    private static class Node {
        Node[] children = new Node[26];
        boolean isEnd;
    }

    private final Node root = new Node();

    public void insert(String word) {
        Node cur = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (cur.children[idx] == null) cur.children[idx] = new Node();
            cur = cur.children[idx];
        }
        cur.isEnd = true;
    }

    public boolean search(String word) {
        Node node = find(word);
        return node != null && node.isEnd;
    }

    public boolean startsWith(String prefix) {
        return find(prefix) != null;
    }

    private Node find(String s) {
        Node cur = root;
        for (char c : s.toCharArray()) {
            int idx = c - 'a';
            if (cur.children[idx] == null) return null;
            cur = cur.children[idx];
        }
        return cur;
    }
}`,
      },
      {
        id: "pat-tie-2",
        title: "211. Design Add and Search Words Data Structure",
        url: "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
        complexity: "O(L) add · O(26^d · L) search",
        hint: "Use standard Trie insertion, and DFS during search so a '.' wildcard branches across all non-null children.",
        approach:
          "In dfs(word, pos, node), if pos == word.length() return node.isEnd. If word.charAt(pos) == '.', try every non-null child; otherwise follow the single child c - 'a'.",
        code: `class WordDictionary {
    private static class Node {
        Node[] children = new Node[26];
        boolean isEnd;
    }

    private final Node root = new Node();

    public void addWord(String word) {
        Node cur = root;
        for (char c : word.toCharArray()) {
            int idx = c - 'a';
            if (cur.children[idx] == null) cur.children[idx] = new Node();
            cur = cur.children[idx];
        }
        cur.isEnd = true;
    }

    public boolean search(String word) {
        return dfs(word, 0, root);
    }

    private boolean dfs(String word, int pos, Node node) {
        if (node == null) return false;
        if (pos == word.length()) return node.isEnd;
        char c = word.charAt(pos);
        if (c == '.') {
            for (Node child : node.children) {
                if (child != null && dfs(word, pos + 1, child)) return true;
            }
            return false;
        }
        return dfs(word, pos + 1, node.children[c - 'a']);
    }
}`,
      },
      {
        id: "pat-tie-3",
        title: "14. Longest Common Prefix",
        url: "https://leetcode.com/problems/longest-common-prefix/",
        complexity: "O(S) time · O(1) or O(S) Trie space",
        hint: "In a Trie of all words, walk down from root as long as the current node has exactly 1 child and is not the end of a word.",
        approach:
          "Insert all strings into a Trie (or compare vertically character-by-character). Stop as soon as a node has != 1 child or isEnd == true; the traversed path is the longest common prefix.",
        code: `class Solution {
    public String longestCommonPrefix(String[] strs) {
        if (strs == null || strs.length == 0) return "";
        String first = strs[0];
        for (int i = 0; i < first.length(); i++) {
            char c = first.charAt(i);
            for (int j = 1; j < strs.length; j++) {
                if (i == strs[j].length() || strs[j].charAt(i) != c) {
                    return first.substring(0, i);
                }
            }
        }
        return first;
    }
}`,
      },
      {
        id: "pat-tie-4",
        title: "212. Word Search II",
        url: "https://leetcode.com/problems/word-search-ii/",
        complexity: "O(M · N · 4^L) pruned by Trie",
        hint: "Build a Trie of all target words and run backtracking DFS on the board, pruning any cell whose character has no child in the current Trie node.",
        approach:
          "Store the complete word string directly on terminal Trie nodes (node.word). During board DFS, advance the Trie node; if next.word != null, add to result and set next.word = null to avoid duplicates.",
        code: `class Solution {
    private static class Node {
        Node[] children = new Node[26];
        String word;
    }

    public List<String> findWords(char[][] board, String[] words) {
        Node root = new Node();
        for (String w : words) {
            Node cur = root;
            for (char c : w.toCharArray()) {
                int idx = c - 'a';
                if (cur.children[idx] == null) cur.children[idx] = new Node();
                cur = cur.children[idx];
            }
            cur.word = w;
        }
        List<String> res = new ArrayList<>();
        for (int r = 0; r < board.length; r++) {
            for (int c = 0; c < board[0].length; c++) {
                dfs(board, r, c, root, res);
            }
        }
        return res;
    }

    private void dfs(char[][] board, int r, int c, Node node, List<String> res) {
        char ch = board[r][c];
        if (ch == '#' || node.children[ch - 'a'] == null) return;
        Node next = node.children[ch - 'a'];
        if (next.word != null) {
            res.add(next.word);
            next.word = null;
        }
        board[r][c] = '#';
        if (r > 0) dfs(board, r - 1, c, next, res);
        if (r + 1 < board.length) dfs(board, r + 1, c, next, res);
        if (c > 0) dfs(board, r, c - 1, next, res);
        if (c + 1 < board[0].length) dfs(board, r, c + 1, next, res);
        board[r][c] = ch;
    }
}`,
      },
    ],
  },
];

export const triePatternTab = {
  id: "trie",
  label: "Trie Data Structure",
  colorVar: tokens.accent4,
  sections: [
    /* ======================================================================
       SECTION 1: MENTAL MODEL
       ====================================================================== */
    {
      id: "trieMentalModel",
      labelText: "Pattern 20",
      labelColor: tokens.accent4,
      title: "Trie (Prefix Tree) — Mental Model & Internals",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Trie</strong> (also called a{" "}
            <strong className="ds-strong">Prefix Tree</strong> or{" "}
            <strong className="ds-strong">Digital Tree</strong>) is a multi-way tree data structure
            used to store a dynamic set of strings where each node represents a single character.
            Paths from the <code className="ds-code">root</code> down to marked terminal nodes spell
            out complete words, while shared prefixes such as{" "}
            <code className="ds-code">&quot;cat&quot;</code>,{" "}
            <code className="ds-code">&quot;car&quot;</code>, and{" "}
            <code className="ds-code">&quot;cart&quot;</code> reuse the exact same upper nodes.
          </p>

          <p className="ds-p">
            Think of typing <code className="ds-code">&quot;ca&quot;</code> into a search bar:
            instantaneous autocomplete suggestions (<code className="ds-code">cat</code>,{" "}
            <code className="ds-code">car</code>, <code className="ds-code">cart</code>) appear
            because the engine walks two hops from <code className="ds-code">root</code> to{" "}
            <code className="ds-code">c &rarr; a</code> and explores only that subtree — completely
            ignoring words starting with <code className="ds-code">d</code> or{" "}
            <code className="ds-code">z</code>.
          </p>

          <div className="callout info">
            <div className="callout-label">When to Use (Signal Clues)</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Prefix Queries &amp; Autocomplete:</strong>{" "}
                <code className="ds-code">startsWith(prefix)</code>, search-bar suggestions, spell
                checkers, and longest-prefix IP routing.
              </li>
              <li>
                <strong className="ds-strong">Wildcard &amp; Multi-Word Grid Search:</strong>{" "}
                Matching <code className="ds-code">&apos;.&apos;</code> wildcards or finding
                hundreds of dictionary words simultaneously on a 2D board (Word Search II).
              </li>
              <li>
                <strong className="ds-strong">Longest Common Prefix / Bitwise XOR:</strong> Walking
                a single unbranched prefix chain, or storing 32-bit integers in a 0/1 Binary Trie
                to maximize <code className="ds-code">a ^ b</code>.
              </li>
              <li>
                <strong className="ds-strong">Complexity:</strong>{" "}
                <span className="tc tc-n">O(L)</span> time per{" "}
                <code className="ds-code">insert</code>, <code className="ds-code">search</code>,
                or <code className="ds-code">startsWith</code> where{" "}
                <code className="ds-code">L</code> is word length (independent of dictionary size{" "}
                <code className="ds-code">N</code>) &middot;{" "}
                <code className="ds-code">O(N &middot; L)</code> worst-case space.
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">TrieNode[26] Anatomy &amp; Trie vs. HashSet</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-title">TrieNode Fields</div>
              <p className="ds-p">
                Each node holds <code className="ds-code">TrieNode[26] children</code> (mapped via{" "}
                <code className="ds-code">ch - &apos;a&apos;</code> into{" "}
                <code className="ds-code">0..25</code>) and{" "}
                <code className="ds-code">boolean isEndOfWord</code> (<code className="ds-code">isEnd</code>)
                to distinguish complete words from mere prefixes. Adding an optional{" "}
                <code className="ds-code">String word</code> on terminal nodes powers O(1) word
                collection during autocomplete or Word Search II.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">Trie vs. HashSet&lt;String&gt;</div>
              <p className="ds-p">
                A <code className="ds-code">HashSet</code> checks exact membership in{" "}
                <span className="tc tc-n">O(L)</span> average time, but{" "}
                <strong className="ds-strong">cannot</strong> answer{" "}
                <code className="ds-code">startsWith(prefix)</code>, enumerate all words with a
                prefix, or prune impossible branches mid-DFS without scanning all{" "}
                <code className="ds-code">N</code> stored strings.
              </p>
            </div>
          </div>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Operation</th>
                <th>Trie (Prefix Tree)</th>
                <th>HashSet&lt;String&gt;</th>
                <th>Sorted Array + Binary Search</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">insert(word)</strong></td>
                <td><span className="tc tc-n">O(L)</span></td>
                <td><span className="tc tc-n">O(L)</span> avg</td>
                <td><span className="tc tc-bad">O(N &middot; L)</span> shift</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">search(word)</strong></td>
                <td><span className="tc tc-n">O(L)</span></td>
                <td><span className="tc tc-n">O(L)</span> avg</td>
                <td><span className="tc tc-nlogn">O(L log N)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">startsWith(prefix)</strong></td>
                <td><span className="tc tc-n">O(L)</span></td>
                <td><span className="tc tc-bad">O(N &middot; L)</span> scan</td>
                <td><span className="tc tc-nlogn">O(L log N)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Prefix Autocomplete</strong></td>
                <td><span className="tc tc-n">O(L + M &middot; K)</span></td>
                <td><span className="tc tc-bad">O(N &middot; L)</span></td>
                <td><span className="tc tc-nlogn">O(L log N + M &middot; K)</span></td>
              </tr>
            </tbody>
          </table>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 230"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
                display: "block",
              }}
            >
              {/* Edges */}
              <line x1="72" y1="112" x2="165" y2="62" stroke="#30363d" strokeWidth="2" />
              <line x1="165" y1="62" x2="258" y2="62" stroke="#30363d" strokeWidth="2" />
              <line x1="258" y1="62" x2="360" y2="34" stroke="#30363d" strokeWidth="2" />
              <line x1="258" y1="62" x2="360" y2="90" stroke="#30363d" strokeWidth="2" />
              <line x1="360" y1="90" x2="462" y2="90" stroke="#30363d" strokeWidth="2" />

              <line x1="72" y1="112" x2="165" y2="164" stroke="#30363d" strokeWidth="2" />
              <line x1="165" y1="164" x2="258" y2="164" stroke="#30363d" strokeWidth="2" />
              <line x1="258" y1="164" x2="360" y2="164" stroke="#30363d" strokeWidth="2" />

              {/* Root */}
              <circle cx="72" cy="112" r="20" fill="#161b22" stroke="#8b949e" strokeWidth="2" />
              <text x="72" y="116" textAnchor="middle" fill="#e6edf3" fontSize="11" fontWeight="700">
                root
              </text>

              {/* Non-terminal prefix nodes (isEnd = false) */}
              {[
                { x: 165, y: 62, c: "c", idx: "[2]" },
                { x: 258, y: 62, c: "a", idx: "[0]" },
                { x: 165, y: 164, c: "d", idx: "[3]" },
              ].map((n) => (
                <g key={`${n.x}-${n.y}`}>
                  <circle cx={n.x} cy={n.y} r="17" fill="#161b22" stroke="#58a6ff" strokeWidth="2" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#e6edf3" fontSize="12" fontWeight="700">
                    {n.c}
                  </text>
                  <text x={n.x} y={n.y - 22} textAnchor="middle" fill="#8b949e" fontSize="9">
                    {n.idx}
                  </text>
                </g>
              ))}

              {/* Terminal nodes (isEnd = true) */}
              {[
                { x: 360, y: 34, c: "t", w: 'word="cat"' },
                { x: 360, y: 90, c: "r", w: 'word="car"' },
                { x: 462, y: 90, c: "t", w: 'word="cart"' },
                { x: 258, y: 164, c: "o", w: 'word="do"' },
                { x: 360, y: 164, c: "g", w: 'word="dog"' },
              ].map((n) => (
                <g key={n.w}>
                  <circle cx={n.x} cy={n.y} r="17" fill="#161b22" stroke="#3fb950" strokeWidth="2.5" />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#3fb950" fontSize="12" fontWeight="700">
                    {n.c}
                  </text>
                  <text
                    x={n.x}
                    y={n.y + 29}
                    textAnchor="middle"
                    fill="#3fb950"
                    fontSize="9"
                    fontWeight="700"
                  >
                    {n.w}
                  </text>
                </g>
              ))}

              {/* TrieNode Anatomy Panel */}
              <rect x="498" y="18" width="166" height="194" rx="8" fill="#161b22" stroke="#30363d" strokeWidth="1.2" />
              <text x="512" y="38" fill="#d2a8ff" fontSize="11" fontWeight="700">
                TrieNode Anatomy
              </text>
              <line x1="510" y1="46" x2="652" y2="46" stroke="#21262d" strokeWidth="1" />
              <text x="512" y="64" fill="#e6edf3" fontSize="10">
                children[26]
              </text>
              <text x="512" y="78" fill="#8b949e" fontSize="9">
                idx = ch - &apos;a&apos; (0..25)
              </text>
              <text x="512" y="102" fill="#e6edf3" fontSize="10">
                boolean isEnd
              </text>
              <text x="512" y="116" fill="#8b949e" fontSize="9">
                true at word boundary
              </text>
              <text x="512" y="140" fill="#e6edf3" fontSize="10">
                String word (opt.)
              </text>
              <text x="512" y="154" fill="#8b949e" fontSize="9">
                stored only at isEnd
              </text>
              <line x1="510" y1="166" x2="652" y2="166" stroke="#21262d" strokeWidth="1" />
              <circle cx="520" cy="182" r="5" fill="#161b22" stroke="#58a6ff" strokeWidth="2" />
              <text x="532" y="186" fill="#8b949e" fontSize="9">
                isEnd = false
              </text>
              <circle cx="520" cy="200" r="5" fill="#161b22" stroke="#3fb950" strokeWidth="2" />
              <text x="532" y="204" fill="#3fb950" fontSize="9">
                isEnd = true
              </text>
            </svg>
          </div>
        </>
      ),
    },

    /* ======================================================================
       SECTION 2: VARIANTS & DRY RUN
       ====================================================================== */
    {
      id: "trieVariantsDryRun",
      labelText: "Pattern 20",
      labelColor: tokens.accent4,
      title: "Trie Variants, Grid Pruning & Dry Run",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">Core Trie Variants</h3>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">1. Standard Insert / Search / StartsWith (LC 208):</strong>{" "}
              Every operation walks from <code className="ds-code">cur = root</code> using{" "}
              <code className="ds-code">idx = c - &apos;a&apos;</code>.{" "}
              <code className="ds-code">insert</code> allocates missing nodes and sets{" "}
              <code className="ds-code">cur.isEnd = true</code>;{" "}
              <code className="ds-code">search</code> requires{" "}
              <code className="ds-code">cur != null &amp;&amp; cur.isEnd</code>;{" "}
              <code className="ds-code">startsWith</code> only requires{" "}
              <code className="ds-code">cur != null</code>.
            </li>
            <li>
              <strong className="ds-strong">2. Prefix Autocomplete (getSuggestions):</strong>{" "}
              Walk to the end of <code className="ds-code">prefix</code> in{" "}
              <span className="tc tc-n">O(L)</span>. If the prefix path exists, launch a DFS over
              all 26 children from that node, collecting <code className="ds-code">node.word</code>{" "}
              whenever <code className="ds-code">node.isEnd</code> is true. Complexity:{" "}
              <span className="tc tc-n">O(L + M &middot; K)</span> where{" "}
              <code className="ds-code">M</code> is the number of matching words and{" "}
              <code className="ds-code">K</code> is their average length.
            </li>
            <li>
              <strong className="ds-strong">3. Wildcard &apos;.&apos; DFS (LC 211):</strong>{" "}
              When <code className="ds-code">word.charAt(pos) == &apos;.&apos;</code>, branch across
              every non-null child in <code className="ds-code">node.children</code> and return{" "}
              <code className="ds-code">true</code> as soon as any branch reaches{" "}
              <code className="ds-code">pos == word.length()</code> with{" "}
              <code className="ds-code">node.isEnd == true</code>.
            </li>
            <li>
              <strong className="ds-strong">4. Longest Common Prefix (LC 14):</strong>{" "}
              After inserting all words into a Trie, walk down from <code className="ds-code">root</code>{" "}
              as long as the current node has <strong className="ds-strong">exactly 1</strong>{" "}
              non-null child and <code className="ds-code">isEnd == false</code>. Stop immediately
              at the first branch or word end.
            </li>
            <li>
              <strong className="ds-strong">5. Word Search II — Trie + Grid Pruning (LC 212):</strong>{" "}
              Insert all target words into a Trie (storing <code className="ds-code">cur.word = w</code>{" "}
              on terminal nodes). Run 4-directional backtracking DFS from each board cell{" "}
              <code className="ds-code">(r, c)</code>, pruning immediately if{" "}
              <code className="ds-code">board[r][c] == &apos;#&apos;</code> or{" "}
              <code className="ds-code">node.children[ch - &apos;a&apos;] == null</code>.
            </li>
          </ul>

          <h3 className="ds-h3">Step-by-Step Dry Run: Insert, Query &amp; Autocomplete</h3>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">Insert &quot;car&quot; &amp; &quot;camera&quot;:</strong>{" "}
              <code className="ds-code">&quot;car&quot;</code> allocates{" "}
              <code className="ds-code">c &rarr; a &rarr; r</code> and sets{" "}
              <code className="ds-code">r.isEnd = true</code>,{" "}
              <code className="ds-code">r.word = &quot;car&quot;</code>.{" "}
              <code className="ds-code">&quot;camera&quot;</code> reuses{" "}
              <code className="ds-code">c &rarr; a</code>, then branches at{" "}
              <code className="ds-code">a</code> into{" "}
              <code className="ds-code">m &rarr; e &rarr; r &rarr; a</code> with{" "}
              <code className="ds-code">word = &quot;camera&quot;</code>.
            </li>
            <li>
              <strong className="ds-strong">search(&quot;ca&quot;) vs. startsWith(&quot;ca&quot;):</strong>{" "}
              Walking <code className="ds-code">c &rarr; a</code> lands on node{" "}
              <code className="ds-code">a</code> (<code className="ds-code">!= null</code>).{" "}
              <code className="ds-code">startsWith(&quot;ca&quot;)</code> returns{" "}
              <code className="ds-code">true</code>, whereas{" "}
              <code className="ds-code">search(&quot;ca&quot;)</code> checks{" "}
              <code className="ds-code">a.isEnd</code> (<code className="ds-code">false</code>) and
              returns <code className="ds-code">false</code>.
            </li>
            <li>
              <strong className="ds-strong">getSuggestions(&quot;ca&quot;):</strong> Walk{" "}
              <code className="ds-code">c &rarr; a</code>, then DFS{" "}
              <code className="ds-code">children[0..25]</code> from <code className="ds-code">a</code>.
              Index 12 (<code className="ds-code">&apos;m&apos;</code>) descends to{" "}
              <code className="ds-code">&quot;camera&quot;</code>; backtracking to{" "}
              <code className="ds-code">a</code>, index 17 (<code className="ds-code">&apos;r&apos;</code>)
              hits <code className="ds-code">&quot;car&quot;</code>. Result:{" "}
              <code className="ds-code">[&quot;camera&quot;, &quot;car&quot;]</code>.
            </li>
          </ol>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step / Call</th>
                <th>Trie Path</th>
                <th>Node Action</th>
                <th>isEnd / word</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">insert(&quot;car&quot;)</code></td>
                <td><code className="ds-code">root &rarr; c &rarr; a &rarr; r</code></td>
                <td>Allocate 3 nodes</td>
                <td><code className="ds-code">r.isEnd = true</code></td>
                <td>Stored <code className="ds-code">&quot;car&quot;</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">insert(&quot;camera&quot;)</code></td>
                <td><code className="ds-code">root &rarr; c &rarr; a &rarr; m..a</code></td>
                <td>Reuse <code className="ds-code">c, a</code>; add 4</td>
                <td><code className="ds-code">a2.isEnd = true</code></td>
                <td>Stored <code className="ds-code">&quot;camera&quot;</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">search(&quot;ca&quot;)</code></td>
                <td><code className="ds-code">root &rarr; c &rarr; a</code></td>
                <td>Lands on <code className="ds-code">a</code></td>
                <td><code className="ds-code">a.isEnd == false</code></td>
                <td><code className="ds-code">false</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">startsWith(&quot;ca&quot;)</code></td>
                <td><code className="ds-code">root &rarr; c &rarr; a</code></td>
                <td>Lands on <code className="ds-code">a != null</code></td>
                <td>Not checked</td>
                <td><code className="ds-code">true</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">getSuggestions(&quot;ca&quot;)</code></td>
                <td>DFS from <code className="ds-code">a</code></td>
                <td>Visits <code className="ds-code">m..a</code>, then <code className="ds-code">r</code></td>
                <td>Collects both <code className="ds-code">node.word</code></td>
                <td><code className="ds-code">[&quot;camera&quot;, &quot;car&quot;]</code></td>
              </tr>
            </tbody>
          </table>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 215"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
                display: "block",
              }}
            >
              {/* Left: 3x3 Board for Word Search II */}
              <text x="115" y="24" textAnchor="middle" fill="#58a6ff" fontSize="11" fontWeight="700">
                2D Board (Word Search II)
              </text>
              {[
                { r: 0, c: 0, ch: "o", hi: true },
                { r: 0, c: 1, ch: "a", hi: true },
                { r: 0, c: 2, ch: "a", hi: false },
                { r: 1, c: 0, ch: "e", hi: false },
                { r: 1, c: 1, ch: "t", hi: true },
                { r: 1, c: 2, ch: "a", hi: false },
                { r: 2, c: 0, ch: "i", hi: false },
                { r: 2, c: 1, ch: "h", hi: true },
                { r: 2, c: 2, ch: "x", prune: true },
              ].map((cell) => {
                const x = 40 + cell.c * 50;
                const y = 38 + cell.r * 50;
                const stroke = cell.prune ? "#f85149" : cell.hi ? "#3fb950" : "#30363d";
                const fill = cell.prune ? "#2d1619" : cell.hi ? "#12261e" : "#161b22";
                const textFill = cell.prune ? "#f85149" : cell.hi ? "#3fb950" : "#e6edf3";
                return (
                  <g key={`${cell.r}-${cell.c}`}>
                    <rect x={x} y={y} width="44" height="44" rx="6" fill={fill} stroke={stroke} strokeWidth="1.8" />
                    <text x={x + 22} y={y + 27} textAnchor="middle" fill={textFill} fontSize="15" fontWeight="700">
                      {cell.ch}
                    </text>
                  </g>
                );
              })}
              <text x="115" y="203" textAnchor="middle" fill="#8b949e" fontSize="9.5">
                &apos;x&apos; pruned in O(1): children[23] == null
              </text>

              {/* Divider */}
              <line x1="238" y1="16" x2="238" y2="200" stroke="#21262d" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Right: Trie Pruning + Wildcard */}
              <text x="458" y="24" textAnchor="middle" fill="#d2a8ff" fontSize="11" fontWeight="700">
                Trie-Guided DFS &amp; Wildcard Branching
              </text>

              <line x1="290" y1="108" x2="365" y2="68" stroke="#3fb950" strokeWidth="2" />
              <line x1="365" y1="68" x2="440" y2="68" stroke="#3fb950" strokeWidth="2" />
              <line x1="440" y1="68" x2="515" y2="68" stroke="#3fb950" strokeWidth="2" />
              <line x1="515" y1="68" x2="590" y2="68" stroke="#3fb950" strokeWidth="2" />

              <line x1="290" y1="108" x2="365" y2="148" stroke="#30363d" strokeWidth="2" strokeDasharray="4 3" />
              <line x1="365" y1="148" x2="440" y2="148" stroke="#30363d" strokeWidth="2" strokeDasharray="4 3" />

              <circle cx="290" cy="108" r="18" fill="#161b22" stroke="#8b949e" strokeWidth="2" />
              <text x="290" y="112" textAnchor="middle" fill="#e6edf3" fontSize="10" fontWeight="700">
                root
              </text>

              {[
                { x: 365, y: 68, c: "o", end: false },
                { x: 440, y: 68, c: "a", end: false },
                { x: 515, y: 68, c: "t", end: false },
                { x: 590, y: 68, c: "h", end: true },
              ].map((n) => (
                <g key={n.c}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="16"
                    fill="#12261e"
                    stroke="#3fb950"
                    strokeWidth={n.end ? 2.5 : 1.8}
                  />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#3fb950" fontSize="12" fontWeight="700">
                    {n.c}
                  </text>
                </g>
              ))}
              <text x="590" y="96" textAnchor="middle" fill="#3fb950" fontSize="9.5" fontWeight="700">
                &quot;oath&quot; found!
              </text>

              {/* Pruned / Wildcard branch */}
              <circle cx="365" cy="148" r="16" fill="#161b22" stroke="#58a6ff" strokeWidth="1.8" />
              <text x="365" y="152" textAnchor="middle" fill="#58a6ff" fontSize="12" fontWeight="700">
                .
              </text>
              <circle cx="440" cy="148" r="16" fill="#2d1619" stroke="#f85149" strokeWidth="1.8" />
              <text x="440" y="152" textAnchor="middle" fill="#f85149" fontSize="12" fontWeight="700">
                x
              </text>
              <text x="545" y="152" textAnchor="middle" fill="#f85149" fontSize="9.5">
                null child &rarr; stop DFS
              </text>

              <text x="458" y="203" textAnchor="middle" fill="#8b949e" fontSize="9.5">
                Wildcard &apos;.&apos; tries all non-null children[0..25]
              </text>
            </svg>
          </div>
        </>
      ),
    },

    /* ======================================================================
       SECTION 3: TEMPLATES & TRICKS
       ====================================================================== */
    {
      id: "trieTemplatesTricks",
      labelText: "Pattern 20",
      labelColor: tokens.accent4,
      title: "Production Java Templates & Edge-Case Tricks",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Standard Trie + Autocomplete Suggestions (Java)</h3>
          <pre className="ds-pre">
            <code>{`class Trie {
    private static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd;
        String word; // populated only when isEnd == true
    }

    private final TrieNode root = new TrieNode();

    public void insert(String word) {
        TrieNode cur = root;
        for (char ch : word.toCharArray()) {
            int idx = ch - 'a';
            if (cur.children[idx] == null) {
                cur.children[idx] = new TrieNode();
            }
            cur = cur.children[idx];
        }
        cur.isEnd = true;
        cur.word = word;
    }

    public boolean search(String word) {
        TrieNode cur = walk(word);
        return cur != null && cur.isEnd;
    }

    public boolean startsWith(String prefix) {
        return walk(prefix) != null;
    }

    public List<String> getSuggestions(String prefix) {
        List<String> res = new ArrayList<>();
        TrieNode start = walk(prefix);
        if (start == null) return res;
        dfs(start, res);
        return res;
    }

    private void dfs(TrieNode node, List<String> res) {
        if (node == null) return;
        if (node.isEnd) res.add(node.word);
        for (int i = 0; i < 26; i++) {
            if (node.children[i] != null) {
                dfs(node.children[i], res);
            }
        }
    }

    private TrieNode walk(String s) {
        TrieNode cur = root;
        for (char ch : s.toCharArray()) {
            int idx = ch - 'a';
            if (cur.children[idx] == null) return null;
            cur = cur.children[idx];
        }
        return cur;
    }
}`}</code>
          </pre>

          <h3 className="ds-h3">2. Wildcard &apos;.&apos; Search &amp; Word Search II Pruning</h3>
          <pre className="ds-pre">
            <code>{`// Wildcard '.' DFS (LC 211)
private boolean dfsWildcard(String word, int pos, TrieNode node) {
    if (node == null) return false;
    if (pos == word.length()) return node.isEnd;
    char ch = word.charAt(pos);
    if (ch == '.') {
        for (TrieNode child : node.children) {
            if (child != null && dfsWildcard(word, pos + 1, child)) return true;
        }
        return false;
    }
    return dfsWildcard(word, pos + 1, node.children[ch - 'a']);
}

// Grid Backtracking with Trie Pruning (LC 212)
private void dfsGrid(char[][] board, int r, int c, TrieNode node, List<String> res) {
    char ch = board[r][c];
    if (ch == '#' || node.children[ch - 'a'] == null) return;
    TrieNode next = node.children[ch - 'a'];
    if (next.word != null) {
        res.add(next.word);
        next.word = null; // O(1) deduplication without HashSet
    }
    board[r][c] = '#';
    if (r > 0) dfsGrid(board, r - 1, c, next, res);
    if (r + 1 < board.length) dfsGrid(board, r + 1, c, next, res);
    if (c > 0) dfsGrid(board, r, c - 1, next, res);
    if (c + 1 < board[0].length) dfsGrid(board, r, c + 1, next, res);
    board[r][c] = ch; // restore on backtrack
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Interview Tricks &amp; Edge Cases</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Extract a Single walk() Helper:</strong> Both{" "}
                <code className="ds-code">search()</code> and{" "}
                <code className="ds-code">startsWith()</code> traverse identically — share{" "}
                <code className="ds-code">walk(s)</code> so the only difference is checking{" "}
                <code className="ds-code">cur != null &amp;&amp; cur.isEnd</code> vs{" "}
                <code className="ds-code">cur != null</code>.
              </li>
              <li>
                <strong className="ds-strong">Store String word at Terminal Nodes:</strong> Storing{" "}
                <code className="ds-code">cur.word = word</code> at{" "}
                <code className="ds-code">isEnd</code> eliminates{" "}
                <code className="ds-code">StringBuilder</code> push/pop overhead during autocomplete
                and Word Search II. Setting <code className="ds-code">next.word = null</code> after
                collection deduplicates results in <span className="tc tc-1">O(1)</span>.
              </li>
              <li>
                <strong className="ds-strong">Dynamic Alphabet Fallback:</strong> Fixed{" "}
                <code className="ds-code">new TrieNode[26]</code> assumes lowercase{" "}
                <code className="ds-code">&apos;a&apos;..&apos;z&apos;</code>. If inputs include
                uppercase letters, digits, or symbols, swap to{" "}
                <code className="ds-code">Map&lt;Character, TrieNode&gt; children = new HashMap&lt;&gt;()</code>.
              </li>
              <li>
                <strong className="ds-strong">Empty String &amp; Duplicate Inserts:</strong>{" "}
                Inserting <code className="ds-code">&quot;&quot;</code> marks{" "}
                <code className="ds-code">root.isEnd = true</code> cleanly; inserting the same word
                twice is idempotent.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Common Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Missing isEnd Check in search():</strong> Returning{" "}
                <code className="ds-code">cur != null</code> causes{" "}
                <code className="ds-code">search(&quot;ca&quot;)</code> to falsely return{" "}
                <code className="ds-code">true</code> when only{" "}
                <code className="ds-code">&quot;cat&quot;</code> was inserted.
              </li>
              <li>
                <strong className="ds-strong">Mutating root Directly:</strong> Always initialize a
                local <code className="ds-code">TrieNode cur = root</code> inside every method;
                advancing <code className="ds-code">root</code> corrupts all future queries.
              </li>
              <li>
                <strong className="ds-strong">Null Order in Wildcard DFS:</strong> Always check{" "}
                <code className="ds-code">if (node == null) return false;</code>{" "}
                <em>before</em> <code className="ds-code">if (pos == word.length()) return node.isEnd;</code>{" "}
                to avoid a <code className="ds-code">NullPointerException</code> on missing child
                branches.
              </li>
              <li>
                <strong className="ds-strong">Forgetting Grid Restore:</strong> In Word Search II,
                omitting <code className="ds-code">board[r][c] = ch</code> after the 4 recursive
                calls permanently blocks that cell for other paths.
              </li>
            </ul>
          </div>
        </>
      ),
    },

    /* ======================================================================
       SECTION 4: CANONICAL PROBLEMS
       ====================================================================== */
    {
      id: "trieProblems",
      labelText: "Canonical",
      labelColor: tokens.accent4,
      title: "Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={TRIE_PROBLEMS} accent={tokens.accent4} />,
    },
  ],
};
