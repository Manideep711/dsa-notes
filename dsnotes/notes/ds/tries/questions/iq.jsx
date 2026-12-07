import React from "react";
import { tokens } from "../../../../tokens";

export const trieQuestionsTab = {
  id: "trieQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    // ─── Question 01 ───────────────────────────────────────────────────────
    {
      id: "tq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "Replace Words (LC 648)",
      navLabel: "Replace Words",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given a <code className="ds-code">dictionary</code> of root words and a{" "}
            <code className="ds-code">sentence</code> of space-separated words, replace every
            derivative word in <code className="ds-code">sentence</code> with the{" "}
            <strong className="ds-strong">root</strong> that forms it. If a word can be
            replaced by more than one root, replace it with the{" "}
            <strong className="ds-strong">shortest root</strong>.
            <br />
            <strong className="ds-strong">Example:</strong>{" "}
            <code className="ds-code">dictionary = ["cat", "bat", "rat"]</code>,{" "}
            <code className="ds-code">sentence = "the cattle was rattled by the battery"</code>{" "}
            → <code className="ds-code">"the cat was rat by the bat"</code>.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">HASHSET (PREFIX SLICING) — O(N · L²)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Put all roots in a <code className="ds-code">HashSet</code>. For each word of
                length <code className="ds-code">L</code>, generate every prefix{" "}
                <code className="ds-code">word.substring(0, 1..L)</code> from shortest to
                longest and check membership. Building and hashing each substring costs{" "}
                <code className="ds-code">O(L)</code>, giving{" "}
                <span className="tc tc-bad">O(L²)</span> per word.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent5 }}>
                TRIE (EARLY STOP) — O(N · L)
              </h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Insert all dictionary roots into a Trie with{" "}
                <code className="ds-code">isEnd = true</code>. For each word, walk the Trie
                one character at a time from <code className="ds-code">root</code>: stop at
                the <strong className="ds-strong">very first</strong>{" "}
                <code className="ds-code">curr.isEnd == true</code>, or return the original
                word if a path is missing.
              </p>
            </div>
          </div>

          <div className="callout proof">
            <div className="callout-label">Core Intuition — Why Early Stop Guarantees Shortest Root</div>
            Because we traverse a word from index <code className="ds-code">0</code>{" "}
            (shortest prefix) toward index <code className="ds-code">L - 1</code>, the{" "}
            <strong className="ds-strong">first node</strong> where{" "}
            <code className="ds-code">curr.isEnd == true</code> is guaranteed to be the{" "}
            <strong className="ds-strong">shortest possible root prefix</strong>. Even if
            both <code className="ds-code">"c"</code> and <code className="ds-code">"cat"</code>{" "}
            exist in the dictionary, stopping immediately at <code className="ds-code">'c'</code>{" "}
            handles the tie-break automatically in <span className="tc tc-n">O(L)</span>.
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips &amp; Edge Cases</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Stop Immediately on <code className="ds-code">isEnd</code>:</strong>{" "}
                Do not keep walking to find a longer root. Return the accumulated prefix the
                moment <code className="ds-code">curr.isEnd == true</code>.
              </li>
              <li>
                <strong className="ds-strong">Partial Prefix Match:</strong>{" "}
                For <code className="ds-code">"by"</code> with root{" "}
                <code className="ds-code">"bat"</code>, <code className="ds-code">'b'</code>{" "}
                exists in the Trie, but <code className="ds-code">'y'</code> is missing under{" "}
                <code className="ds-code">'b'</code>. As soon as{" "}
                <code className="ds-code">curr.child[idx] == null</code>, break and return
                the original word <code className="ds-code">"by"</code>.
              </li>
              <li>
                <strong className="ds-strong">Avoid <code className="ds-code">String +</code> in Loops:</strong>{" "}
                Use <code className="ds-code">StringBuilder</code> to assemble both the
                matched prefix and the final sentence so concatenation stays{" "}
                <span className="tc tc-n">O(S)</span> instead of{" "}
                <span className="tc tc-bad">O(S²)</span>.
              </li>
            </ul>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 500 235" width="100%" style={{ maxWidth: 500, height: "auto" }}>
              {/* Edges */}
              <line x1="250" y1="28" x2="105" y2="78" stroke={tokens.accent5} strokeWidth="2.5" />
              <line x1="250" y1="28" x2="250" y2="78" stroke="#3f3f46" strokeWidth="2" />
              <line x1="250" y1="28" x2="395" y2="78" stroke="#3f3f46" strokeWidth="2" />

              <line x1="105" y1="78" x2="105" y2="128" stroke={tokens.accent5} strokeWidth="2.5" />
              <line x1="105" y1="128" x2="105" y2="178" stroke={tokens.accent5} strokeWidth="2.5" />

              <line x1="250" y1="78" x2="250" y2="128" stroke="#3f3f46" strokeWidth="2" />
              <line x1="250" y1="128" x2="250" y2="178" stroke="#3f3f46" strokeWidth="2" />

              <line x1="395" y1="78" x2="395" y2="128" stroke="#3f3f46" strokeWidth="2" />
              <line x1="395" y1="128" x2="395" y2="178" stroke="#3f3f46" strokeWidth="2" />

              {/* Nodes */}
              {[
                { x: 250, y: 28, lbl: "root", hi: true, end: false },
                { x: 105, y: 78, lbl: "c", hi: true, end: false },
                { x: 105, y: 128, lbl: "a", hi: true, end: false },
                { x: 105, y: 178, lbl: "t*", hi: true, end: true },
                { x: 250, y: 78, lbl: "b", hi: false, end: false },
                { x: 250, y: 128, lbl: "a", hi: false, end: false },
                { x: 250, y: 178, lbl: "t*", hi: false, end: true },
                { x: 395, y: 78, lbl: "r", hi: false, end: false },
                { x: 395, y: 128, lbl: "a", hi: false, end: false },
                { x: 395, y: 178, lbl: "t*", hi: false, end: true },
              ].map((n, i) => (
                <g key={i}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="18"
                    fill={n.hi ? `${tokens.accent5}22` : "#18181c"}
                    stroke={n.end ? tokens.accent5 : n.hi ? tokens.accent5 : "#3f3f46"}
                    strokeWidth={n.end ? "2.5" : "2"}
                    strokeDasharray={n.end && !n.hi ? "4 2" : undefined}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    fill={n.hi ? tokens.accent5 : "#e4e4e7"}
                    fontFamily="JetBrains Mono"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {n.lbl}
                  </text>
                </g>
              ))}

              {/* Annotations */}
              <text
                x="105"
                y="214"
                textAnchor="middle"
                fill={tokens.accent5}
                fontFamily="JetBrains Mono"
                fontSize="10"
                fontWeight="700"
              >
                isEnd=true → STOP! ("cattle" → "cat")
              </text>
              <text
                x="395"
                y="214"
                textAnchor="middle"
                fill="#a1a1aa"
                fontFamily="JetBrains Mono"
                fontSize="10"
              >
                * marks isEnd = true
              </text>
            </svg>
            <figcaption>
              Trie for ["cat", "bat", "rat"]: querying "cattle" stops as soon as it reaches
              t* (isEnd = true) and returns "cat" without inspecting "tle".
            </figcaption>
          </figure>

          <h3 className="ds-h3">
            Dry Run: <code className="ds-code">"the cattle was rattled by the battery"</code>
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Word</th>
                <th>Trie Traversal</th>
                <th>Stop Reason</th>
                <th>Output Word</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">"the"</code></td>
                <td><code className="ds-code">root → 't' (null)</code></td>
                <td>Missing child at depth 0</td>
                <td><code className="ds-code">"the"</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">"cattle"</code></td>
                <td><code className="ds-code">root → c → a → t</code></td>
                <td><span className="tc tc-1">curr.isEnd == true</span></td>
                <td><code className="ds-code">"cat"</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">"was"</code></td>
                <td><code className="ds-code">root → 'w' (null)</code></td>
                <td>Missing child at depth 0</td>
                <td><code className="ds-code">"was"</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">"rattled"</code></td>
                <td><code className="ds-code">root → r → a → t</code></td>
                <td><span className="tc tc-1">curr.isEnd == true</span></td>
                <td><code className="ds-code">"rat"</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">"by"</code></td>
                <td><code className="ds-code">root → b → 'y' (null)</code></td>
                <td>Missing child under <code className="ds-code">'b'</code></td>
                <td><code className="ds-code">"by"</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">"the"</code></td>
                <td><code className="ds-code">root → 't' (null)</code></td>
                <td>Missing child at depth 0</td>
                <td><code className="ds-code">"the"</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">"battery"</code></td>
                <td><code className="ds-code">root → b → a → t</code></td>
                <td><span className="tc tc-1">curr.isEnd == true</span></td>
                <td><code className="ds-code">"bat"</code></td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">TrieNode</span> {"{\n"}
              {"  "}<span className="type">TrieNode</span>[] child = <span className="kw">new</span> <span className="type">TrieNode</span>[<span className="num">26</span>];{"\n"}
              {"  "}<span className="kw">boolean</span> isEnd = <span className="kw">false</span>;{"\n"}
              {"}\n\n"}
              <span className="kw">class</span> <span className="type">Solution</span> {"{\n"}
              {"  "}<span className="type">TrieNode</span> root = <span className="kw">new</span> <span className="type">TrieNode</span>();{"\n\n"}
              {"  "}<span className="kw">private void</span> <span className="fn">insert</span>(<span className="type">String</span> word) {"{\n"}
              {"    "}<span className="type">TrieNode</span> curr = root;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; word.<span className="fn">length</span>(); i++) {"{\n"}
              {"      "}<span className="kw">int</span> idx = word.<span className="fn">charAt</span>(i) - <span className="str">'a'</span>;{"\n"}
              {"      "}<span className="kw">if</span> (curr.child[idx] == <span className="kw">null</span>) curr.child[idx] = <span className="kw">new</span> <span className="type">TrieNode</span>();{"\n"}
              {"      "}curr = curr.child[idx];{"\n"}
              {"    }\n"}
              {"    "}curr.isEnd = <span className="kw">true</span>;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">private</span> <span className="type">String</span> <span className="fn">findShortestRoot</span>(<span className="type">String</span> word) {"{\n"}
              {"    "}<span className="type">TrieNode</span> curr = root;{"\n"}
              {"    "}<span className="type">StringBuilder</span> prefix = <span className="kw">new</span> <span className="type">StringBuilder</span>();{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; word.<span className="fn">length</span>(); i++) {"{\n"}
              {"      "}<span className="kw">char</span> ch = word.<span className="fn">charAt</span>(i);{"\n"}
              {"      "}<span className="kw">int</span> idx = ch - <span className="str">'a'</span>;{"\n"}
              {"      "}<span className="kw">if</span> (curr.child[idx] == <span className="kw">null</span>) <span className="kw">return</span> word; <span className="cm">// no root prefix</span>{"\n"}
              {"      "}curr = curr.child[idx];{"\n"}
              {"      "}prefix.<span className="fn">append</span>(ch);{"\n"}
              {"      "}<span className="kw">if</span> (curr.isEnd) <span className="kw">return</span> prefix.<span className="fn">toString</span>(); <span className="cm">// early stop = shortest root</span>{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">return</span> word;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">public</span> <span className="type">String</span> <span className="fn">replaceWords</span>(<span className="type">List</span>&lt;<span className="type">String</span>&gt; dictionary, <span className="type">String</span> sentence) {"{\n"}
              {"    "}<span className="kw">for</span> (<span className="type">String</span> rootWord : dictionary) <span className="fn">insert</span>(rootWord);{"\n"}
              {"    "}<span className="type">String</span>[] words = sentence.<span className="fn">split</span>(<span className="str">" "</span>);{"\n"}
              {"    "}<span className="type">StringBuilder</span> res = <span className="kw">new</span> <span className="type">StringBuilder</span>();{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; words.length; i++) {"{\n"}
              {"      "}<span className="kw">if</span> (i &gt; <span className="num">0</span>) res.<span className="fn">append</span>(<span className="str">" "</span>);{"\n"}
              {"      "}res.<span className="fn">append</span>(<span className="fn">findShortestRoot</span>(words[i]));{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">return</span> res.<span className="fn">toString</span>();{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time Complexity</th>
                <th>Space Complexity</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>HashSet (Prefix Slicing)</td>
                <td><span className="tc tc-bad">O(M · K + N · L²)</span></td>
                <td><span className="tc tc-n">O(M · K + S)</span></td>
              </tr>
              <tr>
                <td>Trie (Early Stop on <code className="ds-code">isEnd</code>)</td>
                <td><span className="tc tc-n">O(M · K + N · L)</span></td>
                <td><span className="tc tc-n">O(M · K + S)</span></td>
              </tr>
            </tbody>
          </table>
          <p className="ds-p" style={{ color: "#64748b", fontSize: 13 }}>
            M = dictionary size, K = average root length, N = words in sentence, L = average word
            length, S = total sentence length.
          </p>
        </>
      ),
    },

    // ─── Question 02 ───────────────────────────────────────────────────────
    {
      id: "tq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Maximum XOR With an Element From Array (LC 1707 — Hard)",
      navLabel: "Max XOR ≤ m (LC 1707)",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an integer array <code className="ds-code">nums</code> and a 2D array{" "}
            <code className="ds-code">queries</code> where{" "}
            <code className="ds-code">queries[i] = [x_i, m_i]</code>, return an array{" "}
            <code className="ds-code">answer</code> where{" "}
            <code className="ds-code">answer[i]</code> is the{" "}
            <strong className="ds-strong">maximum value</strong> of{" "}
            <code className="ds-code">x_i ^ nums[j]</code> such that{" "}
            <code className="ds-code">nums[j] &lt;= m_i</code>. If no element in{" "}
            <code className="ds-code">nums</code> satisfies{" "}
            <code className="ds-code">nums[j] &lt;= m_i</code>,{" "}
            <code className="ds-code">answer[i] = -1</code>.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">BRUTE FORCE — O(Q · N)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                For each query <code className="ds-code">[x_i, m_i]</code>, scan all{" "}
                <code className="ds-code">N</code> elements of{" "}
                <code className="ds-code">nums</code>, skip any{" "}
                <code className="ds-code">nums[j] &gt; m_i</code>, and take the maximum{" "}
                <code className="ds-code">x_i ^ nums[j]</code>. With{" "}
                <code className="ds-code">N, Q ≤ 10⁵</code>, this hits{" "}
                <span className="tc tc-bad">10¹⁰ ops (TLE)</span>.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent5 }}>
                OFFLINE QUERIES + BITWISE TRIE
              </h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                If we insert all of <code className="ds-code">nums</code> upfront (like LC 421),
                the Trie might pick a number <code className="ds-code">&gt; m_i</code>. Instead,{" "}
                <strong className="ds-strong">sort <code className="ds-code">nums</code></strong>{" "}
                and <strong className="ds-strong">sort queries by <code className="ds-code">m_i</code></strong>,
                inserting only elements <code className="ds-code">&lt;= m_i</code> before
                answering each query!
              </p>
            </div>
          </div>

          <div className="callout proof">
            <div className="callout-label">Core Intuition — Monotonic Trie Growth</div>
            Because queries are processed in ascending order of{" "}
            <code className="ds-code">m_i</code>, the set of valid numbers{" "}
            <code className="ds-code">{"{nums[j] : nums[j] <= m_i}"}</code> only{" "}
            <strong className="ds-strong">grows</strong> — we never need to delete from the
            Trie. A single pointer <code className="ds-code">ptr</code> advances through sorted{" "}
            <code className="ds-code">nums</code>, inserting each element{" "}
            <strong className="ds-strong">at most once</strong> across all{" "}
            <code className="ds-code">Q</code> queries.
          </div>

          <ol className="ds-steps">
            <li>
              <div>
                Sort <code className="ds-code">nums</code> in ascending order.
              </div>
            </li>
            <li>
              <div>
                Tag each query with its original index:{" "}
                <code className="ds-code">[x_i, m_i, i]</code>, then sort by{" "}
                <code className="ds-code">m_i</code> ascending.
              </div>
            </li>
            <li>
              <div>
                Maintain <code className="ds-code">ptr = 0</code> and an empty{" "}
                <code className="ds-code">BitTrie</code>. For each query{" "}
                <code className="ds-code">(x, m, idx)</code>:
              </div>
            </li>
            <li>
              <div>
                Insert <code className="ds-code">nums[ptr]</code> while{" "}
                <code className="ds-code">ptr &lt; n &amp;&amp; nums[ptr] &lt;= m</code>,
                incrementing <code className="ds-code">ptr++</code>.
              </div>
            </li>
            <li>
              <div>
                If <code className="ds-code">ptr == 0</code> (Trie is empty), set{" "}
                <code className="ds-code">ans[idx] = -1</code>; else set{" "}
                <code className="ds-code">ans[idx] = trie.maxXor(x)</code>.
              </div>
            </li>
          </ol>

          <div className="trick-box">
            <div className="trick-title">Interview Tips &amp; Pitfalls</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Guard the Empty Trie (<code className="ds-code">-1</code>):</strong>{" "}
                If the smallest element in <code className="ds-code">nums</code> is already{" "}
                <code className="ds-code">&gt; m_i</code>, then{" "}
                <code className="ds-code">ptr == 0</code>. Never call{" "}
                <code className="ds-code">maxXor(x)</code> on an empty Trie or you will hit a{" "}
                <code className="ds-code">NullPointerException</code>!
              </li>
              <li>
                <strong className="ds-strong">Safe Comparator:</strong>{" "}
                Sort offline queries with{" "}
                <code className="ds-code">Integer.compare(a[1], b[1])</code> instead of{" "}
                <code className="ds-code">a[1] - b[1]</code> to avoid integer overflow habits.
              </li>
              <li>
                <strong className="ds-strong">Bit Range <code className="ds-code">30</code> → <code className="ds-code">0</code>:</strong>{" "}
                Since <code className="ds-code">0 &lt;= nums[j], x_i &lt;= 10⁹ &lt; 2³⁰</code>,
                checking bits <code className="ds-code">30</code> down to{" "}
                <code className="ds-code">0</code> (31 bits) is sufficient and skips the sign
                bit.
              </li>
            </ul>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 195" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              {/* Sorted nums box */}
              <rect x="14" y="20" width="150" height="62" rx="8" fill="#18181c" stroke="#3f3f46" strokeWidth="1.5" />
              <text x="89" y="40" textAnchor="middle" fill="#a1a1aa" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">
                1. SORTED nums
              </text>
              <text x="89" y="60" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="11">
                [0, 1, 2, 3, 4]
              </text>
              <text x="89" y="75" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="10">
                ptr advances →
              </text>

              {/* Sorted queries box */}
              <rect x="14" y="106" width="150" height="74" rx="8" fill="#18181c" stroke="#3f3f46" strokeWidth="1.5" />
              <text x="89" y="125" textAnchor="middle" fill="#a1a1aa" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">
                2. SORTED QUERIES (m_i)
              </text>
              <text x="89" y="143" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="10">
                (x=3, m=1, id=0)
              </text>
              <text x="89" y="158" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="10">
                (x=1, m=3, id=1)
              </text>
              <text x="89" y="173" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="10">
                (x=5, m=6, id=2)
              </text>

              {/* Arrows to pipeline */}
              <line x1="164" y1="51" x2="215" y2="85" stroke={tokens.accent5} strokeWidth="2" />
              <line x1="164" y1="143" x2="215" y2="105" stroke={tokens.accent5} strokeWidth="2" />

              {/* BitTrie stages */}
              <rect x="215" y="34" width="175" height="126" rx="10" fill={`${tokens.accent5}14`} stroke={tokens.accent5} strokeWidth="2" />
              <text x="302" y="56" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">
                3. BITWISE TRIE
              </text>
              <text x="302" y="80" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="10">
                m=1: insert {`{0, 1}`}
              </text>
              <text x="302" y="103" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="10">
                m=3: insert {`{2, 3}`}
              </text>
              <text x="302" y="126" textAnchor="middle" fill="#e4e4e7" fontFamily="JetBrains Mono" fontSize="10">
                m=6: insert {`{4}`}
              </text>
              <text x="302" y="148" textAnchor="middle" fill="#a1a1aa" fontFamily="JetBrains Mono" fontSize="9.5">
                all elements in Trie ≤ m_i
              </text>

              {/* Arrow to ans */}
              <line x1="390" y1="97" x2="425" y2="97" stroke={tokens.accent5} strokeWidth="2" />

              {/* Answer box */}
              <rect x="425" y="52" width="102" height="90" rx="8" fill="#18181c" stroke="#3f3f46" strokeWidth="1.5" />
              <text x="476" y="72" textAnchor="middle" fill="#a1a1aa" fontFamily="JetBrains Mono" fontSize="10" fontWeight="700">
                4. ans[id]
              </text>
              <text x="476" y="94" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">
                ans[0] = 3
              </text>
              <text x="476" y="112" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">
                ans[1] = 3
              </text>
              <text x="476" y="130" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">
                ans[2] = 7
              </text>
            </svg>
            <figcaption>
              Offline Query Pipeline: sorting both nums and queries lets the Bitwise Trie grow
              monotonically without ever deleting elements.
            </figcaption>
          </figure>

          <h3 className="ds-h3">
            Dry Run: <code className="ds-code">nums = [0, 1, 2, 3, 4]</code>,{" "}
            <code className="ds-code">queries = [[3,1], [1,3], [5,6]]</code>
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Sorted Query <code className="ds-code">(x, m, id)</code></th>
                <th>Newly Inserted</th>
                <th>Trie Contents</th>
                <th>Best Partner</th>
                <th>Result <code className="ds-code">ans[id]</code></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">(3, 1, id=0)</code></td>
                <td><code className="ds-code">0, 1</code> (<code className="ds-code">ptr=2</code>)</td>
                <td><code className="ds-code">{"{0, 1}"}</code></td>
                <td><code className="ds-code">0 (000)</code></td>
                <td><code className="ds-code">ans[0] = 3 ^ 0 = 3</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">(1, 3, id=1)</code></td>
                <td><code className="ds-code">2, 3</code> (<code className="ds-code">ptr=4</code>)</td>
                <td><code className="ds-code">{"{0, 1, 2, 3}"}</code></td>
                <td><code className="ds-code">2 (010)</code></td>
                <td><code className="ds-code">ans[1] = 1 ^ 2 = 3</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">(5, 6, id=2)</code></td>
                <td><code className="ds-code">4</code> (<code className="ds-code">ptr=5</code>)</td>
                <td><code className="ds-code">{"{0, 1, 2, 3, 4}"}</code></td>
                <td><code className="ds-code">2 (010)</code></td>
                <td><span className="tc tc-1">ans[2] = 5 ^ 2 = 7</span></td>
              </tr>
            </tbody>
          </table>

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
              {"  "}<span className="kw">int</span> <span className="fn">maxXor</span>(<span className="kw">int</span> x) {"{\n"}
              {"    "}<span className="type">BitTrie</span> curr = <span className="kw">this</span>;{"\n"}
              {"    "}<span className="kw">int</span> res = <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">30</span>; i &gt;= <span className="num">0</span>; i--) {"{\n"}
              {"      "}<span className="kw">int</span> bit = (x &gt;&gt; i) &amp; <span className="num">1</span>;{"\n"}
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
              {"}\n\n"}
              <span className="kw">class</span> <span className="type">Solution</span> {"{\n"}
              {"  "}<span className="kw">public int</span>[] <span className="fn">maximizeXor</span>(<span className="kw">int</span>[] nums, <span className="kw">int</span>[][] queries) {"{\n"}
              {"    "}<span className="type">Arrays</span>.<span className="fn">sort</span>(nums);{"\n"}
              {"    "}<span className="kw">int</span> q = queries.length;{"\n"}
              {"    "}<span className="kw">int</span>[][] offline = <span className="kw">new int</span>[q][<span className="num">3</span>]; <span className="cm">// [x_i, m_i, originalIdx]</span>{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; q; i++) {"{\n"}
              {"      "}offline[i][<span className="num">0</span>] = queries[i][<span className="num">0</span>];{"\n"}
              {"      "}offline[i][<span className="num">1</span>] = queries[i][<span className="num">1</span>];{"\n"}
              {"      "}offline[i][<span className="num">2</span>] = i;{"\n"}
              {"    }\n"}
              {"    "}<span className="type">Arrays</span>.<span className="fn">sort</span>(offline, (a, b) -&gt; <span className="type">Integer</span>.<span className="fn">compare</span>(a[<span className="num">1</span>], b[<span className="num">1</span>]));{"\n\n"}
              {"    "}<span className="type">BitTrie</span> root = <span className="kw">new</span> <span className="type">BitTrie</span>();{"\n"}
              {"    "}<span className="kw">int</span>[] ans = <span className="kw">new int</span>[q];{"\n"}
              {"    "}<span className="kw">int</span> ptr = <span className="num">0</span>, n = nums.length;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span>[] query : offline) {"{\n"}
              {"      "}<span className="kw">int</span> x = query[<span className="num">0</span>], m = query[<span className="num">1</span>], idx = query[<span className="num">2</span>];{"\n"}
              {"      "}<span className="kw">while</span> (ptr &lt; n &amp;&amp; nums[ptr] &lt;= m) {"{\n"}
              {"        "}root.<span className="fn">insert</span>(nums[ptr++]);{"\n"}
              {"      }\n"}
              {"      "}ans[idx] = (ptr == <span className="num">0</span>) ? -<span className="num">1</span> : root.<span className="fn">maxXor</span>(x);{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">return</span> ans;{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time Complexity</th>
                <th>Space Complexity</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Brute Force</td>
                <td><span className="tc tc-bad">O(Q · N)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Offline Queries + Bitwise Trie</td>
                <td><span className="tc tc-nlogn">O(N log N + Q log Q + 31(N + Q))</span></td>
                <td><span className="tc tc-n">O(31 · N + Q)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
