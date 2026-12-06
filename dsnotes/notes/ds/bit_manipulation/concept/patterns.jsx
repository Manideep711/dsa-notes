import React from "react";
import { tokens } from "../../../../tokens";

export const bitPatternsTab = {
  id: "bitPatterns",
  label: "Core Bit Patterns",
  colorVar: tokens.accent2,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "bp1",
      labelText: "Section 01",
      labelColor: tokens.accent2,
      title: "XOR Cancellation & Single Number I (LC 136)",
      navLabel: "XOR & Single Number I",
      render: () => (
        <>
          <p className="ds-p">
            XOR (<code className="ds-code">^</code>) is the Swiss Army knife of bit
            manipulation because of two algebraic superpowers:
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">SELF-INVERSE (CANCELLATION)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <code className="ds-code">a ^ a = 0</code> — any number XORed with itself
                vanishes completely. Since XOR is{" "}
                <strong className="ds-strong">commutative &amp; associative</strong>, order
                does not matter!
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>IDENTITY</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <code className="ds-code">a ^ 0 = a</code> — XORing with{" "}
                <code className="ds-code">0</code> leaves any number unchanged. Initialize
                your accumulator to <code className="ds-code">0</code>.
              </p>
            </div>
          </div>

          <p className="ds-p">
            <strong className="ds-strong">Problem (LC 136):</strong> Every element in{" "}
            <code className="ds-code">nums</code> appears twice except for one unique element.
            Find it in <span className="tc tc-n">O(N)</span> time and{" "}
            <span className="tc tc-1">O(1)</span> space.
          </p>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 500 120" width="100%" style={{ maxWidth: 500, height: "auto" }}>
              {[
                { x: 25, val: "4", c: tokens.accent3, note: "unique" },
                { x: 115, val: "1", c: tokens.muted, note: "pair A" },
                { x: 205, val: "2", c: tokens.accent2, note: "pair B" },
                { x: 295, val: "1", c: tokens.muted, note: "pair A" },
                { x: 385, val: "2", c: tokens.accent2, note: "pair B" },
              ].map((item, idx) => (
                <g key={idx}>
                  <rect x={item.x} y="16" width="60" height="36" rx="6" fill={item.c === tokens.accent3 ? `${item.c}22` : "#18181c"} stroke={item.c} strokeWidth="1.5" />
                  <text x={item.x + 30} y="39" textAnchor="middle" fill={item.c === tokens.muted ? tokens.textSecondary : item.c} fontFamily="JetBrains Mono" fontSize="14" fontWeight="700">{item.val}</text>
                  <text x={item.x + 30} y="68" textAnchor="middle" fill={item.c} fontFamily="JetBrains Mono" fontSize="10">{item.note}</text>
                  {idx < 4 && (
                    <text x={item.x + 75} y="39" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="14" fontWeight="700">^</text>
                  )}
                </g>
              ))}
              <text x="250" y="102" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">
                = (1 ^ 1) ^ (2 ^ 2) ^ 4 = 0 ^ 0 ^ 4 = 4
              </text>
            </svg>
            <figcaption>
              Duplicate pairs cancel out regardless of their positions in the array
            </figcaption>
          </figure>

          <div className="trick-box">
            <div className="trick-title">Interview Tip — Missing Number (LC 268)</div>
            Given <code className="ds-code">n</code> numbers from{" "}
            <code className="ds-code">[0..n]</code> with one missing, XOR all indices{" "}
            <code className="ds-code">0..n</code> with all array values. Every present number
            cancels its matching index, leaving the missing number in{" "}
            <span className="tc tc-n">O(N)</span> time and <span className="tc tc-1">O(1)</span> space
            (no integer overflow unlike sum formula!).
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">public int</span> <span className="fn">singleNumber</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> xor = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> num : nums) {"{\n"}
              {"    "}xor ^= num;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> xor;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "bp2",
      labelText: "Section 02",
      labelColor: tokens.accent2,
      title: "Single Number II — Bit-Count Modulo 3 (LC 137)",
      navLabel: "Single Number II (% 3)",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Problem (LC 137):</strong> Every element appears{" "}
            <strong className="ds-strong">3 times</strong> except for one element that appears
            once. Find the unique element in <span className="tc tc-n">O(N)</span> time and{" "}
            <span className="tc tc-1">O(1)</span> space.
          </p>

          <div className="callout proof">
            <div className="callout-label">Core Intuition — Think Column by Column (Bitwise)</div>
            XOR fails here because <code className="ds-code">a ^ a ^ a = a</code>. Instead,
            count how many numbers have bit <code className="ds-code">i</code> set for each
            bit position <code className="ds-code">i ∈ [0, 31]</code>:
            <ul className="ds-ul" style={{ marginBottom: 0, marginTop: 6 }}>
              <li>
                Every number appearing <code className="ds-code">3</code> times contributes
                either <code className="ds-code">0</code> or <code className="ds-code">3</code>{" "}
                to that bit's sum — both are <code className="ds-code">0 (mod 3)</code>!
              </li>
              <li>
                Therefore, <code className="ds-code">bitSum % 3</code> is{" "}
                <code className="ds-code">1</code> iff the unique number has bit{" "}
                <code className="ds-code">i</code> set.
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry Run: nums = [2, 2, 3, 2]</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Number</th>
                <th>Bit 2 (4)</th>
                <th>Bit 1 (2)</th>
                <th>Bit 0 (1)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">2</code></td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">0</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">2</code></td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">0</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">3</code></td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">1</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">2</code></td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">0</code></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Sum % 3</strong></td>
                <td><code className="ds-code">0 % 3 = 0</code></td>
                <td><code className="ds-code">4 % 3 = 1</code></td>
                <td><code className="ds-code">1 % 3 = 1</code></td>
              </tr>
            </tbody>
          </table>
          <p className="ds-p">
            Reconstructed binary: <code className="ds-code">011₂ = 3</code>! Because we loop
            over all <code className="ds-code">32</code> bits (including sign bit{" "}
            <code className="ds-code">31</code>), this handles negative integers automatically.
          </p>

          <div className="callout info">
            <div className="callout-label">Pro Tip — Generalizes to Any K</div>
            This exact pattern solves <em>"every element appears K times except one"</em>{" "}
            by replacing <code className="ds-code">% 3</code> with{" "}
            <code className="ds-code">% K</code>. Time is{" "}
            <span className="tc tc-n">O(32 · N) = O(N)</span>, space is{" "}
            <span className="tc tc-1">O(1)</span>.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">public int</span> <span className="fn">singleNumberII</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> ans = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> bit = <span className="num">0</span>; bit &lt; <span className="num">32</span>; bit++) {"{\n"}
              {"    "}<span className="kw">int</span> count = <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> num : nums) {"{\n"}
              {"      "}<span className="kw">if</span> (((num &gt;&gt; bit) &amp; <span className="num">1</span>) == <span className="num">1</span>) count++;{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">if</span> (count % <span className="num">3</span> != <span className="num">0</span>) {"{\n"}
              {"      "}ans |= (<span className="num">1</span> &lt;&lt; bit);{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> ans;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "bp3",
      labelText: "Section 03",
      labelColor: tokens.accent2,
      title: "Single Number III — Rightmost Differing Bit (LC 260)",
      navLabel: "Single Number III (xor & -xor)",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">Problem (LC 260):</strong> Every element appears
            twice except <strong className="ds-strong">two distinct elements</strong>{" "}
            <code className="ds-code">a</code> and <code className="ds-code">b</code>. Find
            both in <span className="tc tc-n">O(N)</span> time and{" "}
            <span className="tc tc-1">O(1)</span> space.
          </p>

          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">XOR all numbers:</strong> Duplicates cancel,
              leaving <code className="ds-code">xorAll = a ^ b</code>. Since{" "}
              <code className="ds-code">a != b</code>, at least one bit in{" "}
              <code className="ds-code">xorAll</code> is <code className="ds-code">1</code>.
            </li>
            <li>
              <strong className="ds-strong">Isolate the rightmost differing bit:</strong>{" "}
              Compute <code className="ds-code">diffBit = xorAll &amp; (-xorAll)</code>.
              Because <code className="ds-code">-x = ~x + 1</code>, all bits right of the
              rightmost <code className="ds-code">1</code> stay <code className="ds-code">0</code>,
              all bits left of it flip, and only that rightmost <code className="ds-code">1</code>{" "}
              remains set! At this bit position, <code className="ds-code">a</code> and{" "}
              <code className="ds-code">b</code> must differ (one has <code className="ds-code">1</code>,
              the other has <code className="ds-code">0</code>).
            </li>
            <li>
              <strong className="ds-strong">Partition into two buckets:</strong> Split all
              numbers by whether <code className="ds-code">(num &amp; diffBit) != 0</code>.
              Duplicate pairs always land in the same bucket and cancel out, while{" "}
              <code className="ds-code">a</code> and <code className="ds-code">b</code> land
              in opposite buckets!
            </li>
          </ol>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 500 165" width="100%" style={{ maxWidth: 500, height: "auto" }}>
              <rect x="125" y="10" width="250" height="42" rx="8" fill="#18181c" stroke={tokens.accent2} strokeWidth="1.5" />
              <text x="250" y="28" textAnchor="middle" fill={tokens.text} fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">
                [1, 2, 1, 3, 2, 5] → xorAll = 3 ^ 5 = 6 (0110₂)
              </text>
              <text x="250" y="44" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">
                diffBit = 6 &amp; (-6) = 2 (0010₂)
              </text>

              <line x1="190" y1="52" x2="120" y2="88" stroke="#3f3f46" strokeWidth="2" />
              <line x1="310" y1="52" x2="380" y2="88" stroke="#3f3f46" strokeWidth="2" />

              <rect x="20" y="88" width="205" height="64" rx="8" fill={`${tokens.accent3}14`} stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="122" y="108" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">
                Bucket 1: (num &amp; 2) != 0
              </text>
              <text x="122" y="126" textAnchor="middle" fill={tokens.textSecondary} fontFamily="JetBrains Mono" fontSize="11">
                [2, 2, 3] → XOR = 3
              </text>
              <text x="122" y="142" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10">
                2 (010), 3 (011)
              </text>

              <rect x="275" y="88" width="205" height="64" rx="8" fill={`${tokens.accent5}14`} stroke={tokens.accent5} strokeWidth="1.5" />
              <text x="377" y="108" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">
                Bucket 2: (num &amp; 2) == 0
              </text>
              <text x="377" y="126" textAnchor="middle" fill={tokens.textSecondary} fontFamily="JetBrains Mono" fontSize="11">
                [1, 1, 5] → XOR = 5
              </text>
              <text x="377" y="142" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10">
                1 (001), 5 (101)
              </text>
            </svg>
            <figcaption>
              Isolating diffBit = xorAll &amp; (-xorAll) guarantees a and b separate cleanly
            </figcaption>
          </figure>

          <div className="callout warn">
            <div className="callout-label">Edge Case — Integer.MIN_VALUE</div>
            What if <code className="ds-code">xorAll == Integer.MIN_VALUE</code>? In Java,{" "}
            <code className="ds-code">-Integer.MIN_VALUE == Integer.MIN_VALUE</code>, so{" "}
            <code className="ds-code">xorAll &amp; (-xorAll)</code> still evaluates to{" "}
            <code className="ds-code">Integer.MIN_VALUE</code> (a valid single-bit mask at bit 31)!
            Just avoid <code className="ds-code">Math.abs</code> and check{" "}
            <code className="ds-code">!= 0</code> instead of <code className="ds-code">&gt; 0</code>.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">public int</span>[] <span className="fn">singleNumberIII</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> xorAll = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> num : nums) xorAll ^= num;{"\n\n"}
              {"  "}<span className="kw">int</span> diffBit = xorAll &amp; (-xorAll); <span className="cmt">// rightmost set bit</span>{"\n"}
              {"  "}<span className="kw">int</span> a = <span className="num">0</span>, b = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> num : nums) {"{\n"}
              {"    "}<span className="kw">if</span> ((num &amp; diffBit) != <span className="num">0</span>) a ^= num;{"\n"}
              {"    "}<span className="kw">else</span> b ^= num;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return new int</span>[] {"{ "}a, b{" }"};{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "bp4",
      labelText: "Section 04",
      labelColor: tokens.accent2,
      title: "Power Set / Subsets Using Bitmasks (LC 78)",
      navLabel: "Power Set / Bitmasks",
      render: () => (
        <>
          <p className="ds-p">
            For an array of <code className="ds-code">n</code> elements, there are{" "}
            <code className="ds-code">2^n</code> subsets. Each subset is just a{" "}
            <strong className="ds-strong">binary choice</strong> of length{" "}
            <code className="ds-code">n</code>: bit <code className="ds-code">i = 1</code>{" "}
            means <em>"include <code className="ds-code">nums[i]</code>"</em>, and{" "}
            <code className="ds-code">0</code> means <em>"exclude"</em>.
          </p>

          <p className="ds-p">
            By looping <code className="ds-code">mask</code> from{" "}
            <code className="ds-code">0</code> to <code className="ds-code">(1 &lt;&lt; n) - 1</code>,
            we visit every possible subset{" "}
            <strong className="ds-strong">iteratively without recursion</strong>.
          </p>

          <h3 className="ds-h3">Dry Run: nums = [1, 2, 3] (n = 3 → masks 0..7)</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>mask</th>
                <th>Binary (b₂ b₁ b₀)</th>
                <th>Included Indices</th>
                <th>Subset</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">000</code></td>
                <td>—</td>
                <td><code className="ds-code">[]</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">001</code></td>
                <td><code className="ds-code">i = 0</code></td>
                <td><code className="ds-code">[1]</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">2</code></td>
                <td><code className="ds-code">010</code></td>
                <td><code className="ds-code">i = 1</code></td>
                <td><code className="ds-code">[2]</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">3</code></td>
                <td><code className="ds-code">011</code></td>
                <td><code className="ds-code">i = 0, 1</code></td>
                <td><code className="ds-code">[1, 2]</code></td>
              </tr>
              <tr>
                <td><code className="ds-code">4..7</code></td>
                <td><code className="ds-code">100..111</code></td>
                <td>Includes <code className="ds-code">i = 2</code></td>
                <td><code className="ds-code">[3], [1,3], [2,3], [1,2,3]</code></td>
              </tr>
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">Pro Tip — Bitmask vs. Backtracking</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Constraint Check:</strong> Bitmask enumeration
                requires <code className="ds-code">n ≤ 20</code> (or <code className="ds-code">n ≤ 30</code>{" "}
                for <code className="ds-code">int</code>). Complexity is{" "}
                <span className="tc tc-bad">O(N · 2^N)</span> time and{" "}
                <span className="tc tc-1">O(1)</span> auxiliary space (excluding output).
              </li>
              <li>
                <strong className="ds-strong">When to Prefer Bitmasks:</strong> No recursion
                stack overhead, trivial to iterate over all subsets in DP (Bitmask DP), and
                cleanly checks subset membership with <code className="ds-code">(mask &amp; (1 &lt;&lt; i)) != 0</code>.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">public</span> <span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="type">Integer</span>&gt;&gt; <span className="fn">subsets</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="type">List</span>&lt;<span className="type">List</span>&lt;<span className="type">Integer</span>&gt;&gt; res = <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">int</span> n = nums.length;{"\n"}
              {"  "}<span className="kw">int</span> total = <span className="num">1</span> &lt;&lt; n; <span className="cmt">// 2^n</span>{"\n\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> mask = <span className="num">0</span>; mask &lt; total; mask++) {"{\n"}
              {"    "}<span className="type">List</span>&lt;<span className="type">Integer</span>&gt; sub = <span className="kw">new</span> <span className="type">ArrayList</span>&lt;&gt;();{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{\n"}
              {"      "}<span className="kw">if</span> ((mask &amp; (<span className="num">1</span> &lt;&lt; i)) != <span className="num">0</span>) {"{\n"}
              {"        "}sub.<span className="fn">add</span>(nums[i]);{"\n"}
              {"      }\n"}
              {"    }\n"}
              {"    "}res.<span className="fn">add</span>(sub);{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> res;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
