import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const TP_GROUPS = [
  {
    pattern: "Two Pointers — Opposite Ends & Same-Direction",
    summary:
      "Use two indices moving inward from both ends or forward at different speeds to eliminate nested O(N²) loops.",
    problems: [
      {
        id: "pat-tp-1",
        title: "Q1. Two Sum II - Input Array Is Sorted",
        url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Place left at 0 and right at n - 1. If numbers[left] + numbers[right] > target, decrement right; if smaller, increment left.",
        approach:
          "Because the array is sorted in non-decreasing order, moving left rightward strictly increases the sum and moving right leftward strictly decreases it. Return 1-based indices [left + 1, right + 1] once the sum equals target.",
        code: `class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int left = 0, right = numbers.length - 1;
        while (left < right) {
            int sum = numbers[left] + numbers[right];
            if (sum == target) {
                return new int[]{left + 1, right + 1};
            } else if (sum < target) {
                left++;
            } else {
                right--;
            }
        }
        return new int[]{-1, -1};
    }
}`,
      },
      {
        id: "pat-tp-2",
        title: "Q2. Remove Duplicates from Sorted Array",
        url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Maintain a slow write pointer j (starting at 1) and a fast scan pointer i. Only write when nums[i] != nums[j - 1].",
        approach:
          "The first element at index 0 is always unique. Scan i from 1 to n - 1; whenever nums[i] differs from the last written unique element nums[j - 1], copy nums[i] to nums[j] and advance j. Return j as the count of unique elements.",
        code: `class Solution {
    public int removeDuplicates(int[] nums) {
        if (nums.length == 0) return 0;
        int j = 1;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] != nums[j - 1]) {
                nums[j] = nums[i];
                j++;
            }
        }
        return j;
    }
}`,
      },
      {
        id: "pat-tp-3",
        title: "Q3. Valid Palindrome",
        url: "https://leetcode.com/problems/valid-palindrome/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Skip non-alphanumeric characters with inner while loops, then compare Character.toLowerCase(s.charAt(l)) and s.charAt(r).",
        approach:
          "Use two pointers from both ends without allocating a cleaned copy of the string. Advance left past non-alphanumeric characters, retreat right past non-alphanumeric characters, and compare lowercased characters until left >= right.",
        code: `class Solution {
    public boolean isPalindrome(String s) {
        int left = 0, right = s.length() - 1;
        while (left < right) {
            while (left < right && !Character.isLetterOrDigit(s.charAt(left))) {
                left++;
            }
            while (left < right && !Character.isLetterOrDigit(s.charAt(right))) {
                right--;
            }
            if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}`,
      },
      {
        id: "pat-tp-4",
        title: "Q4. Container With Most Water",
        url: "https://leetcode.com/problems/container-with-most-water/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Water height is bottlenecked by min(height[left], height[right]). Always move the pointer at the shorter line inward.",
        approach:
          "Start with the widest container [0, n - 1]. At each step compute area = Math.min(height[left], height[right]) * (right - left), update maxArea, and advance whichever side has the smaller height since moving the taller side can never increase the limiting height while shrinking width.",
        code: `class Solution {
    public int maxArea(int[] height) {
        int left = 0, right = height.length - 1;
        int maxArea = 0;
        while (left < right) {
            int h = Math.min(height[left], height[right]);
            maxArea = Math.max(maxArea, h * (right - left));
            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }
        return maxArea;
    }
}`,
      },
    ],
  },
];

export const twoPointersPatternTab = {
  id: "patTwoPointers",
  label: "Two Pointers",
  colorVar: tokens.accent,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "tpMentalModel",
      labelText: "Pattern 01 · Mental Model",
      labelColor: tokens.accent,
      title: "Two Pointers — Mental Model & Invariants",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            The Two Pointers pattern maintains <strong className="ds-strong">two indices</strong>{" "}
            (<code className="ds-code">left</code>/<code className="ds-code">right</code> or{" "}
            <code className="ds-code">i</code>/<code className="ds-code">j</code>) over an array or
            string and advances them according to a deterministic rule. Brute-force pair, triplet,
            or subarray checks test every combination with nested loops in{" "}
            <span className="tc tc-bad">O(n²)</span> time; Two Pointers eliminates redundant work by
            ruling out impossible candidates in bulk, dropping time to{" "}
            <span className="tc tc-n">O(n)</span> with <span className="tc tc-1">O(1)</span> extra
            space.
          </p>

          <h3 className="ds-h3">The 4-Step Execution Loop</h3>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">Initialize Pointers:</strong> Place{" "}
              <code className="ds-code">left = 0</code> and{" "}
              <code className="ds-code">right = n - 1</code> for opposite-end convergence, or{" "}
              <code className="ds-code">j = 1, i = 1</code> for same-direction in-place writes.
            </li>
            <li>
              <strong className="ds-strong">Evaluate Current State:</strong> Compute the target
              metric at the current pointers (e.g., <code className="ds-code">arr[L] + arr[R]</code>,{" "}
              <code className="ds-code">min(h[L], h[R]) * (R - L)</code>, or character equality).
            </li>
            <li>
              <strong className="ds-strong">Advance by Rule:</strong> If the condition is met,
              record/return the answer (or advance to find more). If not met, move{" "}
              <code className="ds-code">left</code> or <code className="ds-code">right</code> based
              on the monotonic or greedy invariant (e.g., sum too large →{" "}
              <code className="ds-code">right--</code>; sum too small →{" "}
              <code className="ds-code">left++</code>).
            </li>
            <li>
              <strong className="ds-strong">Terminate on Crossing:</strong> Repeat while{" "}
              <code className="ds-code">left &lt; right</code> (or{" "}
              <code className="ds-code">i &lt; n</code>). For example, searching{" "}
              <code className="ds-code">[1, 2, 3, 4, 5]</code> for target{" "}
              <code className="ds-code">21</code> yields sums <code className="ds-code">6, 7, 8, 9</code>{" "}
              until the pointers cross, proving no valid pair exists and returning{" "}
              <code className="ds-code">[-1, -1]</code>.
            </li>
          </ol>

          <div className="callout info">
            <div className="callout-label">When to Use Two Pointers</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Sorted pair/triplet targets:</strong> Finding two or
                three numbers summing to a target in a sorted array without a HashMap.
              </li>
              <li>
                <strong className="ds-strong">In-place array compaction:</strong> Removing
                duplicates or partitioning elements while preserving relative order in{" "}
                <span className="tc tc-1">O(1)</span> space.
              </li>
              <li>
                <strong className="ds-strong">Symmetry &amp; Palindromes:</strong> Verifying
                strings forward and backward simultaneously without allocating a reversed copy.
              </li>
              <li>
                <strong className="ds-strong">Unsorted greedy boundary optimization:</strong>{" "}
                Two-Pointers does <em>not</em> always require sorted input—when an objective is
                capped by the smaller boundary (like Container With Most Water), you can greedily
                discard the limiting side in <span className="tc tc-n">O(n)</span>.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">When NOT to Use Two Pointers</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Unsorted pair sum requiring original indices:</strong>{" "}
                Sorting to enable opposite-end convergence costs{" "}
                <span className="tc tc-nlogn">O(n log n)</span> and destroys original positions;
                use a HashMap in <span className="tc tc-n">O(n)</span> instead.
              </li>
              <li>
                <strong className="ds-strong">Non-monotonic decisions:</strong> If advancing{" "}
                <code className="ds-code">left</code> or <code className="ds-code">right</code>{" "}
                cannot safely rule out an entire row/column of pairs (e.g., negative numbers in
                subarray sum), Two Pointers breaks—use Prefix Sum + HashMap.
              </li>
            </ul>
          </div>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 185"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="24" y="24" fill="#8b949e" fontSize="12" fontWeight="600">
                Opposite-End Convergence — Two Sum II (target = 9)
              </text>

              {/* Array Boxes */}
              {[
                { idx: 0, val: "2", x: 140, stroke: "#3fb950", bg: "#12261e" },
                { idx: 1, val: "7", x: 240, stroke: "#58a6ff", bg: "#121d2f" },
                { idx: 2, val: "11", x: 340, stroke: "#30363d", bg: "#161b22" },
                { idx: 3, val: "15", x: 440, stroke: "#f85149", bg: "#2b1417" },
              ].map((b) => (
                <g key={b.idx}>
                  <rect
                    x={b.x}
                    y="66"
                    width="76"
                    height="40"
                    rx="6"
                    fill={b.bg}
                    stroke={b.stroke}
                    strokeWidth="1.8"
                  />
                  <text
                    x={b.x + 38}
                    y="91"
                    fill="#e6edf3"
                    fontSize="15"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {b.val}
                  </text>
                  <text
                    x={b.x + 38}
                    y="122"
                    fill="#6e7681"
                    fontSize="11"
                    textAnchor="middle"
                  >
                    idx {b.idx}
                  </text>
                </g>
              ))}

              {/* Pointer labels */}
              <text x="178" y="56" fill="#3fb950" fontSize="12" fontWeight="700" textAnchor="middle">
                L = 0
              </text>
              <text x="478" y="56" fill="#f85149" fontSize="12" fontWeight="700" textAnchor="middle">
                R₀ = 3
              </text>
              <text x="278" y="56" fill="#58a6ff" fontSize="12" fontWeight="700" textAnchor="middle">
                R₂ = 1
              </text>

              {/* Curved step arrow from R0 to R2 */}
              <path
                d="M 468 44 Q 378 24 288 44"
                fill="none"
                stroke="#f85149"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <polygon points="288,44 295,39 295,48" fill="#f85149" />
              <text x="378" y="29" fill="#f85149" fontSize="11" textAnchor="middle">
                17 &gt; 9, 13 &gt; 9 → right--
              </text>

              {/* Result bar */}
              <rect x="140" y="138" width="376" height="30" rx="6" fill="#161b22" stroke="#30363d" />
              <text x="328" y="157" fill="#3fb950" fontSize="12" fontWeight="600" textAnchor="middle">
                2 + 7 = 9 == target → return [1, 2] (1-based)
              </text>
            </svg>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 2: VARIANTS & DRY RUN
       ================================================================ */
    {
      id: "tpVariantsDryRun",
      labelText: "Pattern 01 · Execution",
      labelColor: tokens.accent,
      title: "Two Pointers — Variants & Step-by-Step Dry Runs",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">Three Core Variants</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-title">1. Opposite-End Convergence</div>
              <p className="ds-p">
                Initialize <code className="ds-code">left = 0</code> and{" "}
                <code className="ds-code">right = n - 1</code>. Move inward until{" "}
                <code className="ds-code">left &gt;= right</code>. Used for sorted pair sums and
                greedy area optimization.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">2. Same-Direction (Read / Write)</div>
              <p className="ds-p">
                Both start at the front (<code className="ds-code">j = 1, i = 1</code>). Fast
                pointer <code className="ds-code">i</code> scans every element while slow pointer{" "}
                <code className="ds-code">j</code> tracks the write boundary of unique items.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">3. Single-Index Mirroring</div>
              <p className="ds-p">
                For cleaned strings, loop <code className="ds-code">i</code> from{" "}
                <code className="ds-code">0</code> to <code className="ds-code">n / 2</code> and
                compare <code className="ds-code">s[i]</code> against{" "}
                <code className="ds-code">s[n - 1 - i]</code> using only one explicit variable.
              </p>
            </div>
          </div>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Variant</th>
                <th>Pointer Init</th>
                <th>Loop Condition</th>
                <th>Move Rule</th>
                <th>Space</th>
                <th>Canonical Problem</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Opposite-End (Sorted)</td>
                <td>L = 0, R = n - 1</td>
                <td>L &lt; R</td>
                <td>sum &lt; target → L++; else R--</td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Two Sum II</td>
              </tr>
              <tr>
                <td>Opposite-End (Greedy)</td>
                <td>L = 0, R = n - 1</td>
                <td>L &lt; R</td>
                <td>h[L] &lt; h[R] → L++; else R--</td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Container With Most Water</td>
              </tr>
              <tr>
                <td>Same-Direction (In-Place)</td>
                <td>j = 1, i = 1</td>
                <td>i &lt; n</td>
                <td>nums[i] != nums[j-1] → write &amp; j++</td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Remove Duplicates</td>
              </tr>
              <tr>
                <td>Single-Index Mirror</td>
                <td>i = 0 (mirror n-1-i)</td>
                <td>i &lt; n / 2</td>
                <td>i++ each step</td>
                <td><span className="tc tc-n">O(n)*</span></td>
                <td>Valid Palindrome (Regex)</td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">
            Dry Run 1 — Container With Most Water:{" "}
            <code className="ds-code">[1, 8, 6, 2, 5, 4, 8, 3, 7]</code>
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>L (h[L])</th>
                <th>R (h[R])</th>
                <th>Width (R − L)</th>
                <th>Area = min × width</th>
                <th>maxArea</th>
                <th>Pointer Move</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>0 (1)</td>
                <td>8 (7)</td>
                <td>8</td>
                <td>1 × 8 = 8</td>
                <td>8</td>
                <td>h[L] &lt; h[R] → L++</td>
              </tr>
              <tr>
                <td>2</td>
                <td>1 (8)</td>
                <td>8 (7)</td>
                <td>7</td>
                <td>7 × 7 = 49</td>
                <td>
                  <strong className="ds-strong">49</strong>
                </td>
                <td>h[R] &lt; h[L] → R--</td>
              </tr>
              <tr>
                <td>3</td>
                <td>1 (8)</td>
                <td>7 (3)</td>
                <td>6</td>
                <td>3 × 6 = 18</td>
                <td>49</td>
                <td>h[R] &lt; h[L] → R--</td>
              </tr>
              <tr>
                <td>4</td>
                <td>1 (8)</td>
                <td>6 (8)</td>
                <td>5</td>
                <td>8 × 5 = 40</td>
                <td>49</td>
                <td>Equal → move either (L++)</td>
              </tr>
              <tr>
                <td>5</td>
                <td>2 (6)</td>
                <td>6 (8)</td>
                <td>4</td>
                <td>6 × 4 = 24</td>
                <td>49</td>
                <td>h[L] &lt; h[R] → L++ … ends at 49</td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">
            Dry Run 2 — Remove Duplicates:{" "}
            <code className="ds-code">[0, 0, 1, 1, 2, 2, 3, 3, 4]</code>
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>i</th>
                <th>nums[i]</th>
                <th>j</th>
                <th>nums[j - 1]</th>
                <th>nums[i] != nums[j - 1]?</th>
                <th>Action / Prefix</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>0</td>
                <td>1</td>
                <td>0</td>
                <td>No (0 == 0)</td>
                <td>Skip duplicate → [0, …]</td>
              </tr>
              <tr>
                <td>2</td>
                <td>1</td>
                <td>1</td>
                <td>0</td>
                <td>Yes (1 != 0)</td>
                <td>nums[1] = 1, j = 2 → [0, 1, …]</td>
              </tr>
              <tr>
                <td>3</td>
                <td>1</td>
                <td>2</td>
                <td>1</td>
                <td>No (1 == 1)</td>
                <td>Skip duplicate → [0, 1, …]</td>
              </tr>
              <tr>
                <td>4</td>
                <td>2</td>
                <td>2</td>
                <td>1</td>
                <td>Yes (2 != 1)</td>
                <td>nums[2] = 2, j = 3 → [0, 1, 2, …]</td>
              </tr>
              <tr>
                <td>6</td>
                <td>3</td>
                <td>3</td>
                <td>2</td>
                <td>Yes (3 != 2)</td>
                <td>nums[3] = 3, j = 4 → [0, 1, 2, 3, …]</td>
              </tr>
              <tr>
                <td>8</td>
                <td>4</td>
                <td>4</td>
                <td>3</td>
                <td>Yes (4 != 3)</td>
                <td>
                  nums[4] = 4, return <strong className="ds-strong">j = 5</strong>
                </td>
              </tr>
            </tbody>
          </table>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 185"
              width="100%"
              style={{
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="24" y="22" fill="#8b949e" fontSize="12" fontWeight="600">
                Greedy Boundary Bottleneck — Container With Most Water [1,8,6,2,5,4,8,3,7]
              </text>

              {/* Water fill between idx 1 (x=178) and idx 8 (x=570), height 7 -> 63px from baseline y=136 (top y=73) */}
              <rect
                x="178"
                y="73"
                width="392"
                height="63"
                fill="rgba(88, 166, 255, 0.14)"
                stroke="#58a6ff"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />

              {/* Baseline */}
              <line x1="90" y1="136" x2="600" y2="136" stroke="#30363d" strokeWidth="1.5" />

              {/* 9 Vertical Bars */}
              {[1, 8, 6, 2, 5, 4, 8, 3, 7].map((h, idx) => {
                const x = 110 + idx * 56;
                const barH = h * 9;
                const y = 136 - barH;
                const isBest = idx === 1 || idx === 8;
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y={y}
                      width="24"
                      height={barH}
                      rx="3"
                      fill={isBest ? "#12261e" : "#161b22"}
                      stroke={isBest ? "#3fb950" : "#484f58"}
                      strokeWidth={isBest ? "2" : "1.2"}
                    />
                    <text
                      x={x + 12}
                      y="150"
                      fill={isBest ? "#3fb950" : "#6e7681"}
                      fontSize="10"
                      fontWeight={isBest ? "700" : "400"}
                      textAnchor="middle"
                    >
                      {idx}
                    </text>
                  </g>
                );
              })}

              {/* Pointer labels above L=1 and R=8 */}
              <text x="178" y="54" fill="#3fb950" fontSize="11" fontWeight="700" textAnchor="middle">
                L=1 (h=8)
              </text>
              <text x="570" y="63" fill="#3fb950" fontSize="11" fontWeight="700" textAnchor="middle">
                R=8 (h=7)
              </text>

              {/* Summary caption */}
              <text x="340" y="172" fill="#58a6ff" fontSize="11" fontWeight="600" textAnchor="middle">
                Area = min(8, 7) × (8 − 1) = 7 × 7 = 49 | Water overflows above shorter bar
              </text>
            </svg>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 3: TEMPLATES & TRICKS
       ================================================================ */
    {
      id: "tpTemplatesTricks",
      labelText: "Pattern 01 · Templates",
      labelColor: tokens.accent,
      title: "Two Pointers — Java Templates, Tricks & Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Opposite-End Convergence (Sorted Pair Sum)</h3>
          <pre className="ds-pre">
            <code>{`int left = 0, right = numbers.length - 1;
while (left < right) {
    int sum = numbers[left] + numbers[right];
    if (sum == target) {
        return new int[]{left + 1, right + 1}; // 1-based indices
    } else if (sum < target) {
        left++;   // sorted: moving left rightward increases sum
    } else {
        right--;  // sorted: moving right leftward decreases sum
    }
}
return new int[]{-1, -1};`}</code>
          </pre>

          <h3 className="ds-h3">2. Same-Direction Read / Write (In-Place Deduplication)</h3>
          <pre className="ds-pre">
            <code>{`if (nums.length == 0) return 0;
int j = 1; // index 0 is always unique; j = next write slot & unique count
for (int i = 1; i < nums.length; i++) {
    if (nums[i] != nums[j - 1]) {
        nums[j++] = nums[i];
    }
}
return j;`}</code>
          </pre>

          <h3 className="ds-h3">3. Palindrome Verification (O(1) Two-Pointer vs Regex Mirror)</h3>
          <pre className="ds-pre">
            <code>{`// Approach A: Zero-allocation O(1) space
int left = 0, right = s.length() - 1;
while (left < right) {
    while (left < right && !Character.isLetterOrDigit(s.charAt(left))) left++;
    while (left < right && !Character.isLetterOrDigit(s.charAt(right))) right--;
    if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
        return false;
    }
    left++;
    right--;
}
return true;

// Approach B: Regex clean + Single-Index Mirroring (O(n) space)
s = s.toLowerCase().replaceAll("[^a-z0-9]", "");
int n = s.length();
for (int i = 0; i < n / 2; i++) {
    if (s.charAt(i) != s.charAt(n - 1 - i)) return false;
}
return true;`}</code>
          </pre>

          <h3 className="ds-h3">4. Greedy Two-End Optimization (Container With Most Water)</h3>
          <pre className="ds-pre">
            <code>{`int left = 0, right = height.length - 1;
int maxArea = 0;
while (left < right) {
    int h = Math.min(height[left], height[right]);
    maxArea = Math.max(maxArea, h * (right - left));
    if (height[left] < height[right]) {
        left++;
    } else {
        right--;
    }
}
return maxArea;`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Insights</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Always move the shorter line:</strong> In Container
                With Most Water, water overflows above <code className="ds-code">min(h[L], h[R])</code>.
                Moving the taller pointer shrinks width while height stays capped by the shorter
                line—area can never improve. When <code className="ds-code">h[L] == h[R]</code>,
                moving either pointer is valid.
              </li>
              <li>
                <strong className="ds-strong">Compare against the last written element:</strong>{" "}
                In-place deduplication checks <code className="ds-code">nums[i] != nums[j - 1]</code>{" "}
                (not <code className="ds-code">nums[i - 1]</code>). Negative numbers (e.g.,{" "}
                <code className="ds-code">-3, -1</code>) work identically, and{" "}
                <code className="ds-code">j</code> directly equals the unique count.
              </li>
              <li>
                <strong className="ds-strong">Regex negation &amp; O(1) alternative:</strong>{" "}
                <code className="ds-code">[^a-z0-9]</code> uses <code className="ds-code">^</code>{" "}
                to strip everything outside lowercase letters and digits; for strict{" "}
                <span className="tc tc-1">O(1)</span> space, skip non-alphanumeric characters
                in-place with <code className="ds-code">Character.isLetterOrDigit</code>.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">
                  <code className="ds-code">left &lt;= right</code> vs{" "}
                  <code className="ds-code">left &lt; right</code>:
                </strong>{" "}
                Using <code className="ds-code">&lt;=</code> on pair sums can pair an element with
                itself; on Container With Most Water, two pointers on the same bar give width 0.
              </li>
              <li>
                <strong className="ds-strong">Direction typo on right pointer:</strong> Writing{" "}
                <code className="ds-code">right++</code> instead of{" "}
                <code className="ds-code">right--</code> triggers an immediate{" "}
                <code className="ds-code">ArrayIndexOutOfBoundsException</code>.
              </li>
              <li>
                <strong className="ds-strong">1-based vs 0-based indexing:</strong> Two Sum II
                explicitly requires <code className="ds-code">[left + 1, right + 1]</code>. Also
                avoid allocating an <code className="ds-code">ArrayList</code> just to build a
                2-element <code className="ds-code">int[]</code> return array.
              </li>
              <li>
                <strong className="ds-strong">Empty or unreachable inputs:</strong> Guard{" "}
                <code className="ds-code">nums.length == 0</code> before initializing{" "}
                <code className="ds-code">j = 1</code>, and always return a fallback (e.g.,{" "}
                <code className="ds-code">[-1, -1]</code>) after the loop when no pair matches.
              </li>
            </ul>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 4: CANONICAL PROBLEMS
       ================================================================ */
    {
      id: "tpProblems",
      labelText: "Pattern 01 · Canonical",
      labelColor: tokens.accent,
      title: "Two Pointers — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={TP_GROUPS} accent={tokens.accent} />,
    },
  ],
};
