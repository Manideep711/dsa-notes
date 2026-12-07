import React from "react";
import { tokens } from "../../../../tokens";

export const bitQuestionsTab = {
  id: "bitQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    // ─────────────────────────────────────────────────────────────────────────
    // Q1: Single Number I, II & III
    // ─────────────────────────────────────────────────────────────────────────
    {
      id: "bitiq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "Single Number I, II & III",
      navLabel: "Single Number I-III",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem (Three Classic Variants)</div>
            <strong className="ds-strong">Single Number I:</strong> Every element in <code className="ds-code">nums</code> appears <strong className="ds-strong">twice</strong> except one. Find it in <strong className="ds-strong">O(n)</strong> time and <strong className="ds-strong">O(1)</strong> extra space.<br/>
            <strong className="ds-strong">Single Number II:</strong> Every element appears <strong className="ds-strong">three times</strong> except one (appears once). Find it in <strong className="ds-strong">O(n)</strong> time and <strong className="ds-strong">O(1)</strong> space.<br/>
            <strong className="ds-strong">Single Number III:</strong> Exactly <strong className="ds-strong">two elements</strong> appear once and all others appear twice. Return both in <strong className="ds-strong">O(n)</strong> time and <strong className="ds-strong">O(1)</strong> space.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal Progression</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent2}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>Brute Force — Nested Loops / Sorting</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                For each element, scan the entire array to count its occurrences → <strong className="ds-strong">O(n²)</strong> time, O(1) space. Or sort first and check neighbors → <strong className="ds-strong">O(n log n)</strong> time.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent}` }}>
              <h4 className="ds-h4">Better — HashMap Frequency Count</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Store <code className="ds-code">num → count</code> in a <code className="ds-code">HashMap</code>, then return the key with count 1. Works for all three variants in <strong className="ds-strong">O(n)</strong> time, but uses <strong className="ds-strong">O(n)</strong> extra space — violating the O(1) space constraint.
              </p>
            </div>
          </div>

          {/* ── Variant I ── */}
          <h3 className="ds-h3">Variant I — XOR Cancellation (Pairs Cancel Out)</h3>
          <p className="ds-p">
            XOR (<code className="ds-code">^</code>) has two magical properties for beginners:
            (1) <strong className="ds-strong">Self-inverse:</strong> <code className="ds-code">a ^ a = 0</code> (identical numbers destroy each other) and <code className="ds-code">a ^ 0 = a</code>.
            (2) <strong className="ds-strong">Commutative &amp; Associative:</strong> order does not matter (<code className="ds-code">1 ^ 9 ^ 3 ^ 9 ^ 1 = (1 ^ 1) ^ (9 ^ 9) ^ 3 = 0 ^ 0 ^ 3 = 3</code>).
            XORing every element cancels all pairs and leaves only the single number.
          </p>

          {/* ── Variant II ── */}
          <h3 className="ds-h3">Variant II — Bit-Count % 3 (Why XOR Fails Here)</h3>
          <p className="ds-p">
            If every duplicate appears <strong className="ds-strong">3 times</strong>, XOR fails because <code className="ds-code">5 ^ 5 ^ 5 = 5</code> (odd occurrences do not cancel to 0).
            Instead, look at each of the <strong className="ds-strong">32 bit positions</strong> independently (<code className="ds-code">i = 0..31</code>).
            Every number appearing 3 times contributes either <code className="ds-code">0</code> or <code className="ds-code">3</code> to the sum of bit <code className="ds-code">i</code> — always a <strong className="ds-strong">multiple of 3</strong>.
            The unique number adds <code className="ds-code">1</code> only at the bits where it is set. Therefore, if <code className="ds-code">bitCount % 3 != 0</code>, that bit <strong className="ds-strong">must belong to the single number</strong>!
          </p>

          {/* ── Variant III ── */}
          <h3 className="ds-h3">Variant III — Rightmost Set Bit Partition (Two Singles)</h3>
          <p className="ds-p">
            When <strong className="ds-strong">two</strong> numbers <code className="ds-code">a</code> and <code className="ds-code">b</code> appear once, XORing the whole array gives <code className="ds-code">xor = a ^ b</code>.
            Bit-count % 2 also fails because if both <code className="ds-code">a</code> and <code className="ds-code">b</code> share a set bit, its count is even and looks like a pair.
            The breakthrough: since <code className="ds-code">a != b</code>, <code className="ds-code">xor != 0</code>, so at least one bit in <code className="ds-code">xor</code> is <code className="ds-code">1</code> — a bit where <code className="ds-code">a</code> and <code className="ds-code">b</code> <strong className="ds-strong">differ</strong>.
          </p>
          <ol className="ds-steps">
            <li><div>Compute <code className="ds-code">xor = a ^ b</code> by XORing all elements.</div></li>
            <li><div>Isolate the <strong className="ds-strong">rightmost set bit</strong> of <code className="ds-code">xor</code> using two&apos;s complement: <code className="ds-code">rightmost = xor &amp; (-xor)</code>.</div></li>
            <li><div>Partition all elements into two buckets: Bucket A (<code className="ds-code">(num &amp; rightmost) != 0</code>) and Bucket B (<code className="ds-code">== 0</code>).</div></li>
            <li><div><code className="ds-code">a</code> and <code className="ds-code">b</code> are guaranteed to go to <strong className="ds-strong">opposite buckets</strong>, while every duplicate pair goes to the <strong className="ds-strong">same bucket</strong>. XORing each bucket yields <code className="ds-code">a</code> and <code className="ds-code">b</code>!</div></li>
          </ol>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 190">
              <rect x="155" y="10" width="250" height="44" rx="8" fill="#1a1f2e" stroke="#f43f5e" strokeWidth="1.5"/>
              <text x="280" y="29" textAnchor="middle" fill="#f43f5e" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">nums = [1, 2, 1, 3, 2, 5]</text>
              <text x="280" y="45" textAnchor="middle" fill="#c8d3e0" fontSize="10" fontFamily="JetBrains Mono">xor = 3 ^ 5 = 011 ^ 101 = 110 (6)</text>

              <line x1="280" y1="54" x2="280" y2="74" stroke="#64748b" strokeWidth="1.5"/>
              <rect x="165" y="74" width="230" height="28" rx="6" fill="#1a1f2e" stroke="#a855f7" strokeWidth="1.5"/>
              <text x="280" y="92" textAnchor="middle" fill="#a855f7" fontSize="10" fontFamily="JetBrains Mono">rightmost = 6 &amp; (-6) = 010 (bit 1)</text>

              <line x1="220" y1="102" x2="135" y2="128" stroke="#3b82f6" strokeWidth="1.5"/>
              <line x1="340" y1="102" x2="425" y2="128" stroke="#10b981" strokeWidth="1.5"/>

              <rect x="20" y="128" width="230" height="52" rx="8" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.5"/>
              <text x="135" y="146" textAnchor="middle" fill="#3b82f6" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">Bucket A (bit 1 == 1)</text>
              <text x="135" y="162" textAnchor="middle" fill="#c8d3e0" fontSize="10" fontFamily="JetBrains Mono">[2(010), 2(010), 3(011)]</text>
              <text x="135" y="175" textAnchor="middle" fill="#3b82f6" fontSize="10" fontFamily="JetBrains Mono">XOR = 2 ^ 2 ^ 3 = 3 ✓</text>

              <rect x="310" y="128" width="230" height="52" rx="8" fill="#1a1f2e" stroke="#10b981" strokeWidth="1.5"/>
              <text x="425" y="146" textAnchor="middle" fill="#10b981" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">Bucket B (bit 1 == 0)</text>
              <text x="425" y="162" textAnchor="middle" fill="#c8d3e0" fontSize="10" fontFamily="JetBrains Mono">[1(001), 1(001), 5(101)]</text>
              <text x="425" y="175" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">XOR = 1 ^ 1 ^ 5 = 5 ✓</text>
            </svg>
            <figcaption>Single Number III: rightmost set bit of (a ^ b) separates a=3 and b=5 into opposite buckets.</figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run — Single Number II on [2, 2, 3, 2] (32-bit bitCount % 3)</div>
            <table className="ds-tbl" style={{ marginTop: 10 }}>
              <thead>
                <tr><th>Bit Position</th><th>2 (010)</th><th>2 (010)</th><th>3 (011)</th><th>2 (010)</th><th>bitCount</th><th>bitCount % 3</th><th>Result Bit</th></tr>
              </thead>
              <tbody>
                {[
                  ["i = 0 (2⁰)", "0", "0", "1", "0", "1", "1 (≠ 0)", "1"],
                  ["i = 1 (2¹)", "1", "1", "1", "1", "4", "1 (≠ 0)", "1"],
                  ["i = 2 (2²)", "0", "0", "0", "0", "0", "0", "0"],
                  ["i = 3..31", "0", "0", "0", "0", "0", "0", "0"],
                ].map(([bit, n1, n2, n3, n4, cnt, mod, res]) => (
                  <tr key={bit}>
                    <td style={{ color: "#f43f5e" }}>{bit}</td>
                    <td><code className="ds-code">{n1}</code></td>
                    <td><code className="ds-code">{n2}</code></td>
                    <td><code className="ds-code">{n3}</code></td>
                    <td><code className="ds-code">{n4}</code></td>
                    <td style={{ color: tokens.accent2 }}>{cnt}</td>
                    <td style={{ color: tokens.accent }}>{mod}</td>
                    <td style={{ color: tokens.accent3, fontWeight: 500 }}>{res}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="ds-p" style={{ color: tokens.accent3, marginTop: 8, marginBottom: 0 }}>
              Assembled binary = <code className="ds-code">...0011₂ = 3</code> ✓ (Works for negative numbers too because Java ints use 32-bit two&apos;s complement!)
            </p>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Edge Cases &amp; Bitwise Gotchas</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li><strong className="ds-strong">Integer.MIN_VALUE in Single Number III:</strong> If <code className="ds-code">xor == Integer.MIN_VALUE</code>, <code className="ds-code">-xor</code> overflows in 32-bit signed arithmetic and stays <code className="ds-code">Integer.MIN_VALUE</code> (<code className="ds-code">0x80000000</code>), so <code className="ds-code">xor &amp; -xor</code> still isolates bit 31! Using <code className="ds-code">(num &amp; rightmost) != 0</code> (instead of <code className="ds-code">&gt; 0</code>) is critical so bit 31 works for negative numbers.</li>
              <li><strong className="ds-strong">Always check != 0, never == 1:</strong> <code className="ds-code">num &amp; (1 &lt;&lt; i)</code> evaluates to <code className="ds-code">2^i</code> (e.g., 4 or 8), not <code className="ds-code">1</code>! Checking <code className="ds-code">!= 0</code> avoids a classic bug.</li>
              <li><strong className="ds-strong">Generalization:</strong> If every element appears <code className="ds-code">k</code> times except one, the exact same bit-count loop works with <code className="ds-code">bitCount % k != 0</code>.</li>
            </ul>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="cm">// 1. Single Number I: Every element appears twice except one</span>
<span class="kw">public int</span> <span class="fn">singleNumberI</span>(<span class="kw">int</span>[] nums) {
    <span class="kw">int</span> xor = <span class="num">0</span>;
    <span class="kw">for</span> (<span class="kw">int</span> num : nums) xor ^= num;
    <span class="kw">return</span> xor;
}

<span class="cm">// 2. Single Number II: Every element appears three times except one</span>
<span class="kw">public int</span> <span class="fn">singleNumberII</span>(<span class="kw">int</span>[] nums) {
    <span class="kw">int</span> result = <span class="num">0</span>;
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; <span class="num">32</span>; i++) {
        <span class="kw">int</span> bitCount = <span class="num">0</span>;
        <span class="kw">for</span> (<span class="kw">int</span> num : nums) {
            <span class="kw">if</span> ((num &amp; (<span class="num">1</span> &lt;&lt; i)) != <span class="num">0</span>) bitCount++;
        }
        <span class="kw">if</span> (bitCount % <span class="num">3</span> != <span class="num">0</span>) {
            result |= (<span class="num">1</span> &lt;&lt; i);
        }
    }
    <span class="kw">return</span> result;
}

<span class="cm">// 3. Single Number III: Exactly two elements appear once</span>
<span class="kw">public int</span>[] <span class="fn">singleNumberIII</span>(<span class="kw">int</span>[] nums) {
    <span class="kw">int</span> xor = <span class="num">0</span>;
    <span class="kw">for</span> (<span class="kw">int</span> num : nums) xor ^= num;

    <span class="kw">int</span> rightmost = xor &amp; (-xor); <span class="cm">// isolate lowest differing bit</span>
    <span class="kw">int</span> xorA = <span class="num">0</span>, xorB = <span class="num">0</span>;
    <span class="kw">for</span> (<span class="kw">int</span> num : nums) {
        <span class="kw">if</span> ((num &amp; rightmost) != <span class="num">0</span>) xorA ^= num;
        <span class="kw">else</span> xorB ^= num;
    }
    <span class="kw">return new int</span>[]{xorA, xorB};
}`}}/></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Variant</th><th>Approach</th><th>Time</th><th>Space</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Single Number I</td>
                <td>XOR Cancellation</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Single Number II</td>
                <td>32-Bit Count % 3</td>
                <td><span className="tc tc-n">O(32·n) = O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Single Number III</td>
                <td>Rightmost Set Bit Partition</td>
                <td><span className="tc tc-n">O(2n) = O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Any Variant (Brute)</td>
                <td>HashMap Frequency Count</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-bad">O(n)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─────────────────────────────────────────────────────────────────────────
    // Q2: Subsets / Power Set via Bitmasking & Minimum Bit Flips
    // ─────────────────────────────────────────────────────────────────────────
    {
      id: "bitiq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Subsets (Power Set) & Minimum Bit Flips",
      navLabel: "Power Set & Bit Flips",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            <strong className="ds-strong">Part A — Subsets (Power Set):</strong> Given an integer array <code className="ds-code">nums</code> of <strong className="ds-strong">unique</strong> elements, return all possible subsets (the power set) without duplicates.<br/>
            <strong className="ds-strong">Part B — Minimum Bit Flips:</strong> Given two integers <code className="ds-code">start</code> and <code className="ds-code">goal</code>, return the minimum number of bit flips (<code className="ds-code">0 → 1</code> or <code className="ds-code">1 → 0</code>) needed to convert <code className="ds-code">start</code> to <code className="ds-code">goal</code>.
          </div>

          <h3 className="ds-h3">Part A — Power Set via Bitmasking (Brute Force Recursion → Iterative Mask)</h3>
          <p className="ds-p">
            For an array of length <code className="ds-code">n</code>, every element has <strong className="ds-strong">2 choices</strong>: <em>pick</em> or <em>don&apos;t pick</em> — giving <code className="ds-code">2ⁿ</code> total subsets.
            Standard backtracking explores this decision tree recursively using <code className="ds-code">O(n)</code> call-stack space.
            With <strong className="ds-strong">bitmasking</strong>, every integer <code className="ds-code">mask</code> from <code className="ds-code">0</code> to <code className="ds-code">(1 &lt;&lt; n) - 1</code> has <code className="ds-code">n</code> bits that encode one exact pick/no-pick combination: bit <code className="ds-code">j = 1</code> means include <code className="ds-code">nums[j]</code>, bit <code className="ds-code">j = 0</code> means skip it.
          </p>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 540 150">
              <text x="270" y="18" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">nums = [1, 2, 3]  |  mask = 5 (binary 101)</text>

              <rect x="65" y="34" width="120" height="44" rx="6" fill="#1a1f2e" stroke="#10b981" strokeWidth="1.5"/>
              <text x="125" y="53" textAnchor="middle" fill="#10b981" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">bit 0 = 1</text>
              <text x="125" y="69" textAnchor="middle" fill="#c8d3e0" fontSize="10" fontFamily="JetBrains Mono">Pick nums[0] = 1</text>

              <rect x="210" y="34" width="120" height="44" rx="6" fill="#1a1f2e" stroke="#64748b" strokeWidth="1.5"/>
              <text x="270" y="53" textAnchor="middle" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">bit 1 = 0</text>
              <text x="270" y="69" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">Skip nums[1] = 2</text>

              <rect x="355" y="34" width="120" height="44" rx="6" fill="#1a1f2e" stroke="#10b981" strokeWidth="1.5"/>
              <text x="415" y="53" textAnchor="middle" fill="#10b981" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">bit 2 = 1</text>
              <text x="415" y="69" textAnchor="middle" fill="#c8d3e0" fontSize="10" fontFamily="JetBrains Mono">Pick nums[2] = 3</text>

              <line x1="125" y1="78" x2="270" y2="108" stroke="#10b981" strokeWidth="1.5"/>
              <line x1="415" y1="78" x2="270" y2="108" stroke="#10b981" strokeWidth="1.5"/>
              <rect x="170" y="108" width="200" height="30" rx="6" fill="#1a1f2e" stroke="#f43f5e" strokeWidth="1.5"/>
              <text x="270" y="127" textAnchor="middle" fill="#f43f5e" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">Subset(5) = [1, 3]</text>
            </svg>
            <figcaption>Each integer mask from 0 to (1 &lt;&lt; n) - 1 maps 1-to-1 to a unique subset.</figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run — Power Set for nums = [1, 2, 3] (total = 1 &lt;&lt; 3 = 8 subsets)</div>
            <table className="ds-tbl" style={{ marginTop: 10 }}>
              <thead>
                <tr><th>mask</th><th>Binary (b₂ b₁ b₀)</th><th>Bits Set (j)</th><th>Generated Subset</th></tr>
              </thead>
              <tbody>
                {[
                  ["0", "0 0 0", "none", "[]"],
                  ["1", "0 0 1", "j = 0", "[1]"],
                  ["2", "0 1 0", "j = 1", "[2]"],
                  ["3", "0 1 1", "j = 0, 1", "[1, 2]"],
                  ["4", "1 0 0", "j = 2", "[3]"],
                  ["5", "1 0 1", "j = 0, 2", "[1, 3]"],
                  ["6", "1 1 0", "j = 1, 2", "[2, 3]"],
                  ["7", "1 1 1", "j = 0, 1, 2", "[1, 2, 3]"],
                ].map(([m, bin, bits, sub]) => (
                  <tr key={m}>
                    <td style={{ color: "#f43f5e" }}>{m}</td>
                    <td><code className="ds-code">{bin}</code></td>
                    <td style={{ color: tokens.accent2 }}>{bits}</td>
                    <td style={{ color: tokens.accent3, fontWeight: 500 }}><code className="ds-code">{sub}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="ds-h3">Part B — Minimum Bit Flips (XOR + Kernighan&apos;s Bit Count)</h3>
          <p className="ds-p">
            <strong className="ds-strong">Brute Force:</strong> Loop over all 32 bit positions <code className="ds-code">i = 0..31</code> and increment a counter whenever bit <code className="ds-code">i</code> of <code className="ds-code">start</code> differs from bit <code className="ds-code">i</code> of <code className="ds-code">goal</code> — always takes 32 iterations.
          </p>
          <p className="ds-p">
            <strong className="ds-strong">Optimal Intuition:</strong> XOR outputs <code className="ds-code">1</code> <em>only</em> where two bits differ and <code className="ds-code">0</code> where they match.
            So <code className="ds-code">xor = start ^ goal</code> marks every position that needs a flip!
            Counting those <code className="ds-code">1</code>s using <code className="ds-code">xor &amp;= (xor - 1)</code> runs in <strong className="ds-strong">O(k)</strong> where <code className="ds-strong">k</code> is only the number of differing bits.
          </p>

          <div className="trick-box">
            <div className="trick-title">Dry Run — start = 10 (1010₂) → goal = 7 (0111₂)</div>
            <table className="ds-tbl" style={{ marginTop: 10 }}>
              <thead>
                <tr><th>Step</th><th>Expression</th><th>Binary</th><th>Flips Count</th></tr>
              </thead>
              <tbody>
                {[
                  ["XOR", "10 ^ 7", "1010 ^ 0111 = 1101 (13)", "—"],
                  ["Iter 1", "13 & 12", "1101 & 1100 = 1100 (12)", "1"],
                  ["Iter 2", "12 & 11", "1100 & 1011 = 1000 (8)", "2"],
                  ["Iter 3", "8 & 7", "1000 & 0111 = 0000 (0)", "3 ✓"],
                ].map(([st, ex, bin, cnt]) => (
                  <tr key={st}>
                    <td style={{ color: "#f43f5e" }}>{st}</td>
                    <td><code className="ds-code">{ex}</code></td>
                    <td><code className="ds-code">{bin}</code></td>
                    <td style={{ color: tokens.accent3, fontWeight: 500 }}>{cnt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Constraints &amp; When Bitmasking Applies</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li><strong className="ds-strong">Mask Size Limit:</strong> Bitmasking with an <code className="ds-code">int</code> works when <code className="ds-code">n ≤ 30</code> (or <code className="ds-code">long</code> for <code className="ds-code">n ≤ 62</code>). For Subsets problems, <code className="ds-code">n ≤ 15</code> is standard since output size is already <code className="ds-code">2ⁿ</code>.</li>
              <li><strong className="ds-strong">Minimum Bit Flips Loop Condition:</strong> For non-negative inputs <code className="ds-code">xor &gt; 0</code> works, but using <code className="ds-code">xor != 0</code> is safer because it handles negative numbers (sign bit differences) cleanly too.</li>
            </ul>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="cm">// Part A: Subsets / Power Set via Bitmasking</span>
<span class="kw">public</span> <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">Integer</span>&gt;&gt; <span class="fn">subsets</span>(<span class="kw">int</span>[] nums) {
    <span class="type">List</span>&lt;<span class="type">List</span>&lt;<span class="type">Integer</span>&gt;&gt; result = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
    <span class="kw">int</span> n = nums.length;
    <span class="kw">int</span> totalSubsets = <span class="num">1</span> &lt;&lt; n; <span class="cm">// 2^n</span>

    <span class="kw">for</span> (<span class="kw">int</span> mask = <span class="num">0</span>; mask &lt; totalSubsets; mask++) {
        <span class="type">List</span>&lt;<span class="type">Integer</span>&gt; list = <span class="kw">new</span> <span class="type">ArrayList</span>&lt;&gt;();
        <span class="kw">for</span> (<span class="kw">int</span> j = <span class="num">0</span>; j &lt; n; j++) {
            <span class="kw">if</span> ((mask &amp; (<span class="num">1</span> &lt;&lt; j)) != <span class="num">0</span>) {
                list.<span class="fn">add</span>(nums[j]);
            }
        }
        result.<span class="fn">add</span>(list);
    }
    <span class="kw">return</span> result;
}

<span class="cm">// Part B: Minimum Bit Flips to Convert Number</span>
<span class="kw">public int</span> <span class="fn">minBitFlips</span>(<span class="kw">int</span> start, <span class="kw">int</span> goal) {
    <span class="kw">int</span> xor = start ^ goal;
    <span class="kw">int</span> count = <span class="num">0</span>;
    <span class="kw">while</span> (xor != <span class="num">0</span>) {
        xor = xor &amp; (xor - <span class="num">1</span>); <span class="cm">// clear rightmost set bit</span>
        count++;
    }
    <span class="kw">return</span> count;
}`}}/></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Problem</th><th>Approach</th><th>Time</th><th>Space (Aux)</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Power Set</td>
                <td>Bitmasking (<code className="ds-code">0 .. 2ⁿ-1</code>)</td>
                <td><span className="tc tc-bad">O(n · 2ⁿ)</span></td>
                <td><span className="tc tc-1">O(1)</span> (output O(n·2ⁿ))</td>
              </tr>
              <tr>
                <td>Min Bit Flips</td>
                <td>Loop 32 bits (Brute)</td>
                <td><span className="tc tc-1">O(32)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Min Bit Flips</td>
                <td>XOR + Kernighan&apos;s</td>
                <td><span className="tc tc-1">O(k)</span> (k = differing bits ≤ 32)</td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─────────────────────────────────────────────────────────────────────────
    // Q3: Power of Two, Count Set Bits (Kernighan's) & Swap Without Temp
    // ─────────────────────────────────────────────────────────────────────────
    {
      id: "bitiq3",
      labelText: "Question 03",
      labelColor: tokens.accent5,
      title: "Power of Two, Count Set Bits & Swap Without Temp",
      navLabel: "Power of 2, Set Bits, Swap",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Three essential O(1)-space bit-manipulation building blocks frequently asked as warm-ups or follow-ups:<br/>
            <strong className="ds-strong">1. Power of Two:</strong> Return <code className="ds-code">true</code> if integer <code className="ds-code">n</code> is a power of 2 (<code className="ds-code">2⁰, 2¹, 2², ...</code>).<br/>
            <strong className="ds-strong">2. Count Set Bits:</strong> Count the number of <code className="ds-code">1</code>s in the 32-bit binary representation of <code className="ds-code">n</code>.<br/>
            <strong className="ds-strong">3. Swap Without Temp:</strong> Swap two integers <code className="ds-code">a</code> and <code className="ds-code">b</code> without using a third variable.
          </div>

          <h3 className="ds-h3">1. Power of Two — Brute Force O(log n) → O(1) Bit Trick</h3>
          <p className="ds-p">
            <strong className="ds-strong">Brute Force:</strong> Keep dividing <code className="ds-code">n</code> by 2 while <code className="ds-code">n % 2 == 0</code>, then check if <code className="ds-code">n == 1</code> → <strong className="ds-strong">O(log n)</strong>.
          </p>
          <p className="ds-p">
            <strong className="ds-strong">Optimal Intuition:</strong> In binary, every power of two has <strong className="ds-strong">exactly one set bit</strong> (e.g., <code className="ds-code">1=0001</code>, <code className="ds-code">2=0010</code>, <code className="ds-code">4=0100</code>, <code className="ds-code">16=10000</code>).
            Subtracting 1 flips that single <code className="ds-code">1</code> to <code className="ds-code">0</code> and all trailing <code className="ds-code">0</code>s to <code className="ds-code">1</code>s (e.g., <code className="ds-code">16 = 10000</code>, <code className="ds-code">15 = 01111</code>).
            Therefore, <code className="ds-code">n &amp; (n - 1) == 0</code> clears the only set bit and yields <code className="ds-code">0</code>! Always pair with <code className="ds-code">n &gt; 0</code> to reject <code className="ds-code">0</code> and negative numbers.
          </p>

          <h3 className="ds-h3">2. Count Set Bits — Brian Kernighan&apos;s Algorithm</h3>
          <p className="ds-p">
            <strong className="ds-strong">Brute Force:</strong> Shift <code className="ds-code">n</code> right 32 times (or test <code className="ds-code">1 &lt;&lt; i</code> for <code className="ds-code">i = 0..31</code>) — always does 32 checks even if <code className="ds-code">n = 8</code> (only 1 set bit).
          </p>
          <p className="ds-p">
            <strong className="ds-strong">Kernighan&apos;s Insight:</strong> The operation <code className="ds-code">n = n &amp; (n - 1)</code> always unsets the <strong className="ds-strong">rightmost set bit</strong> of <code className="ds-code">n</code> while leaving all higher bits untouched.
            Repeating this until <code className="ds-code">n == 0</code> executes <strong className="ds-strong">exactly once per set bit</strong>!
          </p>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 540 165">
              <rect x="20" y="15" width="145" height="52" rx="6" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.5"/>
              <text x="92" y="34" textAnchor="middle" fill="#3b82f6" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">n = 13 (1101)</text>
              <text x="92" y="52" textAnchor="middle" fill="#c8d3e0" fontSize="10" fontFamily="JetBrains Mono">&amp; 12 (1100)</text>

              <line x1="165" y1="41" x2="195" y2="41" stroke="#64748b" strokeWidth="1.5"/>
              <rect x="195" y="15" width="145" height="52" rx="6" fill="#1a1f2e" stroke="#a855f7" strokeWidth="1.5"/>
              <text x="267" y="34" textAnchor="middle" fill="#a855f7" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">n = 12 (1100)</text>
              <text x="267" y="52" textAnchor="middle" fill="#c8d3e0" fontSize="10" fontFamily="JetBrains Mono">&amp; 11 (1011)</text>

              <line x1="340" y1="41" x2="370" y2="41" stroke="#64748b" strokeWidth="1.5"/>
              <rect x="370" y="15" width="145" height="52" rx="6" fill="#1a1f2e" stroke="#10b981" strokeWidth="1.5"/>
              <text x="442" y="34" textAnchor="middle" fill="#10b981" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">n = 8 (1000)</text>
              <text x="442" y="52" textAnchor="middle" fill="#c8d3e0" fontSize="10" fontFamily="JetBrains Mono">&amp; 7 (0111)</text>

              <line x1="442" y1="67" x2="442" y2="95" stroke="#64748b" strokeWidth="1.5"/>
              <rect x="320" y="95" width="195" height="44" rx="6" fill="#1a1f2e" stroke="#f43f5e" strokeWidth="1.5"/>
              <text x="417" y="114" textAnchor="middle" fill="#f43f5e" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">n = 0 (0000) → STOP</text>
              <text x="417" y="130" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">3 iterations = 3 set bits ✓</text>

              <rect x="20" y="95" width="265" height="44" rx="6" fill="#1a1f2e" stroke="#334155" strokeWidth="1"/>
              <text x="152" y="114" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">Each n &amp; (n - 1) strips the</text>
              <text x="152" y="130" textAnchor="middle" fill="#c8d3e0" fontSize="10" fontFamily="JetBrains Mono">rightmost 1 bit until n == 0.</text>
            </svg>
            <figcaption>Brian Kernighan&apos;s algorithm: 13 (1101₂) takes exactly 3 steps — one per set bit.</figcaption>
          </div>

          <h3 className="ds-h3">3. Swap Without Temp — XOR Self-Inverse</h3>
          <p className="ds-p">
            Using <code className="ds-code">a ^ a = 0</code> and <code className="ds-code">a ^ 0 = a</code>, three XOR assignments swap <code className="ds-code">a</code> and <code className="ds-code">b</code> in-place without overflow risk (unlike <code className="ds-code">a = a + b</code>) and without a temporary variable.
          </p>

          <div className="trick-box">
            <div className="trick-title">Dry Run — Swap a = 5, b = 9 via XOR</div>
            <table className="ds-tbl" style={{ marginTop: 10 }}>
              <thead>
                <tr><th>Step</th><th>Operation</th><th>a</th><th>b</th><th>Why it works</th></tr>
              </thead>
              <tbody>
                {[
                  ["Init", "—", "5 (0101)", "9 (1001)", "Starting values"],
                  ["Step 1", "a = a ^ b", "12 (1100)", "9 (1001)", "a now holds (5 ^ 9)"],
                  ["Step 2", "b = a ^ b", "12 (1100)", "5 (0101)", "(5 ^ 9) ^ 9 = 5 ^ (9 ^ 9) = 5"],
                  ["Step 3", "a = a ^ b", "9 (1001)", "5 (0101)", "(5 ^ 9) ^ 5 = 9 ^ (5 ^ 5) = 9 ✓"],
                ].map(([st, op, a, b, why]) => (
                  <tr key={st}>
                    <td style={{ color: "#f43f5e" }}>{st}</td>
                    <td><code className="ds-code">{op}</code></td>
                    <td><code className="ds-code">{a}</code></td>
                    <td><code className="ds-code">{b}</code></td>
                    <td style={{ color: "#c8d3e0", fontSize: 12 }}>{why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Follow-Ups &amp; Classic Traps</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li><strong className="ds-strong">Negative numbers in Kernighan&apos;s:</strong> Always write <code className="ds-code">while (n != 0)</code>, NOT <code className="ds-code">while (n &gt; 0)</code>! For <code className="ds-code">n = -13</code>, Java represents it in 32-bit two&apos;s complement (<code className="ds-code">111...1110011</code>, 30 set bits) — <code className="ds-code">n != 0</code> counts all 30 bits accurately, whereas <code className="ds-code">n &gt; 0</code> returns 0!</li>
              <li><strong className="ds-strong">Power of Two follow-up (excluding 1):</strong> If an interviewer asks to treat <code className="ds-code">1</code> (<code className="ds-code">2⁰</code>) as <code className="ds-code">false</code>, remember that every odd number (<code className="ds-code">(n &amp; 1) != 0</code>) can be rejected immediately before checking <code className="ds-code">(n &amp; (n - 1)) == 0</code>.</li>
              <li><strong className="ds-strong">XOR Swap Trap (<code className="ds-code">i == j</code>):</strong> Never XOR-swap an array element with itself (<code className="ds-code">arr[i] ^= arr[i]</code>)! Because <code className="ds-code">x ^ x = 0</code>, both values are wiped to <code className="ds-code">0</code>. Always guard with <code className="ds-code">if (i != j)</code>.</li>
            </ul>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="cm">// 1. Power of Two</span>
<span class="kw">public boolean</span> <span class="fn">isPowerOfTwo</span>(<span class="kw">int</span> n) {
    <span class="kw">return</span> n &gt; <span class="num">0</span> &amp;&amp; (n &amp; (n - <span class="num">1</span>)) == <span class="num">0</span>;
}

<span class="cm">// 2. Count Set Bits (Brian Kernighan's Algorithm)</span>
<span class="kw">public int</span> <span class="fn">countSetBits</span>(<span class="kw">int</span> n) {
    <span class="kw">int</span> count = <span class="num">0</span>;
    <span class="kw">while</span> (n != <span class="num">0</span>) {
        n = n &amp; (n - <span class="num">1</span>); <span class="cm">// unset rightmost set bit</span>
        count++;
    }
    <span class="kw">return</span> count;
}

<span class="cm">// 3. Swap Without Temp (with self-swap guard for arrays)</span>
<span class="kw">public void</span> <span class="fn">swap</span>(<span class="kw">int</span>[] arr, <span class="kw">int</span> i, <span class="kw">int</span> j) {
    <span class="kw">if</span> (i == j) <span class="kw">return</span>; <span class="cm">// critical: x ^ x = 0 would erase the value!</span>
    arr[i] = arr[i] ^ arr[j];
    arr[j] = arr[i] ^ arr[j];
    arr[i] = arr[i] ^ arr[j];
}`}}/></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Problem</th><th>Approach</th><th>Time</th><th>Space</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Power of Two</td>
                <td><code className="ds-code">n &gt; 0 &amp;&amp; (n &amp; (n - 1)) == 0</code></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Count Set Bits</td>
                <td>Kernighan&apos;s (<code className="ds-code">n &amp;= n - 1</code>)</td>
                <td><span className="tc tc-1">O(k)</span> (k = set bits ≤ 32)</td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Swap Without Temp</td>
                <td>3× XOR</td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
