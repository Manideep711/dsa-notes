import React from "react";
import { tokens } from "../../../../tokens";

export const sortingLinearTab = {
  id: "sortingLinear",
  label: "Counting, Radix & Cyclic Sort",
  colorVar: tokens.accent3,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "non-comparison",
      labelText: "Section 01",
      labelColor: tokens.accent4,
      title: "Non-Comparison Sorts: Counting Sort & Radix Sort",
      navLabel: "Counting & Radix Sort",
      render: () => (
        <>
          <p className="ds-p">
            Any sorting algorithm that only compares pairs of elements (
            <code className="ds-code">a &lt; b</code>) is mathematically
            bounded by <code className="ds-code">Ω(n log n)</code>. Why? A
            binary decision tree must have at least{" "}
            <code className="ds-code">n!</code> leaves (one per permutation), so
            its height is at least{" "}
            <code className="ds-code">log₂(n!) ≈ n log₂ n</code>.
          </p>

          <div className="callout info">
            <div className="callout-label">
              Core Intuition — How Do We Break the O(n log n) Barrier?
            </div>
            Stop comparing elements against each other! Instead, use the{" "}
            <strong className="ds-strong">actual numeric value</strong> (or
            digits) of each element directly as an{" "}
            <strong className="ds-strong">array index</strong> into buckets.
            This trades comparison work for{" "}
            <strong className="ds-strong">range-dependent memory</strong>.
          </div>

          <h3 className="ds-h3">1. Counting Sort — O(n + k)</h3>
          <p className="ds-p">
            When all integers lie in a small known range{" "}
            <code className="ds-code">[0..k]</code> (e.g. exam scores{" "}
            <code className="ds-code">0..100</code>), count how many times each
            value appears, convert counts to{" "}
            <strong className="ds-strong">prefix sums</strong> (so{" "}
            <code className="ds-code">count[v]</code> tells you the exact ending
            position of <code className="ds-code">v</code>), and place elements
            into the output array <strong className="ds-strong">from right to left</strong>{" "}
            to preserve <strong className="ds-strong">stability</strong>.
          </p>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Stable Counting Sort for values in [0..maxVal]</span>{"\n"}
              <span className="kw">static int</span>[] <span className="fn">countingSort</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> maxVal) {"{\n"}
              {"  "}<span className="kw">int</span> n = arr.length;{"\n"}
              {"  "}<span className="kw">int</span>[] count = <span className="kw">new int</span>[maxVal + <span className="num">1</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> x : arr) count[x]++;{"\n\n"}
              {"  "}<span className="cm">// Prefix sum: count[v] = last 1-based position of v</span>{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> v = <span className="num">1</span>; v &lt;= maxVal; v++) count[v] += count[v - <span className="num">1</span>];{"\n\n"}
              {"  "}<span className="kw">int</span>[] out = <span className="kw">new int</span>[n];{"\n"}
              {"  "}<span className="cm">// Traverse backwards so equal keys keep original relative order!</span>{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = n - <span className="num">1</span>; i &gt;= <span className="num">0</span>; i--) {"{\n"}
              {"    "}<span className="kw">int</span> v = arr[i];{"\n"}
              {"    "}out[--count[v]] = v;{"\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">return</span> out;{"\n"}
              {"}"}
            </code>
          </pre>

          <h3 className="ds-h3">2. Radix Sort — O(d · (n + b))</h3>
          <p className="ds-p">
            What if numbers are up to <code className="ds-code">10⁹</code>?
            Counting Sort would need <code className="ds-code">10⁹</code>{" "}
            buckets (impossible!). <strong className="ds-strong">Radix Sort</strong>{" "}
            solves this by sorting{" "}
            <strong className="ds-strong">one digit at a time</strong> from{" "}
            <strong className="ds-strong">LSD (Least Significant Digit)</strong>{" "}
            to <strong className="ds-strong">MSD</strong> using a{" "}
            <strong className="ds-strong">stable</strong> Counting Sort on base{" "}
            <code className="ds-code">b = 10</code>.
          </p>

          <div className="trick-box">
            <div className="trick-title">
              Interview Tip — Why Must Each Digit Pass Be Stable?
            </div>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              Suppose we sort <code className="ds-code">[23, 21]</code>. After
              the units pass: <code className="ds-code">[21, 23]</code>. Now we
              sort by the tens digit (<code className="ds-code">2</code> vs{" "}
              <code className="ds-code">2</code> — a tie!). Because the tens
              pass is <strong className="ds-strong">stable</strong>, it
              preserves <code className="ds-code">21</code> before{" "}
              <code className="ds-code">23</code>. Without stability, earlier
              digit work would be scrambled!
            </p>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">static void</span> <span className="fn">radixSort</span>(<span className="kw">int</span>[] arr) {"{\n"}
              {"  "}<span className="kw">if</span> (arr.length == <span className="num">0</span>) <span className="kw">return</span>;{"\n"}
              {"  "}<span className="kw">int</span> max = arr[<span className="num">0</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> x : arr) max = Math.<span className="fn">max</span>(max, x);{"\n\n"}
              {"  "}<span className="cm">// Sort by 1s, 10s, 100s, ... up to max&#39;s digits</span>{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> exp = <span className="num">1</span>; max / exp &gt; <span className="num">0</span>; exp *= <span className="num">10</span>) {"{\n"}
              {"    "}<span className="fn">countSortByDigit</span>(arr, exp);{"\n"}
              {"  "}{"}\n"}
              {"}\n\n"}
              <span className="kw">static void</span> <span className="fn">countSortByDigit</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> exp) {"{\n"}
              {"  "}<span className="kw">int</span> n = arr.length;{"\n"}
              {"  "}<span className="kw">int</span>[] out = <span className="kw">new int</span>[n], count = <span className="kw">new int</span>[<span className="num">10</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> x : arr) count[(x / exp) % <span className="num">10</span>]++;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> d = <span className="num">1</span>; d &lt; <span className="num">10</span>; d++) count[d] += count[d - <span className="num">1</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = n - <span className="num">1</span>; i &gt;= <span className="num">0</span>; i--) {"{\n"}
              {"    "}<span className="kw">int</span> d = (arr[i] / exp) % <span className="num">10</span>;{"\n"}
              {"    "}out[--count[d]] = arr[i];{"\n"}
              {"  "}{"}\n"}
              {"  "}System.<span className="fn">arraycopy</span>(out, <span className="num">0</span>, arr, <span className="num">0</span>, n);{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "cyclic-sort",
      labelText: "Section 02",
      labelColor: tokens.accent3,
      title: "Cyclic Sort Pattern: [1..N] & [0..N] in O(n) Time, O(1) Space",
      navLabel: "Cyclic Sort Pattern",
      render: () => (
        <>
          <p className="ds-p">
            Whenever a problem gives you an array of size{" "}
            <code className="ds-code">N</code> with numbers in the range{" "}
            <code className="ds-code">[1..N]</code> (or{" "}
            <code className="ds-code">[0..N]</code>) and asks for{" "}
            <strong className="ds-strong">missing</strong>,{" "}
            <strong className="ds-strong">duplicate</strong>, or{" "}
            <strong className="ds-strong">out-of-place</strong> numbers in{" "}
            <code className="ds-code">O(n)</code> time and{" "}
            <code className="ds-code">O(1)</code> space, think{" "}
            <strong className="ds-strong">Cyclic Sort</strong> immediately!
          </p>

          <div className="callout info">
            <div className="callout-label">
              Core Intuition — Every Number Knows Its Home Index!
            </div>
            In a sorted <code className="ds-code">[1..N]</code> array, value{" "}
            <code className="ds-code">v</code> belongs at{" "}
            <code className="ds-code">correct = v - 1</code> (and for{" "}
            <code className="ds-code">[0..N]</code>,{" "}
            <code className="ds-code">correct = v</code>). Stand at index{" "}
            <code className="ds-code">i</code>: if{" "}
            <code className="ds-code">nums[i]</code> is NOT at its home index,{" "}
            <strong className="ds-strong">swap it home</strong>! Only advance{" "}
            <code className="ds-code">i++</code> once{" "}
            <code className="ds-code">nums[i]</code> is settled.
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 540 235">
              <text x="16" y="18" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">
                Dry-Run on [3, 5, 2, 1, 4] (home of v is index v - 1):
              </text>

              {[
                {
                  step: "Start (i=0): 3 belongs at [2] → swap(0, 2)",
                  arr: [3, 5, 2, 1, 4],
                  hi: [0, 2],
                  c: tokens.accent,
                },
                {
                  step: "i=0: now 2 belongs at [1] → swap(0, 1)",
                  arr: [2, 5, 3, 1, 4],
                  hi: [0, 1],
                  c: tokens.accent,
                },
                {
                  step: "i=0: now 5 belongs at [4] → swap(0, 4)",
                  arr: [5, 2, 3, 1, 4],
                  hi: [0, 4],
                  c: tokens.accent,
                },
                {
                  step: "i=0: now 4 belongs at [3] → swap(0, 3)",
                  arr: [4, 2, 3, 1, 5],
                  hi: [0, 3],
                  c: tokens.accent,
                },
                {
                  step: "i=0: 1 is at [0] (home!) → i++ ... all settled!",
                  arr: [1, 2, 3, 4, 5],
                  hi: [0, 1, 2, 3, 4],
                  c: tokens.accent3,
                },
              ].map((row, r) => {
                const y = 30 + r * 40;
                return (
                  <g key={r}>
                    <text x="16" y={y + 13} fill={row.c} fontSize="9.5" fontFamily="JetBrains Mono">
                      {row.step}
                    </text>
                    {row.arr.map((val, idx) => {
                      const x = 345 + idx * 36;
                      const isHi = row.hi.includes(idx);
                      return (
                        <g key={idx}>
                          <rect
                            x={x}
                            y={y}
                            width="30"
                            height="22"
                            rx="4"
                            fill={isHi && row.c === tokens.accent3 ? "#0f2922" : "#1a1f2e"}
                            stroke={isHi ? row.c : "#252b3d"}
                            strokeWidth={isHi ? "1.6" : "1"}
                          />
                          <text
                            x={x + 15}
                            y={y + 15}
                            textAnchor="middle"
                            fill={isHi ? row.c : tokens.text}
                            fontSize="11"
                            fontFamily="JetBrains Mono"
                          >
                            {val}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
            <figcaption>
              Every swap places at least 1 element into its final home index.
              With <code className="ds-code">N</code> elements, there are at
              most <code className="ds-code">N - 1</code> swaps total →{" "}
              <code className="ds-code">O(n)</code> time!
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">
              Pro Tip — Why the Nested-Looking while Loop is Still O(n)
            </div>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              Even though <code className="ds-code">i</code> pauses while
              swapping, <strong className="ds-strong">every single swap</strong>{" "}
              permanently places <code className="ds-code">nums[i]</code> at its
              correct index. Since at most <code className="ds-code">n</code>{" "}
              positions can be filled, the total number of swaps across the
              entire run is at most <code className="ds-code">n</code>, and{" "}
              <code className="ds-code">i</code> increments{" "}
              <code className="ds-code">n</code> times →{" "}
              <code className="ds-code">O(2n) = O(n)</code>!
            </p>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Standard Cyclic Sort for [1..N]</span>{"\n"}
              <span className="kw">static void</span> <span className="fn">cyclicSort</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> i = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">while</span> (i &lt; nums.length) {"{\n"}
              {"    "}<span className="kw">int</span> correct = nums[i] - <span className="num">1</span>;{"\n"}
              {"    "}<span className="kw">if</span> (nums[i] != nums[correct]) {"{\n"}
              {"      "}<span className="fn">swap</span>(nums, i, correct);{"\n"}
              {"    "}{"} "} <span className="kw">else</span> {"{\n"}
              {"      "}i++;{"\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "cyclic-problems",
      labelText: "Section 03",
      labelColor: tokens.accent2,
      title: "Cyclic Sort Interview Classics (LC 268, 442, 41)",
      navLabel: "Cyclic Sort Problems",
      render: () => (
        <>
          <p className="ds-p">
            Once the array is cyclic-sorted, a single{" "}
            <code className="ds-code">O(n)</code> scan reveals any mismatch
            between <code className="ds-code">nums[i]</code> and its expected
            value! Watch the{" "}
            <strong className="ds-strong">3 guard conditions</strong> across
            these classic problems:
          </p>

          <h3 className="ds-h3">1. Missing Number (LC 268) — Range [0..N]</h3>
          <p className="ds-p">
            Array has <code className="ds-code">n</code> distinct numbers from{" "}
            <code className="ds-code">[0..n]</code>. Here value{" "}
            <code className="ds-code">v</code> belongs at index{" "}
            <code className="ds-code">v</code>. Guard:{" "}
            <code className="ds-code">nums[i] &lt; n</code> (ignore{" "}
            <code className="ds-code">n</code> since index{" "}
            <code className="ds-code">n</code> doesn&#39;t exist).
          </p>
          <pre className="ds-pre">
            <code>
              <span className="kw">public int</span> <span className="fn">missingNumber</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> i = <span className="num">0</span>, n = nums.length;{"\n"}
              {"  "}<span className="kw">while</span> (i &lt; n) {"{\n"}
              {"    "}<span className="kw">int</span> correct = nums[i];{"\n"}
              {"    "}<span className="kw">if</span> (nums[i] &lt; n &amp;&amp; nums[i] != nums[correct]) {"{\n"}
              {"      "}<span className="fn">swap</span>(nums, i, correct);{"\n"}
              {"    "}{"} "} <span className="kw">else</span> {"{\n"}
              {"      "}i++;{"\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">for</span> (i = <span className="num">0</span>; i &lt; n; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (nums[i] != i) <span className="kw">return</span> i;{"\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">return</span> n; <span className="cm">// all [0..n-1] present, so n is missing</span>{"\n"}
              {"}"}
            </code>
          </pre>

          <h3 className="ds-h3">
            2. Find All Duplicates in an Array (LC 442) — Range [1..N]
          </h3>
          <p className="ds-p">
            Checking <code className="ds-code">nums[i] != nums[correct]</code>{" "}
            automatically prevents an infinite swap loop when a duplicate
            already sits at <code className="ds-code">correct</code>! Afterward,
            every index <code className="ds-code">i</code> where{" "}
            <code className="ds-code">nums[i] != i + 1</code> holds a duplicate
            number.
          </p>
          <pre className="ds-pre">
            <code>
              <span className="kw">public</span> List&lt;Integer&gt; <span className="fn">findDuplicates</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> i = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">while</span> (i &lt; nums.length) {"{\n"}
              {"    "}<span className="kw">int</span> correct = nums[i] - <span className="num">1</span>;{"\n"}
              {"    "}<span className="kw">if</span> (nums[i] != nums[correct]) {"{\n"}
              {"      "}<span className="fn">swap</span>(nums, i, correct);{"\n"}
              {"    "}{"} "} <span className="kw">else</span> {"{\n"}
              {"      "}i++;{"\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n"}
              {"  "}List&lt;Integer&gt; ans = <span className="kw">new</span> ArrayList&lt;&gt;();{"\n"}
              {"  "}<span className="kw">for</span> (i = <span className="num">0</span>; i &lt; nums.length; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (nums[i] != i + <span className="num">1</span>) ans.<span className="fn">add</span>(nums[i]);{"\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">return</span> ans;{"\n"}
              {"}"}
            </code>
          </pre>

          <h3 className="ds-h3">
            3. First Missing Positive (LC 41 — Hard) — Arbitrary Integers
          </h3>
          <div className="callout warn">
            <div className="callout-label">
              Core Insight — Why the Answer Must Be in [1..N + 1]
            </div>
            In an array of length <code className="ds-code">N</code>, even if
            the array contains negatives, zeros, or{" "}
            <code className="ds-code">10⁹</code>, the{" "}
            <strong className="ds-strong">first missing positive</strong> can
            never exceed <code className="ds-code">N + 1</code>! So simply{" "}
            <strong className="ds-strong">ignore</strong> any{" "}
            <code className="ds-code">nums[i] &lt;= 0</code> or{" "}
            <code className="ds-code">nums[i] &gt; N</code>, and cyclic-sort
            only values in <code className="ds-code">[1..N]</code>.
          </div>
          <pre className="ds-pre">
            <code>
              <span className="kw">public int</span> <span className="fn">firstMissingPositive</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> i = <span className="num">0</span>, n = nums.length;{"\n"}
              {"  "}<span className="kw">while</span> (i &lt; n) {"{\n"}
              {"    "}<span className="kw">int</span> correct = nums[i] - <span className="num">1</span>;{"\n"}
              {"    "}<span className="cm">// Only swap if nums[i] is in [1..n] and not already at home</span>{"\n"}
              {"    "}<span className="kw">if</span> (nums[i] &gt; <span className="num">0</span> &amp;&amp; nums[i] &lt;= n &amp;&amp; nums[i] != nums[correct]) {"{\n"}
              {"      "}<span className="fn">swap</span>(nums, i, correct);{"\n"}
              {"    "}{"} "} <span className="kw">else</span> {"{\n"}
              {"      "}i++;{"\n"}
              {"    "}{"}\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">for</span> (i = <span className="num">0</span>; i &lt; n; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (nums[i] != i + <span className="num">1</span>) <span className="kw">return</span> i + <span className="num">1</span>;{"\n"}
              {"  "}{"}\n"}
              {"  "}<span className="kw">return</span> n + <span className="num">1</span>;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
