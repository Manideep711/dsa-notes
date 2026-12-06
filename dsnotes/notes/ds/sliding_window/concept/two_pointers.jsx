import React from "react";
import { tokens } from "../../../../tokens";

export const twoPointersTab = {
  id: "twoPointers",
  label: "Two Pointers",
  colorVar: tokens.accent2,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "tp1",
      labelText: "Section 01",
      labelColor: tokens.accent2,
      title: "Opposite-Ends vs Same-Direction Pointers",
      navLabel: "2P Patterns",
      render: () => (
        <>
          <p className="ds-p">
            The <strong className="ds-strong">Two Pointers</strong> technique replaces
            nested <span className="tc tc-bad">O(n²)</span> pair/subarray loops with
            two coordinated indices moving in <span className="tc tc-n">O(n)</span>{" "}
            time and <span className="tc tc-1">O(1)</span> extra space. Every Two
            Pointers problem falls into one of two geometries:
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>OPPOSITE-ENDS (i → ← j)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Start at <code className="ds-code">i = 0</code> and{" "}
                <code className="ds-code">j = n - 1</code>, moving inward while{" "}
                <code className="ds-code">i &lt; j</code>. Used when{" "}
                <strong className="ds-strong">sorted order</strong> or{" "}
                <strong className="ds-strong">boundary symmetry</strong> lets us
                discard one endpoint at every step (Two Sum II, 3Sum, Palindrome,
                Container With Most Water, Trapping Rain Water).
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>SAME-DIRECTION (slow → fast →)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Both start at <code className="ds-code">0</code>: <code className="ds-code">fast</code>{" "}
                scans ahead to inspect elements while <code className="ds-code">slow</code>{" "}
                marks the write/boundary position. Used for{" "}
                <strong className="ds-strong">in-place partitioning</strong> &amp;{" "}
                <strong className="ds-strong">deduplication</strong> (Remove Duplicates,
                Move Zeroes, Linked List Cycle).
              </p>
            </div>
          </div>

          <div className="trick-box">
            <div className="trick-title">Two Pointers vs Sliding Window — How to Tell Them Apart</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Two Pointers:</strong> You care about a{" "}
                <strong className="ds-strong">pair of elements</strong> at{" "}
                <code className="ds-code">(i, j)</code> (e.g., <code className="ds-code">arr[i] + arr[j]</code>,{" "}
                container walls) or <strong className="ds-strong">in-place swapping</strong> — you
                don&apos;t maintain the aggregate of all elements strictly between them.
              </li>
              <li>
                <strong className="ds-strong">Sliding Window:</strong> You maintain a{" "}
                <strong className="ds-strong">contiguous range state</strong> (sum,
                frequency map, distinct count) over every element in <code className="ds-code">[i..j]</code>.
              </li>
            </ul>
          </div>

          <table className="ds-tbl">
            <thead>
              <tr><th>Problem</th><th>Pointer Geometry</th><th>Time</th><th>Space</th></tr>
            </thead>
            <tbody>
              {[
                ["Two Sum II (Sorted)", "Opposite-ends (i = 0, j = n - 1)", "O(n)", "O(1)"],
                ["Remove Duplicates (LC 26)", "Same-direction (slow = write, fast = read)", "O(n)", "O(1)"],
                ["Container With Most Water (LC 11)", "Opposite-ends (move shorter wall)", "O(n)", "O(1)"],
                ["Trapping Rain Water (LC 42)", "Opposite-ends (leftMax vs rightMax)", "O(n)", "O(1)"],
              ].map(([p, g, t, s]) => (
                <tr key={p}>
                  <td><strong className="ds-strong">{p}</strong></td>
                  <td>{g}</td>
                  <td><span className="tc tc-n">{t}</span></td>
                  <td><span className="tc tc-1">{s}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "tp2",
      labelText: "Section 02",
      labelColor: tokens.accent2,
      title: "Container With Most Water (LC 11) — Greedy Proof",
      navLabel: "Container Most Water",
      render: () => (
        <>
          <p className="ds-p">
            Given <code className="ds-code">n</code> vertical lines at indices{" "}
            <code className="ds-code">0..n-1</code> with heights{" "}
            <code className="ds-code">height[i]</code>, pick two lines{" "}
            <code className="ds-code">i &lt; j</code> that hold the maximum water.
            Water cannot slant, so the container height is limited by the{" "}
            <strong className="ds-strong">shorter wall</strong>:
          </p>

          <div className="formula">
            <div className="formula-label">Container Area Formula</div>
            area(i, j) = (j - i) × Math.min(height[i], height[j])
          </div>

          <div className="callout proof">
            <div className="callout-label">Greedy Proof: Why Moving the Shorter Wall Never Misses the Optimum</div>
            Start with maximum width <code className="ds-code">i = 0, j = n - 1</code>.
            Suppose <code className="ds-code">height[i] &lt;= height[j]</code>.
            <ul className="ds-ul" style={{ marginTop: 6, marginBottom: 0 }}>
              <li>
                The current area is <code className="ds-code">(j - i) × height[i]</code>.
              </li>
              <li>
                If we keep <code className="ds-code">i</code> fixed and move{" "}
                <code className="ds-code">j</code> inward to any <code className="ds-code">j&apos; &lt; j</code>,
                the width <code className="ds-code">(j&apos; - i)</code> is{" "}
                <strong className="ds-strong">strictly smaller</strong>, and the height{" "}
                <code className="ds-code">min(height[i], height[j&apos;])</code> is{" "}
                <strong className="ds-strong">at most <code className="ds-code">height[i]</code></strong>.
              </li>
              <li>
                Therefore, <code className="ds-code">area(i, j&apos;) &lt; area(i, j)</code>{" "}
                for <em>every</em> <code className="ds-code">j&apos;</code>! Wall{" "}
                <code className="ds-code">i</code> has already achieved its maximum possible
                area — we can safely eliminate it via <code className="ds-code">i++</code>!
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// ShashCode Lecture 88: O(n) Time, O(1) Space</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">maxArea</span>(<span className="kw">int</span>[] height) {"{\n"}
              {"  "}<span className="kw">int</span> i = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">int</span> j = height.length - <span className="num">1</span>;{"\n"}
              {"  "}<span className="kw">int</span> ans = <span className="num">0</span>;{"\n\n"}
              {"  "}<span className="kw">while</span> (i &lt; j) {"{\n"}
              {"    "}ans = <span className="type">Math</span>.<span className="fn">max</span>(ans, (j - i) * <span className="type">Math</span>.<span className="fn">min</span>(height[i], height[j]));{"\n"}
              {"    "}<span className="kw">if</span> (height[i] &lt;= height[j]) {"{\n"}
              {"      "}i++; <span className="cm">// i cannot form any larger container</span>{"\n"}
              {"    "}<span className="kw">{"}"} else</span> {"{\n"}
              {"      "}j--; <span className="cm">// j cannot form any larger container</span>{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> ans;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "tp3",
      labelText: "Section 03",
      labelColor: tokens.accent2,
      title: "Trapping Rain Water (LC 42 — O(1) Space Two Pointers)",
      navLabel: "Trapping Rain Water",
      render: () => (
        <>
          <p className="ds-p">
            In <strong className="ds-strong">Trapping Rain Water</strong>, each bar{" "}
            <code className="ds-code">k</code> traps{" "}
            <code className="ds-code">min(maxLeft[k], maxRight[k]) - height[k]</code>{" "}
            units of water above it. Precomputing prefix/suffix max arrays takes{" "}
            <span className="tc tc-n">O(n)</span> space — but with{" "}
            <strong className="ds-strong">opposite-ends Two Pointers</strong> and{" "}
            <code className="ds-code">leftMax</code> /{" "}
            <code className="ds-code">rightMax</code>, we solve it in{" "}
            <span className="tc tc-1">O(1)</span> space!
          </p>

          <div className="diagram-wrap">
            <svg viewBox="0 0 640 190" width="100%" style={{ maxWidth: 640 }}>
              <text x="320" y="16" textAnchor="middle" fill="var(--text2)" fontSize="11" fontWeight="600">
                Elevation [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1] — Total Trapped Water = 6
              </text>

              {(() => {
                const heights = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1];
                const water =   [0, 0, 1, 0, 1, 2, 1, 0, 0, 1, 0, 0];
                const barW = 38;
                const gap = 8;
                const startX = 48;
                const baseY = 148;
                const unitH = 34;

                return heights.map((h, idx) => {
                  const x = startX + idx * (barW + gap);
                  const w = water[idx];
                  const barH = h * unitH;
                  const waterH = w * unitH;
                  return (
                    <g key={idx}>
                      {/* Trapped water */}
                      {w > 0 && (
                        <rect
                          x={x}
                          y={baseY - barH - waterH}
                          width={barW}
                          height={waterH}
                          fill="rgba(59,130,246,0.38)"
                          stroke="var(--accent2)"
                          strokeWidth="1"
                          strokeDasharray="3,2"
                        />
                      )}
                      {/* Solid bar */}
                      {h > 0 && (
                        <rect
                          x={x}
                          y={baseY - barH}
                          width={barW}
                          height={barH}
                          rx="2"
                          fill="var(--surface2)"
                          stroke={idx === 3 || idx === 7 ? "var(--accent)" : "var(--border2)"}
                          strokeWidth={idx === 3 || idx === 7 ? "1.8" : "1"}
                        />
                      )}
                      <text x={x + barW / 2} y={baseY + 14} textAnchor="middle" fill="var(--text3)" fontSize="10">
                        {h}
                      </text>
                    </g>
                  );
                });
              })()}

              {/* Pointer annotations */}
              <text x="113" y="180" textAnchor="middle" fill="var(--accent3)" fontSize="10.5" fontWeight="700">
                left → (tracks leftMax)
              </text>
              <text x="490" y="180" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="700">
                ← right (tracks rightMax)
              </text>
            </svg>
          </div>

          <div className="callout proof">
            <div className="callout-label">Why leftMax &lt;= rightMax Lets Us Finalize left Immediately</div>
            At any step, <code className="ds-code">leftMax</code> is the true maximum of{" "}
            <code className="ds-code">height[0..left]</code>, while{" "}
            <code className="ds-code">rightMax</code> is the maximum of{" "}
            <code className="ds-code">height[right..n-1]</code>. If{" "}
            <code className="ds-code">leftMax &lt;= rightMax</code>, then the true{" "}
            <code className="ds-code">maxRight[left]</code> is{" "}
            <strong className="ds-strong">at least <code className="ds-code">rightMax &gt;= leftMax</code></strong>!
            Therefore <code className="ds-code">min(maxLeft[left], maxRight[left]) == leftMax</code>{" "}
            is 100% locked in — no unseen bar in the middle can ever make it smaller.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// ShashCode Lecture 89: O(n) Time, O(1) Space</span>{"\n"}
              <span className="kw">public int</span> <span className="fn">trap</span>(<span className="kw">int</span>[] height) {"{\n"}
              {"  "}<span className="kw">int</span> n = height.length;{"\n"}
              {"  "}<span className="kw">int</span> left = <span className="num">0</span>, leftMax = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">int</span> right = n - <span className="num">1</span>, rightMax = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">int</span> result = <span className="num">0</span>;{"\n\n"}
              {"  "}<span className="kw">while</span> (left &lt;= right) {"{\n"}
              {"    "}<span className="kw">if</span> (height[left] &gt; leftMax) leftMax = height[left];{"\n"}
              {"    "}<span className="kw">if</span> (height[right] &gt; rightMax) rightMax = height[right];{"\n\n"}
              {"    "}<span className="kw">if</span> (leftMax &lt;= rightMax) {"{\n"}
              {"      "}result += (leftMax - height[left]);{"\n"}
              {"      "}left++;{"\n"}
              {"    "}<span className="kw">{"}"} else</span> {"{\n"}
              {"      "}result += (rightMax - height[right]);{"\n"}
              {"      "}right--;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> result;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
