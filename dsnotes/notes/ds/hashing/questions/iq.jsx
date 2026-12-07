import React from "react";
import { tokens } from "../../../../tokens";

export const hashQuestionsTab = {
  id: "hashQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    // =========================================================================
    // Q1: K-Sum Subarray Family
    // =========================================================================
    {
      id: "hq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "K-Sum Subarray Family (Longest, Count & Zero-Sum)",
      navLabel: "K-Sum Subarrays",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem Family</div>
            Given an integer array <code className="ds-code">nums</code> (which may contain positives, zeros, and negatives) and an integer <code className="ds-code">k</code>, solve the four classic <strong className="ds-strong">contiguous subarray</strong> variations:
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li><strong className="ds-strong">Existence:</strong> Return <code className="ds-code">true</code> if any subarray sums to <code className="ds-code">k</code>.</li>
              <li><strong className="ds-strong">Longest Subarray Sum K:</strong> Return the maximum length of a subarray summing to <code className="ds-code">k</code>.</li>
              <li><strong className="ds-strong">Subarray Sum Equals K (LC 560):</strong> Return the total <em>count</em> of subarrays summing to <code className="ds-code">k</code>.</li>
              <li><strong className="ds-strong">Zero-Sum / Equal 0s &amp; 1s (LC 525):</strong> Special cases where <code className="ds-code">k = 0</code> (for 0s &amp; 1s, treat <code className="ds-code">0</code> as <code className="ds-code">-1</code>).</li>
            </ul>
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Brute Force — Generate All Subarrays (<span className="tc tc-bad">O(n²)</span> time, <span className="tc tc-1">O(1)</span> space):</strong> Fix a start index <code className="ds-code">i</code> and expand an end index <code className="ds-code">j</code> from <code className="ds-code">i</code> to <code className="ds-code">n - 1</code>, accumulating <code className="ds-code">sum += nums[j]</code>. Works, but times out on <code className="ds-code">n = 10⁵</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Prefix Sum Array + Linear Scan (<span className="tc tc-bad">O(n²)</span> time, <span className="tc tc-n">O(n)</span> space):</strong> Storing prefix sums in an array still requires searching backward for <code className="ds-code">x - k</code>. Because negative numbers make prefix sums non-monotonic, binary search cannot be used.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Optimal — Prefix Sum + HashMap / HashSet (<span className="tc tc-n">O(n)</span> time, <span className="tc tc-n">O(n)</span> space):</strong> Store previously seen prefix sums in a hash table so looking up <code className="ds-code">x - k</code> takes <strong className="ds-strong">O(1)</strong> average time.
              </div>
            </li>
          </ol>

          <h3 className="ds-h3">Core Intuition — Why Search for (x − k)?</h3>
          <p className="ds-p">
            Suppose while scanning left to right, the total sum from index <code className="ds-code">0</code> to index <code className="ds-code">i</code> is <code className="ds-code">x</code>. If there is a subarray ending at <code className="ds-code">i</code> with sum <code className="ds-code">k</code>, then the prefix right before it must have sum <code className="ds-code">x - k</code>.
          </p>
          <p className="ds-p">
            Why is looking up <code className="ds-code">x - k</code> so much easier than looking for <code className="ds-code">k</code> directly? Because <code className="ds-code">x - k</code> <strong className="ds-strong">always starts at index 0</strong>—meaning we already computed and saved it earlier in our pass—whereas <code className="ds-code">k</code> can start anywhere in the middle!
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 680 175" width="100%" style={{ maxWidth: 680, display: "block", margin: "0 auto" }}>
              <defs>
                <marker id="arrowPink" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill={tokens.accent5} />
                </marker>
                <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill={tokens.accent2} />
                </marker>
                <marker id="arrowGreen" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill={tokens.accent3} />
                </marker>
              </defs>

              {/* Total Prefix Sum x bracket */}
              <line x1="40" y1="30" x2="620" y2="30" stroke={tokens.accent2} strokeWidth="2" markerEnd="url(#arrowBlue)" />
              <line x1="40" y1="22" x2="40" y2="38" stroke={tokens.accent2} strokeWidth="2" />
              <rect x="275" y="12" width="130" height="22" rx="4" fill={tokens.surface2} stroke={tokens.accent2} strokeWidth="1" />
              <text x="340" y="27" textAnchor="middle" fill={tokens.accent2} fontSize="12" fontWeight="700">Total Prefix = x</text>

              {/* Array Bar */}
              <rect x="40" y="55" width="330" height="44" rx="6" fill="rgba(59,130,246,0.12)" stroke={tokens.accent2} strokeWidth="1.5" />
              <text x="205" y="75" textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="600">Prefix [0 ... j]</text>
              <text x="205" y="91" textAnchor="middle" fill={tokens.accent2} fontSize="11">Sum = x - k (already in Map)</text>

              <rect x="374" y="55" width="246" height="44" rx="6" fill="rgba(244,63,94,0.14)" stroke={tokens.accent5} strokeWidth="1.5" />
              <text x="497" y="75" textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="600">Subarray [j+1 ... i]</text>
              <text x="497" y="91" textAnchor="middle" fill={tokens.accent5} fontSize="11">Sum = k  |  Len = i - j</text>

              {/* Indices */}
              <text x="40" y="116" textAnchor="middle" fill={tokens.muted} fontSize="11">idx 0</text>
              <text x="370" y="116" textAnchor="middle" fill={tokens.accent2} fontSize="11" fontWeight="600">idx j</text>
              <text x="620" y="116" textAnchor="middle" fill={tokens.accent5} fontSize="11" fontWeight="600">idx i</text>

              {/* Bottom Formula */}
              <rect x="90" y="132" width="500" height="32" rx="6" fill={tokens.surface2} stroke={tokens.border} />
              <text x="340" y="152" textAnchor="middle" fill={tokens.textSecondary} fontSize="12">
                Seed before loop: <tspan fill={tokens.accent3} fontWeight="700">0 → -1</tspan> (Longest/Indices) or <tspan fill={tokens.accent} fontWeight="700">0 → 1</tspan> (Count) to handle x == k
              </text>
            </svg>
          </div>

          <div className="callout proof">
            <div className="callout-label">Why Seed 0 Before the Loop?</div>
            If a valid subarray starts right at index <code className="ds-code">0</code>, then at index <code className="ds-code">i</code> we have <code className="ds-code">sum == k</code>, so <code className="ds-code">sum - k == 0</code>. Without seeding <code className="ds-code">0</code> beforehand, the lookup misses!
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li><strong className="ds-strong">Longest / Indices:</strong> <code className="ds-code">map.put(0, -1)</code> → length becomes <code className="ds-code">i - (-1) = i + 1</code>.</li>
              <li><strong className="ds-strong">Count (LC 560):</strong> <code className="ds-code">map.put(0, 1)</code> → adds <code className="ds-code">1</code> to the subarray count.</li>
            </ul>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Choosing the Right Map &amp; Avoiding Pitfalls</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Never overwrite in Longest Subarray!</strong> With zeros or negatives (e.g., <code className="ds-code">10, 0, 0</code> or <code className="ds-code">10, -2, 2</code>), the same prefix sum <code className="ds-code">10</code> appears at multiple indices. Keeping the <strong className="ds-strong">first (leftmost) index</strong> maximizes <code className="ds-code">i - j</code>. Only insert if <code className="ds-code">!map.containsKey(sum)</code>. (For <em>shortest</em> subarray, overwrite!)
              </li>
              <li>
                <strong className="ds-strong">Which structure to pick?</strong> Existence → <code className="ds-code">HashSet</code>; Longest/Indices → <code className="ds-code">HashMap&lt;Sum, FirstIdx&gt;</code>; Count → <code className="ds-code">HashMap&lt;Sum, Freq&gt;</code>.
              </li>
              <li>
                <strong className="ds-strong">Classic Disguises:</strong>
                <br />• <em>Zero-Sum Subarray:</em> Set <code className="ds-code">k = 0</code>.
                <br />• <em>Equal 0s and 1s (LC 525):</em> Replace every <code className="ds-code">0</code> with <code className="ds-code">-1</code> (i.e., <code className="ds-code">sum += (nums[i] == 0 ? -1 : 1)</code>) and find Longest Subarray with <code className="ds-code">k = 0</code>!
              </li>
              <li>
                <strong className="ds-strong">Strictly Positive Numbers?</strong> Mention to the interviewer that if all numbers are <code className="ds-code">&gt; 0</code>, a Two-Pointer Sliding Window solves it in <code className="ds-code">O(n)</code> time and <code className="ds-code">O(1)</code> space—then explain that negatives/zeros break monotonicity, making HashMap necessary.
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry Run — Longest Subarray Sum K</h3>
          <p className="ds-p">
            Input: <code className="ds-code">nums = [10, 0, 0, 5, 2, 7]</code>, <code className="ds-code">k = 5</code>. Notice how skipping the overwrite of <code className="ds-code">10</code> at indices 1 and 2 preserves <code className="ds-code">10 → 0</code>, giving length <code className="ds-code">3 - 0 = 3</code> (<code className="ds-code">[0, 0, 5]</code>) instead of <code className="ds-code">3 - 2 = 1</code> (<code className="ds-code">[5]</code>).
          </p>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>i</th>
                <th>nums[i]</th>
                <th>sum (x)</th>
                <th>x − k</th>
                <th>x − k in Map?</th>
                <th>maxLen</th>
                <th>Map Action (First Occur)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["init", "—", "0", "—", "—", "0", "put(0 → -1)"],
                ["0", "10", "10", "5", "No", "0", "put(10 → 0)"],
                ["1", "0", "10", "5", "No", "0", "10 exists → skip!"],
                ["2", "0", "10", "5", "No", "0", "10 exists → skip!"],
                ["3", "5", "15", "10", "Yes (idx 0)", "max(0, 3 - 0) = 3", "put(15 → 3)"],
                ["4", "2", "17", "12", "No", "3", "put(17 → 4)"],
                ["5", "7", "24", "19", "No", "3", "put(24 → 5)"],
              ].map(([idx, val, s, rem, hit, ml, act]) => (
                <tr key={idx}>
                  <td><code className="ds-code">{idx}</code></td>
                  <td>{val}</td>
                  <td style={{ color: tokens.accent2, fontWeight: 600 }}>{s}</td>
                  <td>{rem}</td>
                  <td style={{ color: hit.startsWith("Yes") ? tokens.accent3 : tokens.muted }}>{hit}</td>
                  <td style={{ color: tokens.accent5, fontWeight: 700 }}>{ml}</td>
                  <td style={{ color: tokens.textSecondary, fontSize: 12 }}>{act}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="ds-h3">Java Implementation</h3>
          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="cm">// 1. Longest Subarray with Sum K (handles positives, zeros, negatives)</span>
<span class="kw">public int</span> <span class="fn">longestSubarraySumK</span>(<span class="kw">int</span>[] nums, <span class="kw">int</span> k) {
    <span class="type">HashMap</span>&lt;<span class="type">Integer</span>, <span class="type">Integer</span>&gt; map = <span class="kw">new</span> <span class="type">HashMap</span>&lt;&gt;();
    map.<span class="fn">put</span>(<span class="num">0</span>, -<span class="num">1</span>); <span class="cm">// handles subarrays starting at index 0</span>

    <span class="kw">int</span> sum = <span class="num">0</span>, maxLen = <span class="num">0</span>;
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; nums.length; i++) {
        sum += nums[i];
        <span class="kw">int</span> rem = sum - k;
        <span class="kw">if</span> (map.<span class="fn">containsKey</span>(rem)) {
            maxLen = <span class="type">Math</span>.<span class="fn">max</span>(maxLen, i - map.<span class="fn">get</span>(rem));
        }
        <span class="cm">// Store ONLY first occurrence so length (i - prevIdx) is maximized</span>
        <span class="kw">if</span> (!map.<span class="fn">containsKey</span>(sum)) {
            map.<span class="fn">put</span>(sum, i);
        }
    }
    <span class="kw">return</span> maxLen;
}

<span class="cm">// 2. Count Subarrays with Sum K (LC 560)</span>
<span class="kw">public int</span> <span class="fn">subarraySum</span>(<span class="kw">int</span>[] nums, <span class="kw">int</span> k) {
    <span class="type">HashMap</span>&lt;<span class="type">Integer</span>, <span class="type">Integer</span>&gt; freq = <span class="kw">new</span> <span class="type">HashMap</span>&lt;&gt;();
    freq.<span class="fn">put</span>(<span class="num">0</span>, <span class="num">1</span>); <span class="cm">// empty prefix has sum 0 once</span>

    <span class="kw">int</span> sum = <span class="num">0</span>, count = <span class="num">0</span>;
    <span class="kw">for</span> (<span class="kw">int</span> num : nums) {
        sum += num;
        count += freq.<span class="fn">getOrDefault</span>(sum - k, <span class="num">0</span>);
        freq.<span class="fn">put</span>(sum, freq.<span class="fn">getOrDefault</span>(sum, <span class="num">0</span>) + <span class="num">1</span>);
    }
    <span class="kw">return</span> count;
}`}} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time</th><th>Space</th><th>Notes</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Brute Force (Nested Loops)</td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Generates all subarrays</td>
              </tr>
              <tr>
                <td>Prefix Array + Linear Search</td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>Negatives prevent binary search</td>
              </tr>
              <tr>
                <td>Prefix Sum + HashMap / HashSet</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>O(1) avg lookup per element</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // =========================================================================
    // Q2: Longest Subarray with Sum Divisible by K
    // =========================================================================
    {
      id: "hq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Longest Subarray with Sum Divisible by K",
      navLabel: "Sum Divisible by K",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an integer array <code className="ds-code">nums</code> (may contain negative numbers) and a positive integer <code className="ds-code">k</code>, return the <strong className="ds-strong">length of the longest contiguous subarray</strong> whose sum is divisible by <code className="ds-code">k</code>.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Brute Force (<span className="tc tc-bad">O(n²)</span> time, <span className="tc tc-1">O(1)</span> space):</strong> Check every pair <code className="ds-code">(i, j)</code>, compute the subarray sum, and update <code className="ds-code">maxLen</code> whenever <code className="ds-code">sum % k == 0</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Optimal — Prefix Remainder + HashMap (<span className="tc tc-n">O(n)</span> time, <span className="tc tc-n">O(min(n, k))</span> space):</strong> Track <code className="ds-code">remainder = sum % k</code> (normalized to <code className="ds-code">[0, k-1]</code>) and store the <strong className="ds-strong">first index</strong> where each remainder appears.
              </div>
            </li>
          </ol>

          <h3 className="ds-h3">Core Intuition — Matching Remainders</h3>
          <p className="ds-p">
            Suppose the prefix sum up to index <code className="ds-code">j</code> is <code className="ds-code">z</code>, the prefix sum up to <code className="ds-code">i</code> is <code className="ds-code">x</code>, and the subarray <code className="ds-code">[j+1 ... i]</code> has sum <code className="ds-code">q</code>. Then <code className="ds-code">x = z + q</code>.
          </p>
          <p className="ds-p">
            If <code className="ds-code">q</code> is divisible by <code className="ds-code">k</code>, we can write <code className="ds-code">q = p × k</code>. Taking <code className="ds-code">% k</code> on both sides:
          </p>
          <div className="callout proof">
            <div className="callout-label">Modulo Congruence Proof</div>
            <code className="ds-code">x % k = (z + p × k) % k = z % k + 0 = z % k</code>
            <br />
            <strong className="ds-strong">Conclusion:</strong> A subarray <code className="ds-code">[j+1 ... i]</code> is divisible by <code className="ds-code">k</code> if and only if prefix <code className="ds-code">i</code> and prefix <code className="ds-code">j</code> have the <strong className="ds-strong">exact same remainder modulo k</strong>!
          </div>

          <h3 className="ds-h3">Negative Remainder Normalization — ((sum % k) + k) % k</h3>
          <p className="ds-p">
            In Java and C++, the <code className="ds-code">%</code> operator preserves the sign of the dividend (e.g., <code className="ds-code">-10 % 3 == -1</code>). Why is <code className="ds-code">-1</code> actually the same remainder as <code className="ds-code">+2</code> modulo <code className="ds-code">3</code>?
          </p>
          <p className="ds-p">
            Think of division in two ways: <code className="ds-code">29 = 13 × 2 + 3</code> (positive remainder <code className="ds-code">+3</code>) is identical to <code className="ds-code">29 = 13 × 3 - 10</code> (negative remainder <code className="ds-code">-10</code>). Adding the divisor <code className="ds-code">13</code> to <code className="ds-code">-10</code> gives <code className="ds-code">-10 + 13 = +3</code>!
          </p>
          <p className="ds-p">
            If one prefix has remainder <code className="ds-code">-1</code> and a later prefix has remainder <code className="ds-code">+2</code>, their difference is divisible by <code className="ds-code">3</code>, yet a raw <code className="ds-code">HashMap</code> wouldn&apos;t match <code className="ds-code">-1</code> with <code className="ds-code">2</code>. Normalizing via <code className="ds-code">((sum % k) + k) % k</code> (or <code className="ds-code">if (rem &lt; 0) rem += k</code>) maps every remainder cleanly into <code className="ds-code">[0, k - 1]</code>.
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 680 165" width="100%" style={{ maxWidth: 680, display: "block", margin: "0 auto" }}>
              {/* Left: Remainder Matching */}
              <rect x="20" y="18" width="380" height="128" rx="8" fill={tokens.surface2} stroke={tokens.border} />
              <text x="210" y="38" textAnchor="middle" fill={tokens.text} fontSize="12" fontWeight="700">Why Same Remainder ⇒ Divisible by k</text>

              <rect x="38" y="54" width="120" height="36" rx="5" fill="rgba(59,130,246,0.15)" stroke={tokens.accent2} />
              <text x="98" y="71" textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="600">Prefix z (idx 0)</text>
              <text x="98" y="84" textAnchor="middle" fill={tokens.accent2} fontSize="10">sum=2 → rem=2</text>

              <rect x="164" y="54" width="218" height="36" rx="5" fill="rgba(16,185,129,0.15)" stroke={tokens.accent3} />
              <text x="273" y="71" textAnchor="middle" fill={tokens.text} fontSize="11" fontWeight="600">Subarray [7, 6, 1, 4]</text>
              <text x="273" y="84" textAnchor="middle" fill={tokens.accent3} fontSize="10">sum=18 (6 × 3) → rem=0</text>

              <text x="210" y="114" textAnchor="middle" fill={tokens.textSecondary} fontSize="11">Total x = 2 + 18 = 20 → 20 % 3 = <tspan fill={tokens.accent2} fontWeight="700">2</tspan></text>
              <text x="210" y="132" textAnchor="middle" fill={tokens.accent5} fontSize="11" fontWeight="600">rem(20) == rem(2) ⇒ Len = 4 - 0 = 4</text>

              {/* Right: Negative Remainder Wrap */}
              <rect x="420" y="18" width="240" height="128" rx="8" fill={tokens.surface2} stroke={tokens.accent5} strokeOpacity="0.6" />
              <text x="540" y="38" textAnchor="middle" fill={tokens.accent5} fontSize="12" fontWeight="700">Negative Remainder Fix (k = 3)</text>

              <rect x="442" y="54" width="84" height="32" rx="5" fill="rgba(239,68,68,0.15)" stroke={tokens.danger} />
              <text x="484" y="74" textAnchor="middle" fill={tokens.danger} fontSize="12" fontWeight="700">-10 % 3 = -1</text>

              <text x="540" y="74" textAnchor="middle" fill={tokens.muted} fontSize="14">→</text>

              <rect x="554" y="54" width="88" height="32" rx="5" fill="rgba(16,185,129,0.15)" stroke={tokens.accent3} />
              <text x="598" y="74" textAnchor="middle" fill={tokens.accent3} fontSize="12" fontWeight="700">-1 + 3 = +2</text>

              <text x="540" y="112" textAnchor="middle" fill={tokens.textSecondary} fontSize="11">Always use:</text>
              <text x="540" y="130" textAnchor="middle" fill={tokens.accent} fontSize="11" fontWeight="700">((sum % k) + k) % k</text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li><strong className="ds-strong">Seed <code className="ds-code">map.put(0, -1)</code>:</strong> Handles subarrays starting at index <code className="ds-code">0</code> whose total sum has remainder <code className="ds-code">0</code>.</li>
              <li><strong className="ds-strong">Keep First Occurrence Only:</strong> Just like Q1, never overwrite an existing remainder in the map so <code className="ds-code">i - map.get(rem)</code> stays as large as possible.</li>
              <li><strong className="ds-strong">Count Variant (LC 974):</strong> To <em>count</em> subarrays divisible by <code className="ds-code">k</code>, use the exact same normalized remainder, but store frequencies in <code className="ds-code">int[k]</code> (seeded with <code className="ds-code">freq[0] = 1</code>) for <code className="ds-code">O(k)</code> space!</li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry Run</h3>
          <p className="ds-p">
            Input: <code className="ds-code">nums = [2, 7, 6, 1, 4, 5]</code>, <code className="ds-code">k = 3</code>.
          </p>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>i</th>
                <th>nums[i]</th>
                <th>sum</th>
                <th>rem</th>
                <th>rem in Map?</th>
                <th>maxLen</th>
                <th>Map Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["init", "—", "0", "0", "—", "0", "put(0 → -1)"],
                ["0", "2", "2", "2", "No", "0", "put(2 → 0)"],
                ["1", "7", "9", "0", "Yes (idx -1)", "max(0, 1 - (-1)) = 2", "0 exists → skip"],
                ["2", "6", "15", "0", "Yes (idx -1)", "max(2, 2 - (-1)) = 3", "0 exists → skip"],
                ["3", "1", "16", "1", "No", "3", "put(1 → 3)"],
                ["4", "4", "20", "2", "Yes (idx 0)", "max(3, 4 - 0) = 4", "2 exists → skip"],
                ["5", "5", "25", "1", "Yes (idx 3)", "max(4, 5 - 3) = 4", "1 exists → skip"],
              ].map(([idx, val, s, rem, hit, ml, act]) => (
                <tr key={idx}>
                  <td><code className="ds-code">{idx}</code></td>
                  <td>{val}</td>
                  <td>{s}</td>
                  <td style={{ color: tokens.accent2, fontWeight: 600 }}>{rem}</td>
                  <td style={{ color: hit.startsWith("Yes") ? tokens.accent3 : tokens.muted }}>{hit}</td>
                  <td style={{ color: tokens.accent5, fontWeight: 700 }}>{ml}</td>
                  <td style={{ color: tokens.textSecondary, fontSize: 12 }}>{act}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="ds-h3">Java Implementation</h3>
          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">public int</span> <span class="fn">longSubarrWthSumDivByK</span>(<span class="kw">int</span>[] nums, <span class="kw">int</span> k) {
    <span class="type">HashMap</span>&lt;<span class="type">Integer</span>, <span class="type">Integer</span>&gt; remMap = <span class="kw">new</span> <span class="type">HashMap</span>&lt;&gt;();
    remMap.<span class="fn">put</span>(<span class="num">0</span>, -<span class="num">1</span>); <span class="cm">// subarray starting at index 0</span>

    <span class="kw">long</span> sum = <span class="num">0</span>;
    <span class="kw">int</span> maxLen = <span class="num">0</span>;

    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; nums.length; i++) {
        sum += nums[i];
        <span class="cm">// Normalize negative remainders into [0, k - 1]</span>
        <span class="kw">int</span> rem = (<span class="kw">int</span>) (((sum % k) + k) % k);

        <span class="kw">if</span> (remMap.<span class="fn">containsKey</span>(rem)) {
            maxLen = <span class="type">Math</span>.<span class="fn">max</span>(maxLen, i - remMap.<span class="fn">get</span>(rem));
        } <span class="kw">else</span> {
            remMap.<span class="fn">put</span>(rem, i); <span class="cm">// keep first occurrence only</span>
        }
    }
    <span class="kw">return</span> maxLen;
}`}} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time</th><th>Space</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Brute Force (All Subarrays)</td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Prefix Remainder + HashMap</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-n">O(min(n, k))</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // =========================================================================
    // Q3: Longest Consecutive Sequence (LC 128)
    // =========================================================================
    {
      id: "hq3",
      labelText: "Question 03",
      labelColor: tokens.accent5,
      title: "Longest Consecutive Sequence (LC 128)",
      navLabel: "Consecutive Sequence",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an unsorted integer array <code className="ds-code">nums</code>, return the length of the <strong className="ds-strong">longest consecutive elements sequence</strong> (values increasing by 1, regardless of their positions in <code className="ds-code">nums</code>). Your algorithm must run in <strong className="ds-strong">O(n)</strong> time.
          </div>

          <h3 className="ds-h3">Brute Force → Sorting → Optimal</h3>
          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Brute Force (<span className="tc tc-bad">O(n²)</span> time, <span className="tc tc-1">O(1)</span> space):</strong> For each element <code className="ds-code">num</code>, linearly scan the array for <code className="ds-code">num + 1</code>, <code className="ds-code">num + 2</code>, etc., tracking the longest streak.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Sorting (<span className="tc tc-nlogn">O(n log n)</span> time, <span className="tc tc-1">O(1)</span> aux):</strong> Sort <code className="ds-code">nums</code>, skip duplicates (<code className="ds-code">nums[i] == nums[i - 1]</code>), increment <code className="ds-code">len</code> if <code className="ds-code">nums[i] == nums[i - 1] + 1</code>, else reset <code className="ds-code">len = 1</code>. Clean, but violates the <code className="ds-code">O(n)</code> constraint.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Optimal — HashSet + Start-of-Sequence Trick (<span className="tc tc-n">O(n)</span> time, <span className="tc tc-n">O(n)</span> space):</strong> Insert all numbers into a <code className="ds-code">HashSet</code>, then <strong className="ds-strong">only start counting</strong> from <code className="ds-code">num</code> if <code className="ds-code">num - 1</code> is <em>not</em> in the set.
              </div>
            </li>
          </ol>

          <h3 className="ds-h3">Core Intuition — Why !set.contains(num − 1) Makes It O(n)</h3>
          <p className="ds-p">
            Suppose the array contains <code className="ds-code">[1, 2, 3, 4]</code>. If we blindly count upward from every number, we walk <code className="ds-code">1→2→3→4</code>, then <code className="ds-code">2→3→4</code>, then <code className="ds-code">3→4</code>, wasting <code className="ds-code">O(n²)</code> work.
          </p>
          <p className="ds-p">
            Instead, ask: <strong className="ds-strong">&ldquo;Is <code className="ds-code">num</code> the very start of a sequence?&rdquo;</strong>
            If <code className="ds-code">num - 1</code> exists in the <code className="ds-code">HashSet</code>, then <code className="ds-code">num</code> is in the middle or end of a sequence that starts earlier—so we <strong className="ds-strong">skip it</strong>! We only run the <code className="ds-code">while</code> loop from true sequence heads where <code className="ds-code">!set.contains(num - 1)</code>.
          </p>

          <div className="callout proof">
            <div className="callout-label">Why the Nested Loop Is Still O(n), Not O(n²)</div>
            Every element in the <code className="ds-code">HashSet</code> belongs to exactly one consecutive chain, and only that chain&apos;s head triggers the <code className="ds-code">while</code> loop. Therefore, each element is visited by the inner <code className="ds-code">while</code> loop <strong className="ds-strong">at most once</strong>! Total <code className="ds-code">contains</code> checks across the entire run are at most <code className="ds-code">2n</code> → strictly <strong className="ds-strong">O(n)</strong>.
          </div>

          <div className="diagram-wrap">
            <svg viewBox="0 0 680 170" width="100%" style={{ maxWidth: 680, display: "block", margin: "0 auto" }}>
              <text x="340" y="20" textAnchor="middle" fill={tokens.textSecondary} fontSize="12" fontWeight="600">
                HashSet = &#123; 1, 2, 3, 4, 100, 200 &#125; — Only expand from Sequence Heads
              </text>

              {/* Sequence 1..4 */}
              <rect x="30" y="38" width="420" height="62" rx="8" fill={tokens.surface2} stroke={tokens.border} />
              {[
                { x: 50, val: "1", head: true },
                { x: 150, val: "2", head: false },
                { x: 250, val: "3", head: false },
                { x: 350, val: "4", head: false },
              ].map((n) => (
                <g key={n.val}>
                  <rect
                    x={n.x}
                    y="48"
                    width="74"
                    height="36"
                    rx="6"
                    fill={n.head ? "rgba(16,185,129,0.16)" : "rgba(113,113,122,0.12)"}
                    stroke={n.head ? tokens.accent3 : tokens.muted}
                    strokeWidth={n.head ? "2" : "1"}
                  />
                  <text x={n.x + 37} y="65" textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="700">
                    {n.val}
                  </text>
                  <text x={n.x + 37} y="79" textAnchor="middle" fill={n.head ? tokens.accent3 : tokens.muted} fontSize="10">
                    {n.head ? "0 ∉ Set ✓" : `${Number(n.val) - 1} ∈ Set ✗`}
                  </text>
                </g>
              ))}
              <text x="137" y="70" fill={tokens.accent3} fontSize="14" fontWeight="700">→</text>
              <text x="237" y="70" fill={tokens.accent3} fontSize="14" fontWeight="700">→</text>
              <text x="337" y="70" fill={tokens.accent3} fontSize="14" fontWeight="700">→</text>

              {/* Isolated 100 and 200 */}
              <rect x="470" y="38" width="180" height="62" rx="8" fill={tokens.surface2} stroke={tokens.border} />
              <rect x="486" y="48" width="66" height="36" rx="6" fill="rgba(16,185,129,0.16)" stroke={tokens.accent3} strokeWidth="2" />
              <text x="519" y="65" textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="700">100</text>
              <text x="519" y="79" textAnchor="middle" fill={tokens.accent3} fontSize="10">99 ∉ Set ✓</text>

              <rect x="568" y="48" width="66" height="36" rx="6" fill="rgba(16,185,129,0.16)" stroke={tokens.accent3} strokeWidth="2" />
              <text x="601" y="65" textAnchor="middle" fill={tokens.text} fontSize="13" fontWeight="700">200</text>
              <text x="601" y="79" textAnchor="middle" fill={tokens.accent3} fontSize="10">199 ∉ Set ✓</text>

              {/* Footer summary */}
              <rect x="90" y="116" width="500" height="36" rx="6" fill="rgba(244,63,94,0.1)" stroke={tokens.accent5} strokeOpacity="0.6" />
              <text x="340" y="138" textAnchor="middle" fill={tokens.text} fontSize="12">
                Heads expand: <tspan fill={tokens.accent3} fontWeight="700">1</tspan> (len=4), <tspan fill={tokens.accent3} fontWeight="700">100</tspan> (len=1), <tspan fill={tokens.accent3} fontWeight="700">200</tspan> (len=1) → <tspan fill={tokens.accent5} fontWeight="700">maxLen = 4</tspan>
              </text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Iterate over <code className="ds-code">set</code>, NOT <code className="ds-code">nums</code>!</strong> If <code className="ds-code">nums</code> has many duplicates of a sequence head (e.g., <code className="ds-code">[1, 1, 1, ..., 2, 3, 4]</code>), looping over <code className="ds-code">nums</code> re-runs the <code className="ds-code">while</code> loop for every duplicate <code className="ds-code">1</code>, degrading to <code className="ds-code">O(n²)</code>! Iterating over <code className="ds-code">set</code> deduplicates automatically.
              </li>
              <li>
                <strong className="ds-strong">Empty Array Edge Case:</strong> If <code className="ds-code">nums.length == 0</code>, return <code className="ds-code">0</code> immediately.
              </li>
              <li>
                <strong className="ds-strong">Sequence vs Subarray:</strong> Q1 &amp; Q2 ask for <em>contiguous subarrays</em> (order matters → Prefix Sum + HashMap). LC 128 asks for <em>consecutive values</em> (order doesn&apos;t matter → HashSet).
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Dry Run</h3>
          <p className="ds-p">
            Input: <code className="ds-code">nums = [100, 4, 200, 1, 3, 2]</code> → <code className="ds-code">set = &#123;1, 2, 3, 4, 100, 200&#125;</code>.
          </p>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>num in set</th>
                <th>num − 1 in set?</th>
                <th>Action</th>
                <th>Streak</th>
                <th>maxLen</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["1", "No (0 ∉ set)", "Head! Walk 2 → 3 → 4", "4", "4"],
                ["2", "Yes (1 ∈ set)", "Skip (not a head)", "—", "4"],
                ["3", "Yes (2 ∈ set)", "Skip (not a head)", "—", "4"],
                ["4", "Yes (3 ∈ set)", "Skip (not a head)", "—", "4"],
                ["100", "No (99 ∉ set)", "Head! 101 ∉ set", "1", "4"],
                ["200", "No (199 ∉ set)", "Head! 201 ∉ set", "1", "4"],
              ].map(([n, prev, act, len, ml]) => (
                <tr key={n}>
                  <td><code className="ds-code">{n}</code></td>
                  <td style={{ color: prev.startsWith("No") ? tokens.accent3 : tokens.muted }}>{prev}</td>
                  <td style={{ color: tokens.textSecondary, fontSize: 12 }}>{act}</td>
                  <td>{len}</td>
                  <td style={{ color: tokens.accent5, fontWeight: 700 }}>{ml}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="ds-h3">Java Implementation</h3>
          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">public int</span> <span class="fn">longestConsecutive</span>(<span class="kw">int</span>[] nums) {
    <span class="kw">if</span> (nums.length == <span class="num">0</span>) <span class="kw">return</span> <span class="num">0</span>;

    <span class="type">HashSet</span>&lt;<span class="type">Integer</span>&gt; set = <span class="kw">new</span> <span class="type">HashSet</span>&lt;&gt;();
    <span class="kw">for</span> (<span class="kw">int</span> num : nums) {
        set.<span class="fn">add</span>(num);
    }

    <span class="kw">int</span> maxLen = <span class="num">0</span>;
    <span class="kw">for</span> (<span class="kw">int</span> num : set) { <span class="cm">// iterate set to avoid duplicate work</span>
        <span class="kw">if</span> (!set.<span class="fn">contains</span>(num - <span class="num">1</span>)) { <span class="cm">// true start of sequence</span>
            <span class="kw">int</span> curr = num;
            <span class="kw">int</span> len = <span class="num">1</span>;
            <span class="kw">while</span> (set.<span class="fn">contains</span>(curr + <span class="num">1</span>)) {
                curr++;
                len++;
            }
            maxLen = <span class="type">Math</span>.<span class="fn">max</span>(maxLen, len);
        }
    }
    <span class="kw">return</span> maxLen;
}`}} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time</th><th>Space</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Brute Force (Linear Scan)</td>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Sorting + Single Pass</td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>HashSet + Sequence Head Check</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
