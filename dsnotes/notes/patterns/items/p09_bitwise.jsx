import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const BIT_GROUPS = [
  {
    pattern: "Bitwise Operations — Masks, Shifts & XOR Tricks",
    summary:
      "Manipulate individual bits in O(1) using &, |, ^, ~, <<, and >>, and exploit XOR cancellation (a ^ a = 0) and n & (n - 1).",
    problems: [
      {
        id: "pat-bit-1",
        title: "Q1. Power of Two",
        url: "https://leetcode.com/problems/power-of-two/",
        complexity: "O(1) Time / O(1) Space",
        hint: "A positive power of two has exactly one set bit, so n & (n - 1) clears that single bit and leaves 0.",
        approach:
          "Check n > 0 (since 0 and negative numbers are not powers of two) and verify (n & (n - 1)) == 0.",
        code: `class Solution {
    public boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }
}`,
      },
      {
        id: "pat-bit-2",
        title: "Q2. Number of 1 Bits (Count Set Bits)",
        url: "https://leetcode.com/problems/number-of-1-bits/",
        complexity: "O(Set Bits) Time / O(1) Space",
        hint: "Brian Kernighan's trick: n &= (n - 1) clears the lowest set bit in one step.",
        approach:
          "Loop while n != 0, clearing the rightmost set bit with n = n & (n - 1) and incrementing count. Runs in iterations equal to the number of 1 bits rather than 32.",
        code: `class Solution {
    public int hammingWeight(int n) {
        int count = 0;
        while (n != 0) {
            n &= (n - 1);
            count++;
        }
        return count;
    }
}`,
      },
      {
        id: "pat-bit-3",
        title: "Q3. Single Number (Only Non-Repeating Element)",
        url: "https://leetcode.com/problems/single-number/",
        complexity: "O(N) Time / O(1) Space",
        hint: "XOR is commutative and associative with x ^ x = 0 and x ^ 0 = x. XORing all elements cancels every pair.",
        approach:
          "Initialize ans = 0 and XOR every number in nums into ans. Duplicate pairs cancel to 0, leaving the unique element.",
        code: `class Solution {
    public int singleNumber(int[] nums) {
        int ans = 0;
        for (int x : nums) {
            ans ^= x;
        }
        return ans;
    }
}`,
      },
      {
        id: "pat-bit-4",
        title: "Q4. Get, Set, and Clear the ith Bit",
        url: "https://www.geeksforgeeks.org/problems/bit-manipulation-1666686020/1",
        complexity: "O(1) Time / O(1) Space",
        hint: "Build a bitmask (1 << k) where k is the 0-based bit index (or i - 1 for 1-based). Use & to get, | to set, and & ~mask to clear.",
        approach:
          "Given 1-based bit position i, shift by (i - 1): getBit = (num >> (i - 1)) & 1, setBit = num | (1 << (i - 1)), clearBit = num & ~(1 << (i - 1)).",
        code: `class Solution {
    static void bitManipulation(int num, int i) {
        int shift = i - 1;
        int getBit = (num >> shift) & 1;
        int setBit = num | (1 << shift);
        int clearBit = num & ~(1 << shift);
        System.out.print(getBit + " " + setBit + " " + clearBit);
    }
}`,
      },
    ],
  },
];

export const bitwisePatternTab = {
  id: "patBitwise",
  label: "Bitwise Operations",
  colorVar: tokens.accent4,
  sections: [
    {
      id: "bitMentalModel",
      labelText: "Mental Model",
      labelColor: tokens.accent4,
      title: "Bitwise Operations — Binary, Two's Complement & Operators",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            Every integer in Java is stored as a fixed-width sequence of{" "}
            <strong className="ds-strong">bits</strong> (32 bits for{" "}
            <code className="ds-code">int</code>, 64 bits for{" "}
            <code className="ds-code">long</code>). Bitwise operations act on all
            bit positions <strong className="ds-strong">in parallel</strong> in a
            single CPU cycle—giving <span className="tc tc-1">O(1)</span>{" "}
            primitives for parity checks, flag packing, subset enumeration, and
            pair cancellation.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <strong className="ds-strong">Binary Representation</strong>
              <p className="ds-p">
                Bit <code className="ds-code">i</code> (0-indexed from the
                rightmost LSB) carries positional weight{" "}
                <code className="ds-code">2ⁱ</code>. For example,{" "}
                <code className="ds-code">13 = 8 + 4 + 1 = 1101₂</code>. The
                leftmost bit (bit 31 for <code className="ds-code">int</code>) is
                the <strong className="ds-strong">sign bit (MSB)</strong>: 0 for
                non-negative, 1 for negative.
              </p>
            </div>
            <div className="prop-card">
              <strong className="ds-strong">Two&apos;s Complement</strong>
              <p className="ds-p">
                Negative integers are encoded as{" "}
                <code className="ds-code">-x = ~x + 1</code> (invert every bit,
                then add 1). This gives a unique <code className="ds-code">0</code>{" "}
                and makes <code className="ds-code">x + (-x) = 0</code> wrap
                cleanly modulo <code className="ds-code">2³²</code>. Range:{" "}
                <code className="ds-code">[-2³¹, 2³¹ - 1]</code>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Bitwise Operators &amp; Truth Table</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Operator</th>
                <th>Truth Rule (per bit)</th>
                <th>Key Algebraic Identities</th>
                <th>Primary Use Case</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code className="ds-code">a &amp; b</code> (AND)
                </td>
                <td>1 iff both bits are 1</td>
                <td>
                  <code className="ds-code">x &amp; 0 = 0</code>,{" "}
                  <code className="ds-code">x &amp; x = x</code>,{" "}
                  <code className="ds-code">x &amp; 1 = LSB</code>
                </td>
                <td>Test or clear bits, parity check</td>
              </tr>
              <tr>
                <td>
                  <code className="ds-code">a | b</code> (OR)
                </td>
                <td>1 if either bit is 1</td>
                <td>
                  <code className="ds-code">x | 0 = x</code>,{" "}
                  <code className="ds-code">x | x = x</code>,{" "}
                  <code className="ds-code">x | ~x = -1</code>
                </td>
                <td>Set bits, merge bitmasks</td>
              </tr>
              <tr>
                <td>
                  <code className="ds-code">a ^ b</code> (XOR)
                </td>
                <td>1 iff bits differ</td>
                <td>
                  <code className="ds-code">x ^ x = 0</code>,{" "}
                  <code className="ds-code">x ^ 0 = x</code> (commutative &amp; associative)
                </td>
                <td>Toggle bits, cancel duplicate pairs</td>
              </tr>
              <tr>
                <td>
                  <code className="ds-code">~a</code> (NOT)
                </td>
                <td>Flips 0 ↔ 1 across all bits</td>
                <td>
                  <code className="ds-code">~x = -x - 1</code>,{" "}
                  <code className="ds-code">~(a &amp; b) = ~a | ~b</code>
                </td>
                <td>Invert mask for clearing bits</td>
              </tr>
              <tr>
                <td>
                  <code className="ds-code">a &lt;&lt; k</code> (Left Shift)
                </td>
                <td>Shifts left, zero-fills right</td>
                <td>
                  <code className="ds-code">1 &lt;&lt; k = 2ᵏ</code>,{" "}
                  <code className="ds-code">a &lt;&lt; k ≈ a × 2ᵏ</code>
                </td>
                <td>Build single-bit mask, power of 2</td>
              </tr>
              <tr>
                <td>
                  <code className="ds-code">a &gt;&gt; k</code> (Arith. Right)
                </td>
                <td>Shifts right, copies sign bit</td>
                <td>
                  <code className="ds-code">a &gt;&gt; 1 = floor(a / 2)</code>
                </td>
                <td>Divide signed int by powers of 2</td>
              </tr>
              <tr>
                <td>
                  <code className="ds-code">a &gt;&gt;&gt; k</code> (Logical Right)
                </td>
                <td>Shifts right, zero-fills MSB</td>
                <td>Treats bit pattern as unsigned</td>
                <td>Safe bit-scanning on negative ints</td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">
            Worked Example: <code className="ds-code">a = 5 (0101₂)</code> &amp;{" "}
            <code className="ds-code">b = 3 (0011₂)</code>
          </h3>
          <div className="prop-grid">
            <div className="prop-card">
              <strong className="ds-strong">Bitwise AND / OR / XOR</strong>
              <ul className="ds-ul">
                <li>
                  <code className="ds-code">5 &amp; 3</code>:{" "}
                  <code className="ds-code">0101 &amp; 0011 = 0001₂ = 1</code>{" "}
                  (only bit 0 has both bits <code className="ds-code">1</code>)
                </li>
                <li>
                  <code className="ds-code">5 | 3</code>:{" "}
                  <code className="ds-code">0101 | 0011 = 0111₂ = 7</code>{" "}
                  (bits 0, 1, 2 have at least one <code className="ds-code">1</code>)
                </li>
                <li>
                  <code className="ds-code">5 ^ 3</code>:{" "}
                  <code className="ds-code">0101 ^ 0011 = 0110₂ = 6</code>{" "}
                  (bits 1 and 2 differ)
                </li>
              </ul>
            </div>
            <div className="prop-card">
              <strong className="ds-strong">Shift Progression (<code className="ds-code">× 2ᵏ</code> &amp; <code className="ds-code">/ 2ᵏ</code>)</strong>
              <ul className="ds-ul">
                <li>
                  <code className="ds-code">5 &lt;&lt; 1 = 1010₂ = 10</code>,{" "}
                  <code className="ds-code">5 &gt;&gt; 1 = 0010₂ = 2</code>
                </li>
                <li>
                  <strong className="ds-strong">Left shift from 1:</strong>{" "}
                  <code className="ds-code">1&lt;&lt;1 = 2</code>,{" "}
                  <code className="ds-code">1&lt;&lt;2 = 4</code>,{" "}
                  <code className="ds-code">1&lt;&lt;3 = 8</code> (<code className="ds-code">1 × 2ᵏ</code>)
                </li>
                <li>
                  <strong className="ds-strong">Right shift from 8:</strong>{" "}
                  <code className="ds-code">8&gt;&gt;1 = 4</code>,{" "}
                  <code className="ds-code">8&gt;&gt;2 = 2</code>,{" "}
                  <code className="ds-code">8&gt;&gt;3 = 1</code> (<code className="ds-code">8 / 2ᵏ</code>)
                </li>
              </ul>
            </div>
          </div>

          <div className="callout proof">
            <div className="callout-label">Why XOR Cancels Pairs &amp; Adds Without Carry</div>
            <p className="ds-p">
              Because <code className="ds-code">^</code> is both{" "}
              <strong className="ds-strong">commutative</strong> (
              <code className="ds-code">a ^ b = b ^ a</code>) and{" "}
              <strong className="ds-strong">associative</strong> (
              <code className="ds-code">(a ^ b) ^ c = a ^ (b ^ c)</code>), any
              pair of equal numbers can be regrouped adjacent to each other and
              reduced via <code className="ds-code">x ^ x = 0</code>. Moreover,{" "}
              <code className="ds-code">a ^ b</code> equals binary addition{" "}
              <em>without carries</em>, while{" "}
              <code className="ds-code">(a &amp; b) &lt;&lt; 1</code> captures
              the exact carries—giving{" "}
              <code className="ds-code">a + b = (a ^ b) + ((a &amp; b) &lt;&lt; 1)</code>.
            </p>
          </div>

          <h3 className="ds-h3">Visualizing Two&apos;s Complement &amp; Shift Operators</h3>
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 185"
              style={{
                width: "100%",
                maxWidth: 680,
                background: "#0d1117",
                borderRadius: 10,
                display: "block",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {/* Left panel: Two's Complement (+5 vs -5) */}
              <text x="20" y="22" fill="#a855f7" fontSize="11" fontWeight="700">
                Two&apos;s Complement: -5 = ~5 + 1 (8-bit view)
              </text>

              <text x="20" y="48" fill="#cbd5e1" fontSize="10.5">
                +5
              </text>
              {["0", "0", "0", "0", "0", "1", "0", "1"].map((bit, idx) => (
                <g key={`pos-${idx}`}>
                  <rect
                    x={60 + idx * 30}
                    y={32}
                    width={25}
                    height={22}
                    rx={4}
                    fill={idx === 0 ? "#1e293b" : "#161b22"}
                    stroke={idx === 0 ? "#64748b" : "#334155"}
                  />
                  <text
                    x={72.5 + idx * 30}
                    y={47}
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {bit}
                  </text>
                </g>
              ))}

              <text x="20" y="80" fill="#93c5fd" fontSize="10.5">
                ~5
              </text>
              {["1", "1", "1", "1", "1", "0", "1", "0"].map((bit, idx) => (
                <g key={`not-${idx}`}>
                  <rect
                    x={60 + idx * 30}
                    y={64}
                    width={25}
                    height={22}
                    rx={4}
                    fill="#161b22"
                    stroke="#3b82f6"
                  />
                  <text
                    x={72.5 + idx * 30}
                    y={79}
                    textAnchor="middle"
                    fill="#93c5fd"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {bit}
                  </text>
                </g>
              ))}

              <text x="20" y="112" fill="#10b981" fontSize="10.5" fontWeight="700">
                -5
              </text>
              {["1", "1", "1", "1", "1", "0", "1", "1"].map((bit, idx) => (
                <g key={`neg-${idx}`}>
                  <rect
                    x={60 + idx * 30}
                    y={96}
                    width={25}
                    height={22}
                    rx={4}
                    fill={idx === 0 ? "#3b0764" : "#064e3b"}
                    stroke={idx === 0 ? "#a855f7" : "#10b981"}
                  />
                  <text
                    x={72.5 + idx * 30}
                    y={111}
                    textAnchor="middle"
                    fill="#ecfdf5"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {bit}
                  </text>
                </g>
              ))}

              <text x="20" y="140" fill="#94a3b8" fontSize="10">
                MSB = 1 (-128 + 64 + 32 + 16 + 8 + 2 + 1 = -5)
              </text>
              <text x="20" y="160" fill="#fde68a" fontSize="10">
                Check: (+5) + (-5) = 1 00000000₂ → 0 (overflow dropped)
              </text>

              {/* Right panel: Shift Operators */}
              <rect
                x="336"
                y="16"
                width="326"
                height="154"
                rx={8}
                fill="#161b22"
                stroke="#30363d"
              />
              <text x="352" y="38" fill="#a855f7" fontSize="11" fontWeight="700">
                Shift Mechanics (8-bit example: x = -4 = 11111100₂)
              </text>
              <text x="352" y="64" fill="#e2e8f0" fontSize="10.5">
                x &lt;&lt; 1  → 11111000₂ = -8   (zero-fill LSB)
              </text>
              <text x="352" y="90" fill="#93c5fd" fontSize="10.5">
                x &gt;&gt; 1  → 11111110₂ = -2   (sign-extend MSB=1)
              </text>
              <text x="352" y="116" fill="#6ee7b7" fontSize="10.5">
                x &gt;&gt;&gt; 1 → 01111110₂ = +126 (zero-fill MSB=0)
              </text>
              <text x="352" y="148" fill="#fca5a5" fontSize="10">
                Always use &gt;&gt;&gt; when scanning bits of unknown sign!
              </text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "bitVariantsDryRun",
      labelText: "Mechanics",
      labelColor: tokens.accent4,
      title: "Bitwise Operations — Core Variants & Step-by-Step Dry Run",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">1. Single-Bit Manipulation (0-Based Index i)</h3>
          <p className="ds-p">
            Create a single-bit mask <code className="ds-code">mask = 1 &lt;&lt; i</code>{" "}
            (or <code className="ds-code">1 &lt;&lt; (i - 1)</code> for 1-based
            problems). Because <code className="ds-code">1 &lt;&lt; 0 = 0001₂</code>,{" "}
            <code className="ds-code">1 &lt;&lt; 1 = 0010₂</code>,{" "}
            <code className="ds-code">1 &lt;&lt; 2 = 0100₂</code>, and{" "}
            <code className="ds-code">1 &lt;&lt; 3 = 1000₂</code>,{" "}
            <code className="ds-code">1 &lt;&lt; i</code> produces a number where{" "}
            <strong className="ds-strong">only the ith bit is 1</strong> and all
            other bits are <code className="ds-code">0</code>. Combine it with the
            target integer using one of four atomic operations:
          </p>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Get ith bit:</strong>{" "}
              <code className="ds-code">(n &gt;&gt; i) &amp; 1</code> shifts bit{" "}
              <code className="ds-code">i</code> down to position 0 and masks off
              everything else, returning <code className="ds-code">0</code> or{" "}
              <code className="ds-code">1</code>. Alternatively,{" "}
              <code className="ds-code">(n &amp; (1 &lt;&lt; i)) != 0 ? 1 : 0</code>.{" "}
              <em>Dry run:</em> for <code className="ds-code">n = 5 (0101₂), i = 2</code>,{" "}
              <code className="ds-code">0101 &amp; 0100 = 0100 ≠ 0</code> →{" "}
              <code className="ds-code">1</code>; for{" "}
              <code className="ds-code">n = 2 (0010₂), i = 2</code>,{" "}
              <code className="ds-code">0010 &amp; 0100 = 0000</code> →{" "}
              <code className="ds-code">0</code>.
            </li>
            <li>
              <strong className="ds-strong">Set ith bit:</strong>{" "}
              <code className="ds-code">n | (1 &lt;&lt; i)</code> forces bit{" "}
              <code className="ds-code">i</code> to <code className="ds-code">1</code>{" "}
              (<code className="ds-code">0 | 1 = 1</code>,{" "}
              <code className="ds-code">1 | 1 = 1</code>) while leaving all other
              bits untouched (<code className="ds-code">x | 0 = x</code>).{" "}
              <em>Dry run:</em> for <code className="ds-code">n = 5 (0101₂), i = 1</code>,{" "}
              <code className="ds-code">0101 | 0010 = 0111₂ = 7</code>.
            </li>
            <li>
              <strong className="ds-strong">Clear ith bit:</strong>{" "}
              <code className="ds-code">n &amp; ~(1 &lt;&lt; i)</code> uses an
              inverted mask (all <code className="ds-code">1</code>s except a{" "}
              <code className="ds-code">0</code> at <code className="ds-code">i</code>)
              to force bit <code className="ds-code">i</code> to{" "}
              <code className="ds-code">0</code>.
            </li>
            <li>
              <strong className="ds-strong">Toggle ith bit:</strong>{" "}
              <code className="ds-code">n ^ (1 &lt;&lt; i)</code> flips bit{" "}
              <code className="ds-code">i</code> (<code className="ds-code">0 ↔ 1</code>).
            </li>
          </ul>

          <h3 className="ds-h3">2. Brian Kernighan&apos;s Trick, Power of Two &amp; Lowest Set Bit</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <strong className="ds-strong">Clear Lowest Set Bit: n &amp; (n - 1)</strong>
              <p className="ds-p">
                Subtracting <code className="ds-code">1</code> from{" "}
                <code className="ds-code">n</code> borrows from the rightmost{" "}
                <code className="ds-code">1</code> bit—turning it into{" "}
                <code className="ds-code">0</code> and flipping every trailing{" "}
                <code className="ds-code">0</code> to <code className="ds-code">1</code>.
                ANDing <code className="ds-code">n &amp; (n - 1)</code> zeroes out
                only that lowest set bit.
              </p>
            </div>
            <div className="prop-card">
              <strong className="ds-strong">Power of Two Check</strong>
              <p className="ds-p">
                Powers of two (<code className="ds-code">1=0001₂</code>,{" "}
                <code className="ds-code">2=0010₂</code>,{" "}
                <code className="ds-code">4=0100₂</code>,{" "}
                <code className="ds-code">8=1000₂</code>) have{" "}
                <strong className="ds-strong">exactly one</strong> set bit at a
                single position. Clearing that only bit leaves{" "}
                <code className="ds-code">0</code> (e.g.,{" "}
                <code className="ds-code">8 &amp; 7 = 1000 &amp; 0111 = 0</code>):{" "}
                <code className="ds-code">n &gt; 0 &amp;&amp; (n &amp; (n - 1)) == 0</code>.
                The <code className="ds-code">n &gt; 0</code> guard rejects{" "}
                <code className="ds-code">0</code> and negative values like{" "}
                <code className="ds-code">Integer.MIN_VALUE</code>.
              </p>
            </div>
            <div className="prop-card">
              <strong className="ds-strong">Isolate Lowest Set Bit: n &amp; -n</strong>
              <p className="ds-p">
                Since <code className="ds-code">-n = ~n + 1</code>, all bits to
                the left of the rightmost <code className="ds-code">1</code> are
                inverted, while the rightmost <code className="ds-code">1</code>{" "}
                and trailing <code className="ds-code">0</code>s stay identical.
                ANDing yields a power-of-two mask containing only the LSB.
              </p>
            </div>
            <div className="prop-card">
              <strong className="ds-strong">Single Number (XOR Cancellation)</strong>
              <p className="ds-p">
                In an array where every element appears twice except one—e.g.,{" "}
                <code className="ds-code">[1, 2, 1, 4, 3, 4, 3]</code>—initializing{" "}
                <code className="ds-code">ans = 0</code> and running{" "}
                <code className="ds-code">ans ^= x</code> gives{" "}
                <code className="ds-code">(1^1) ^ (4^4) ^ (3^3) ^ 2 = 0 ^ 2 = 2</code>{" "}
                in <span className="tc tc-n">O(N)</span> time and{" "}
                <span className="tc tc-1">O(1)</span> space.
              </p>
            </div>
          </div>

          <div className="callout info">
            <div className="callout-label">In-Place XOR Swap — 3-Step Algebraic Proof</div>
            <p className="ds-p">
              Given <code className="ds-code">a_old</code> and{" "}
              <code className="ds-code">b_old</code>, three XOR assignments swap
              them without a third variable:
            </p>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Step 1:</strong>{" "}
                <code className="ds-code">a = a ^ b</code> →{" "}
                <code className="ds-code">a_new = a_old ^ b_old</code>
              </li>
              <li>
                <strong className="ds-strong">Step 2:</strong>{" "}
                <code className="ds-code">b = b ^ a</code> →{" "}
                <code className="ds-code">b_new = b_old ^ (a_old ^ b_old) = a_old ^ (b_old ^ b_old) = a_old</code>
              </li>
              <li>
                <strong className="ds-strong">Step 3:</strong>{" "}
                <code className="ds-code">a = a ^ b</code> →{" "}
                <code className="ds-code">a_final = (a_old ^ b_old) ^ a_old = b_old ^ (a_old ^ a_old) = b_old</code>
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">
            Dry Run — Brian Kernighan Set-Bit Count (<code className="ds-code">n = 13</code>,{" "}
            <code className="ds-code">1101₂</code>)
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Iteration</th>
                <th>n (Binary)</th>
                <th>n - 1 (Binary)</th>
                <th>n &amp; (n - 1)</th>
                <th>count</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Start</td>
                <td>
                  <code className="ds-code">13 (1101₂)</code>
                </td>
                <td>—</td>
                <td>—</td>
                <td>0</td>
              </tr>
              <tr>
                <td>Iter 1</td>
                <td>
                  <code className="ds-code">1101₂</code>
                </td>
                <td>
                  <code className="ds-code">1100₂ (12)</code>
                </td>
                <td>
                  <code className="ds-code">1100₂ (12)</code>
                </td>
                <td>1</td>
              </tr>
              <tr>
                <td>Iter 2</td>
                <td>
                  <code className="ds-code">1100₂</code>
                </td>
                <td>
                  <code className="ds-code">1011₂ (11)</code>
                </td>
                <td>
                  <code className="ds-code">1000₂ (8)</code>
                </td>
                <td>2</td>
              </tr>
              <tr>
                <td>Iter 3</td>
                <td>
                  <code className="ds-code">1000₂</code>
                </td>
                <td>
                  <code className="ds-code">0111₂ (7)</code>
                </td>
                <td>
                  <code className="ds-code">0000₂ (0)</code>
                </td>
                <td>3 (Done!)</td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">Visualizing n &amp; (n - 1) vs n &amp; -n (n = 12)</h3>
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 185"
              style={{
                width: "100%",
                maxWidth: 680,
                background: "#0d1117",
                borderRadius: 10,
                display: "block",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {/* Left: Brian Kernighan n & (n - 1) */}
              <text x="20" y="22" fill="#a855f7" fontSize="11" fontWeight="700">
                Clear LSB: n &amp; (n - 1) for n = 12
              </text>

              <text x="20" y="48" fill="#cbd5e1" fontSize="10.5">
                n = 12
              </text>
              {["0", "0", "0", "0", "1", "1", "0", "0"].map((bit, idx) => (
                <g key={`bk-n-${idx}`}>
                  <rect
                    x={86 + idx * 29}
                    y={32}
                    width={24}
                    height={22}
                    rx={4}
                    fill={idx === 5 ? "#3b0764" : "#161b22"}
                    stroke={idx === 5 ? "#a855f7" : "#334155"}
                  />
                  <text
                    x={98 + idx * 29}
                    y={47}
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {bit}
                  </text>
                </g>
              ))}

              <text x="20" y="80" fill="#cbd5e1" fontSize="10.5">
                n-1=11
              </text>
              {["0", "0", "0", "0", "1", "0", "1", "1"].map((bit, idx) => (
                <g key={`bk-m-${idx}`}>
                  <rect
                    x={86 + idx * 29}
                    y={64}
                    width={24}
                    height={22}
                    rx={4}
                    fill={idx >= 5 ? "#1e293b" : "#161b22"}
                    stroke={idx === 5 ? "#f59e0b" : "#334155"}
                  />
                  <text
                    x={98 + idx * 29}
                    y={79}
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {bit}
                  </text>
                </g>
              ))}

              <text x="20" y="114" fill="#10b981" fontSize="10.5" fontWeight="700">
                n&amp;(n-1)
              </text>
              {["0", "0", "0", "0", "1", "0", "0", "0"].map((bit, idx) => (
                <g key={`bk-r-${idx}`}>
                  <rect
                    x={86 + idx * 29}
                    y={98}
                    width={24}
                    height={22}
                    rx={4}
                    fill={idx === 5 ? "#064e3b" : "#161b22"}
                    stroke={idx === 5 ? "#10b981" : "#334155"}
                  />
                  <text
                    x={98 + idx * 29}
                    y={113}
                    textAnchor="middle"
                    fill={idx === 5 ? "#6ee7b7" : "#f8fafc"}
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {bit}
                  </text>
                </g>
              ))}

              <text x="20" y="148" fill="#94a3b8" fontSize="10">
                Bit 2 (rightmost 1) cleared → result is 8 (1000₂)
              </text>
              <text x="20" y="166" fill="#94a3b8" fontSize="10">
                Loop iterations = exact number of set bits
              </text>

              {/* Right: Isolate LSB n & -n */}
              <rect
                x="342"
                y="12"
                width="322"
                height="160"
                rx={8}
                fill="#161b22"
                stroke="#30363d"
              />
              <text x="358" y="34" fill="#38bdf8" fontSize="11" fontWeight="700">
                Isolate LSB: n &amp; -n for n = 12
              </text>

              <text x="358" y="60" fill="#cbd5e1" fontSize="10.5">
                n   =  0 0 0 0 1 1 0 0  (+12)
              </text>
              <text x="358" y="84" fill="#93c5fd" fontSize="10.5">
                -n  =  1 1 1 1 0 1 0 0  (~n + 1)
              </text>
              <line x1="358" y1="96" x2="646" y2="96" stroke="#334155" strokeWidth="1" />
              <text x="358" y="116" fill="#6ee7b7" fontSize="10.5" fontWeight="700">
                n&amp;-n = 0 0 0 0 0 1 0 0  (= 4 = 2²)
              </text>
              <text x="358" y="144" fill="#fde68a" fontSize="10">
                Only the lowest set bit survives!
              </text>
              <text x="358" y="160" fill="#94a3b8" fontSize="10">
                Core primitive for Fenwick Trees &amp; splitting
              </text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "bitTemplatesTricks",
      labelText: "Toolkit",
      labelColor: tokens.accent4,
      title: "Bitwise Operations — Production Java Toolkit & Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">Production Java Bitmask Toolkit</h3>
          <pre className="ds-pre">
            <code>{`// 1. Single-bit operations (0-based index i)
int getBit   = (n >> i) & 1;          // 0 or 1
int setBit   = n | (1 << i);          // force ith bit to 1
int clearBit = n & ~(1 << i);         // force ith bit to 0
int toggle   = n ^ (1 << i);          // flip ith bit

// 2. Lowest set bit & power-of-two checks
int clearLSB   = n & (n - 1);         // drop rightmost 1 bit
int isolateLSB = n & -n;              // keep only rightmost 1 bit
boolean isPow2 = n > 0 && (n & (n - 1)) == 0;

// 3. Brian Kernighan set-bit count: O(set bits)
int countSetBits(int n) {"{"}
    int count = 0;
    while (n != 0) {"{"}
        n &= (n - 1);
        count++;
    {"}"}
    return count;
{"}"}

// 4. Subset enumeration over n elements (n <= 20)
for (int mask = 0; mask < (1 << n); mask++) {"{"}
    for (int i = 0; i < n; i++) {"{"}
        if ((mask & (1 << i)) != 0) {"{"}
            // element i is included in this subset
        {"}"}
    {"}"}
{"}"}

// 5. Submask enumeration (iterates all 3^n (mask, sub) pairs total)
for (int sub = mask; sub > 0; sub = (sub - 1) & mask) {"{"}
    // process non-empty submask of mask
{"}"}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Pro Tricks &amp; Shortcuts</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Parity &amp; ×2 / ÷2 in 1 op:</strong>{" "}
                <code className="ds-code">(n &amp; 1) == 1</code> checks oddness
                (<code className="ds-code">5 &amp; 1 = 1</code>,{" "}
                <code className="ds-code">4 &amp; 1 = 0</code>) and works cleanly
                even on negative integers (unlike{" "}
                <code className="ds-code">n % 2 == 1</code>, which returns{" "}
                <code className="ds-code">-1</code> for negative odd numbers in
                Java). Use <code className="ds-code">n &lt;&lt; 1</code> to
                multiply by 2 and <code className="ds-code">n &gt;&gt; 1</code>{" "}
                to divide by 2.
              </li>
              <li>
                <strong className="ds-strong">In-place XOR swap:</strong>{" "}
                <code className="ds-code">a ^= b; b ^= a; a ^= b;</code> swaps
                two variables without a temp—only safe when{" "}
                <code className="ds-code">a</code> and{" "}
                <code className="ds-code">b</code> do not alias the same memory
                slot (e.g., <code className="ds-code">arr[i]</code> and{" "}
                <code className="ds-code">arr[j]</code> with{" "}
                <code className="ds-code">i == j</code> zeroes both!).
              </li>
              <li>
                <strong className="ds-strong">ASCII case toggle:</strong>{" "}
                Uppercase <code className="ds-code">&apos;A&apos;</code> (65) and
                lowercase <code className="ds-code">&apos;a&apos;</code> (97)
                differ only at bit 5 (<code className="ds-code">32 = &apos; &apos;</code>).
                Use <code className="ds-code">ch ^ &apos; &apos;</code> to flip
                case, <code className="ds-code">ch | &apos; &apos;</code> to
                force lowercase, and <code className="ds-code">ch &amp; &apos;_&apos;</code>{" "}
                to force uppercase.
              </li>
              <li>
                <strong className="ds-strong">Divide unique-pair problems with LSB:</strong>{" "}
                If two numbers appear once and all others twice, XOR gives{" "}
                <code className="ds-code">xor = a ^ b</code>; partition all
                elements by <code className="ds-code">diffBit = xor &amp; -xor</code>{" "}
                to isolate <code className="ds-code">a</code> and{" "}
                <code className="ds-code">b</code> separately.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Common Java Bitwise Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Operator precedence trap:</strong>{" "}
                In Java, <code className="ds-code">&amp;</code>,{" "}
                <code className="ds-code">|</code>, and{" "}
                <code className="ds-code">^</code> have <em>lower</em>{" "}
                precedence than <code className="ds-code">==</code> and{" "}
                <code className="ds-code">!=</code>. Always parenthesize:{" "}
                <code className="ds-code">(n &amp; 1) == 0</code>, never{" "}
                <code className="ds-code">n &amp; 1 == 0</code>.
              </li>
              <li>
                <strong className="ds-strong">
                  Signed <code className="ds-code">&gt;&gt;</code> vs unsigned{" "}
                  <code className="ds-code">&gt;&gt;&gt;</code>:
                </strong>{" "}
                On negative <code className="ds-code">int</code> values,{" "}
                <code className="ds-code">&gt;&gt;</code> sign-extends with{" "}
                <code className="ds-code">1</code>s, causing an infinite loop in{" "}
                <code className="ds-code">while (n != 0) n &gt;&gt;= 1</code>{" "}
                (stuck at <code className="ds-code">-1</code>). Use{" "}
                <code className="ds-code">&gt;&gt;&gt;=</code> or{" "}
                <code className="ds-code">n &amp;= (n - 1)</code>.
              </li>
              <li>
                <strong className="ds-strong">64-bit shift trap (<code className="ds-code">1L &lt;&lt; i</code>):</strong>{" "}
                In Java, <code className="ds-code">1 &lt;&lt; i</code> uses a
                32-bit <code className="ds-code">int</code> and masks{" "}
                <code className="ds-code">i</code> modulo 32 (so{" "}
                <code className="ds-code">1 &lt;&lt; 32 == 1</code>!). Whenever{" "}
                <code className="ds-code">i &gt;= 31</code>, always write{" "}
                <code className="ds-code">1L &lt;&lt; i</code>.
              </li>
              <li>
                <strong className="ds-strong">Power of Two edge cases:</strong>{" "}
                <code className="ds-code">0</code> and{" "}
                <code className="ds-code">Integer.MIN_VALUE</code> must be
                excluded by guarding with <code className="ds-code">n &gt; 0</code>.
              </li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "bitProblems",
      labelText: "Canonical",
      labelColor: tokens.accent4,
      title: "Bitwise Operations — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={BIT_GROUPS} accent={tokens.accent4} />,
    },
  ],
};
