import React from "react";
import { tokens } from "../../../../tokens";

export const prefixSumsTab = {
  id: "prefixSums",
  label: "Prefix Sums & Patterns",
  colorVar: tokens.accent3,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "ps1",
      labelText: "Section 01",
      labelColor: tokens.accent3,
      title: "Prefix Sums & The Subarray-Difference Identity",
      navLabel: "Prefix Sum Basics",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Prefix Sum</strong> is a running
            total of an array from index <code className="ds-code">0</code> up to
            index <code className="ds-code">i</code>. Once precomputed in{" "}
            <span className="tc tc-n">O(n)</span>, you can answer any
            contiguous range sum query <code className="ds-code">sum(L..R)</code>{" "}
            in <span className="tc tc-1">O(1)</span> using a single subtraction:
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 640 165" width="100%" style={{ maxWidth: 640 }}>
              <text
                x="320"
                y="18"
                textAnchor="middle"
                fill="var(--text2)"
                fontSize="11"
                fontWeight="600"
              >
                Subarray Sum(L..R) = prefixSum[R] - prefixSum[L - 1]
              </text>

              {/* Full prefixSum[R] bar */}
              <rect
                x="50"
                y="38"
                width="520"
                height="30"
                rx="6"
                fill="rgba(59,130,246,0.14)"
                stroke="var(--accent2)"
                strokeWidth="1.5"
              />
              <text
                x="310"
                y="57"
                textAnchor="middle"
                fill="var(--accent2)"
                fontSize="11.5"
                fontWeight="700"
              >
                prefixSum[R] (total from index 0 to R) = sum
              </text>

              {/* Left prefixSum[L-1] bar */}
              <rect
                x="50"
                y="84"
                width="210"
                height="32"
                rx="6"
                fill="rgba(245,158,11,0.18)"
                stroke="var(--accent)"
                strokeWidth="1.6"
              />
              <text
                x="155"
                y="104"
                textAnchor="middle"
                fill="var(--accent)"
                fontSize="11"
                fontWeight="700"
              >
                prefixSum[L - 1] = sum - k
              </text>

              {/* Target subarray [L..R] bar */}
              <rect
                x="266"
                y="84"
                width="304"
                height="32"
                rx="6"
                fill="rgba(16,185,129,0.2)"
                stroke="var(--accent3)"
                strokeWidth="1.8"
              />
              <text
                x="418"
                y="104"
                textAnchor="middle"
                fill="var(--accent3)"
                fontSize="11.5"
                fontWeight="700"
              >
                Subarray [L .. R] = k
              </text>

              {/* Index markers */}
              <text x="50" y="138" textAnchor="middle" fill="var(--text3)" fontSize="10">
                0
              </text>
              <text x="260" y="138" textAnchor="middle" fill="var(--text3)" fontSize="10">
                L - 1 | L
              </text>
              <text x="570" y="138" textAnchor="middle" fill="var(--text3)" fontSize="10">
                R
              </text>
            </svg>
          </div>

          <div className="callout info">
            <div className="callout-label">Core Intuition — Rearranging the Equation</div>
            If a subarray <code className="ds-code">[L .. R]</code> has sum{" "}
            <code className="ds-code">k</code>, then:
            <br />
            <code className="ds-code">prefixSum[R] - prefixSum[L - 1] = k</code>{" "}
            &nbsp;&rArr;&nbsp;{" "}
            <code className="ds-code">prefixSum[L - 1] = prefixSum[R] - k</code>.
            <br />
            Instead of checking every earlier <code className="ds-code">L</code>{" "}
            in <span className="tc tc-bad">O(n^2)</span>, we store past prefix
            sums in a <code className="ds-code">HashMap</code> and ask in{" "}
            <span className="tc tc-1">O(1)</span>:{" "}
            <em>&quot;How many times have I already seen <code className="ds-code">sum - k</code>?&quot;</em>
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "ps2",
      labelText: "Section 02",
      labelColor: tokens.accent,
      title: "Subarray Sum Equals K (LC 560) — Prefix Sum + HashMap",
      navLabel: "Subarray Sum = K (LC 560)",
      render: () => (
        <>
          <p className="ds-p">
            Given an integer array <code className="ds-code">nums</code> (which
            may contain <strong className="ds-strong">negative numbers and zeros</strong>)
            and an integer <code className="ds-code">k</code>, return the total
            number of contiguous subarrays whose sum equals{" "}
            <code className="ds-code">k</code>.
          </p>

          <div className="callout warn">
            <div className="callout-label">Why Sliding Window Fails Here</div>
            Two-pointer Sliding Window requires{" "}
            <strong className="ds-strong">monotonicity</strong>: expanding right
            must increase the sum and shrinking left must decrease it. With{" "}
            <strong className="ds-strong">negative numbers</strong>, shrinking
            from the left can actually <em>increase</em> the sum, so two
            pointers miss valid subarrays. Prefix Sum +{" "}
            <code className="ds-code">HashMap</code> works for positives,
            negatives, and zeros in <span className="tc tc-n">O(n)</span> time.
          </div>

          <div className="trick-box">
            <div className="trick-title">
              Interview Tip — Why map.put(0, 1) Is Mandatory
            </div>
            What if a subarray starting at index <code className="ds-code">0</code>{" "}
            itself sums to <code className="ds-code">k</code>? At that index,{" "}
            <code className="ds-code">sum == k</code>, so{" "}
            <code className="ds-code">sum - k == 0</code>. Seeding{" "}
            <code className="ds-code">map.put(0, 1)</code> before the loop
            represents the <em>empty prefix</em> of sum <code className="ds-code">0</code>{" "}
            before index <code className="ds-code">0</code>, ensuring prefix
            subarrays are counted!
          </div>

          <h3 className="ds-h3">
            Dry Run: nums = [1, 2, 3, -3, 1, 1, 1], k = 3
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>i</th>
                <th>nums[i]</th>
                <th>sum</th>
                <th>need = sum - 3</th>
                <th>map.get(need)</th>
                <th>count</th>
                <th>map after put(sum, +1)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>init</td>
                <td>-</td>
                <td>0</td>
                <td>-</td>
                <td>-</td>
                <td>0</td>
                <td>
                  <code className="ds-code">{"{0:1}"}</code>
                </td>
              </tr>
              <tr>
                <td>0</td>
                <td>1</td>
                <td>1</td>
                <td>-2</td>
                <td>0</td>
                <td>0</td>
                <td>
                  <code className="ds-code">{"{0:1, 1:1}"}</code>
                </td>
              </tr>
              <tr>
                <td>1</td>
                <td>2</td>
                <td>3</td>
                <td>0</td>
                <td>
                  <strong style={{ color: tokens.accent3 }}>1</strong> (from 0:1!)
                </td>
                <td>1</td>
                <td>
                  <code className="ds-code">{"{0:1, 1:1, 3:1}"}</code>
                </td>
              </tr>
              <tr>
                <td>2</td>
                <td>3</td>
                <td>6</td>
                <td>3</td>
                <td>
                  <strong style={{ color: tokens.accent3 }}>1</strong>
                </td>
                <td>2</td>
                <td>
                  <code className="ds-code">{"{0:1, 1:1, 3:1, 6:1}"}</code>
                </td>
              </tr>
              <tr>
                <td>3</td>
                <td>-3</td>
                <td>3</td>
                <td>0</td>
                <td>
                  <strong style={{ color: tokens.accent3 }}>1</strong>
                </td>
                <td>3</td>
                <td>
                  <code className="ds-code">{"{0:1, 1:1, 3:2, 6:1}"}</code>
                </td>
              </tr>
              <tr>
                <td>4</td>
                <td>1</td>
                <td>4</td>
                <td>1</td>
                <td>
                  <strong style={{ color: tokens.accent3 }}>1</strong>
                </td>
                <td>4</td>
                <td>
                  <code className="ds-code">{"{..., 3:2, 6:1, 4:1}"}</code>
                </td>
              </tr>
              <tr>
                <td>5</td>
                <td>1</td>
                <td>5</td>
                <td>2</td>
                <td>0</td>
                <td>4</td>
                <td>
                  <code className="ds-code">{"{..., 4:1, 5:1}"}</code>
                </td>
              </tr>
              <tr>
                <td>6</td>
                <td>1</td>
                <td>6</td>
                <td>3</td>
                <td>
                  <strong style={{ color: tokens.accent3 }}>2</strong> (two 3s!)
                </td>
                <td>
                  <strong style={{ color: tokens.accent }}>6</strong>
                </td>
                <td>
                  <code className="ds-code">{"{..., 5:1, 6:2}"}</code>
                </td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="cm">// LeetCode 560: Subarray Sum Equals K — O(n) Time, O(n) Space</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">subarraySum</span>(<span className="kw">int</span>[] nums, <span className="kw">int</span> k) {"{\n"}
              {"  "}<span className="type">Map</span>&lt;<span className="type">Integer</span>, <span className="type">Integer</span>&gt; map = <span className="kw">new</span> <span className="type">HashMap</span>&lt;&gt;();{"\n"}
              {"  "}map.<span className="fn">put</span>(<span className="num">0</span>, <span className="num">1</span>); <span className="cm">// Base case: empty prefix has sum 0</span>{"\n\n"}
              {"  "}<span className="kw">int</span> sum = <span className="num">0</span>, count = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> num : nums) {"{\n"}
              {"    "}sum += num;{"\n"}
              {"    "}<span className="cm">// Check how many earlier prefixes equal (sum - k)</span>{"\n"}
              {"    "}count += map.<span className="fn">getOrDefault</span>(sum - k, <span className="num">0</span>);{"\n"}
              {"    "}map.<span className="fn">put</span>(sum, map.<span className="fn">getOrDefault</span>(sum, <span className="num">0</span>) + <span className="num">1</span>);{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> count;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "ps3",
      labelText: "Section 03",
      labelColor: tokens.accent2,
      title: "Subarray Sums Divisible by K (LC 974) — Remainder Trick",
      navLabel: "Divisible by K (LC 974)",
      render: () => (
        <>
          <p className="ds-p">
            In <strong className="ds-strong">Subarray Sums Divisible by K</strong>,
            a subarray <code className="ds-code">[L .. R]</code> has a sum
            divisible by <code className="ds-code">k</code> if and only if:
          </p>
          <p className="ds-p">
            <code className="ds-code">(prefix[R] - prefix[L - 1]) % k == 0</code>{" "}
            &nbsp;&hArr;&nbsp;{" "}
            <code className="ds-code">prefix[R] % k == prefix[L - 1] % k</code>.
          </p>
          <p className="ds-p">
            So instead of storing full prefix sums, we store the{" "}
            <strong className="ds-strong">frequency of each remainder</strong>{" "}
            modulo <code className="ds-code">k</code>! Whenever the same
            remainder appears again, every previous occurrence forms a valid
            subarray divisible by <code className="ds-code">k</code>.
          </p>

          <div className="trick-box">
            <div className="trick-title">
              Pro Tip — The Negative Remainder Trap: (sum % k + k) % k
            </div>
            In Java (and C++), the <code className="ds-code">%</code> operator
            keeps the sign of the dividend:
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li>
                <code className="ds-code">-7 % 5 == -2</code>, whereas{" "}
                <code className="ds-code">3 % 5 == 3</code>.
              </li>
              <li>
                Mathematically, <code className="ds-code">-2</code> and{" "}
                <code className="ds-code">3</code> are the{" "}
                <strong className="ds-strong">same remainder</strong> mod{" "}
                <code className="ds-code">5</code> (because{" "}
                <code className="ds-code">3 - (-2) = 5</code> is divisible by 5)!
              </li>
              <li>
                Normalizing with{" "}
                <code className="ds-code">int rem = ((sum % k) + k) % k;</code>{" "}
                maps every remainder cleanly into{" "}
                <code className="ds-code">[0, k - 1]</code>.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// LeetCode 974: Subarray Sums Divisible by K — O(n) Time, O(k) Space</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">subarraysDivByK</span>(<span className="kw">int</span>[] nums, <span className="kw">int</span> k) {"{\n"}
              {"  "}<span className="cm">// Since rem is guaranteed in [0, k - 1], an int[k] array is even faster than HashMap!</span>{"\n"}
              {"  "}<span className="kw">int</span>[] remFreq = <span className="kw">new int</span>[k];{"\n"}
              {"  "}remFreq[<span className="num">0</span>] = <span className="num">1</span>; <span className="cm">// Base case: empty prefix has remainder 0</span>{"\n\n"}
              {"  "}<span className="kw">int</span> sum = <span className="num">0</span>, count = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> num : nums) {"{\n"}
              {"    "}sum += num;{"\n"}
              {"    "}<span className="kw">int</span> rem = ((sum % k) + k) % k; <span className="cm">// Normalize negative remainders</span>{"\n"}
              {"    "}count += remFreq[rem];{"\n"}
              {"    "}remFreq[rem]++;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> count;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "ps4",
      labelText: "Section 04",
      labelColor: tokens.accent4,
      title: "Longest Consecutive Sequence (LC 128) — O(n) Sequence-Start Check",
      navLabel: "Longest Consecutive (LC 128)",
      render: () => (
        <>
          <p className="ds-p">
            Given an unsorted array <code className="ds-code">nums</code>, find
            the length of the longest sequence of consecutive integers (e.g.,{" "}
            <code className="ds-code">[100, 4, 200, 1, 3, 2]</code> &rarr;{" "}
            <code className="ds-code">[1, 2, 3, 4]</code> of length{" "}
            <code className="ds-code">4</code>) in{" "}
            <span className="tc tc-n">O(n)</span> time. Sorting takes{" "}
            <span className="tc tc-nlogn">O(n log n)</span>, so we use a{" "}
            <code className="ds-code">HashSet</code> instead.
          </p>

          <div className="callout info">
            <div className="callout-label">Core Intuition — Only Start at True Beginnings</div>
            If you put all elements into a <code className="ds-code">HashSet</code>{" "}
            and blindly run <code className="ds-code">while (set.contains(x + 1))</code>{" "}
            from <em>every</em> element, an input like{" "}
            <code className="ds-code">[1, 2, 3, ..., n]</code> degrades to{" "}
            <span className="tc tc-bad">O(n^2)</span>.
            <br />
            <strong className="ds-strong">The Fix:</strong> Only start counting
            from <code className="ds-code">num</code> if{" "}
            <code className="ds-code">!set.contains(num - 1)</code>! If{" "}
            <code className="ds-code">num - 1</code> exists, then{" "}
            <code className="ds-code">num</code> is in the middle of a streak
            and will be counted when its true start is visited.
          </div>

          <div className="trick-box">
            <div className="trick-title">
              Why the Nested Loop Is Still Strictly O(n)
            </div>
            Despite having a <code className="ds-code">while</code> loop inside
            a <code className="ds-code">for</code> loop, each unique number in{" "}
            <code className="ds-code">set</code> is visited at most{" "}
            <strong className="ds-strong">twice</strong>: once by the outer{" "}
            <code className="ds-code">for</code> loop, and at most once by the
            inner <code className="ds-code">while</code> loop (only during the
            single iteration that processes its sequence&apos;s start). Total
            work = <span className="tc tc-n">O(n)</span>!
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// LeetCode 128: Longest Consecutive Sequence — O(n) Time, O(n) Space</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">longestConsecutive</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">if</span> (nums.length == <span className="num">0</span>) <span className="kw">return</span> <span className="num">0</span>;{"\n\n"}
              {"  "}<span className="type">Set</span>&lt;<span className="type">Integer</span>&gt; set = <span className="kw">new</span> <span className="type">HashSet</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> num : nums) set.<span className="fn">add</span>(num); <span className="cm">// Deduplicates automatically</span>{"\n\n"}
              {"  "}<span className="kw">int</span> longest = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> num : set) {"{\n"}
              {"    "}<span className="cm">// Only start counting if &apos;num&apos; is the start of a sequence</span>{"\n"}
              {"    "}<span className="kw">if</span> (!set.<span className="fn">contains</span>(num - <span className="num">1</span>)) {"{\n"}
              {"      "}<span className="kw">int</span> curr = num;{"\n"}
              {"      "}<span className="kw">int</span> streak = <span className="num">1</span>;{"\n"}
              {"      "}<span className="kw">while</span> (set.<span className="fn">contains</span>(curr + <span className="num">1</span>)) {"{\n"}
              {"        "}curr++;{"\n"}
              {"        "}streak++;{"\n"}
              {"      }\n"}
              {"      "}longest = <span className="type">Math</span>.<span className="fn">max</span>(longest, streak);{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> longest;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
