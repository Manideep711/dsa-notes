import React from "react";
import { tokens } from "../../../../tokens";

export const greedyIntervalsTab = {
  id: "greedyIntervals",
  label: "Intervals & Jump Game",
  colorVar: tokens.accent,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "gri1",
      labelText: "Section 01",
      labelColor: tokens.accent,
      title: "Interval Scheduling (N Meetings / Non-Overlapping Intervals)",
      navLabel: "Interval Scheduling",
      render: () => (
        <>
          <p className="ds-p">
            Suppose you have 1 meeting room and <code className="ds-code">n</code>{" "}
            meetings with <code className="ds-code">[start, end]</code> times. How do
            you fit the <strong className="ds-strong">maximum number</strong> of
            non-overlapping meetings?
          </p>

          <div className="callout proof">
            <div className="callout-label">Why Sort by End Time (Not Start Time or Duration)</div>
            Picking the meeting that <strong className="ds-strong">finishes earliest</strong>{" "}
            leaves the maximum remaining time for all future meetings. Sorting by start
            time fails if a meeting starts at <code className="ds-code">0</code> and
            lasts until <code className="ds-code">100</code>.
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 480 155" width="100%" style={{ maxWidth: 480, height: "auto" }}>
              <line x1="30" y1="130" x2="450" y2="130" stroke="#3f3f46" strokeWidth="1.5" />
              {[
                { x: 40, w: 70, y: 24, label: "[1, 2] ✓", ok: true },
                { x: 95, w: 220, y: 52, label: "[2, 8] ✗ overlaps", ok: false },
                { x: 130, w: 80, y: 80, label: "[3, 4] ✓", ok: true },
                { x: 240, w: 90, y: 24, label: "[5, 7] ✓", ok: true },
                { x: 350, w: 80, y: 52, label: "[8, 9] ✓", ok: true },
              ].map((b, i) => (
                <g key={i}>
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={22}
                    rx={5}
                    fill={b.ok ? `${tokens.accent3}24` : `${tokens.danger}22`}
                    stroke={b.ok ? tokens.accent3 : tokens.danger}
                    strokeWidth={1.6}
                  />
                  <text
                    x={b.x + b.w / 2}
                    y={b.y + 15}
                    textAnchor="middle"
                    fill={b.ok ? "#6ee7b7" : "#fca5a5"}
                    fontFamily="JetBrains Mono"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {b.label}
                  </text>
                </g>
              ))}
            </svg>
            <figcaption>
              Sorted by end time: [1,2] → [3,4] → [5,7] → [8,9] yields 4 meetings
            </figcaption>
          </figure>

          <pre className="ds-pre">
            <code>
              <span className="kw">int</span> <span className="fn">eraseOverlapIntervals</span>(<span className="kw">int</span>[][] intervals) {"{\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">sort</span>(intervals, (a, b) -&gt; <span className="type">Integer</span>.<span className="fn">compare</span>(a[<span className="num">1</span>], b[<span className="num">1</span>]));{"\n"}
              {"  "}<span className="kw">int</span> kept = <span className="num">1</span>, prevEnd = intervals[<span className="num">0</span>][<span className="num">1</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">1</span>; i &lt; intervals.length; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (intervals[i][<span className="num">0</span>] &gt;= prevEnd) {"{\n"}
              {"      "}kept++;{"\n"}
              {"      "}prevEnd = intervals[i][<span className="num">1</span>];{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> intervals.length - kept; <span className="cm">// min removals</span>{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "gri2",
      labelText: "Section 02",
      labelColor: tokens.accent,
      title: "Jump Game I & II (Greedy Max Reach)",
      navLabel: "Jump Game I & II",
      render: () => (
        <>
          <p className="ds-p">
            In <strong className="ds-strong">Jump Game I (LC 55)</strong>, each cell{" "}
            <code className="ds-code">nums[i]</code> gives your maximum jump length.
            Instead of trying all paths, track a single variable:{" "}
            <code className="ds-code">maxReach</code> — the farthest index reachable
            so far!
          </p>

          <div className="callout info">
            <div className="callout-label">Try It Live</div>
            Open <strong>Algorithm Lab → Jump Game</strong> in the topbar to step through{" "}
            <code className="ds-code">maxReach</code> updates on both a reachable and a
            stuck-at-zero example!
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Jump Game I (LC 55) — O(n) time, O(1) space</span>{"\n"}
              <span className="kw">boolean</span> <span className="fn">canJump</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> maxReach = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; nums.length; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (i &gt; maxReach) <span className="kw">return false</span>; <span className="cm">// unreachable index!</span>{"\n"}
              {"    "}maxReach = <span className="type">Math</span>.<span className="fn">max</span>(maxReach, i + nums[i]);{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return true</span>;{"\n"}
              {"}\n\n"}
              <span className="cm">// Jump Game II (LC 45) — Min jumps using implicit BFS levels</span>{"\n"}
              <span className="kw">int</span> <span className="fn">jump</span>(<span className="kw">int</span>[] nums) {"{\n"}
              {"  "}<span className="kw">int</span> jumps = <span className="num">0</span>, curEnd = <span className="num">0</span>, farthest = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; nums.length - <span className="num">1</span>; i++) {"{\n"}
              {"    "}farthest = <span className="type">Math</span>.<span className="fn">max</span>(farthest, i + nums[i]);{"\n"}
              {"    "}<span className="kw">if</span> (i == curEnd) {"{ "}jumps++; curEnd = farthest; {"}\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> jumps;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
