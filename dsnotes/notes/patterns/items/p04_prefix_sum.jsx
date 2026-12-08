import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const PS_GROUPS = [
  {
    pattern: "Prefix Sum & HashMap Complement",
    summary:
      "Precompute cumulative sums so any subarray sum(l..r) = pref[r + 1] - pref[l] is answered in O(1), or count matching prefixes in a HashMap.",
    problems: [
      {
        id: "pat-ps-1",
        title: "Q1. Find Pivot Index",
        url: "https://leetcode.com/problems/find-pivot-index/",
        complexity: "O(N) Time / O(1) Space",
        hint: "Compute totalSum first. At index i, rightSum = totalSum - leftSum - nums[i].",
        approach:
          "Track leftSum on the fly. At each index i, if leftSum == totalSum - leftSum - nums[i], return i. Otherwise add nums[i] to leftSum and continue.",
        code: `class Solution {
    public int pivotIndex(int[] nums) {
        int totalSum = 0;
        for (int x : nums) totalSum += x;
        int leftSum = 0;
        for (int i = 0; i < nums.length; i++) {
            if (leftSum == totalSum - leftSum - nums[i]) {
                return i;
            }
            leftSum += nums[i];
        }
        return -1;
    }
}`,
      },
      {
        id: "pat-ps-2",
        title: "Q2. Subarray Sum Equals K",
        url: "https://leetcode.com/problems/subarray-sum-equals-k/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Store frequency of each running prefixSum in a HashMap (seeded with 0 -> 1). Add map.getOrDefault(sum - k, 0) at each step.",
        approach:
          "Because arrays can contain negative numbers, sliding window fails. Instead, if prefix[j] - prefix[i] == k, then prefix[i] == prefix[j] - k. Count how many prior prefixes equal sum - k before inserting the current sum.",
        code: `class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> prefixCount = new HashMap<>();
        prefixCount.put(0, 1);
        int sum = 0, count = 0;
        for (int x : nums) {
            sum += x;
            count += prefixCount.getOrDefault(sum - k, 0);
            prefixCount.put(sum, prefixCount.getOrDefault(sum, 0) + 1);
        }
        return count;
    }
}`,
      },
      {
        id: "pat-ps-3",
        title: "Q3. Continuous Subarray Sum",
        url: "https://leetcode.com/problems/continuous-subarray-sum/",
        complexity: "O(N) Time / O(min(N, K)) Space",
        hint: "Two prefix sums with the same remainder modulo k have a subarray between them whose sum is divisible by k. Store the earliest index of each remainder.",
        approach:
          "Seed map with (0 -> -1) to handle subarrays starting at index 0. For each index i, compute rem = sum % k. If rem already exists in the map and i - map.get(rem) >= 2, return true; otherwise record rem -> i only if absent.",
        code: `class Solution {
    public boolean checkSubarraySum(int[] nums, int k) {
        Map<Integer, Integer> firstIdx = new HashMap<>();
        firstIdx.put(0, -1);
        int sum = 0;
        for (int i = 0; i < nums.length; i++) {
            sum += nums[i];
            int rem = sum % k;
            if (firstIdx.containsKey(rem)) {
                if (i - firstIdx.get(rem) >= 2) return true;
            } else {
                firstIdx.put(rem, i);
            }
        }
        return false;
    }
}`,
      },
    ],
  },
];

export const prefixSumPatternTab = {
  id: "patPrefixSum",
  label: "Prefix Sum",
  colorVar: tokens.accent4,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "psMentalModel",
      labelText: "Pattern 04 · Mental Model",
      labelColor: tokens.accent4,
      title: "Prefix Sum — Cumulative State & Why Sliding Window Fails on Negatives",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            Computing the sum of a contiguous subarray from index <code className="ds-code">l</code>{" "}
            to <code className="ds-code">r</code> by looping takes{" "}
            <span className="tc tc-bad">O(N)</span> per query (and{" "}
            <span className="tc tc-bad">O(N²)</span> to inspect all subarrays). By precomputing
            cumulative sums from the start of the array up to every index, any range sum is
            answered in <span className="tc tc-1">O(1)</span> via a single subtraction.
          </p>

          <p className="ds-p">
            Using a <strong className="ds-strong">1-padded prefix array</strong>{" "}
            <code className="ds-code">pref[n + 1]</code> with{" "}
            <code className="ds-code">pref[0] = 0</code> and{" "}
            <code className="ds-code">pref[i + 1] = pref[i] + nums[i]</code> gives a clean,
            branch-free formula for every inclusive range <code className="ds-code">[l..r]</code>:
          </p>

          <pre className="ds-pre">
            <code>{`sum(l..r) = pref[r + 1] - pref[l]`}</code>
          </pre>

          <p className="ds-p">
            Because <code className="ds-code">pref[0] = 0</code> represents the empty prefix before
            index <code className="ds-code">0</code>, queries starting at{" "}
            <code className="ds-code">l = 0</code> evaluate{" "}
            <code className="ds-code">pref[r + 1] - 0</code> without needing an{" "}
            <code className="ds-code">if (l == 0)</code> boundary check.
          </p>

          <div className="callout warn">
            <div className="callout-label">Why Prefix Sum Works Where Sliding Window Fails</div>
            <p className="ds-p">
              <strong className="ds-strong">Sliding Window requires monotonicity:</strong>{" "}
              shrinking <code className="ds-code">left</code> must decrease the window sum and
              expanding <code className="ds-code">right</code> must increase it. That invariant only
              holds when all elements are non-negative (<code className="ds-code">nums[i] &gt;= 0</code>).
            </p>
            <p className="ds-p">
              When <code className="ds-code">nums</code> contains{" "}
              <strong className="ds-strong">negative numbers</strong>, adding an element can drop
              the sum and removing <code className="ds-code">nums[left]</code> can raise it—so you
              never know when to shrink or expand. Prefix Sum + HashMap needs{" "}
              <strong className="ds-strong">zero monotonicity</strong>: the equation{" "}
              <code className="ds-code">pref[r + 1] - pref[l] = k</code> rearranges algebraically to{" "}
              <code className="ds-code">pref[l] = pref[r + 1] - k</code>, which is an exact{" "}
              <span className="tc tc-1">O(1)</span> HashMap lookup regardless of sign.
            </p>
          </div>

          <div className="callout info">
            <div className="callout-label">When to Use (Signal Clues)</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Repeated static range-sum queries:</strong>{" "}
                answering multiple <code className="ds-code">sum(l..r)</code> queries after an
                initial array is given.
              </li>
              <li>
                <strong className="ds-strong">Subarray sum equals <code className="ds-code">k</code>:</strong>{" "}
                counting or finding subarrays with target sum when negatives or zeros break Sliding Window.
              </li>
              <li>
                <strong className="ds-strong">Left / Right equilibrium:</strong> finding a pivot
                index where <code className="ds-code">leftSum == totalSum - leftSum - nums[i]</code>.
              </li>
              <li>
                <strong className="ds-strong">Divisibility &amp; modular constraints:</strong>{" "}
                checking if a subarray sum is a multiple of <code className="ds-code">k</code> via
                matching <code className="ds-code">sum % k</code> remainders.
              </li>
              <li>
                <strong className="ds-strong">2D sub-matrix sums &amp; difference arrays:</strong>{" "}
                rectangle sum queries in <span className="tc tc-1">O(1)</span> or offline range
                additions.
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Complexity Transformation</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-title">1D Range Queries</div>
              <p className="ds-p">
                Brute force: <span className="tc tc-bad">O(N)</span> per query. Prefix array:{" "}
                <span className="tc tc-n">O(N)</span> build +{" "}
                <span className="tc tc-1">O(1)</span> per query.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">Subarray Sum = K</div>
              <p className="ds-p">
                Nested loops: <span className="tc tc-bad">O(N²)</span>. Running prefix + HashMap:{" "}
                <span className="tc tc-n">O(N)</span> time, <span className="tc tc-n">O(N)</span>{" "}
                space.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">Pivot / Equilibrium</div>
              <p className="ds-p">
                Per-index left/right scan: <span className="tc tc-bad">O(N²)</span>. Total-minus-left:{" "}
                <span className="tc tc-n">O(N)</span> time, <span className="tc tc-1">O(1)</span>{" "}
                space.
              </p>
            </div>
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
              <text x="20" y="24" fill="#8b949e" fontSize="11.5" fontWeight="600">
                1-Padded Prefix Array: sum(l=1 .. r=3) = pref[r + 1] - pref[l] = pref[4] - pref[1] = 10 - 1 = 9
              </text>

              <text x="18" y="64" fill="#8b949e" fontSize="11">
                nums[i]
              </text>
              <text x="18" y="114" fill="#58a6ff" fontSize="11">
                pref[i]
              </text>

              {[
                { idx: "0", n: "—", p: "0", x: 84, hl: "" },
                { idx: "1", n: "1", p: "1", x: 164, hl: "sub" },
                { idx: "2", n: "2", p: "3", x: 244, hl: "in" },
                { idx: "3", n: "3", p: "6", x: 324, hl: "in" },
                { idx: "4", n: "4", p: "10", x: 404, hl: "end" },
                { idx: "5", n: "5", p: "15", x: 484, hl: "" },
                { idx: "6", n: "6", p: "21", x: 564, hl: "" },
              ].map((c, i) => (
                <g key={i}>
                  <text x={c.x + 34} y="39" fill="#6e7681" fontSize="10" textAnchor="middle">
                    {c.idx}
                  </text>
                  {i > 0 && (
                    <>
                      <rect
                        x={c.x - 80}
                        y="44"
                        width="68"
                        height="32"
                        rx="5"
                        fill={i >= 2 && i <= 4 ? "#12261e" : "#161b22"}
                        stroke={i >= 2 && i <= 4 ? "#3fb950" : "#30363d"}
                        strokeWidth="1.5"
                      />
                      <text
                        x={c.x - 46}
                        y="64"
                        fill="#e6edf3"
                        fontSize="12.5"
                        fontWeight="700"
                        textAnchor="middle"
                      >
                        {c.n}
                      </text>
                    </>
                  )}
                  {i === 6 && (
                    <>
                      <rect
                        x={c.x}
                        y="44"
                        width="68"
                        height="32"
                        rx="5"
                        fill="#161b22"
                        stroke="#30363d"
                        strokeWidth="1.5"
                      />
                      <text
                        x={c.x + 34}
                        y="64"
                        fill="#e6edf3"
                        fontSize="12.5"
                        fontWeight="700"
                        textAnchor="middle"
                      >
                        6
                      </text>
                    </>
                  )}

                  <rect
                    x={c.x}
                    y="92"
                    width="68"
                    height="32"
                    rx="5"
                    fill={
                      c.hl === "sub"
                        ? "#2b1417"
                        : c.hl === "end"
                        ? "#121d2f"
                        : "#161b22"
                    }
                    stroke={
                      c.hl === "sub"
                        ? "#f85149"
                        : c.hl === "end"
                        ? "#58a6ff"
                        : "#30363d"
                    }
                    strokeWidth="1.5"
                  />
                  <text
                    x={c.x + 34}
                    y="112"
                    fill="#e6edf3"
                    fontSize="12.5"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {c.p}
                  </text>
                </g>
              ))}

              <rect x="84" y="140" width="548" height="30" rx="6" fill="#161b22" stroke="#30363d" />
              <text x="358" y="159" fill="#e6edf3" fontSize="11.5" textAnchor="middle">
                nums[1..3] = 2 + 3 + 4 = 9   |   pref[4] (10, blue) − pref[1] (1, red) = 9 in O(1)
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
      id: "psVariantsDryRun",
      labelText: "Pattern 04 · Variants & Dry Run",
      labelColor: tokens.accent4,
      title: "5 Core Variants, Step-by-Step Dry Runs & Modulo Geometry",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-title">1. 1D Range Sum</div>
              <p className="ds-p">
                Build <code className="ds-code">pref[i + 1] = pref[i] + nums[i]</code>. Answer any
                range <code className="ds-code">[l..r]</code> as{" "}
                <code className="ds-code">pref[r + 1] - pref[l]</code> in{" "}
                <span className="tc tc-1">O(1)</span>.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">2. Equilibrium / Pivot Index</div>
              <p className="ds-p">
                Compute <code className="ds-code">totalSum</code> once, then scan left-to-right
                checking <code className="ds-code">leftSum == totalSum - leftSum - nums[i]</code>{" "}
                in <span className="tc tc-1">O(1)</span> extra space.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">3. Prefix + HashMap (curr - k)</div>
              <p className="ds-p">
                Store <code className="ds-code">prefix -&gt; frequency</code> seeded with{" "}
                <code className="ds-code">(0 -&gt; 1)</code>. At each step, add{" "}
                <code className="ds-code">seen.getOrDefault(curr - k, 0)</code> before inserting{" "}
                <code className="ds-code">curr</code>.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">4. Prefix Mod K</div>
              <p className="ds-p">
                Two prefixes with identical <code className="ds-code">sum % k</code> bracket a
                subarray divisible by <code className="ds-code">k</code>. Store{" "}
                <code className="ds-code">rem -&gt; earliestIdx</code> seeded with{" "}
                <code className="ds-code">(0 -&gt; -1)</code>.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">5. 2D Prefix Sum</div>
              <p className="ds-p">
                Use inclusion-exclusion:{" "}
                <code className="ds-code">
                  pref[r2+1][c2+1] - pref[r1][c2+1] - pref[r2+1][c1] + pref[r1][c1]
                </code>{" "}
                answers any rectangle sum in <span className="tc tc-1">O(1)</span>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">
            Dry Run 1 — Pivot Index:{" "}
            <code className="ds-code">nums = [1, 7, 3, 6, 5, 6]</code> (totalSum = 28)
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>i</th>
                <th>nums[i]</th>
                <th>leftSum</th>
                <th>rightSum (28 − leftSum − nums[i])</th>
                <th>leftSum == rightSum?</th>
                <th>leftSum after</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0</td>
                <td>1</td>
                <td>0</td>
                <td>28 − 0 − 1 = 27</td>
                <td>No</td>
                <td>1</td>
              </tr>
              <tr>
                <td>1</td>
                <td>7</td>
                <td>1</td>
                <td>28 − 1 − 7 = 20</td>
                <td>No</td>
                <td>8</td>
              </tr>
              <tr>
                <td>2</td>
                <td>3</td>
                <td>8</td>
                <td>28 − 8 − 3 = 17</td>
                <td>No</td>
                <td>11</td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">3</strong>
                </td>
                <td>6</td>
                <td>11</td>
                <td>28 − 11 − 6 = 11</td>
                <td>
                  <strong className="ds-strong">Yes → return 3</strong>
                </td>
                <td>—</td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">
            Dry Run 2 — Subarray Sum Equals K:{" "}
            <code className="ds-code">nums = [1, 1, 1], k = 2</code>
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Index (val)</th>
                <th>Running sum</th>
                <th>Need (sum − k)</th>
                <th>Found in Map?</th>
                <th>count</th>
                <th>Map State (after put)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Init</td>
                <td>0</td>
                <td>—</td>
                <td>Seed empty prefix</td>
                <td>0</td>
                <td>{`{0: 1}`}</td>
              </tr>
              <tr>
                <td>0 (1)</td>
                <td>1</td>
                <td>1 − 2 = -1</td>
                <td>No (0)</td>
                <td>0</td>
                <td>{`{0: 1, 1: 1}`}</td>
              </tr>
              <tr>
                <td>1 (1)</td>
                <td>2</td>
                <td>2 − 2 = 0</td>
                <td>Yes (1) → [1, 1]</td>
                <td>1</td>
                <td>{`{0: 1, 1: 1, 2: 1}`}</td>
              </tr>
              <tr>
                <td>2 (1)</td>
                <td>3</td>
                <td>3 − 2 = 1</td>
                <td>Yes (1) → [1, 1]</td>
                <td>
                  <strong className="ds-strong">2</strong>
                </td>
                <td>{`{0: 1, 1: 1, 2: 1, 3: 1}`}</td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">
            Dry Run 3 — Continuous Subarray Sum:{" "}
            <code className="ds-code">nums = [23, 2, 4, 6, 7], k = 6</code>
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>i</th>
                <th>nums[i]</th>
                <th>Running sum</th>
                <th>rem = sum % 6</th>
                <th>Seen in Map?</th>
                <th>Length Check / Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Init</td>
                <td>—</td>
                <td>0</td>
                <td>0</td>
                <td>Seed</td>
                <td>{`firstIdx.put(0, -1)`}</td>
              </tr>
              <tr>
                <td>0</td>
                <td>23</td>
                <td>23</td>
                <td>5</td>
                <td>No</td>
                <td>{`firstIdx.put(5, 0)`}</td>
              </tr>
              <tr>
                <td>1</td>
                <td>2</td>
                <td>25</td>
                <td>1</td>
                <td>No</td>
                <td>{`firstIdx.put(1, 1)`}</td>
              </tr>
              <tr>
                <td>2</td>
                <td>4</td>
                <td>29</td>
                <td>5</td>
                <td>
                  <strong className="ds-strong">Yes (at idx 0)</strong>
                </td>
                <td>
                  <strong className="ds-strong">2 − 0 = 2 &gt;= 2 → return true</strong>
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
              <text x="20" y="24" fill="#8b949e" fontSize="11.5" fontWeight="600">
                Prefix Mod K Collision: Same Remainder =&gt; Subarray Between Them is Divisible by K (k = 6)
              </text>

              {[
                { idx: "i = 0", val: "23", sum: "23", rem: "rem = 5", x: 32, hl: true },
                { idx: "i = 1", val: "2", sum: "25", rem: "rem = 1", x: 184, hl: false },
                { idx: "i = 2", val: "4", sum: "29", rem: "rem = 5", x: 336, hl: true },
                { idx: "i = 3", val: "6", sum: "35", rem: "rem = 5", x: 488, hl: false },
              ].map((b, i) => (
                <g key={i}>
                  <text x={b.x + 62} y="44" fill="#6e7681" fontSize="10.5" textAnchor="middle">
                    {b.idx} (nums={b.val})
                  </text>
                  <rect
                    x={b.x}
                    y="52"
                    width="124"
                    height="56"
                    rx="7"
                    fill={b.hl ? "#12261e" : "#161b22"}
                    stroke={b.hl ? "#3fb950" : "#30363d"}
                    strokeWidth="1.5"
                  />
                  <text
                    x={b.x + 62}
                    y="75"
                    fill="#e6edf3"
                    fontSize="12"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    sum = {b.sum}
                  </text>
                  <text
                    x={b.x + 62}
                    y="95"
                    fill={b.hl ? "#3fb950" : "#8b949e"}
                    fontSize="11.5"
                    fontWeight="600"
                    textAnchor="middle"
                  >
                    {b.rem}
                  </text>
                </g>
              ))}

              <path
                d="M 94 114 L 94 130 L 398 130 L 398 114"
                fill="none"
                stroke="#58a6ff"
                strokeWidth="1.8"
              />
              <rect x="84" y="140" width="512" height="30" rx="6" fill="#161b22" stroke="#30363d" />
              <text x="340" y="159" fill="#e6edf3" fontSize="11.5" textAnchor="middle">
                rem 5 repeats at i = 2   |   (29 − 23) = 2 + 4 = 6 (0 mod 6)   |   len = 2 − 0 = 2 &gt;= 2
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
      id: "psTemplatesTricks",
      labelText: "Pattern 04 · Templates & Tricks",
      labelColor: tokens.accent4,
      title: "Production Java Templates, Key Tricks & Edge-Case Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">Template A — 1D Padded Prefix Sum (Range Query)</h3>
          <pre className="ds-pre">
            <code>{`int n = nums.length;
long[] pref = new long[n + 1];
for (int i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + nums[i];
}
// Inclusive range [l..r] in O(1), no l == 0 branch needed:
long rangeSum = pref[r + 1] - pref[l];`}</code>
          </pre>

          <h3 className="ds-h3">Template B — Equilibrium / Pivot Index (O(1) Space)</h3>
          <pre className="ds-pre">
            <code>{`int totalSum = 0;
for (int x : nums) totalSum += x;

int leftSum = 0;
for (int i = 0; i < nums.length; i++) {
    int rightSum = totalSum - leftSum - nums[i]; // excludes nums[i]
    if (leftSum == rightSum) return i;
    leftSum += nums[i];
}
return -1;`}</code>
          </pre>

          <h3 className="ds-h3">Template C — Prefix Sum + HashMap (Subarray Sum Equals K)</h3>
          <pre className="ds-pre">
            <code>{`Map<Long, Integer> seen = new HashMap<>();
seen.put(0L, 1); // empty prefix has sum 0
long prefix = 0;
int count = 0;

for (int x : nums) {
    prefix += x;
    count += seen.getOrDefault(prefix - k, 0); // query BEFORE inserting
    seen.put(prefix, seen.getOrDefault(prefix, 0) + 1);
}
return count;`}</code>
          </pre>

          <h3 className="ds-h3">Template D — Prefix Mod K (Earliest Remainder Index)</h3>
          <pre className="ds-pre">
            <code>{`Map<Integer, Integer> firstIdx = new HashMap<>();
firstIdx.put(0, -1); // handles subarrays starting at index 0
long sum = 0;

for (int i = 0; i < nums.length; i++) {
    sum += nums[i];
    int rem = (int) (((sum % k) + k) % k); // safe for negative numbers
    if (firstIdx.containsKey(rem)) {
        if (i - firstIdx.get(rem) >= 2) return true;
    } else {
        firstIdx.put(rem, i); // keep ONLY earliest index
    }
}
return false;`}</code>
          </pre>

          <h3 className="ds-h3">Template E — 2D Prefix Sum (Inclusion-Exclusion)</h3>
          <pre className="ds-pre">
            <code>{`int R = mat.length, C = mat[0].length;
int[][] pref = new int[R + 1][C + 1];
for (int r = 0; r < R; r++) {
    for (int c = 0; c < C; c++) {
        pref[r + 1][c + 1] = mat[r][c] + pref[r][c + 1] + pref[r + 1][c] - pref[r][c];
    }
}
// Sub-rectangle (r1, c1) .. (r2, c2) inclusive:
int rectSum = pref[r2 + 1][c2 + 1] - pref[r1][c2 + 1] - pref[r2 + 1][c1] + pref[r1][c1];`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Insights</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Why seed <code className="ds-code">(0, 1)</code> vs{" "}
                <code className="ds-code">(0, -1)</code>:</strong> Any valid subarray starting at
                index <code className="ds-code">0</code> has no prior prefix to subtract. Seeding
                sum <code className="ds-code">0</code> with count <code className="ds-code">1</code>{" "}
                counts <code className="ds-code">prefix == k</code>; seeding remainder{" "}
                <code className="ds-code">0</code> at index <code className="ds-code">-1</code>{" "}
                makes <code className="ds-code">i - (-1) = i + 1</code> equal the exact subarray
                length.
              </li>
              <li>
                <strong className="ds-strong">Same remainder = multiple of <code className="ds-code">k</code>:</strong>{" "}
                If <code className="ds-code">pref[r] % k == pref[l] % k</code>, then{" "}
                <code className="ds-code">(pref[r] - pref[l]) % k == 0</code>. Never overwrite{" "}
                <code className="ds-code">firstIdx.get(rem)</code> so{" "}
                <code className="ds-code">i - firstIdx.get(rem)</code> is as large as possible.
              </li>
              <li>
                <strong className="ds-strong">1-padding removes edge branches:</strong> Allocating{" "}
                <code className="ds-code">pref[n + 1]</code> (or{" "}
                <code className="ds-code">pref[R + 1][C + 1]</code>) lets you write one unified
                subtraction formula for every query, including row <code className="ds-code">0</code>{" "}
                and column <code className="ds-code">0</code>.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Query before inserting:</strong> If{" "}
                <code className="ds-code">k == 0</code>, inserting{" "}
                <code className="ds-code">prefix</code> into the map before checking{" "}
                <code className="ds-code">prefix - k</code> falsely counts the empty subarray.
              </li>
              <li>
                <strong className="ds-strong">Negative modulo in Java:</strong> Java&apos;s{" "}
                <code className="ds-code">%</code> preserves the dividend&apos;s sign (e.g.{" "}
                <code className="ds-code">-1 % 6 == -1</code>). Normalize with{" "}
                <code className="ds-code">((sum % k) + k) % k</code> whenever{" "}
                <code className="ds-code">nums</code> can be negative.
              </li>
              <li>
                <strong className="ds-strong">32-bit integer overflow:</strong> When{" "}
                <code className="ds-code">|nums[i]| &lt;= 10^9</code> and{" "}
                <code className="ds-code">N &lt;= 10^5</code>, cumulative sums can exceed{" "}
                <code className="ds-code">Integer.MAX_VALUE</code>. Use{" "}
                <code className="ds-code">long</code> for <code className="ds-code">pref</code> and
                running <code className="ds-code">sum</code>.
              </li>
              <li>
                <strong className="ds-strong">Pivot Index excludes <code className="ds-code">nums[i]</code>:</strong>{" "}
                Check <code className="ds-code">leftSum == totalSum - leftSum - nums[i]</code>{" "}
                before updating <code className="ds-code">leftSum += nums[i]</code>.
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
      id: "psProblems",
      labelText: "Pattern 04 · Canonical",
      labelColor: tokens.accent4,
      title: "Prefix Sum — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={PS_GROUPS} accent={tokens.accent4} />,
    },
  ],
};
