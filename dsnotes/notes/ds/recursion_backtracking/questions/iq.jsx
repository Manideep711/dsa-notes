import React from "react";
import { tokens } from "../../../../tokens";

export const btQuestionsTab = {
  id: "btQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    // ─── Question 01 ────────────────────────────────────────────────────────
    {
      id: "btiq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "Subsets & Permutations (with Duplicates)",
      navLabel: "Subsets & Permutations",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an integer array <code className="ds-code">nums</code> (first with unique elements, then with duplicates):
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li><strong className="ds-strong">Subsets / Subsets II (LC 78 / 90):</strong> Return all unique subsets (the power set).</li>
              <li><strong className="ds-strong">Permutations / Permutations II (LC 46 / 47):</strong> Return all unique arrangements of length <code className="ds-code">n</code>.</li>
            </ul>
          </div>

          <h3 className="ds-h3">Decision-Space Intuition — Subsets vs Permutations</h3>
          <p className="ds-p">
            Both problems explore a recursion tree with <strong className="ds-strong">Choose → Explore → Unchoose</strong>,
            but their decision spaces are fundamentally different:
          </p>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent2}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>Subsets (Pick / No-Pick)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                At each index <code className="ds-code">i</code>, you have <strong className="ds-strong">2 choices</strong>:
                include <code className="ds-code">nums[i]</code> or skip it. Order does not matter, so index always moves forward (<code className="ds-code">i + 1</code>). Total leaves = <code className="ds-code">2ⁿ</code>.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent}` }}>
              <h4 className="ds-h4">Permutations (Slot Filling)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Order matters! At each step, any unused element can be placed next. Level 0 has <code className="ds-code">n</code> choices,
                level 1 has <code className="ds-code">n - 1</code>, …, giving <code className="ds-code">n!</code> leaves.
              </p>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 640 235">
              {/* Left: Subsets II tree for [1, 2, 2] */}
              <text x="155" y="18" textAnchor="middle" fill={tokens.accent2} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                SUBSETS II: [1, 2, 2] (Skip Dupes on No-Pick)
              </text>
              <line x1="155" y1="42" x2="80" y2="90" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="155" y1="42" x2="230" y2="90" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="80" y1="108" x2="45" y2="156" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="80" y1="108" x2="115" y2="156" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="45" y1="174" x2="30" y2="212" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="45" y1="174" x2="68" y2="212" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="230" y1="108" x2="195" y2="156" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="230" y1="108" x2="265" y2="156" stroke="#252b3d" strokeWidth="1.5" />

              <rect x="135" y="28" width="40" height="22" rx="5" fill="#1a1f2e" stroke="#3b82f6" />
              <text x="155" y="43" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="JetBrains Mono">[]</text>
              <text x="102" y="65" fill="#10b981" fontSize="9" fontFamily="JetBrains Mono">+1</text>
              <text x="200" y="65" fill="#f43f5e" fontSize="9" fontFamily="JetBrains Mono">skip 1</text>

              <rect x="60" y="88" width="40" height="22" rx="5" fill="#1a1f2e" stroke="#3b82f6" />
              <text x="80" y="103" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="JetBrains Mono">[1]</text>
              <rect x="210" y="88" width="40" height="22" rx="5" fill="#1a1f2e" stroke="#3b82f6" />
              <text x="230" y="103" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="JetBrains Mono">[]</text>

              <rect x="23" y="154" width="44" height="22" rx="5" fill="#1a1f2e" stroke="#10b981" />
              <text x="45" y="169" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">[1,2]</text>
              <rect x="92" y="154" width="46" height="22" rx="5" fill="#1a1f2e" stroke="#f43f5e" />
              <text x="115" y="169" textAnchor="middle" fill="#f43f5e" fontSize="9" fontFamily="JetBrains Mono">skip all 2s</text>

              <rect x="6" y="206" width="48" height="20" rx="5" fill="#10251e" stroke="#10b981" />
              <text x="30" y="220" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="JetBrains Mono">[1,2,2]</text>
              <rect x="58" y="206" width="38" height="20" rx="5" fill="#10251e" stroke="#10b981" />
              <text x="77" y="220" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="JetBrains Mono">[1,2]</text>

              <rect x="175" y="154" width="40" height="22" rx="5" fill="#1a1f2e" stroke="#10b981" />
              <text x="195" y="169" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">[2]</text>
              <rect x="242" y="154" width="46" height="22" rx="5" fill="#1a1f2e" stroke="#f43f5e" />
              <text x="265" y="169" textAnchor="middle" fill="#f43f5e" fontSize="9" fontFamily="JetBrains Mono">[]</text>

              {/* Divider */}
              <line x1="320" y1="12" x2="320" y2="225" stroke="#27272a" strokeDasharray="4 4" />

              {/* Right: Permutations II tree for [1, 1, 2] */}
              <text x="480" y="18" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                PERMUTATIONS II: [1, 1, 2] (Prune Same-Level Dupe)
              </text>
              <line x1="480" y1="44" x2="380" y2="94" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="480" y1="44" x2="480" y2="94" stroke="#ef4444" strokeDasharray="3 3" strokeWidth="1.5" />
              <line x1="480" y1="44" x2="580" y2="94" stroke="#252b3d" strokeWidth="1.5" />

              <rect x="460" y="28" width="40" height="22" rx="5" fill="#1a1f2e" stroke={tokens.accent} />
              <text x="480" y="43" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="JetBrains Mono">[]</text>

              <rect x="355" y="92" width="50" height="22" rx="5" fill="#1a1f2e" stroke="#10b981" />
              <text x="380" y="107" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">[1₀]</text>

              <rect x="448" y="92" width="64" height="22" rx="5" fill="#2a1215" stroke="#ef4444" />
              <text x="480" y="107" textAnchor="middle" fill="#ef4444" fontSize="9" fontFamily="JetBrains Mono">[1₁] PRUNE</text>

              <rect x="555" y="92" width="50" height="22" rx="5" fill="#1a1f2e" stroke="#10b981" />
              <text x="580" y="107" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">[2₂]</text>

              <line x1="380" y1="114" x2="352" y2="160" stroke="#252b3d" strokeWidth="1.5" />
              <line x1="380" y1="114" x2="408" y2="160" stroke="#252b3d" strokeWidth="1.5" />
              <rect x="330" y="160" width="44" height="22" rx="5" fill="#10251e" stroke="#10b981" />
              <text x="352" y="175" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="JetBrains Mono">[1,1,2]</text>
              <rect x="386" y="160" width="44" height="22" rx="5" fill="#10251e" stroke="#10b981" />
              <text x="408" y="175" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="JetBrains Mono">[1,2,1]</text>

              <line x1="580" y1="114" x2="580" y2="160" stroke="#252b3d" strokeWidth="1.5" />
              <rect x="558" y="160" width="44" height="22" rx="5" fill="#10251e" stroke="#10b981" />
              <text x="580" y="175" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="JetBrains Mono">[2,1,1]</text>
              <text x="580" y="200" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">2nd 1 pruned at lvl 1</text>
            </svg>
            <figcaption>
              Sorting puts duplicates side-by-side. Subsets II skips all duplicate values on the <em>no-pick</em> branch;
              Permutations II prunes duplicate choices at the <em>same tree level</em> using <code className="ds-code">used[]</code>.
            </figcaption>
          </div>

          <h3 className="ds-h3">Core Intuition &amp; Duplicate Pruning Tricks</h3>
          <div className="callout warn">
            <div className="callout-label">Java Reference Trap — Why <code className="ds-code">res.add(cur)</code> Returns All Empty Lists</div>
            In Java, <code className="ds-code">cur</code> is a mutable <code className="ds-code">ArrayList</code> on the heap.
            If you write <code className="ds-code">res.add(cur)</code>, every entry in <code className="ds-code">res</code> points to the
            exact same object. By the time backtracking finishes, <code className="ds-code">cur</code> is empty — so <code className="ds-code">res</code> becomes
            <code className="ds-code">[[], [], [], ...]</code>! Always store a deep snapshot: <code className="ds-code">res.add(new ArrayList&lt;&gt;(cur))</code>.
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Handling Duplicates Cleanly</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Always remove by index, not value:</strong> Use{" "}
                <code className="ds-code">cur.remove(cur.size() - 1)</code> on backtrack. Removing by value can delete the wrong occurrence if duplicates exist.
              </li>
              <li>
                <strong className="ds-strong">Subsets II rule:</strong> Sort first. Pick <code className="ds-code">nums[idx]</code> normally.
                Before the <em>no-pick</em> call, advance <code className="ds-code">idx</code> past all equal elements:{" "}
                <code className="ds-code">while (idx + 1 &lt; nums.length &amp;&amp; nums[idx] == nums[idx + 1]) idx++;</code>.
                If you decide not to pick a value, you must skip <em>all</em> copies of it in that branch.
              </li>
              <li>
                <strong className="ds-strong">Permutations II rule:</strong> <code className="ds-code">cur.contains(nums[i])</code> fails with duplicates
                because it cannot tell <code className="ds-code">1₀</code> apart from <code className="ds-code">1₁</code>! Track by{" "}
                <strong className="ds-strong">index</strong> with <code className="ds-code">boolean[] used</code>, sort <code className="ds-code">nums</code>, and prune with:{" "}
                <code className="ds-code">if (i &gt; 0 &amp;&amp; nums[i] == nums[i - 1] &amp;&amp; !used[i - 1]) continue;</code>.
              </li>
            </ul>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run — Permutations II on sorted nums = [1, 1, 2]</div>
            <table className="ds-tbl" style={{ margin: 0, fontSize: 12 }}>
              <thead>
                <tr><th>Depth</th><th>cur</th><th>used[]</th><th>Loop i</th><th>Check</th><th>Action</th></tr>
              </thead>
              <tbody>
                {[
                  ["0", "[]", "[F,F,F]", "i=0 (1)", "used[0]=F", "Pick 1₀ → recurse"],
                  ["1", "[1]", "[T,F,F]", "i=1 (1)", "nums[1]==nums[0], used[0]=T", "Allowed! Pick 1₁ → recurse"],
                  ["2", "[1,1]", "[T,T,F]", "i=2 (2)", "used[2]=F", "Pick 2 → [1,1,2] ✓"],
                  ["1", "[1]", "[T,F,F]", "i=2 (2)", "used[2]=F", "Pick 2 → [1,2,1] ✓"],
                  ["0", "[]", "[F,F,F]", "i=1 (1)", "nums[1]==nums[0] && !used[0]", "PRUNE (same-level dupe)"],
                  ["0", "[]", "[F,F,F]", "i=2 (2)", "used[2]=F", "Pick 2 → yields [2,1,1] ✓"],
                ].map(([d, cur, u, i, chk, act], idx) => (
                  <tr key={idx}>
                    <td style={{ color: tokens.accent5 }}>{d}</td>
                    <td><code className="ds-code">{cur}</code></td>
                    <td style={{ color: "#94a3b8" }}>{u}</td>
                    <td><code className="ds-code">{i}</code></td>
                    <td style={{ color: "#c8d3e0", fontSize: 11 }}>{chk}</td>
                    <td style={{ color: act.includes("PRUNE") ? tokens.danger : tokens.accent3, fontSize: 11 }}>{act}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="cm">// 1) Subsets II (LC 90) — Pick / No-Pick with Duplicate Skipping</span>
<span class="kw">public</span> <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">Integer</span>&gt;&gt; <span class="fn">subsetsWithDup</span>(<span class="kw">int</span>[] nums) {
    <span class="type">Arrays</span>.<span class="fn">sort</span>(nums);
    <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">Integer</span>&gt;&gt; res = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
    <span class="fn">subHelper</span>(<span class="num">0</span>, nums, <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;(), res);
    <span class="kw">return</span> res;
}
<span class="kw">private void</span> <span class="fn">subHelper</span>(<span class="kw">int</span> idx, <span class="kw">int</span>[] nums, <span class="type">List</span>&lt;<span class="type">Integer</span>&gt; cur, <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">Integer</span>&gt;&gt; res) {
    <span class="kw">if</span> (idx == nums.length) {
        res.<span class="fn">add</span>(<span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;(cur)); <span class="cm">// deep copy!</span>
        <span class="kw">return</span>;
    }
    <span class="cm">// Pick nums[idx]</span>
    cur.<span class="fn">add</span>(nums[idx]);
    <span class="fn">subHelper</span>(idx + <span class="num">1</span>, nums, cur, res);
    cur.<span class="fn">remove</span>(cur.<span class="fn">size</span>() - <span class="num">1</span>); <span class="cm">// unchoose last index</span>

    <span class="cm">// No-Pick: skip all duplicates of nums[idx]</span>
    <span class="kw">while</span> (idx + <span class="num">1</span> &lt; nums.length &amp;&amp; nums[idx] == nums[idx + <span class="num">1</span>]) idx++;
    <span class="fn">subHelper</span>(idx + <span class="num">1</span>, nums, cur, res);
}

<span class="cm">// 2) Permutations II (LC 47) — Index-Based used[] + Same-Level Pruning</span>
<span class="kw">public</span> <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">Integer</span>&gt;&gt; <span class="fn">permuteUnique</span>(<span class="kw">int</span>[] nums) {
    <span class="type">Arrays</span>.<span class="fn">sort</span>(nums);
    <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">Integer</span>&gt;&gt; res = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
    <span class="fn">permHelper</span>(nums, <span class="kw">new boolean</span>[nums.length], <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;(), res);
    <span class="kw">return</span> res;
}
<span class="kw">private void</span> <span class="fn">permHelper</span>(<span class="kw">int</span>[] nums, <span class="kw">boolean</span>[] used, <span class="type">List</span>&lt;<span class="type">Integer</span>&gt; cur, <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">Integer</span>&gt;&gt; res) {
    <span class="kw">if</span> (cur.<span class="fn">size</span>() == nums.length) {
        res.<span class="fn">add</span>(<span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;(cur));
        <span class="kw">return</span>;
    }
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; nums.length; i++) {
        <span class="kw">if</span> (used[i]) <span class="kw">continue</span>;
        <span class="kw">if</span> (i &gt; <span class="num">0</span> &amp;&amp; nums[i] == nums[i - <span class="num">1</span>] &amp;&amp; !used[i - <span class="num">1</span>]) <span class="kw">continue</span>;
        used[i] = <span class="kw">true</span>;
        cur.<span class="fn">add</span>(nums[i]);
        <span class="fn">permHelper</span>(nums, used, cur, res);
        cur.<span class="fn">remove</span>(cur.<span class="fn">size</span>() - <span class="num">1</span>);
        used[i] = <span class="kw">false</span>;
    }
}`}} /></pre>

          <table className="ds-tbl">
            <thead><tr><th>Problem</th><th>Time Complexity</th><th>Space (Auxiliary)</th></tr></thead>
            <tbody>
              <tr>
                <td>Subsets / Subsets II</td>
                <td><span className="tc tc-bad">O(n · 2ⁿ)</span></td>
                <td><span className="tc tc-n">O(n)</span> recursion stack</td>
              </tr>
              <tr>
                <td>Permutations / Permutations II</td>
                <td><span className="tc tc-bad">O(n · n!)</span></td>
                <td><span className="tc tc-n">O(n)</span> <code className="ds-code">used[]</code> + stack</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 02 ────────────────────────────────────────────────────────
    {
      id: "btiq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "N-Queens (LC 51)",
      navLabel: "N-Queens",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Place <code className="ds-code">n</code> queens on an <code className="ds-code">n × n</code> chessboard such that
            no two queens attack each other (no shared row, column, or diagonal). Return all distinct board configurations.
          </div>

          <h3 className="ds-h3">Core Intuition — One Queen Per Column</h3>
          <p className="ds-p">
            If you try placing queens at arbitrary <code className="ds-code">(r, c)</code> cells, the search space explodes to{" "}
            <code className="ds-code">C(n², n)</code>. Instead, notice a fundamental constraint: every column must contain{" "}
            <strong className="ds-strong">exactly one queen</strong>. So let recursion advance column-by-column (<code className="ds-code">col = 0 → n-1</code>),
            and at each column loop over <code className="ds-code">row = 0 → n-1</code>.
          </p>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 540 205">
              {/* 4x4 valid board */}
              {[0, 1, 2, 3].map((r) =>
                [0, 1, 2, 3].map((c) => {
                  const isDark = (r + c) % 2 === 1;
                  const isQ = (r === 1 && c === 0) || (r === 3 && c === 1) || (r === 0 && c === 2) || (r === 2 && c === 3);
                  return (
                    <g key={`${r}-${c}`}>
                      <rect
                        x={24 + c * 40}
                        y={18 + r * 40}
                        width="40"
                        height="40"
                        fill={isQ ? "#2a121b" : isDark ? "#141824" : "#1c2233"}
                        stroke={isQ ? tokens.accent5 : "#252b3d"}
                        strokeWidth={isQ ? "1.6" : "1"}
                      />
                      {isQ && (
                        <text
                          x={24 + c * 40 + 20}
                          y={18 + r * 40 + 26}
                          textAnchor="middle"
                          fill={tokens.accent5}
                          fontSize="18"
                          fontFamily="JetBrains Mono"
                          fontWeight="700"
                        >
                          Q
                        </text>
                      )}
                    </g>
                  );
                })
              )}
              <text x="104" y="195" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">
                Col 0..3 → [1, 3, 0, 2]
              </text>

              {/* Right: O(1) diagonal hashing explanation */}
              <rect x="215" y="18" width="305" height="160" rx="8" fill="#0f131d" stroke="#252b3d" strokeWidth="1.4" />
              <text x="367" y="42" textAnchor="middle" fill={tokens.accent5} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                PRUNING: 3 LEFTWARD CHECKS OR O(1) HASH
              </text>
              <text x="232" y="68" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono">
                1. Row check:       rowUsed[r]
              </text>
              <text x="232" y="94" fill={tokens.accent2} fontSize="11" fontFamily="JetBrains Mono">
                2. / Anti-diag:     antiDiag[r + c]
              </text>
              <text x="232" y="120" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono">
                3. \ Main-diag:     mainDiag[r - c + n - 1]
              </text>
              <text x="232" y="154" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">
                Right columns are empty → never check right!
              </text>
            </svg>
            <figcaption>
              Filling columns left-to-right eliminates column conflicts automatically.
              Only rows and diagonals to the left can contain previously placed queens.
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Pruning &amp; O(1) Diagonal Hashing</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Why only 3 directions?</strong> Because we place queens strictly from <code className="ds-code">col = 0</code> to{" "}
                <code className="ds-code">col = n - 1</code>, there are zero queens in columns <code className="ds-code">&gt; col</code> and zero other queens in the current column.
              </li>
              <li>
                <strong className="ds-strong">O(n) scan → O(1) lookup:</strong> Every cell on a <code className="ds-code">/</code> anti-diagonal shares the same{" "}
                <code className="ds-code">r + c</code> sum. Every cell on a <code className="ds-code">\</code> main-diagonal shares the same{" "}
                <code className="ds-code">r - c</code> difference (shift by <code className="ds-code">+ (n - 1)</code> so array indices stay non-negative).
              </li>
            </ul>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run — 4-Queens (Finding First Valid Board)</div>
            <table className="ds-tbl" style={{ margin: 0, fontSize: 12 }}>
              <thead>
                <tr><th>col</th><th>Row tried</th><th>Safe?</th><th>State / Action</th></tr>
              </thead>
              <tbody>
                {[
                  ["0", "row 0", "✓", "Place Q at (0,0) → recurse col 1"],
                  ["1", "row 0, 1", "✗", "Row 0 & main-diag attack (0,0)"],
                  ["1", "row 2", "✓", "Place Q at (2,1) → recurse col 2"],
                  ["2", "row 0..3", "✗", "All 4 rows attacked! Backtrack to col 1"],
                  ["1", "row 3", "✓", "Place Q at (3,1) → recurse col 2 → col 3 stuck → Backtrack to col 0"],
                  ["0", "row 1", "✓", "Place Q at (1,0) → (3,1) → (0,2) → (2,3) ✓ Solution!"],
                ].map(([c, r, s, a], idx) => (
                  <tr key={idx}>
                    <td style={{ color: tokens.accent5 }}>{c}</td>
                    <td><code className="ds-code">{r}</code></td>
                    <td style={{ color: s === "✓" ? tokens.accent3 : tokens.danger }}>{s}</td>
                    <td style={{ color: "#c8d3e0", fontSize: 11 }}>{a}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public</span> <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">String</span>&gt;&gt; <span class="fn">solveNQueens</span>(<span class="kw">int</span> n) {
        <span class="kw">char</span>[][] board = <span class="kw">new char</span>[n][n];
        <span class="kw">for</span> (<span class="kw">char</span>[] row : board) <span class="type">Arrays</span>.<span class="fn">fill</span>(row, <span class="str">'.'</span>);

        <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">String</span>&gt;&gt; res = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
        <span class="kw">boolean</span>[] rowUsed  = <span class="kw">new boolean</span>[n];
        <span class="kw">boolean</span>[] antiDiag = <span class="kw">new boolean</span>[<span class="num">2</span> * n - <span class="num">1</span>]; <span class="cm">// r + c</span>
        <span class="kw">boolean</span>[] mainDiag = <span class="kw">new boolean</span>[<span class="num">2</span> * n - <span class="num">1</span>]; <span class="cm">// r - c + n - 1</span>

        <span class="fn">solve</span>(<span class="num">0</span>, n, board, rowUsed, antiDiag, mainDiag, res);
        <span class="kw">return</span> res;
    }

    <span class="kw">private void</span> <span class="fn">solve</span>(<span class="kw">int</span> col, <span class="kw">int</span> n, <span class="kw">char</span>[][] board,
                       <span class="kw">boolean</span>[] rowUsed, <span class="kw">boolean</span>[] antiDiag, <span class="kw">boolean</span>[] mainDiag,
                       <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">String</span>&gt;&gt; res) {
        <span class="kw">if</span> (col == n) {
            res.<span class="fn">add</span>(<span class="fn">construct</span>(board));
            <span class="kw">return</span>;
        }
        <span class="kw">for</span> (<span class="kw">int</span> row = <span class="num">0</span>; row &lt; n; row++) {
            <span class="kw">int</span> aIdx = row + col;
            <span class="kw">int</span> mIdx = row - col + n - <span class="num">1</span>;
            <span class="kw">if</span> (rowUsed[row] || antiDiag[aIdx] || mainDiag[mIdx]) <span class="kw">continue</span>;

            <span class="cm">// Choose</span>
            board[row][col] = <span class="str">'Q'</span>;
            rowUsed[row] = antiDiag[aIdx] = mainDiag[mIdx] = <span class="kw">true</span>;

            <span class="cm">// Explore</span>
            <span class="fn">solve</span>(col + <span class="num">1</span>, n, board, rowUsed, antiDiag, mainDiag, res);

            <span class="cm">// Unchoose</span>
            board[row][col] = <span class="str">'.'</span>;
            rowUsed[row] = antiDiag[aIdx] = mainDiag[mIdx] = <span class="kw">false</span>;
        }
    }

    <span class="kw">private</span> <span class="type">List</span>&lt;<span class="type">String</span>&gt; <span class="fn">construct</span>(<span class="kw">char</span>[][] board) {
        <span class="type">List</span>&lt;<span class="type">String</span>&gt; list = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
        <span class="kw">for</span> (<span class="kw">char</span>[] row : board) list.<span class="fn">add</span>(<span class="kw">new</span> <span class="type">String</span>(row));
        <span class="kw">return</span> list;
    }
}`}} /></pre>

          <table className="ds-tbl">
            <thead><tr><th>Metric</th><th>Complexity</th><th>Notes</th></tr></thead>
            <tbody>
              <tr>
                <td>Time</td>
                <td><span className="tc tc-bad">O(N!)</span></td>
                <td style={{ color: "#94a3b8", fontSize: 12 }}>At most N choices in col 0, N-1 in col 1, etc. (pruning makes it much faster in practice)</td>
              </tr>
              <tr>
                <td>Space</td>
                <td><span className="tc tc-n">O(N²)</span></td>
                <td style={{ color: "#94a3b8", fontSize: 12 }}><code className="ds-code">char[N][N]</code> board + <code className="ds-code">O(N)</code> hash arrays &amp; call stack</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 03 ────────────────────────────────────────────────────────
    {
      id: "btiq3",
      labelText: "Question 03",
      labelColor: tokens.accent5,
      title: "Sudoku Solver (LC 37)",
      navLabel: "Sudoku Solver",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Fill all empty cells (<code className="ds-code">'.'</code>) in a <code className="ds-code">9 × 9</code> Sudoku board
            so every row, every column, and every <code className="ds-code">3 × 3</code> sub-box contains digits{" "}
            <code className="ds-code">'1'..'9'</code> exactly once. Guaranteed to have a <strong className="ds-strong">unique solution</strong>.
          </div>

          <h3 className="ds-h3">Core Intuition — Row-by-Row Scan + Early Return</h3>
          <p className="ds-p">
            Walk the board cell-by-cell from <code className="ds-code">(0, 0)</code> to <code className="ds-code">(8, 8)</code>.
            When <code className="ds-code">col == 9</code>, wrap to <code className="ds-code">(row + 1, 0)</code>.
            When <code className="ds-code">row == 9</code>, all 81 cells are validly filled! Because there is only one solution,
            our helper returns <code className="ds-code">boolean</code>: the moment any branch returns <code className="ds-code">true</code>,
            we <strong className="ds-strong">immediately return true</strong> without undoing the board or trying other digits.
          </p>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 190">
              {/* 9x9 mini grid representation (3x3 boxes) */}
              {[0, 1, 2].map((br) =>
                [0, 1, 2].map((bc) => {
                  const isTarget = br === 2 && bc === 0;
                  return (
                    <g key={`${br}-${bc}`}>
                      <rect
                        x={24 + bc * 54}
                        y={16 + br * 54}
                        width="54"
                        height="54"
                        fill={isTarget ? "#2a121b" : "#141824"}
                        stroke={isTarget ? tokens.accent5 : "#2b3347"}
                        strokeWidth={isTarget ? "2" : "1.2"}
                      />
                      <text
                        x={24 + bc * 54 + 27}
                        y={16 + br * 54 + 31}
                        textAnchor="middle"
                        fill={isTarget ? tokens.accent5 : "#64748b"}
                        fontSize="11"
                        fontFamily="JetBrains Mono"
                      >
                        ({br},{bc})
                      </text>
                    </g>
                  );
                })
              )}
              {/* Explanation box */}
              <rect x="215" y="16" width="325" height="162" rx="8" fill="#0f131d" stroke="#252b3d" strokeWidth="1.4" />
              <text x="377" y="40" textAnchor="middle" fill={tokens.accent5} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                SINGLE-LOOP 3×3 BOX FORMULA (j = 0..8)
              </text>
              <text x="232" y="66" fill="#e2e8f0" fontSize="11" fontFamily="JetBrains Mono">
                Example cell: (row=7, col=2) → Box (2, 0)
              </text>
              <text x="232" y="92" fill={tokens.accent2} fontSize="11" fontFamily="JetBrains Mono">
                Box top-left = (3*(row/3), 3*(col/3)) = (6, 0)
              </text>
              <text x="232" y="118" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono">
                boxR = 3 * (row / 3) + j / 3  // +0,0,0,1,1,1,2,2,2
              </text>
              <text x="232" y="142" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono">
                boxC = 3 * (col / 3) + j % 3  // +0,1,2,0,1,2,0,1,2
              </text>
              <text x="232" y="166" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">
                Checks Row, Col, and 3×3 Box in ONE 0..8 loop!
              </text>
            </svg>
            <figcaption>
              Integer division <code className="ds-code">/ 3</code> maps any cell to its 3×3 quadrant; multiplying by 3 jumps to the quadrant's top-left corner;
              <code className="ds-code">j / 3</code> and <code className="ds-code">j % 3</code> sweep all 9 cells inside that box.
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Clean Sudoku Implementation</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Pre-filled cell fast-forward:</strong> If <code className="ds-code">board[r][c] != '.'</code>,
                just return <code className="ds-code">solve(board, r, c + 1)</code> — do not overwrite given clues!
              </li>
              <li>
                <strong className="ds-strong">Why return <code className="ds-code">boolean</code> instead of <code className="ds-code">void</code>?</strong>{" "}
                If <code className="ds-code">solve(...)</code> is <code className="ds-code">void</code> and you unchoose <code className="ds-code">board[r][c] = '.'</code>{" "}
                unconditionally, it will erase the solved board on the way back up! Returning <code className="ds-code">true</code> freezes the winning state.
              </li>
            </ul>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run — Validating Digit '4' at (row=7, col=2)</div>
            <table className="ds-tbl" style={{ margin: 0, fontSize: 12 }}>
              <thead>
                <tr><th>j</th><th>Row check (7, j)</th><th>Col check (j, 2)</th><th>Box cell (6 + j/3, 0 + j%3)</th></tr>
              </thead>
              <tbody>
                {[
                  ["0", "(7, 0)", "(0, 2)", "(6, 0)"],
                  ["1", "(7, 1)", "(1, 2)", "(6, 1)"],
                  ["2", "(7, 2)", "(2, 2)", "(6, 2)"],
                  ["3..5", "(7, 3..5)", "(3..5, 2)", "(7, 0..2)"],
                  ["6..8", "(7, 6..8)", "(6..8, 2)", "(8, 0..2)"],
                ].map(([j, r, c, b]) => (
                  <tr key={j}>
                    <td style={{ color: tokens.accent5 }}>{j}</td>
                    <td><code className="ds-code">{r}</code></td>
                    <td><code className="ds-code">{c}</code></td>
                    <td style={{ color: tokens.accent3 }}><code className="ds-code">{b}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public void</span> <span class="fn">solveSudoku</span>(<span class="kw">char</span>[][] board) {
        <span class="fn">backtrack</span>(board, <span class="num">0</span>, <span class="num">0</span>);
    }

    <span class="kw">private boolean</span> <span class="fn">backtrack</span>(<span class="kw">char</span>[][] board, <span class="kw">int</span> row, <span class="kw">int</span> col) {
        <span class="kw">if</span> (col == <span class="num">9</span>) { col = <span class="num">0</span>; row++; }
        <span class="kw">if</span> (row == <span class="num">9</span>) <span class="kw">return true</span>; <span class="cm">// all 81 cells filled!</span>

        <span class="kw">if</span> (board[row][col] != <span class="str">'.'</span>) {
            <span class="kw">return</span> <span class="fn">backtrack</span>(board, row, col + <span class="num">1</span>);
        }

        <span class="kw">for</span> (<span class="kw">char</span> d = <span class="str">'1'</span>; d &lt;= <span class="str">'9'</span>; d++) {
            <span class="kw">if</span> (<span class="fn">isValid</span>(d, board, row, col)) {
                board[row][col] = d; <span class="cm">// choose</span>
                <span class="kw">if</span> (<span class="fn">backtrack</span>(board, row, col + <span class="num">1</span>)) <span class="kw">return true</span>; <span class="cm">// freeze solution</span>
                board[row][col] = <span class="str">'.'</span>; <span class="cm">// unchoose</span>
            }
        }
        <span class="kw">return false</span>; <span class="cm">// trigger backtrack</span>
    }

    <span class="kw">private boolean</span> <span class="fn">isValid</span>(<span class="kw">char</span> d, <span class="kw">char</span>[][] board, <span class="kw">int</span> row, <span class="kw">int</span> col) {
        <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt; <span class="num">9</span>; j++) {
            <span class="kw">if</span> (board[row][j] == d) <span class="kw">return false</span>;
            <span class="kw">if</span> (board[j][col] == d) <span class="kw">return false</span>;
            <span class="kw">int</span> boxR = <span class="num">3</span> * (row / <span class="num">3</span>) + j / <span class="num">3</span>;
            <span class="kw">int</span> boxC = <span class="num">3</span> * (col / <span class="num">3</span>) + j % <span class="num">3</span>;
            <span class="kw">if</span> (board[boxR][boxC] == d) <span class="kw">return false</span>;
        }
        <span className="kw">return true</span>;
    }
}`}} /></pre>

          <table className="ds-tbl">
            <thead><tr><th>Metric</th><th>Complexity</th><th>Notes</th></tr></thead>
            <tbody>
              <tr>
                <td>Time</td>
                <td><span className="tc tc-bad">O(9^E)</span></td>
                <td style={{ color: "#94a3b8", fontSize: 12 }}>E = empty cells (≤ 81). Fixed 9×9 board makes it O(1) bounded, heavily pruned by <code className="ds-code">isValid</code></td>
              </tr>
              <tr>
                <td>Space</td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td style={{ color: "#94a3b8", fontSize: 12 }}>In-place board mutation + at most 81 recursion frames</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 04 ────────────────────────────────────────────────────────
    {
      id: "btiq4",
      labelText: "Question 04",
      labelColor: tokens.accent5,
      title: "Rat in a Maze & Word Search",
      navLabel: "Rat in Maze & Word Search",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Two classic 2D-grid backtracking problems with <strong className="ds-strong">4-directional DFS</strong>:
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li><strong className="ds-strong">Rat in a Maze:</strong> Given an <code className="ds-code">n × n</code> binary grid (<code className="ds-code">1</code> = open, <code className="ds-code">0</code> = blocked), find all paths from <code className="ds-code">(0,0)</code> to <code className="ds-code">(n-1,n-1)</code> in lexicographical order without revisiting any cell.</li>
              <li><strong className="ds-strong">Word Search (LC 79):</strong> Given an <code className="ds-code">m × n</code> character grid and a string <code className="ds-code">word</code>, return <code className="ds-code">true</code> if <code className="ds-code">word</code> can be formed by sequentially adjacent cells (each cell used at most once).</li>
            </ul>
          </div>

          <h3 className="ds-h3">Core Intuition — 4-Directional Grid DFS &amp; Visited State</h3>
          <p className="ds-p">
            Unlike trees, a 2D grid has cycles (you can step right then immediately step left back into the same cell).
            Both problems prevent infinite loops by marking the current cell as <strong className="ds-strong">visited</strong> before recursing
            and <strong className="ds-strong">unmarking</strong> it on backtrack so sibling paths can still reuse that cell.
          </p>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 600 185">
              {/* Left: Rat in a Maze 3x3 */}
              <text x="115" y="18" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                RAT IN A MAZE (D &lt; L &lt; R &lt; U)
              </text>
              {[
                [1, 0, 0],
                [1, 1, 0],
                [0, 1, 1],
              ].map((row, r) =>
                row.map((val, c) => {
                  const onPath = (r === 0 && c === 0) || (r === 1 && c === 0) || (r === 1 && c === 1) || (r === 2 && c === 1) || (r === 2 && c === 2);
                  return (
                    <g key={`m-${r}-${c}`}>
                      <rect
                        x={45 + c * 46}
                        y={28 + r * 44}
                        width="46"
                        height="44"
                        fill={val === 0 ? "#1f1215" : onPath ? "#10251e" : "#141824"}
                        stroke={val === 0 ? "#ef4444" : onPath ? tokens.accent3 : "#252b3d"}
                      />
                      <text
                        x={45 + c * 46 + 23}
                        y={28 + r * 44 + 27}
                        textAnchor="middle"
                        fill={val === 0 ? "#ef4444" : onPath ? tokens.accent3 : "#94a3b8"}
                        fontSize="13"
                        fontFamily="JetBrains Mono"
                        fontWeight="700"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })
              )}
              <text x="115" y="176" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono">
                Path: "DRDR" (no sort needed!)
              </text>

              {/* Divider */}
              <line x1="255" y1="12" x2="255" y2="178" stroke="#27272a" strokeDasharray="4 4" />

              {/* Right: Word Search in-place marking */}
              <text x="428" y="18" textAnchor="middle" fill={tokens.accent2} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                WORD SEARCH: "SEE" (In-Place ' ' Mark)
              </text>
              {[
                ["A", "B", "C", "E"],
                ["S", "F", "C", "S"],
                ["A", "D", "E", "E"],
              ].map((row, r) =>
                row.map((ch, c) => {
                  const hit = (r === 1 && c === 3) || (r === 2 && c === 3) || (r === 2 && c === 2);
                  return (
                    <g key={`w-${r}-${c}`}>
                      <rect
                        x={318 + c * 52}
                        y={28 + r * 44}
                        width="52"
                        height="44"
                        fill={hit ? "#132138" : "#141824"}
                        stroke={hit ? tokens.accent2 : "#252b3d"}
                      />
                      <text
                        x={318 + c * 52 + 26}
                        y={28 + r * 44 + 27}
                        textAnchor="middle"
                        fill={hit ? tokens.accent2 : "#94a3b8"}
                        fontSize="13"
                        fontFamily="JetBrains Mono"
                        fontWeight="700"
                      >
                        {ch}
                      </text>
                    </g>
                  );
                })
              )}
              <text x="428" y="176" textAnchor="middle" fill={tokens.accent2} fontSize="10" fontFamily="JetBrains Mono">
                (1,3)'S' → (2,3)'E' → (2,2)'E' ✓
              </text>
            </svg>
            <figcaption>
              Exploring <strong>D → L → R → U</strong> in Rat in a Maze naturally emits paths in lexicographical order.
              In Word Search, temporarily replacing <code className="ds-code">board[r][c]</code> with <code className="ds-code">' '</code> avoids a separate <code className="ds-code">visited[][]</code> matrix.
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Order, Bounds &amp; Space Tricks</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">D-L-R-U Order (Rat in a Maze):</strong> Because <code className="ds-code">'D' &lt; 'L' &lt; 'R' &lt; 'U'</code> alphabetically,
                recursing in Down → Left → Right → Up order produces sorted paths automatically (skipping <code className="ds-code">Collections.sort</code>).
              </li>
              <li>
                <strong className="ds-strong">Base Case Ordering (Word Search):</strong> Always check{" "}
                <code className="ds-code">if (idx == word.length()) return true;</code> <em>before</em> the out-of-bounds check!
                Otherwise, matching the final character on a border cell and stepping out of bounds would return <code className="ds-code">false</code>.
              </li>
              <li>
                <strong className="ds-strong">In-place visited marking:</strong> Save <code className="ds-code">char ch = board[r][c]</code>,
                set <code className="ds-code">board[r][c] = ' '</code>, explore 4 neighbors with <code className="ds-code">||</code>, then restore{" "}
                <code className="ds-code">board[r][c] = ch</code>. Saves <code className="ds-code">O(M · N)</code> auxiliary space!
              </li>
            </ul>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run — Word Search for "SEE" starting at (1, 3)</div>
            <table className="ds-tbl" style={{ margin: 0, fontSize: 12 }}>
              <thead>
                <tr><th>Call</th><th>Cell</th><th>idx</th><th>Board Mark</th><th>Result</th></tr>
              </thead>
              <tbody>
                {[
                  ["dfs(1, 3, 0)", "'S' == 'S'", "0", "board[1][3] = ' '", "Try U, R, D, L"],
                  ["dfs(0, 3, 1)", "'E' == 'E'", "1", "board[0][3] = ' '", "Neighbors don't match 'E' → restore 'E', return false"],
                  ["dfs(2, 3, 1)", "'E' == 'E'", "1", "board[2][3] = ' '", "Try U(' '), R(OOB), D(OOB), L(2,2)"],
                  ["dfs(2, 2, 2)", "'E' == 'E'", "2", "board[2][2] = ' '", "Calls dfs(..., 3) → idx == 3 → return true ✓"],
                ].map(([call, cell, idx, mk, res], i) => (
                  <tr key={i}>
                    <td><code className="ds-code">{call}</code></td>
                    <td style={{ color: "#e2e8f0" }}>{cell}</td>
                    <td style={{ color: tokens.accent5 }}>{idx}</td>
                    <td style={{ color: "#94a3b8", fontSize: 11 }}>{mk}</td>
                    <td style={{ color: res.includes("true") ? tokens.accent3 : "#c8d3e0", fontSize: 11 }}>{res}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="cm">// 1) Rat in a Maze — D-L-R-U Lexicographical Order</span>
<span class="kw">public</span> <span class="type">List</span>&lt;<span class="type">String</span>&gt; <span class="fn">findPath</span>(<span class="kw">int</span>[][] maze, <span class="kw">int</span> n) {
    <span class="type">List</span>&lt;<span class="type">String</span>&gt; res = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
    <span class="fn">mazeDfs</span>(<span class="num">0</span>, <span class="num">0</span>, n, maze, <span class="kw">new</span> <span class="type">StringBuilder</span>(), res);
    <span class="kw">return</span> res;
}
<span class="kw">private void</span> <span class="fn">mazeDfs</span>(<span class="kw">int</span> r, <span class="kw">int</span> c, <span class="kw">int</span> n, <span class="kw">int</span>[][] maze, <span class="type">StringBuilder</span> sb, <span class="type">List</span>&lt;<span class="type">String</span>&gt; res) {
    <span class="kw">if</span> (r &lt; <span class="num">0</span> || c &lt; <span class="num">0</span> || r &gt;= n || c &gt;= n || maze[r][c] != <span class="num">1</span>) <span class="kw">return</span>;
    <span class="kw">if</span> (r == n - <span class="num">1</span> &amp;&amp; c == n - <span class="num">1</span>) { res.<span class="fn">add</span>(sb.<span class="fn">toString</span>()); <span class="kw">return</span>; }

    maze[r][c] = <span class="num">2</span>; <span class="cm">// mark visited in-place</span>
    <span class="kw">int</span>[] dr = {<span class="num">1</span>, <span class="num">0</span>, <span class="num">0</span>, -<span class="num">1</span>}, dc = {<span class="num">0</span>, -<span class="num">1</span>, <span class="num">1</span>, <span class="num">0</span>};
    <span class="kw">char</span>[] dir = {<span class="str">'D'</span>, <span class="str">'L'</span>, <span class="str">'R'</span>, <span class="str">'U'</span>};
    <span class="kw">for</span> (<span class="kw">int</span> k = <span class="num">0</span>; k &lt; <span class="num">4</span>; k++) {
        sb.<span class="fn">append</span>(dir[k]);
        <span class="fn">mazeDfs</span>(r + dr[k], c + dc[k], n, maze, sb, res);
        sb.<span class="fn">deleteCharAt</span>(sb.<span class="fn">length</span>() - <span class="num">1</span>);
    }
    maze[r][c] = <span class="num">1</span>; <span class="cm">// unmark</span>
}

<span class="cm">// 2) Word Search (LC 79) — O(1) Extra Board Space</span>
<span class="kw">public boolean</span> <span class="fn">exist</span>(<span class="kw">char</span>[][] board, <span class="type">String</span> word) {
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; board.length; i++)
        <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt; board[<span class="num">0</span>].length; j++)
            <span class="kw">if</span> (<span class="fn">wordDfs</span>(board, i, j, word, <span class="num">0</span>)) <span class="kw">return true</span>;
    <span class="kw">return false</span>;
}
<span class="kw">private boolean</span> <span class="fn">wordDfs</span>(<span class="kw">char</span>[][] board, <span class="kw">int</span> r, <span class="kw">int</span> c, <span class="type">String</span> word, <span class="kw">int</span> idx) {
    <span class="kw">if</span> (idx == word.<span class="fn">length</span>()) <span class="kw">return true</span>; <span class="cm">// check before bounds!</span>
    <span class="kw">if</span> (r &lt; <span class="num">0</span> || c &lt; <span class="num">0</span> || r &gt;= board.length || c &gt;= board[<span class="num">0</span>].length
            || board[r][c] != word.<span class="fn">charAt</span>(idx)) <span class="kw">return false</span>;

    <span class="kw">char</span> ch = board[r][c];
    board[r][c] = <span class="str">' '</span>; <span class="cm">// mark visited</span>
    <span class="kw">boolean</span> found = <span class="fn">wordDfs</span>(board, r - <span class="num">1</span>, c, word, idx + <span class="num">1</span>)
                 || <span class="fn">wordDfs</span>(board, r, c + <span class="num">1</span>, word, idx + <span class="num">1</span>)
                 || <span class="fn">wordDfs</span>(board, r + <span class="num">1</span>, c, word, idx + <span class="num">1</span>)
                 || <span class="fn">wordDfs</span>(board, r, c - <span class="num">1</span>, word, idx + <span class="num">1</span>);
    board[r][c] = ch; <span className="cm">// restore</span>
    <span class="kw">return</span> found;
}`}} /></pre>

          <table className="ds-tbl">
            <thead><tr><th>Problem</th><th>Time Complexity</th><th>Space (Auxiliary)</th></tr></thead>
            <tbody>
              <tr>
                <td>Rat in a Maze</td>
                <td><span className="tc tc-bad">O(3^(n²))</span></td>
                <td><span className="tc tc-n">O(n²)</span> recursion stack (in-place visited)</td>
              </tr>
              <tr>
                <td>Word Search (LC 79)</td>
                <td><span className="tc tc-bad">O(m · n · 3^L)</span></td>
                <td><span className="tc tc-log">O(L)</span> recursion stack (<code className="ds-code">L = word.length()</code>)</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 05: Knight's Tour Problem ─────────────────────────────────
    {
      id: "btiq5",
      labelText: "Question 05",
      labelColor: tokens.accent5,
      title: "Knight's Tour Problem (Backtracking)",
      navLabel: "Knight's Tour",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an <code className="ds-code">N × N</code> chessboard with a knight starting at{" "}
            <code className="ds-code">(0, 0)</code> (marked <code className="ds-code">0</code>), visit{" "}
            <strong className="ds-strong">every square exactly once</strong> using valid L-shaped knight
            moves, filling <code className="ds-code">board[r][c]</code> with step numbers{" "}
            <code className="ds-code">0 .. N² - 1</code>. Return <code className="ds-code">true</code> if
            a valid tour exists, or <code className="ds-code">false</code> otherwise.
          </div>

          <h3 className="ds-h3">Intuition — 8 L-Shaped Moves &amp; Choose-Explore-Unchoose</h3>
          <p className="ds-p">
            A knight moves 2 squares along one axis and 1 square along the perpendicular axis, giving{" "}
            <strong className="ds-strong">8 candidate moves</strong> from any cell{" "}
            <code className="ds-code">(r, c)</code>:
          </p>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent5}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent5 }}>8 Direction Offsets</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                <code className="ds-code">dr = {"{-2, -1, 1, 2, 2, 1, -1, -2}"}</code>
                <br />
                <code className="ds-code">dc = {"{ 1,  2, 2, 1,-1,-2, -2, -1}"}</code>
                <br />
                A cell <code className="ds-code">(nr, nc)</code> is safe iff it is in bounds and{" "}
                <code className="ds-code">board[nr][nc] == -1</code>.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Base Case &amp; Backtrack</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Start with <code className="ds-code">board[0][0] = 0</code> and{" "}
                <code className="ds-code">moveCount = 1</code>. When{" "}
                <code className="ds-code">moveCount == N * N</code>, all squares are filled → return{" "}
                <code className="ds-code">true</code>. If all 8 moves fail, reset{" "}
                <code className="ds-code">board[nr][nc] = -1</code>.
              </p>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg viewBox="0 0 640 205" style={{ width: "100%", maxWidth: 640, height: "auto" }}>
              {/* Left: 5x5 Knight 8 moves from (2,2) */}
              <text x="115" y="18" textAnchor="middle" fill={tokens.accent5} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                8 Knight Moves from (2, 2)
              </text>
              {[0, 1, 2, 3, 4].map((r) =>
                [0, 1, 2, 3, 4].map((c) => {
                  const isCenter = r === 2 && c === 2;
                  const isKnightTarget =
                    (Math.abs(r - 2) === 2 && Math.abs(c - 2) === 1) ||
                    (Math.abs(r - 2) === 1 && Math.abs(c - 2) === 2);
                  return (
                    <g key={`l-${r}-${c}`}>
                      <rect
                        x={30 + c * 34}
                        y={26 + r * 34}
                        width="32"
                        height="32"
                        rx="4"
                        fill={
                          isCenter
                            ? "rgba(244,114,182,0.28)"
                            : isKnightTarget
                              ? "rgba(52,211,153,0.18)"
                              : (r + c) % 2 === 0
                                ? "rgba(148,163,184,0.08)"
                                : "rgba(15,23,42,0.7)"
                        }
                        stroke={isCenter ? tokens.accent5 : isKnightTarget ? tokens.accent3 : "#334155"}
                        strokeWidth={isCenter || isKnightTarget ? "1.6" : "1"}
                      />
                      <text
                        x={46 + c * 34}
                        y={46 + r * 34}
                        textAnchor="middle"
                        fill={isCenter ? tokens.accent5 : isKnightTarget ? tokens.accent3 : "#64748b"}
                        fontSize="11"
                        fontFamily="JetBrains Mono"
                        fontWeight="700"
                      >
                        {isCenter ? "K" : isKnightTarget ? "✓" : ""}
                      </text>
                    </g>
                  );
                })
              )}

              {/* Arrow */}
              <text x="278" y="112" textAnchor="middle" fill="#94a3b8" fontSize="20" fontFamily="JetBrains Mono">→</text>

              {/* Right: Complete 5x5 Tour */}
              <text x="455" y="18" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                Sample 5×5 Tour (0 → 24)
              </text>
              {[
                [0, 5, 14, 9, 20],
                [13, 8, 19, 4, 15],
                [18, 1, 6, 21, 10],
                [7, 12, 23, 16, 3],
                [24, 17, 2, 11, 22],
              ].map((row, r) =>
                row.map((val, c) => {
                  const isEnd = val === 0 || val === 24;
                  return (
                    <g key={`r-${r}-${c}`}>
                      <rect
                        x={365 + c * 36}
                        y={26 + r * 34}
                        width="34"
                        height="32"
                        rx="4"
                        fill={
                          val === 0
                            ? "rgba(244,114,182,0.22)"
                            : val === 24
                              ? "rgba(52,211,153,0.22)"
                              : "rgba(15,23,42,0.75)"
                        }
                        stroke={val === 0 ? tokens.accent5 : val === 24 ? tokens.accent3 : "#334155"}
                        strokeWidth={isEnd ? "1.6" : "1"}
                      />
                      <text
                        x={382 + c * 36}
                        y={46 + r * 34}
                        textAnchor="middle"
                        fill={val === 0 ? tokens.accent5 : val === 24 ? tokens.accent3 : "#e2e8f0"}
                        fontSize="11"
                        fontFamily="JetBrains Mono"
                        fontWeight={isEnd ? "700" : "500"}
                      >
                        {val}
                      </text>
                    </g>
                  );
                })
              )}
            </svg>
            <figcaption>
              Left: the 8 valid L-shaped jumps from <code className="ds-code">(2, 2)</code>.
              Right: a valid 5×5 tour starting at <code className="ds-code">0</code> and finishing at{" "}
              <code className="ds-code">24</code> (<code className="ds-code">moveCount == 25</code>).
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Base Case, Edge Cases &amp; Warnsdorff's Rule</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Base case is <code className="ds-code">moveCount == N * N</code>:</strong>{" "}
                Since <code className="ds-code">board[0][0] = 0</code> is placed before calling{" "}
                <code className="ds-code">solve(0, 0, 1, ...)</code>, reaching{" "}
                <code className="ds-code">moveCount == N * N</code> means steps{" "}
                <code className="ds-code">0 .. N² - 1</code> are all filled.
              </li>
              <li>
                <strong className="ds-strong">Always undo on dead ends:</strong> Setting{" "}
                <code className="ds-code">board[nr][nc] = -1</code> on backtrack prevents stale step numbers
                from blocking alternative branches.
              </li>
              <li>
                <strong className="ds-strong">Board size edge cases:</strong> No Knight's Tour exists for{" "}
                <code className="ds-code">N = 2, 3, 4</code>. For <code className="ds-code">N = 1</code>,{" "}
                <code className="ds-code">board[0][0] = 0</code> immediately satisfies{" "}
                <code className="ds-code">moveCount == 1</code>.
              </li>
              <li>
                <strong className="ds-strong">Warnsdorff's Heuristic (Follow-up):</strong> Always explore the
                valid neighbor with the <em>fewest</em> onward valid moves first — this prunes dead ends
                dramatically and finds a tour in nearly <code className="ds-code">O(N²)</code> time!
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry Run — First Steps on 5 × 5 Starting at (0, 0)</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step (moveCount)</th>
                <th>From</th>
                <th>Try (nr, nc)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Init (0)", "—", "(0, 0)", "board[0][0] = 0"],
                ["1", "(0, 0)", "(1, 2)", "In bounds & -1 → board[1][2] = 1"],
                ["2", "(1, 2)", "(0, 4)", "In bounds & -1 → board[0][4] = 2"],
                ["...", "...", "...", "If stuck before 25 → board[nr][nc] = -1 (backtrack)"],
                ["25", "—", "moveCount == 25", "Base case hit → return true ✓"],
              ].map(([s, f, n, a]) => (
                <tr key={s}>
                  <td><code className="ds-code">{s}</code></td>
                  <td style={{ color: "#c8d3e0" }}>{f}</td>
                  <td><code className="ds-code">{n}</code></td>
                  <td style={{ color: a.includes("true") ? tokens.accent3 : "#e2e8f0" }}>{a}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">class</span> <span class="type">KnightsTour</span> {
    <span class="kw">private static final int</span>[] dr = {-<span class="num">2</span>, -<span class="num">1</span>, <span class="num">1</span>, <span class="num">2</span>, <span class="num">2</span>, <span class="num">1</span>, -<span class="num">1</span>, -<span class="num">2</span>};
    <span class="kw">private static final int</span>[] dc = {<span class="num">1</span>, <span class="num">2</span>, <span class="num">2</span>, <span class="num">1</span>, -<span class="num">1</span>, -<span class="num">2</span>, -<span class="num">2</span>, -<span class="num">1</span>};

    <span class="kw">public int</span>[][] <span class="fn">knightsTour</span>(<span class="kw">int</span> n) {
        <span class="kw">int</span>[][] board = <span class="kw">new int</span>[n][n];
        <span class="kw">for</span> (<span class="kw">int</span>[] row : board) <span class="type">Arrays</span>.<span class="fn">fill</span>(row, -<span class="num">1</span>);

        board[<span class="num">0</span>][<span class="num">0</span>] = <span class="num">0</span>;
        <span class="kw">if</span> (!<span class="fn">solve</span>(<span class="num">0</span>, <span class="num">0</span>, <span class="num">1</span>, board, n)) <span class="kw">return new int</span>[<span class="num">0</span>][<span class="num">0</span>];
        <span class="kw">return</span> board;
    }

    <span class="kw">private boolean</span> <span class="fn">solve</span>(<span class="kw">int</span> r, <span class="kw">int</span> c, <span class="kw">int</span> moveCount, <span class="kw">int</span>[][] board, <span class="kw">int</span> n) {
        <span class="kw">if</span> (moveCount == n * n) <span class="kw">return true</span>;

        <span class="kw">for</span> (<span class="kw">int</span> k = <span class="num">0</span>; k &lt; <span class="num">8</span>; k++) {
            <span class="kw">int</span> nr = r + dr[k], nc = c + dc[k];
            <span class="kw">if</span> (<span class="fn">isSafe</span>(nr, nc, board, n)) {
                board[nr][nc] = moveCount;
                <span class="kw">if</span> (<span class="fn">solve</span>(nr, nc, moveCount + <span class="num">1</span>, board, n)) <span class="kw">return true</span>;
                board[nr][nc] = -<span class="num">1</span>; <span class="cm">// backtrack</span>
            }
        }
        <span class="kw">return false</span>;
    }

    <span class="kw">private boolean</span> <span class="fn">isSafe</span>(<span class="kw">int</span> r, <span class="kw">int</span> c, <span class="kw">int</span>[][] board, <span class="kw">int</span> n) {
        <span class="kw">return</span> r &gt;= <span class="num">0</span> &amp;&amp; c &gt;= <span class="num">0</span> &amp;&amp; r &lt; n &amp;&amp; c &lt; n &amp;&amp; board[r][c] == -<span class="num">1</span>;
    }
}`,
              }}
            />
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Metric</th>
                <th>Complexity</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Time</td>
                <td><span className="tc tc-bad">O(8^(N²))</span></td>
                <td>Up to 8 choices per cell across <code className="ds-code">N²</code> steps</td>
              </tr>
              <tr>
                <td>Space</td>
                <td><span className="tc tc-n">O(N²)</span></td>
                <td><code className="ds-code">board[N][N]</code> grid + recursion stack depth <code className="ds-code">N²</code></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
