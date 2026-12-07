import React from "react";
import { tokens } from "../../../../tokens";

export const complexityTab = {
  id: "complexity",
  label: "Time & Space Complexity",
  colorVar: tokens.accent,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "mc1",
      labelText: "Section 01",
      labelColor: tokens.accent,
      title: "Why Asymptotic Analysis? (Big-O, Big-Ω, Big-Θ)",
      navLabel: "Big-O, Ω & Θ",
      render: () => (
        <>
          <p className="ds-p">
            Measuring an algorithm in <strong className="ds-strong">wall-clock seconds</strong> is
            unreliable: the same code runs faster on a gaming CPU than on an old phone, and slower
            when background apps are open. Instead,{" "}
            <strong className="ds-strong">asymptotic analysis</strong> counts how the{" "}
            <em>number of elementary operations</em> grows as the input size{" "}
            <code className="ds-code">n</code> approaches infinity.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent5 }}>BIG-O — O(f(n)) (UPPER BOUND)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <strong className="ds-strong">Worst-case ceiling:</strong> the algorithm will take{" "}
                <em>at most</em> <code className="ds-code">c · f(n)</code> steps for large{" "}
                <code className="ds-code">n</code>. Interviews almost always ask for Big-O because
                it guarantees performance even on adversarial inputs.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>BIG-OMEGA — Ω(f(n)) (LOWER BOUND)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <strong className="ds-strong">Best-case floor:</strong> the algorithm needs{" "}
                <em>at least</em> <code className="ds-code">c · f(n)</code> steps. Example:
                Linear Search is <code className="ds-code">Ω(1)</code> when the target is at index{" "}
                <code className="ds-code">0</code>, and <code className="ds-code">O(n)</code> when
                it is missing.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>BIG-THETA — Θ(f(n)) (TIGHT BOUND)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <strong className="ds-strong">Exact growth rate:</strong> when upper and lower
                bounds match (<code className="ds-code">O(f(n))</code> and{" "}
                <code className="ds-code">Ω(f(n))</code>). Example: summing an array always visits
                every element, so it is <code className="ds-code">Θ(n)</code>.
              </p>
            </div>
          </div>

          <div className="trick-box">
            <div className="trick-title">Core Intuition — The Two Simplification Rules</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">1. Drop Constant Multipliers:</strong>{" "}
                <code className="ds-code">3n + 5</code> and <code className="ds-code">0.5n</code>{" "}
                both grow linearly, so both simplify to <span className="tc tc-n">O(n)</span>.
                Constants only shift the line vertically/slope, never its growth class.
              </li>
              <li>
                <strong className="ds-strong">2. Keep Only the Dominant Term:</strong> In{" "}
                <code className="ds-code">n² + 100n + 5000</code>, once{" "}
                <code className="ds-code">n = 10,000</code>,{" "}
                <code className="ds-code">n² = 10⁸</code> completely dwarfs{" "}
                <code className="ds-code">100n = 10⁶</code>. Drop lower-order terms →{" "}
                <span className="tc tc-bad">O(n²)</span>.
              </li>
            </ul>
          </div>

          <div className="callout info">
            <div className="callout-label">Beginner Trap — Nested Loops Aren't Always O(n²)</div>
            Always trace how many times the inner statement <em>actually executes</em>:
            <ul className="ds-ul" style={{ marginBottom: 0, marginTop: "0.35rem" }}>
              <li>
                <code className="ds-code">for (i = 0; i &lt; n; i++) for (j = 0; j &lt; n; j++)</code>{" "}
                → <span className="tc tc-bad">O(n²)</span>
              </li>
              <li>
                <code className="ds-code">for (i = 1; i &lt; n; i *= 2)</code> →{" "}
                <code className="ds-code">i</code> doubles each step (<code className="ds-code">1, 2, 4, …, n</code>) →{" "}
                <span className="tc tc-log">O(log n)</span>
              </li>
              <li>
                <code className="ds-code">for (i = 1; i &lt;= n; i++) for (j = i; j &lt;= n; j += i)</code>{" "}
                → <code className="ds-code">n/1 + n/2 + … + n/n = n · Hₙ</code> →{" "}
                <span className="tc tc-nlogn">O(n log n)</span> (Harmonic series!)
              </li>
            </ul>
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "mc2",
      labelText: "Section 02",
      labelColor: tokens.accent,
      title: "Complexity Hierarchy & Growth Curves",
      navLabel: "Complexity Hierarchy",
      render: () => (
        <>
          <p className="ds-p">
            From fastest to slowest, standard algorithm complexities form a strict hierarchy. As{" "}
            <code className="ds-code">n</code> grows, crossing from one tier to the next can turn a
            1-millisecond program into one that takes centuries:
          </p>

          <p className="ds-p" style={{ textAlign: "center", fontWeight: 600 }}>
            <span className="tc tc-1">O(1)</span> &lt;{" "}
            <span className="tc tc-log">O(log n)</span> &lt;{" "}
            <span className="tc tc-n">O(n)</span> &lt;{" "}
            <span className="tc tc-nlogn">O(n log n)</span> &lt;{" "}
            <span className="tc tc-bad">O(n²)</span> &lt;{" "}
            <span className="tc tc-bad">O(2ⁿ)</span> &lt;{" "}
            <span className="tc tc-bad">O(n!)</span>
          </p>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 250" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              {/* Axes */}
              <line x1="56" y1="212" x2="505" y2="212" stroke="#52525b" strokeWidth="1.5" />
              <line x1="56" y1="20" x2="56" y2="212" stroke="#52525b" strokeWidth="1.5" />
              <text x="485" y="232" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">n (input)</text>
              <text x="14" y="28" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">ops</text>

              {/* Shaded zones */}
              <rect x="57" y="150" width="445" height="61" fill={`${tokens.accent3}0d`} />
              <rect x="57" y="20" width="445" height="130" fill={`${tokens.accent5}08`} />

              {/* O(1) */}
              <line x1="56" y1="202" x2="495" y2="202" stroke={tokens.accent3} strokeWidth="2.2" />
              <text x="458" y="196" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">O(1)</text>

              {/* O(log n) */}
              <path d="M 56 208 Q 140 182 495 174" fill="none" stroke={tokens.accent2} strokeWidth="2.2" />
              <text x="438" y="168" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">O(log n)</text>

              {/* O(n) */}
              <line x1="56" y1="212" x2="495" y2="112" stroke={tokens.accent} strokeWidth="2.2" />
              <text x="462" y="106" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">O(n)</text>

              {/* O(n log n) */}
              <path d="M 56 212 Q 260 148 495 52" fill="none" stroke={tokens.accent4} strokeWidth="2.2" />
              <text x="424" y="45" fill={tokens.accent4} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">O(n log n)</text>

              {/* O(n^2) */}
              <path d="M 56 212 Q 190 198 300 22" fill="none" stroke={tokens.accent5} strokeWidth="2.4" />
              <text x="275" y="18" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">O(n²)</text>

              {/* O(2^n) */}
              <path d="M 56 212 Q 125 208 165 22" fill="none" stroke={tokens.danger} strokeWidth="2.4" strokeDasharray="5,4" />
              <text x="150" y="18" fill={tokens.danger} fontFamily="JetBrains Mono" fontSize="11" fontWeight="700">O(2ⁿ)</text>
            </svg>
            <figcaption>
              Growth rate comparison: O(1) and O(log n) stay nearly flat, while O(n²) and O(2ⁿ) explode rapidly.
            </figcaption>
          </figure>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Complexity</th>
                <th>Name</th>
                <th>Ops at n = 1,000</th>
                <th>Classic Examples</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Constant</td>
                <td><code className="ds-code">1</code></td>
                <td>Array index lookup, HashMap get/put, Stack push/pop</td>
              </tr>
              <tr>
                <td><span className="tc tc-log">O(log n)</span></td>
                <td>Logarithmic</td>
                <td><code className="ds-code">~10</code></td>
                <td>Binary Search, balanced BST lookup, Binary Exponentiation</td>
              </tr>
              <tr>
                <td><span className="tc tc-n">O(n)</span></td>
                <td>Linear</td>
                <td><code className="ds-code">1,000</code></td>
                <td>Single pass, Two Pointers, Sliding Window, Kadane's</td>
              </tr>
              <tr>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td>Linearithmic</td>
                <td><code className="ds-code">~10,000</code></td>
                <td>Merge Sort, Quick Sort (avg), Heap Sort, Sorting + 2-Ptr</td>
              </tr>
              <tr>
                <td><span className="tc tc-bad">O(n²)</span></td>
                <td>Quadratic</td>
                <td><code className="ds-code">1,000,000</code></td>
                <td>All pairs <code className="ds-code">(i, j)</code>, Bubble/Insertion Sort, 2D grid DP</td>
              </tr>
              <tr>
                <td><span className="tc tc-bad">O(2ⁿ)</span></td>
                <td>Exponential</td>
                <td><code className="ds-code">~10³⁰¹</code></td>
                <td>All subsets (power set), naive Fibonacci, 0/1 Knapsack brute</td>
              </tr>
              <tr>
                <td><span className="tc tc-bad">O(n!)</span></td>
                <td>Factorial</td>
                <td><code className="ds-code">∞</code></td>
                <td>All permutations, Traveling Salesman brute force</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "mc3",
      labelText: "Section 03",
      labelColor: tokens.accent,
      title: "Constraint-to-Complexity Cheat Sheet",
      navLabel: "Constraints Cheat Sheet",
      render: () => (
        <>
          <p className="ds-p">
            In coding interviews and online assessments, a modern CPU executes roughly{" "}
            <strong className="ds-strong">10⁸ simple operations per second</strong> (and online
            judges give a 1–2 second Time Limit). By looking at the maximum input constraint{" "}
            <code className="ds-code">N</code> in the problem statement, you can{" "}
            <strong className="ds-strong">reverse-engineer the intended complexity</strong> before
            writing a single line of code!
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Input Constraint (N)</th>
                <th>Target Complexity</th>
                <th>Likely Algorithm / Pattern</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">N ≤ 10 – 12</code></td>
                <td><span className="tc tc-bad">O(N!)</span> or <span className="tc tc-bad">O(N · 2ᴺ)</span></td>
                <td>Backtracking permutations, N-Queens, TSP</td>
              </tr>
              <tr>
                <td><code className="ds-code">N ≤ 20 – 22</code></td>
                <td><span className="tc tc-bad">O(2ᴺ)</span></td>
                <td>Subsets / Bitmask DP, Meet-in-the-Middle</td>
              </tr>
              <tr>
                <td><code className="ds-code">N ≤ 100 – 500</code></td>
                <td><span className="tc tc-bad">O(N³)</span></td>
                <td>Floyd-Warshall, Matrix Chain Multiplication</td>
              </tr>
              <tr>
                <td><code className="ds-code">N ≤ 10³ – 5×10³</code></td>
                <td><span className="tc tc-bad">O(N²)</span></td>
                <td>Nested loops, 2D DP, all-pairs comparison</td>
              </tr>
              <tr>
                <td><code className="ds-code">N ≤ 10⁵ – 10⁶</code></td>
                <td><span className="tc tc-nlogn">O(N log N)</span> or <span className="tc tc-n">O(N)</span></td>
                <td>Sorting, Binary Search, Heap, Segment Tree, Greedy</td>
              </tr>
              <tr>
                <td><code className="ds-code">N ≤ 10⁷</code></td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td>Single-pass array, Two Pointers, Sliding Window, Prefix Sum</td>
              </tr>
              <tr>
                <td><code className="ds-code">N &gt; 10⁸</code> (up to <code className="ds-code">10¹⁸</code>)</td>
                <td><span className="tc tc-log">O(log N)</span> or <span className="tc tc-1">O(1)</span></td>
                <td>Binary Search on Answer, Math formula, Matrix Expo, GCD</td>
              </tr>
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">Interview Tip — Read Constraints First</div>
            If a problem says <code className="ds-code">1 ≤ nums.length ≤ 10⁵</code>, an{" "}
            <code className="ds-code">O(n²)</code> solution needs <code className="ds-code">10¹⁰</code>{" "}
            operations (~100 seconds → <strong className="ds-strong">TLE</strong>). Immediately aim
            for <span className="tc tc-nlogn">O(n log n)</span> (sort + binary search/two pointers)
            or <span className="tc tc-n">O(n)</span> (hash map / sliding window).
          </div>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "mc4",
      labelText: "Section 04",
      labelColor: tokens.accent,
      title: "Space Complexity: Auxiliary Space vs Input Space",
      navLabel: "Space Complexity",
      render: () => (
        <>
          <p className="ds-p">
            Total <strong className="ds-strong">Space Complexity</strong> is the sum of{" "}
            <strong className="ds-strong">Input Space</strong> (memory used to store the input
            itself, e.g., an array of size <code className="ds-code">n</code>) and{" "}
            <strong className="ds-strong">Auxiliary Space</strong> (extra temporary memory allocated
            by your algorithm).
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>AUXILIARY SPACE</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Extra arrays, hash maps, queues, and{" "}
                <strong className="ds-strong">recursion call stack frames</strong> created while
                solving the problem. When interviewers ask{" "}
                <em>"Can you do it in O(1) space?"</em>, they mean{" "}
                <strong className="ds-strong">O(1) auxiliary space</strong>.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>INPUT SPACE</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                The memory occupied by the given input (e.g., <code className="ds-code">int[] arr</code>{" "}
                already takes <code className="ds-code">O(n)</code>). You cannot reduce input
                space, so comparing algorithms by auxiliary space is far more meaningful.
              </p>
            </div>
          </div>

          <div className="callout warn">
            <div className="callout-label">Pro Tip — Don't Forget the Recursion Call Stack!</div>
            Even if a recursive function creates zero arrays or maps, every active recursive call
            pushes a stack frame onto memory:
            <ul className="ds-ul" style={{ marginBottom: 0, marginTop: "0.35rem" }}>
              <li>
                <strong className="ds-strong">Binary Search (Recursive):</strong> depth{" "}
                <code className="ds-code">log₂ n</code> → <span className="tc tc-log">O(log n)</span>{" "}
                auxiliary space (vs <span className="tc tc-1">O(1)</span> iterative).
              </li>
              <li>
                <strong className="ds-strong">Merge Sort:</strong> temporary merge array{" "}
                <code className="ds-code">O(n)</code> + stack <code className="ds-code">O(log n)</code> →{" "}
                <span className="tc tc-n">O(n)</span> auxiliary space.
              </li>
              <li>
                <strong className="ds-strong">Tree DFS:</strong> max depth = tree height{" "}
                <code className="ds-code">h</code> → <span className="tc tc-log">O(log n)</span>{" "}
                balanced, <span className="tc tc-n">O(n)</span> skewed.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">SpaceExamples</span> {"{\n"}
              {"  "}<span className="cmt">// O(1) Auxiliary Space — only fixed scalar variables</span>{"\n"}
              {"  "}<span className="kw">static int</span> <span className="fn">sumIterative</span>(<span className="kw">int</span>[] arr) {"{\n"}
              {"    "}<span className="kw">int</span> sum = <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> x : arr) sum += x;{"\n"}
              {"    "}<span className="kw">return</span> sum;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="cmt">// O(n) Auxiliary Space — n stack frames held simultaneously</span>{"\n"}
              {"  "}<span className="kw">static int</span> <span className="fn">sumRecursive</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span> i) {"{\n"}
              {"    "}<span className="kw">if</span> (i == arr.length) <span className="kw">return</span> <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">return</span> arr[i] + <span className="fn">sumRecursive</span>(arr, i + <span className="num">1</span>);{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
