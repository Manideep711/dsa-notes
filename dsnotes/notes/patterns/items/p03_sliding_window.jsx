import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const SW_GROUPS = [
  {
    pattern: "Sliding Window — Fixed & Variable Window",
    summary:
      "Maintain a contiguous subarray/substring [left, right] and update state incrementally in O(1) amortized per step.",
    problems: [
      {
        id: "pat-sw-1",
        title: "Q1. Maximum Sum of Distinct Subarrays With Length K",
        url: "https://leetcode.com/problems/maximum-sum-of-distinct-subarrays-with-length-k/",
        complexity: "O(N) Time / O(K) Space",
        hint: "Use a fixed window of size k plus a frequency map (or HashSet) to ensure all k elements in the window are distinct.",
        approach:
          "Expand right, adding nums[right] to sum and incrementing freq[nums[right]]. If window size exceeds k, remove nums[left] and decrement its count (deleting key when count hits 0). When right - left + 1 == k and map.size() == k, update maxSum.",
        code: `class Solution {
    public long maximumSubarraySum(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        long sum = 0, maxSum = 0;
        int left = 0;
        for (int right = 0; right < nums.length; right++) {
            sum += nums[right];
            freq.put(nums[right], freq.getOrDefault(nums[right], 0) + 1);

            if (right - left + 1 > k) {
                int out = nums[left++];
                sum -= out;
                int c = freq.get(out) - 1;
                if (c == 0) freq.remove(out);
                else freq.put(out, c);
            }

            if (right - left + 1 == k && freq.size() == k) {
                maxSum = Math.max(maxSum, sum);
            }
        }
        return maxSum;
    }
}`,
      },
      {
        id: "pat-sw-2",
        title: "Q2. Longest Substring Without Repeating Characters",
        url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
        complexity: "O(N) Time / O(min(N, Σ)) Space",
        hint: "Store the last seen index of each character; when a duplicate appears inside [left, right], jump left to lastSeen + 1.",
        approach:
          "Maintain an int[128] array (or HashMap) of last seen indices initialized to -1. For each right, if lastSeen[c] >= left, move left = lastSeen[c] + 1. Update lastSeen[c] = right and maximize right - left + 1.",
        code: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        int[] lastSeen = new int[128];
        Arrays.fill(lastSeen, -1);
        int left = 0, maxLen = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            if (lastSeen[c] >= left) {
                left = lastSeen[c] + 1;
            }
            lastSeen[c] = right;
            maxLen = Math.max(maxLen, right - left + 1);
        }
        return maxLen;
    }
}`,
      },
      {
        id: "pat-sw-3",
        title: "Q3. Minimum Size Subarray Sum",
        url: "https://leetcode.com/problems/minimum-size-subarray-sum/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Expand right to increase sum; while sum >= target, record minLen and shrink from left.",
        approach:
          "Since all numbers are positive, adding elements never decreases sum and removing from left strictly decreases it. Expand right, then greedily shrink left while sum >= target to find the shortest valid window.",
        code: `class Solution {
    public int minSubArrayLen(int target, int[] nums) {
        int left = 0, sum = 0, minLen = Integer.MAX_VALUE;
        for (int right = 0; right < nums.length; right++) {
            sum += nums[right];
            while (sum >= target) {
                minLen = Math.min(minLen, right - left + 1);
                sum -= nums[left++];
            }
        }
        return minLen == Integer.MAX_VALUE ? 0 : minLen;
    }
}`,
      },
    ],
  },
];

export const slidingWindowPatternTab = {
  id: "patSlidingWindow",
  label: "Sliding Window",
  colorVar: tokens.accent3,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "swMentalModel",
      labelText: "Pattern 03 · Intuition",
      labelColor: tokens.accent3,
      title: "Sliding Window — Mental Model & Triggers",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            Brute-forcing every contiguous subarray or substring with nested loops takes{" "}
            <span className="tc tc-bad">O(n²)</span> time (or{" "}
            <span className="tc tc-bad">O(n·k)</span> for a fixed window of length{" "}
            <code className="ds-code">k</code>) because each adjacent window recomputes almost
            the exact same elements from scratch. For example, given{" "}
            <code className="ds-code">[1, 2, 3, 4, 5, 6]</code> and <code className="ds-code">k = 3</code>,
            the first window <code className="ds-code">[1, 2, 3]</code> has sum <code className="ds-code">6</code>;
            the next window <code className="ds-code">[2, 3, 4]</code> shares{" "}
            <code className="ds-code">[2, 3]</code>, so its sum is simply{" "}
            <code className="ds-code">6 - 1 + 4 = 9</code>.
          </p>

          <p className="ds-p">
            Sliding Window eliminates this redundant work by maintaining a contiguous range{" "}
            <code className="ds-code">[left, right]</code> with two pointers and updating the
            window state incrementally—adding the incoming element at{" "}
            <code className="ds-code">right</code> and evicting the outgoing element at{" "}
            <code className="ds-code">left</code>. Because both <code className="ds-code">left</code>{" "}
            and <code className="ds-code">right</code> only move forward from{" "}
            <code className="ds-code">0</code> to <code className="ds-code">n - 1</code>, at most{" "}
            <code className="ds-code">2n</code> pointer transitions occur, dropping runtime to{" "}
            <span className="tc tc-n">O(n)</span> amortized with{" "}
            <span className="tc tc-1">O(1)</span> (for sums/counts) or{" "}
            <span className="tc tc-n">O(k)</span> / <span className="tc tc-1">O(Σ)</span> extra
            space (for frequency maps or sets).
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-title">When to Use (Signal Clues)</div>
              <ul className="ds-ul">
                <li>
                  <strong className="ds-strong">Contiguous segments only:</strong> Problem asks for
                  a <strong className="ds-strong">subarray</strong> or{" "}
                  <strong className="ds-strong">substring</strong>—elements must be adjacent.
                </li>
                <li>
                  <strong className="ds-strong">Fixed size <code className="ds-code">k</code>:</strong>{" "}
                  Maximum/minimum sum, average, or distinct-element check over every window of
                  exact length <code className="ds-code">k</code>.
                </li>
                <li>
                  <strong className="ds-strong">Longest / Shortest meeting a criteria:</strong>{" "}
                  Find the longest or shortest contiguous range satisfying a monotonic condition
                  (e.g., <code className="ds-code">sum &gt;= target</code>, product{" "}
                  <code className="ds-code">&lt; k</code>, or no duplicate characters).
                </li>
                <li>
                  <strong className="ds-strong">Window frequencies / distinctness:</strong>{" "}
                  Tracking character counts, anagrams, or <code className="ds-code">k</code>{" "}
                  distinct elements inside a moving range.
                </li>
              </ul>
            </div>

            <div className="prop-card">
              <div className="prop-title">When NOT to Use (Anti-Patterns)</div>
              <ul className="ds-ul">
                <li>
                  <strong className="ds-strong">Negative numbers in sum problems:</strong>{" "}
                  Negatives destroy monotonicity—expanding <code className="ds-code">right</code>{" "}
                  can decrease the sum and shrinking <code className="ds-code">left</code> can{" "}
                  <em>increase</em> it! Switch to{" "}
                  <strong className="ds-strong">Prefix Sum + HashMap</strong>.
                </li>
                <li>
                  <strong className="ds-strong">Non-contiguous subsequences:</strong> If elements
                  can be skipped (e.g., Longest Increasing Subsequence), a contiguous{" "}
                  <code className="ds-code">[left, right]</code> window cannot represent valid
                  choices.
                </li>
                <li>
                  <strong className="ds-strong">Exact equality without monotonicity:</strong>{" "}
                  <code className="ds-code">sum == k</code> with zeros/negatives or exact{" "}
                  <code className="ds-code">k</code> distinct items cannot shrink greedily on a
                  single pass—use Prefix Sum or{" "}
                  <code className="ds-code">atMost(k) - atMost(k - 1)</code>.
                </li>
              </ul>
            </div>
          </div>

          <div className="callout proof">
            <div className="callout-label">Why Monotonicity Is Required</div>
            <p className="ds-p">
              Variable-size sliding window relies on a one-way invariant: if{" "}
              <code className="ds-code">[left, right]</code> is already invalid (e.g., contains a
              duplicate or exceeds a positive budget), extending <code className="ds-code">right</code>{" "}
              further can never make it valid, so we can safely advance{" "}
              <code className="ds-code">left</code> without missing any optimal answer. When
              elements are non-negative, adding <code className="ds-code">nums[right]</code>{" "}
              never decreases the sum and removing <code className="ds-code">nums[left]</code>{" "}
              never increases it.
            </p>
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
              <text x="24" y="28" fill="#8b949e" fontSize="12" fontWeight="600">
                Incremental Window Slide (k = 3) — O(1) Transition: sum = sum - nums[left++] + nums[right]
              </text>

              {[
                { v: "1", x: 60, state: "out" },
                { v: "5", x: 150, state: "active" },
                { v: "4", x: 240, state: "active" },
                { v: "2", x: 330, state: "in" },
                { v: "9", x: 420, state: "idle" },
                { v: "9", x: 510, state: "idle" },
              ].map((b, i) => (
                <g key={i}>
                  <rect
                    x={b.x}
                    y="56"
                    width="72"
                    height="42"
                    rx="6"
                    fill={
                      b.state === "active" || b.state === "in"
                        ? "#12261e"
                        : b.state === "out"
                        ? "#281517"
                        : "#161b22"
                    }
                    stroke={
                      b.state === "active" || b.state === "in"
                        ? "#3fb950"
                        : b.state === "out"
                        ? "#f85149"
                        : "#30363d"
                    }
                    strokeWidth="1.8"
                  />
                  <text
                    x={b.x + 36}
                    y="82"
                    fill="#e6edf3"
                    fontSize="15"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {b.v}
                  </text>
                  <text
                    x={b.x + 36}
                    y="48"
                    fill="#8b949e"
                    fontSize="10"
                    textAnchor="middle"
                  >
                    idx {i}
                  </text>
                </g>
              ))}

              {/* Previous window dashed box */}
              <rect
                x="54"
                y="50"
                width="264"
                height="54"
                rx="8"
                fill="none"
                stroke="#f85149"
                strokeWidth="1.4"
                strokeDasharray="4 3"
              />
              {/* Current window solid box */}
              <rect
                x="144"
                y="45"
                width="264"
                height="64"
                rx="8"
                fill="none"
                stroke="#3fb950"
                strokeWidth="2"
              />

              <text x="96" y="128" fill="#f85149" fontSize="11" textAnchor="middle">
                Evict -1 (left++)
              </text>
              <text x="366" y="128" fill="#3fb950" fontSize="11" textAnchor="middle">
                Add +2 (right++)
              </text>

              <rect x="60" y="142" width="522" height="28" rx="6" fill="#161b22" stroke="#30363d" />
              <text x="321" y="160" fill="#e6edf3" fontSize="12" textAnchor="middle">
                [1, 5, 4] sum = 10  →  [5, 4, 2] sum = 10 - 1 + 2 = 11  →  [4, 2, 9] sum = 15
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
      id: "swVariantsDryRun",
      labelText: "Pattern 03 · Variants & Trace",
      labelColor: tokens.accent3,
      title: "Sliding Window — Variants, AtMost(K) & Dry Run",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">The 3 Core Variants + Exact-K Reduction</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-title">1. Fixed-Size Window (k)</div>
              <p className="ds-p">
                Expand <code className="ds-code">right</code>; once{" "}
                <code className="ds-code">right - left + 1 &gt; k</code>, evict{" "}
                <code className="ds-code">nums[left++]</code>. Check validity and update the
                answer whenever <code className="ds-code">right - left + 1 == k</code>.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">2. Variable — Longest Valid</div>
              <p className="ds-p">
                Expand <code className="ds-code">right</code>;{" "}
                <code className="ds-code">while (invalid)</code> shrink{" "}
                <code className="ds-code">left++</code>; update{" "}
                <code className="ds-code">maxLen = Math.max(maxLen, right - left + 1)</code>{" "}
                <em>after</em> the <code className="ds-code">while</code> loop when the window is
                guaranteed valid.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">3. Variable — Shortest Valid</div>
              <p className="ds-p">
                Expand <code className="ds-code">right</code>;{" "}
                <code className="ds-code">while (valid)</code> record{" "}
                <code className="ds-code">minLen = Math.min(minLen, right - left + 1)</code>{" "}
                <em>inside</em> the <code className="ds-code">while</code> loop and greedily
                shrink <code className="ds-code">left++</code> until invalid.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">4. AtMost(K) − AtMost(K − 1) Trick</div>
              <p className="ds-p">
                Counting subarrays with <em>exact</em> <code className="ds-code">K</code> distinct
                elements (or exact sum <code className="ds-code">K</code> on binary arrays) is not
                directly monotonic. Instead, compute{" "}
                <code className="ds-code">atMost(K) - atMost(K - 1)</code>, where each{" "}
                <code className="ds-code">atMost(m)</code> adds{" "}
                <code className="ds-code">right - left + 1</code> valid subarrays ending at{" "}
                <code className="ds-code">right</code>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">
            Dry Run 1 — Fixed Window + Distinctness:{" "}
            <code className="ds-code">nums = [1, 5, 4, 2, 9, 9, 9], k = 3</code>
          </h3>
          <p className="ds-p">
            We need a contiguous window of exact length <code className="ds-code">3</code> with{" "}
            <strong className="ds-strong">no duplicates</strong>. Using a{" "}
            <code className="ds-code">HashSet</code> (or <code className="ds-code">HashMap</code>{" "}
            frequency table), whenever <code className="ds-code">nums[right]</code> is already in
            the window or the window already has size <code className="ds-code">k</code>, we evict
            from <code className="ds-code">left</code> until both constraints hold:
          </p>
          <ul className="ds-ul">
            <li>
              <code className="ds-code">[1, 5, 4]</code> → size 3, all distinct →{" "}
              <code className="ds-code">sum = 10</code>, <code className="ds-code">maxSum = 10</code>.
            </li>
            <li>
              <code className="ds-code">[5, 4, 2]</code> → evict <code className="ds-code">1</code>,
              add <code className="ds-code">2</code> → <code className="ds-code">sum = 11</code>,{" "}
              <code className="ds-code">maxSum = 11</code>.
            </li>
            <li>
              <code className="ds-code">[4, 2, 9]</code> → evict <code className="ds-code">5</code>,
              add <code className="ds-code">9</code> → <code className="ds-code">sum = 15</code>,{" "}
              <code className="ds-code">maxSum = 15</code>.
            </li>
            <li>
              Next <code className="ds-code">9</code> at index 5 → duplicate{" "}
              <code className="ds-code">9</code>! Shrink <code className="ds-code">left</code> past{" "}
              <code className="ds-code">4</code>, <code className="ds-code">2</code>, and the first{" "}
              <code className="ds-code">9</code>; window becomes <code className="ds-code">[9]</code>{" "}
              (size &lt; 3, not recorded). Same for index 6 → return{" "}
              <strong className="ds-strong">15</strong>.
            </li>
          </ul>

          <h3 className="ds-h3">
            Dry Run 2 — Shortest Valid Window:{" "}
            <code className="ds-code">nums = [2, 3, 1, 2, 4, 3], target = 7</code>
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>right</th>
                <th>Window [left..right]</th>
                <th>sum</th>
                <th>sum &gt;= 7?</th>
                <th>Action (Shrink while valid)</th>
                <th>minLen</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0..2</td>
                <td>[2, 3, 1]</td>
                <td>6</td>
                <td>No</td>
                <td>Expand right</td>
                <td>∞</td>
              </tr>
              <tr>
                <td>3</td>
                <td>[2, 3, 1, 2]</td>
                <td>8</td>
                <td>Yes</td>
                <td>Record len 4; remove 2 (sum=6, L=1)</td>
                <td>4</td>
              </tr>
              <tr>
                <td>4</td>
                <td>[3, 1, 2, 4]</td>
                <td>10</td>
                <td>Yes</td>
                <td>Remove 3 (sum=7, L=2) → record len 3; remove 1 (sum=6, L=3)</td>
                <td>3</td>
              </tr>
              <tr>
                <td>5</td>
                <td>[2, 4, 3]</td>
                <td>9</td>
                <td>Yes</td>
                <td>Remove 2 (sum=7, L=4) → record len 2; remove 4 (sum=3, L=5)</td>
                <td>
                  <strong className="ds-strong">2</strong>
                </td>
              </tr>
            </tbody>
          </table>

          <p className="ds-p">
            Edge check on <code className="ds-code">nums = [1, 4, 4], target = 4</code>: at{" "}
            <code className="ds-code">right = 1</code>, window <code className="ds-code">[1, 4]</code>{" "}
            has <code className="ds-code">sum = 5 &gt;= 4</code> → records len <code className="ds-code">2</code>,
            evicts <code className="ds-code">1</code> (<code className="ds-code">sum = 4</code>,{" "}
            <code className="ds-code">left = 1</code>). The <code className="ds-code">while</code>{" "}
            loop runs again on <code className="ds-code">[4]</code> (<code className="ds-code">sum = 4 &gt;= 4</code>)
            and records len <strong className="ds-strong">1</strong> before evicting{" "}
            <code className="ds-code">4</code>.
          </p>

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
              <text x="24" y="28" fill="#8b949e" fontSize="12" fontWeight="600">
                Variable Window — Expand right to satisfy, Shrink left to minimize (Shortest)
              </text>

              {/* Step boxes */}
              <rect x="28" y="48" width="185" height="68" rx="8" fill="#161b22" stroke="#58a6ff" strokeWidth="1.6" />
              <text x="120" y="70" fill="#58a6ff" fontSize="11" fontWeight="700" textAnchor="middle">
                1. EXPAND (for right)
              </text>
              <text x="120" y="90" fill="#e6edf3" fontSize="11" textAnchor="middle">
                sum += nums[right]
              </text>
              <text x="120" y="106" fill="#8b949e" fontSize="10" textAnchor="middle">
                [2, 3, 1, 2] → sum = 8
              </text>

              {/* Arrow 1 -> 2 */}
              <line x1="218" y1="82" x2="244" y2="82" stroke="#8b949e" strokeWidth="1.6" />
              <polygon points="244,77 253,82 244,87" fill="#8b949e" />

              <rect x="256" y="48" width="190" height="68" rx="8" fill="#12261e" stroke="#3fb950" strokeWidth="1.8" />
              <text x="351" y="70" fill="#3fb950" fontSize="11" fontWeight="700" textAnchor="middle">
                2. RECORD (while valid)
              </text>
              <text x="351" y="90" fill="#e6edf3" fontSize="11" textAnchor="middle">
                minLen = min(minLen, R-L+1)
              </text>
              <text x="351" y="106" fill="#8b949e" fontSize="10" textAnchor="middle">
                [4, 3] → sum = 7, len = 2
              </text>

              {/* Arrow 2 -> 3 */}
              <line x1="451" y1="82" x2="477" y2="82" stroke="#8b949e" strokeWidth="1.6" />
              <polygon points="477,77 486,82 477,87" fill="#8b949e" />

              <rect x="489" y="48" width="165" height="68" rx="8" fill="#281517" stroke="#f85149" strokeWidth="1.6" />
              <text x="571" y="70" fill="#f85149" fontSize="11" fontWeight="700" textAnchor="middle">
                3. SHRINK (left++)
              </text>
              <text x="571" y="90" fill="#e6edf3" fontSize="11" textAnchor="middle">
                sum -= nums[left++]
              </text>
              <text x="571" y="106" fill="#8b949e" fontSize="10" textAnchor="middle">
                Drop left until sum &lt; 7
              </text>

              {/* Comparison bar at bottom */}
              <rect x="28" y="134" width="626" height="34" rx="6" fill="#161b22" stroke="#30363d" />
              <text x="341" y="155" fill="#e6edf3" fontSize="11.5" textAnchor="middle">
                Longest: shrink while INVALID, update maxLen AFTER loop   |   Shortest: update minLen INSIDE while VALID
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
      id: "swTemplatesTricks",
      labelText: "Pattern 03 · Templates",
      labelColor: tokens.accent3,
      title: "Sliding Window — Production Templates & Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Fixed-Size Window Template (Size K)</h3>
          <pre className="ds-pre">
            <code>{`int left = 0;
long windowSum = 0, best = 0;
for (int right = 0; right < nums.length; right++) {
    windowSum += nums[right];                 // 1. Add incoming element

    if (right - left + 1 > k) {               // 2. Evict outgoing when size > k
        windowSum -= nums[left++];
    }

    if (right - left + 1 == k) {              // 3. Record answer at exact size k
        best = Math.max(best, windowSum);
    }
}`}</code>
          </pre>

          <h3 className="ds-h3">2. Variable-Size Longest Valid Window Template</h3>
          <pre className="ds-pre">
            <code>{`int left = 0, maxLen = 0;
// window state (e.g., Map<Character, Integer> freq or Set<Character> seen)
for (int right = 0; right < s.length(); right++) {
    // 1. Add s.charAt(right) to window state

    // 2. Shrink from left WHILE window violates constraint
    while (/* window is invalid */) {
        // Remove s.charAt(left) from window state
        left++;
    }

    // 3. Window is now valid — maximize length AFTER the while loop
    maxLen = Math.max(maxLen, right - left + 1);
}`}</code>
          </pre>

          <h3 className="ds-h3">3. Variable-Size Shortest Valid Window Template</h3>
          <pre className="ds-pre">
            <code>{`int left = 0, minLen = Integer.MAX_VALUE;
long sum = 0;
for (int right = 0; right < nums.length; right++) {
    sum += nums[right];                       // 1. Expand right

    // 2. Record & shrink greedily WHILE window satisfies constraint
    while (sum >= target) {
        minLen = Math.min(minLen, right - left + 1);
        sum -= nums[left++];
    }
}
return minLen == Integer.MAX_VALUE ? 0 : minLen;`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Insights</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Inclusive window length:</strong> Always{" "}
                <code className="ds-code">right - left + 1</code> (e.g., indices{" "}
                <code className="ds-code">0..2</code> have length{" "}
                <code className="ds-code">2 - 0 + 1 = 3</code>).
              </li>
              <li>
                <strong className="ds-strong">
                  <code className="ds-code">HashSet</code> vs{" "}
                  <code className="ds-code">int[128]</code> last-seen jump:
                </strong>{" "}
                For Longest Substring Without Repeating Characters, a{" "}
                <code className="ds-code">HashSet</code> shrinks one character at a time while
                duplicates exist, whereas an <code className="ds-code">int[128]</code> last-seen
                array lets <code className="ds-code">left</code> jump directly to{" "}
                <code className="ds-code">lastSeen[c] + 1</code> in{" "}
                <span className="tc tc-1">O(1)</span>.
              </li>
              <li>
                <strong className="ds-strong">Use <code className="ds-code">long</code> for sums:</strong>{" "}
                Subarray sums with values up to <code className="ds-code">10⁵</code> and length{" "}
                <code className="ds-code">10⁵</code> reach <code className="ds-code">10¹⁰</code>,
                overflowing 32-bit <code className="ds-code">int</code>.
              </li>
              <li>
                <strong className="ds-strong">Exact-K via AtMost(K) − AtMost(K−1):</strong>{" "}
                Any counting problem asking for <em>exactly</em> <code className="ds-code">K</code>{" "}
                distinct items or sum <code className="ds-code">K</code> on non-negative arrays
                reduces to two monotonic <code className="ds-code">atMost</code> passes, adding{" "}
                <code className="ds-code">right - left + 1</code> at each step.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Negative numbers break Sliding Window:</strong> If an
                array contains negatives, shrinking <code className="ds-code">left</code> does not
                monotonically decrease the sum—switch to{" "}
                <strong className="ds-strong">Prefix Sum + HashMap</strong>.
              </li>
              <li>
                <strong className="ds-strong">Deleting zero-count keys:</strong> When checking
                distinctness via <code className="ds-code">freq.size() == k</code>, always{" "}
                <code className="ds-code">freq.remove(out)</code> when count hits{" "}
                <code className="ds-code">0</code> so stale keys don&apos;t inflate{" "}
                <code className="ds-code">freq.size()</code>.
              </li>
              <li>
                <strong className="ds-strong">Never move <code className="ds-code">left</code> backward:</strong>{" "}
                When using <code className="ds-code">lastSeen[c]</code>, guard with{" "}
                <code className="ds-code">if (lastSeen[c] &gt;= left)</code> (or{" "}
                <code className="ds-code">left = Math.max(left, lastSeen[c] + 1)</code>) so stale
                indices before <code className="ds-code">left</code> are ignored.
              </li>
              <li>
                <strong className="ds-strong">No valid window found:</strong> For min-length
                problems, convert sentinel <code className="ds-code">Integer.MAX_VALUE</code> back
                to <code className="ds-code">0</code> before returning.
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
      id: "swProblems",
      labelText: "Pattern 03 · Canonical",
      labelColor: tokens.accent3,
      title: "Sliding Window — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={SW_GROUPS} accent={tokens.accent3} />,
    },
  ],
};
