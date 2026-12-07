import React from "react";
import { tokens } from "../../../../tokens";

export const arraysTab = {
  id: "arrays",
  label: "Core Array Patterns",
  colorVar: tokens.accent,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "arr-kadane",
      labelText: "Section 01",
      labelColor: tokens.accent,
      title: "Kadane's Algorithm: Maximum Subarray Sum (LC 53)",
      navLabel: "Kadane's Algorithm",
      render: () => (
        <>
          <p className="ds-p">
            Given an integer array <code className="ds-code">nums</code> (which
            may contain negative numbers), find the contiguous{" "}
            <strong className="ds-strong">subarray</strong> (containing at least
            one number) with the largest sum. A brute-force approach checks all{" "}
            <code className="ds-code">O(n²)</code> subarrays;{" "}
            <strong className="ds-strong">Kadane's Algorithm</strong> solves it
            in a single <code className="ds-code">O(n)</code> pass with{" "}
            <code className="ds-code">O(1)</code> space.
          </p>

          <div className="callout info">
            <div className="callout-label">Core Intuition — Carry Forward or Start Fresh?</div>
            Walk through the array left-to-right maintaining a{" "}
            <strong className="ds-strong">running sum</strong>{" "}
            <code className="ds-code">currSum</code>. At every element{" "}
            <code className="ds-code">nums[i]</code>, ask one simple question:
            <br />
            <em>
              &ldquo;Does the prefix before me help, or is it dead weight?&rdquo;
            </em>
            <br />
            If <code className="ds-code">currSum</code> has become{" "}
            <strong className="ds-strong">negative</strong>, carrying it into{" "}
            <code className="ds-code">nums[i]</code> will only drag{" "}
            <code className="ds-code">nums[i]</code> down! So you{" "}
            <strong className="ds-strong">drop the negative prefix</strong> (reset{" "}
            <code className="ds-code">currSum = 0</code>) and start a fresh
            subarray at the next element.
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge Case — All-Negative Arrays (e.g. [-5, -2, -8])</div>
            A classic beginner bug is resetting{" "}
            <code className="ds-code">currSum = 0</code>{" "}
            <strong className="ds-strong">before</strong> updating{" "}
            <code className="ds-code">maxSum</code>, or initializing{" "}
            <code className="ds-code">maxSum = 0</code>. For{" "}
            <code className="ds-code">[-5, -2, -8]</code>, that would falsely
            return <code className="ds-code">0</code> (an empty subarray, which
            is invalid!).
            <br />
            <strong className="ds-strong">Fix:</strong> Initialize{" "}
            <code className="ds-code">maxSum = Integer.MIN_VALUE</code> (or{" "}
            <code className="ds-code">nums[0]</code>), add{" "}
            <code className="ds-code">nums[i]</code> to{" "}
            <code className="ds-code">currSum</code>,{" "}
            <strong className="ds-strong">update maxSum first</strong>, and only{" "}
            <em>then</em> reset <code className="ds-code">if (currSum &lt; 0) currSum = 0;</code>.
          </div>

          <h3 className="ds-h3">
            Dry Run: <code className="ds-code">[-2, 1, -3, 4, -1, 2, 1, -5, 4]</code>
          </h3>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>i</th>
                <th>nums[i]</th>
                <th>currSum += nums[i]</th>
                <th>maxSum</th>
                <th>currSum &lt; 0? (Reset)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0</td>
                <td>-2</td>
                <td>-2</td>
                <td><span className="tc tc-1">-2</span></td>
                <td>Yes → <code className="ds-code">0</code></td>
              </tr>
              <tr>
                <td>1</td>
                <td>1</td>
                <td>1</td>
                <td><span className="tc tc-1">1</span></td>
                <td>No</td>
              </tr>
              <tr>
                <td>2</td>
                <td>-3</td>
                <td>-2</td>
                <td>1</td>
                <td>Yes → <code className="ds-code">0</code></td>
              </tr>
              <tr>
                <td>3</td>
                <td>4</td>
                <td>4</td>
                <td><span className="tc tc-1">4</span></td>
                <td>No</td>
              </tr>
              <tr>
                <td>4</td>
                <td>-1</td>
                <td>3</td>
                <td>4</td>
                <td>No</td>
              </tr>
              <tr>
                <td>5</td>
                <td>2</td>
                <td>5</td>
                <td><span className="tc tc-1">5</span></td>
                <td>No</td>
              </tr>
              <tr>
                <td>6</td>
                <td>1</td>
                <td>6</td>
                <td><span className="tc tc-n">6</span></td>
                <td>No (Subarray <code className="ds-code">[4,-1,2,1]</code>)</td>
              </tr>
              <tr>
                <td>7</td>
                <td>-5</td>
                <td>1</td>
                <td>6</td>
                <td>No</td>
              </tr>
              <tr>
                <td>8</td>
                <td>4</td>
                <td>5</td>
                <td>6</td>
                <td>No</td>
              </tr>
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">Interview Tip — Follow-Up: Print the Actual Subarray</div>
            Whenever <code className="ds-code">currSum == 0</code> before adding{" "}
            <code className="ds-code">nums[i]</code>, record{" "}
            <code className="ds-code">start = i</code>. Whenever{" "}
            <code className="ds-code">currSum &gt; maxSum</code>, update{" "}
            <code className="ds-code">ansStart = start</code> and{" "}
            <code className="ds-code">ansEnd = i</code>. At the end,{" "}
            <code className="ds-code">[ansStart .. ansEnd]</code> is the exact
            maximum subarray!
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">int</span> <span className="fn">maxSubArray</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> currSum = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">int</span> maxSum = <span className="type">Integer</span>.MIN_VALUE;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> x : nums) {"{\n"}
              {"    "}currSum += x;{"\n"}
              {"    "}<span className="kw">if</span> (currSum &gt; maxSum) maxSum = currSum;{"\n"}
              {"    "}<span className="kw">if</span> (currSum &lt; <span className="num">0</span>) currSum = <span className="num">0</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> maxSum;{"\n"}
              {"}"}
            </code>
          </pre>

          <p className="ds-p">
            <strong className="ds-strong">Complexity:</strong>{" "}
            <span className="tc tc-n">O(n)</span> time,{" "}
            <span className="tc tc-1">O(1)</span> auxiliary space.
          </p>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "arr-dnf",
      labelText: "Section 02",
      labelColor: tokens.accent2,
      title: "Dutch National Flag: Sort 0s, 1s, and 2s (LC 75)",
      navLabel: "Dutch National Flag",
      render: () => (
        <>
          <p className="ds-p">
            Given an array containing only <code className="ds-code">0</code>,{" "}
            <code className="ds-code">1</code>, and{" "}
            <code className="ds-code">2</code>, sort it{" "}
            <strong className="ds-strong">in-place</strong> in a{" "}
            <strong className="ds-strong">single pass</strong> without using{" "}
            <code className="ds-code">Arrays.sort()</code> or counting passes.
            Edsger Dijkstra's <strong className="ds-strong">Dutch National Flag</strong>{" "}
            algorithm partitions the array into four zones using three pointers:{" "}
            <code className="ds-code">low</code>,{" "}
            <code className="ds-code">mid</code>, and{" "}
            <code className="ds-code">high</code>.
          </p>

          <div className="callout info">
            <div className="callout-label">Core Intuition — The 4-Zone Invariant</div>
            Think of <code className="ds-code">mid</code> as the{" "}
            <strong className="ds-strong">scanner</strong> moving through the
            unknown middle region <code className="ds-code">[mid .. high]</code>:
            <ul className="ds-ul" style={{ marginTop: "6px", marginBottom: 0 }}>
              <li><code className="ds-code">[0 .. low - 1]</code> → strictly <strong className="ds-strong">0s</strong> (sorted)</li>
              <li><code className="ds-code">[low .. mid - 1]</code> → strictly <strong className="ds-strong">1s</strong> (sorted)</li>
              <li><code className="ds-code">[mid .. high]</code> → <strong className="ds-strong">Unsorted / Unknown</strong> (shrinking every step!)</li>
              <li><code className="ds-code">[high + 1 .. n - 1]</code> → strictly <strong className="ds-strong">2s</strong> (sorted)</li>
            </ul>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 140">
              {/* Zones */}
              <rect x="20" y="45" width="110" height="40" rx="4" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="75" y="70" textAnchor="middle" fill={tokens.accent3} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">0  0  0</text>
              <text x="75" y="102" textAnchor="middle" fill={tokens.muted} fontSize="10" fontFamily="JetBrains Mono">[0 .. low-1]</text>

              <rect x="134" y="45" width="120" height="40" rx="4" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.5" />
              <text x="194" y="70" textAnchor="middle" fill={tokens.accent2} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">1  1  1</text>
              <text x="194" y="102" textAnchor="middle" fill={tokens.muted} fontSize="10" fontFamily="JetBrains Mono">[low .. mid-1]</text>

              <rect x="258" y="45" width="150" height="40" rx="4" fill="#272018" stroke={tokens.accent} strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="333" y="70" textAnchor="middle" fill={tokens.accent} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">?  ?  ?  ?</text>
              <text x="333" y="102" textAnchor="middle" fill={tokens.accent} fontSize="10" fontFamily="JetBrains Mono">[mid .. high] (unsorted)</text>

              <rect x="412" y="45" width="128" height="40" rx="4" fill="#1a1f2e" stroke={tokens.accent5} strokeWidth="1.5" />
              <text x="476" y="70" textAnchor="middle" fill={tokens.accent5} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">2  2  2</text>
              <text x="476" y="102" textAnchor="middle" fill={tokens.muted} fontSize="10" fontFamily="JetBrains Mono">[high+1 .. n-1]</text>

              {/* Pointers */}
              <text x="134" y="22" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">low</text>
              <line x1="134" y1="26" x2="134" y2="42" stroke={tokens.accent3} strokeWidth="1.5" />

              <text x="258" y="22" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">mid</text>
              <line x1="258" y1="26" x2="258" y2="42" stroke={tokens.accent} strokeWidth="1.5" />

              <text x="404" y="22" textAnchor="middle" fill={tokens.accent5} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">high</text>
              <line x1="404" y1="26" x2="404" y2="42" stroke={tokens.accent5} strokeWidth="1.5" />

              <text x="280" y="128" textAnchor="middle" fill={tokens.textSecondary} fontSize="11" fontFamily="JetBrains Mono">
                Stop when mid &gt; high (unsorted region becomes empty)
              </text>
            </svg>
          </div>

          <div className="callout warn">
            <div className="callout-label">Interview Tip — Why NOT Increment mid When Swapping with high?</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                When <code className="ds-code">nums[mid] == 0</code>: swap{" "}
                <code className="ds-code">(low, mid)</code> and do{" "}
                <strong className="ds-strong">both</strong>{" "}
                <code className="ds-code">low++</code> and{" "}
                <code className="ds-code">mid++</code>. Why? Because{" "}
                <code className="ds-code">nums[low]</code> is guaranteed to be{" "}
                <code className="ds-code">1</code> (or <code className="ds-code">low == mid</code>),
                so we have already inspected it!
              </li>
              <li>
                When <code className="ds-code">nums[mid] == 2</code>: swap{" "}
                <code className="ds-code">(mid, high)</code> and do{" "}
                <code className="ds-code">high--</code>{" "}
                <strong className="ds-strong">only</strong> (do NOT increment{" "}
                <code className="ds-code">mid</code>!). The value that just came
                from <code className="ds-code">high</code> was in the unknown zone —
                it could be <code className="ds-code">0</code>,{" "}
                <code className="ds-code">1</code>, or{" "}
                <code className="ds-code">2</code>, so <code className="ds-code">mid</code>{" "}
                must inspect it next!
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">
            Dry Run: <code className="ds-code">[2, 0, 2, 1, 1, 0]</code>
          </h3>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>Array State</th>
                <th>low</th>
                <th>mid</th>
                <th>high</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0</td>
                <td><code className="ds-code">[2, 0, 2, 1, 1, 0]</code></td>
                <td>0</td>
                <td>0</td>
                <td>5</td>
                <td><code className="ds-code">nums[0]==2</code> → swap(0, 5), high--</td>
              </tr>
              <tr>
                <td>1</td>
                <td><code className="ds-code">[0, 0, 2, 1, 1, 2]</code></td>
                <td>0</td>
                <td>0</td>
                <td>4</td>
                <td><code className="ds-code">nums[0]==0</code> → swap(0, 0), low++, mid++</td>
              </tr>
              <tr>
                <td>2</td>
                <td><code className="ds-code">[0, 0, 2, 1, 1, 2]</code></td>
                <td>1</td>
                <td>1</td>
                <td>4</td>
                <td><code className="ds-code">nums[1]==0</code> → swap(1, 1), low++, mid++</td>
              </tr>
              <tr>
                <td>3</td>
                <td><code className="ds-code">[0, 0, 2, 1, 1, 2]</code></td>
                <td>2</td>
                <td>2</td>
                <td>4</td>
                <td><code className="ds-code">nums[2]==2</code> → swap(2, 4), high--</td>
              </tr>
              <tr>
                <td>4</td>
                <td><code className="ds-code">[0, 0, 1, 1, 2, 2]</code></td>
                <td>2</td>
                <td>2</td>
                <td>3</td>
                <td><code className="ds-code">nums[2]==1</code> → mid++</td>
              </tr>
              <tr>
                <td>5</td>
                <td><code className="ds-code">[0, 0, 1, 1, 2, 2]</code></td>
                <td>2</td>
                <td>3</td>
                <td>3</td>
                <td><code className="ds-code">nums[3]==1</code> → mid++ (now <code className="ds-code">mid &gt; high</code>, Done!)</td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="kw">void</span> <span className="fn">sortColors</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> low = <span className="num">0</span>, mid = <span className="num">0</span>, high = nums.length - <span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">while</span> (mid &lt;= high) {"{\n"}
              {"    "}<span className="kw">if</span> (nums[mid] == <span className="num">0</span>) {"{\n"}
              {"      "}<span className="fn">swap</span>(nums, low++, mid++);{"\n"}
              {"    "}<span className="kw">{"}"} else if</span> (nums[mid] == <span className="num">1</span>) {"{\n"}
              {"      "}mid++;{"\n"}
              {"    "}<span className="kw">{"}"} else</span> {"{\n"}
              {"      "}<span className="fn">swap</span>(nums, mid, high--);{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>

          <p className="ds-p">
            <strong className="ds-strong">Complexity:</strong>{" "}
            <span className="tc tc-n">O(n)</span> single-pass time (each element
            is visited at most once by <code className="ds-code">mid</code> or{" "}
            <code className="ds-code">high</code>),{" "}
            <span className="tc tc-1">O(1)</span> space.
          </p>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "arr-moore",
      labelText: "Section 03",
      labelColor: tokens.accent3,
      title: "Boyer-Moore Voting: Majority Element (LC 169 & LC 229)",
      navLabel: "Moore's Voting",
      render: () => (
        <>
          <p className="ds-p">
            Find the <strong className="ds-strong">majority element</strong> — an
            element appearing strictly more than <code className="ds-code">⌊n / 2⌋</code>{" "}
            times. While a HashMap takes <code className="ds-code">O(n)</code>{" "}
            space and sorting takes <code className="ds-code">O(n log n)</code>{" "}
            time, <strong className="ds-strong">Boyer-Moore Voting</strong>{" "}
            finds it in <code className="ds-code">O(n)</code> time and{" "}
            <code className="ds-code">O(1)</code> space.
          </p>

          <div className="callout info">
            <div className="callout-label">Core Intuition — Pairwise Cancellation</div>
            Imagine every element is a soldier from a different clan. Whenever two
            soldiers from <strong className="ds-strong">different clans</strong>{" "}
            meet, they cancel each other out (both leave the battlefield).
            <br />
            Because the true majority element has{" "}
            <strong className="ds-strong">more than half</strong> of all soldiers
            (<code className="ds-code">&gt; n / 2</code>), even if every single
            non-majority soldier pairs up against a majority soldier, at least{" "}
            <strong className="ds-strong">one majority soldier</strong> is
            guaranteed to remain standing at the end!
          </div>

          <h3 className="ds-h3">
            Dry Run: <code className="ds-code">[2, 2, 1, 1, 1, 2, 2]</code> (n = 7, need &gt; 3)
          </h3>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>x</th>
                <th>count == 0?</th>
                <th>candidate</th>
                <th>count</th>
                <th>Intuition</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2</td>
                <td>Yes → pick 2</td>
                <td>2</td>
                <td>1</td>
                <td>New king takes the hill</td>
              </tr>
              <tr>
                <td>2</td>
                <td>No (x == cand)</td>
                <td>2</td>
                <td>2</td>
                <td>Reinforcement (+1)</td>
              </tr>
              <tr>
                <td>1</td>
                <td>No (x != cand)</td>
                <td>2</td>
                <td>1</td>
                <td>1 cancels one 2 (-1)</td>
              </tr>
              <tr>
                <td>1</td>
                <td>No (x != cand)</td>
                <td>2</td>
                <td>0</td>
                <td>1 cancels last 2 (count = 0)</td>
              </tr>
              <tr>
                <td>1</td>
                <td>Yes → pick 1</td>
                <td>1</td>
                <td>1</td>
                <td>1 takes the empty hill</td>
              </tr>
              <tr>
                <td>2</td>
                <td>No (x != cand)</td>
                <td>1</td>
                <td>0</td>
                <td>2 cancels 1 (count = 0)</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Yes → pick 2</td>
                <td><span className="tc tc-n">2</span></td>
                <td>1</td>
                <td>2 survives as final candidate!</td>
              </tr>
            </tbody>
          </table>

          <div className="callout warn">
            <div className="callout-label">Critical Rule — The Verification Pass</div>
            If the problem <strong className="ds-strong">does NOT guarantee</strong>{" "}
            that a majority element exists (e.g. <code className="ds-code">[1, 2, 3]</code>),
            Boyer-Moore will still return a leftover candidate (<code className="ds-code">3</code>)!
            <br />
            Always run a second <code className="ds-code">O(n)</code> pass to
            count <code className="ds-code">candidate</code>'s actual frequency
            and verify <code className="ds-code">freq &gt; n / 2</code> before
            returning it. (On LC 169, existence is guaranteed, so the 2nd pass
            is optional; in interviews, always mention it!)
          </div>

          <div className="trick-box">
            <div className="trick-title">Pro Tip — Extending to Majority Element II (&gt; n / 3, LC 229)</div>
            At most <strong className="ds-strong">2 elements</strong> can appear
            more than <code className="ds-code">⌊n / 3⌋</code> times (since{" "}
            <code className="ds-code">3 × (n/3 + 1) &gt; n</code>). Maintain{" "}
            <code className="ds-code">cand1, cand2</code> and{" "}
            <code className="ds-code">cnt1, cnt2</code>:
            <ul className="ds-ul" style={{ marginTop: "6px", marginBottom: 0 }}>
              <li>Check <code className="ds-code">x == cand1</code> and <code className="ds-code">x == cand2</code> <strong className="ds-strong">before</strong> checking <code className="ds-code">cnt1 == 0</code> / <code className="ds-code">cnt2 == 0</code> (prevents assigning the same number to both candidates!).</li>
              <li>If <code className="ds-code">x</code> matches neither, decrement <strong className="ds-strong">both</strong> <code className="ds-code">cnt1--</code> and <code className="ds-code">cnt2--</code> (3-way cancellation).</li>
              <li>A <strong className="ds-strong">verification pass is mandatory</strong> for LC 229 since 0, 1, or 2 elements may qualify.</li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">int</span> <span className="fn">majorityElement</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> cand = <span className="num">0</span>, count = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> x : nums) {"{\n"}
              {"    "}<span className="kw">if</span> (count == <span className="num">0</span>) cand = x;{"\n"}
              {"    "}count += (x == cand) ? <span className="num">1</span> : -<span className="num">1</span>;{"\n"}
              {"  }\n"}
              {"  "}<span className="cmt">// Verification pass (mandatory if majority is not guaranteed)</span>{"\n"}
              {"  "}<span className="kw">int</span> freq = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> x : nums) <span className="kw">if</span> (x == cand) freq++;{"\n"}
              {"  "}<span className="kw">return</span> freq &gt; nums.length / <span className="num">2</span> ? cand : -<span className="num">1</span>;{"\n"}
              {"}"}
            </code>
          </pre>

          <p className="ds-p">
            <strong className="ds-strong">Complexity:</strong>{" "}
            <span className="tc tc-n">O(n)</span> time,{" "}
            <span className="tc tc-1">O(1)</span> space.
          </p>
        </>
      ),
    },
  ],
};
