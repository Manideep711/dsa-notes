import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const MI_GROUPS = [
  {
    pattern: "Merge Intervals & Scheduling",
    summary:
      "Sort intervals by start time, then compare each interval's start against the previous merged interval's end.",
    problems: [
      {
        id: "pat-mi-1",
        title: "Q1. Merge Intervals",
        url: "https://leetcode.com/problems/merge-intervals/",
        complexity: "O(N log N) Time / O(N) Space",
        hint: "Sort by start time ascending. Overlap occurs when curr[0] <= prev[1]; merge by setting prev[1] = Math.max(prev[1], curr[1]).",
        approach:
          "Sort intervals by Integer.compare(a[0], b[0]). Maintain a result list starting with intervals[0]. For each subsequent interval, if it overlaps the last interval in result, extend the last interval's end; otherwise append it.",
        code: `class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> res = new ArrayList<>();
        res.add(intervals[0]);
        for (int i = 1; i < intervals.length; i++) {
            int[] last = res.get(res.size() - 1);
            if (intervals[i][0] <= last[1]) {
                last[1] = Math.max(last[1], intervals[i][1]);
            } else {
                res.add(intervals[i]);
            }
        }
        return res.toArray(new int[res.size()][]);
    }
}`,
      },
      {
        id: "pat-mi-2",
        title: "Q2. Insert Interval",
        url: "https://leetcode.com/problems/insert-interval/",
        complexity: "O(N) Time / O(N) Space",
        hint: "Process in three phases: (1) intervals ending before newInterval starts, (2) overlapping intervals merged into newInterval, (3) remaining intervals.",
        approach:
          "Since intervals is already sorted and non-overlapping, add all intervals with end < newInterval[0], then merge all intervals with start <= newInterval[1] by taking min start and max end, append newInterval, and finally append the rest.",
        code: `class Solution {
    public int[][] insert(int[][] intervals, int[] newInterval) {
        List<int[]> res = new ArrayList<>();
        int i = 0, n = intervals.length;
        while (i < n && intervals[i][1] < newInterval[0]) {
            res.add(intervals[i++]);
        }
        while (i < n && intervals[i][0] <= newInterval[1]) {
            newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
            newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
            i++;
        }
        res.add(newInterval);
        while (i < n) {
            res.add(intervals[i++]);
        }
        return res.toArray(new int[res.size()][]);
    }
}`,
      },
      {
        id: "pat-mi-3",
        title: "Q3. Meeting Rooms (Can Attend All Meetings)",
        url: "https://www.geeksforgeeks.org/problems/attend-all-meetings/1",
        complexity: "O(N log N) Time / O(1) Space",
        hint: "Sort meetings by start time. If any meeting starts strictly before the previous meeting ends (arr[i][0] < arr[i - 1][1]), return false.",
        approach:
          "Back-to-back meetings where nextStart == prevEnd are allowed. After sorting by start time, scan adjacent pairs and return false as soon as an overlap arr[i][0] < arr[i - 1][1] is found.",
        code: `class Solution {
    static boolean canAttend(int[][] arr) {
        Arrays.sort(arr, (a, b) -> Integer.compare(a[0], b[0]));
        for (int i = 1; i < arr.length; i++) {
            if (arr[i][0] < arr[i - 1][1]) {
                return false;
            }
        }
        return true;
    }
}`,
      },
      {
        id: "pat-mi-4",
        title: "Q4. Meeting Rooms II (Minimum Meeting Rooms)",
        url: "https://www.geeksforgeeks.org/problems/attend-all-meetings-ii/1",
        complexity: "O(N log N) Time / O(N) Space",
        hint: "Sort meetings by start time and track active end times in a Min-Heap. Reuse the earliest-ending room whenever pq.peek() <= meeting[0].",
        approach:
          "Sort intervals by start time. Maintain a Min-Heap (PriorityQueue) of end times of currently ongoing meetings. For each meeting, if the earliest-ending room finishes at or before the current start (pq.peek() <= start), poll it to reuse the room; then push the current meeting's end time. The heap size at the end equals the minimum rooms required.",
        code: `class Solution {
    public int minMeetingRooms(int[][] intervals) {
        if (intervals == null || intervals.length == 0) return 0;
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int[] meeting : intervals) {
            if (!minHeap.isEmpty() && minHeap.peek() <= meeting[0]) {
                minHeap.poll();
            }
            minHeap.offer(meeting[1]);
        }
        return minHeap.size();
    }
}`,
      },
    ],
  },
];

export const mergeIntervalsPatternTab = {
  id: "patMergeIntervals",
  label: "Merge Intervals",
  colorVar: tokens.accent5,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "miMentalModel",
      labelText: "Pattern 05 · Mental Model",
      labelColor: tokens.accent5,
      title: "Merge Intervals — Mental Model & Invariants",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            Interval problems model ranges <code className="ds-code">[start, end]</code>—such as
            calendar bookings, CPU task schedules, network IP blocks, or range-based data
            compression. A brute-force check tests every pair for overlap in{" "}
            <span className="tc tc-bad">O(n²)</span> time. Sorting all intervals by{" "}
            <strong className="ds-strong">start time</strong> establishes a monotonic left-to-right
            invariant: an interval can only overlap with intervals adjacent to it, reducing the
            entire problem to <span className="tc tc-nlogn">O(n log n)</span> sorting plus a single{" "}
            <span className="tc tc-n">O(n)</span> linear pass.
          </p>

          <div className="callout info">
            <div className="callout-label">When to Use (Signal Clues)</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Input shape:</strong> A list of pairs{" "}
                <code className="ds-code">[start, end]</code> representing time windows, segments,
                or numeric ranges.
              </li>
              <li>
                <strong className="ds-strong">Trigger keywords:</strong>{" "}
                <em>merge, combine, overlap, conflict, meeting, event, calendar, free time</em>.
              </li>
              <li>
                <strong className="ds-strong">Core tasks:</strong> Consolidating overlapping ranges,
                inserting a new range into a sorted schedule, detecting scheduling conflicts, or
                counting peak concurrent intervals (rooms/CPUs).
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Why Sorting by Start Time Eliminates O(n²) Checks</h3>
          <p className="ds-p">
            Consider the unsorted input{" "}
            <code className="ds-code">[1, 4], [6, 7], [3, 5]</code>. Scanning left-to-right without
            sorting compares <code className="ds-code">[1, 4]</code> with{" "}
            <code className="ds-code">[6, 7]</code>, concludes they do not overlap, and emits both.
            When <code className="ds-code">[3, 5]</code> arrives last, a single-pass scan comparing
            only against the previous interval <code className="ds-code">[6, 7]</code> completely
            misses that <code className="ds-code">[3, 5]</code> overlaps{" "}
            <code className="ds-code">[1, 4]</code>!
          </p>
          <p className="ds-p">
            Once sorted by <code className="ds-code">start</code>, the list becomes{" "}
            <code className="ds-code">[1, 4], [3, 5], [6, 7]</code>. Now, if{" "}
            <code className="ds-code">curr</code> does not overlap with{" "}
            <code className="ds-code">next</code> (meaning{" "}
            <code className="ds-code">next.start &gt; curr.end</code>), then by transitivity every
            subsequent interval <code className="ds-code">k</code> has{" "}
            <code className="ds-code">k.start &ge; next.start &gt; curr.end</code>—so{" "}
            <code className="ds-code">curr</code> is permanently finalized and{" "}
            <strong className="ds-strong">you never look back</strong>.
          </p>

          <h3 className="ds-h3">6 Overlap Cases Collapsed to a Single Condition</h3>
          <p className="ds-p">
            For any two arbitrary intervals <code className="ds-code">A</code> and{" "}
            <code className="ds-code">B</code>, there are 6 possible geometric relationships on a
            number line:
          </p>
          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-card-title">Cases Eliminated by Sorting</div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <strong className="ds-strong">1. B completely before A</strong>,{" "}
                <strong className="ds-strong">2. B touches A on left</strong>, and{" "}
                <strong className="ds-strong">3. B overlaps A from left</strong> are all
                impossible once <code className="ds-code">A.start &le; B.start</code>.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">Remaining 3 Cases (A.start &le; B.start)</div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <strong className="ds-strong">4. Disjoint:</strong>{" "}
                <code className="ds-code">B.start &gt; A.end</code> (no merge).
                <br />
                <strong className="ds-strong">5. Partial / Touching:</strong>{" "}
                <code className="ds-code">B.start &le; A.end &lt; B.end</code>.
                <br />
                <strong className="ds-strong">6. Contained:</strong>{" "}
                <code className="ds-code">B.end &le; A.end</code> (e.g.{" "}
                <code className="ds-code">[1, 5]</code> &amp;{" "}
                <code className="ds-code">[2, 3]</code>).
              </p>
            </div>
          </div>

          <div className="callout proof">
            <div className="callout-label">Single Merge Rule</div>
            <p className="ds-p" style={{ marginBottom: 0 }}>
              Because <code className="ds-code">curr.start &le; next.start</code> is guaranteed by
              sorting, <strong className="ds-strong">Cases 5 &amp; 6</strong> collapse into one
              condition: <code className="ds-code">next.start &le; curr.end</code>. The merged
              interval always keeps <code className="ds-code">curr.start</code> and extends its end
              to <code className="ds-code">Math.max(curr.end, next.end)</code>.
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
              <text x="20" y="24" fill="#c4c4cc" fontSize="12" fontWeight="600">
                Sort by Start Time + Merge: [[1,3], [2,6], [8,10], [15,18]]
              </text>

              {/* Number Line */}
              <line x1="30" y1="145" x2="650" y2="145" stroke="#30363d" strokeWidth="2" />
              {[0, 2, 4, 6, 8, 10, 12, 14, 16, 18].map((tick) => {
                const x = 35 + tick * 33;
                return (
                  <g key={tick}>
                    <line x1={x} y1="140" x2={x} y2="150" stroke="#71717a" strokeWidth="1.5" />
                    <text x={x} y="166" fill="#71717a" fontSize="10" textAnchor="middle">
                      {tick}
                    </text>
                  </g>
                );
              })}

              {/* Interval [1, 3] */}
              <rect x="68" y="42" width="66" height="22" rx="5" fill="rgba(244, 63, 94, 0.22)" stroke="#f43f5e" strokeWidth="1.5" />
              <text x="101" y="57" fill="#fda4af" fontSize="11" textAnchor="middle" fontWeight="600">
                [1, 3]
              </text>

              {/* Interval [2, 6] */}
              <rect x="101" y="70" width="132" height="22" rx="5" fill="rgba(59, 130, 246, 0.22)" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="167" y="85" fill="#93c5fd" fontSize="11" textAnchor="middle" fontWeight="600">
                [2, 6] (2 &le; 3: overlap!)
              </text>

              {/* Merged [1, 6] */}
              <rect x="68" y="104" width="165" height="24" rx="5" fill="rgba(16, 185, 129, 0.22)" stroke="#10b981" strokeWidth="2" />
              <text x="150" y="120" fill="#6ee7b7" fontSize="11" textAnchor="middle" fontWeight="700">
                Merged: [1, max(3,6)] = [1, 6]
              </text>

              {/* Interval [8, 10] */}
              <rect x="299" y="104" width="66" height="24" rx="5" fill="rgba(16, 185, 129, 0.16)" stroke="#10b981" strokeWidth="1.5" />
              <text x="332" y="120" fill="#6ee7b7" fontSize="11" textAnchor="middle" fontWeight="600">
                [8, 10]
              </text>
              <text x="266" y="119" fill="#f59e0b" fontSize="10" textAnchor="middle">
                8 &gt; 6
              </text>

              {/* Interval [15, 18] */}
              <rect x="530" y="104" width="99" height="24" rx="5" fill="rgba(16, 185, 129, 0.16)" stroke="#10b981" strokeWidth="1.5" />
              <text x="579" y="120" fill="#6ee7b7" fontSize="11" textAnchor="middle" fontWeight="600">
                [15, 18]
              </text>
              <text x="448" y="119" fill="#f59e0b" fontSize="10" textAnchor="middle">
                15 &gt; 10 (disjoint)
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
      id: "miVariantsDryRun",
      labelText: "Pattern 05 · Variants & Dry Run",
      labelColor: tokens.accent5,
      title: "Variants, Dry Runs & Meeting Rooms",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">1. Sort &amp; Merge (Standard Pattern)</h3>
          <p className="ds-p">
            Sort <code className="ds-code">intervals</code> ascending by{" "}
            <code className="ds-code">start</code>. Seed the result with{" "}
            <code className="ds-code">intervals[0]</code> (or use an in-place write index{" "}
            <code className="ds-code">e = 0</code> on a <code className="ds-code">res[n][2]</code>{" "}
            array and slice with <code className="ds-code">Arrays.copyOfRange(res, 0, e + 1)</code>).
            For every subsequent interval, if <code className="ds-code">curr[0] &le; last[1]</code>,
            extend <code className="ds-code">last[1] = Math.max(last[1], curr[1])</code>; otherwise
            start a new merged interval.
          </p>

          <h3 className="ds-h3">2. 3-Phase Insert Interval — O(n) Without Re-Sorting</h3>
          <p className="ds-p">
            Appending <code className="ds-code">newInterval</code> and re-sorting works in{" "}
            <span className="tc tc-nlogn">O(n log n)</span>, but because the input is{" "}
            <strong className="ds-strong">already sorted and non-overlapping</strong>, a 3-phase
            linear scan finishes in <span className="tc tc-n">O(n)</span> time:
          </p>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">Phase 1 (Strictly Before):</strong> While{" "}
              <code className="ds-code">intervals[i][1] &lt; newInterval[0]</code>, append{" "}
              <code className="ds-code">intervals[i]</code> directly—it ends before{" "}
              <code className="ds-code">newInterval</code> begins.
            </li>
            <li>
              <strong className="ds-strong">Phase 2 (Overlap &amp; Absorb):</strong> While{" "}
              <code className="ds-code">intervals[i][0] &le; newInterval[1]</code>, expand{" "}
              <code className="ds-code">newInterval[0] = Math.min(...)</code> and{" "}
              <code className="ds-code">newInterval[1] = Math.max(...)</code>, then append{" "}
              <code className="ds-code">newInterval</code> once the loop exits.
            </li>
            <li>
              <strong className="ds-strong">Phase 3 (Strictly After):</strong> Append all remaining
              intervals <code className="ds-code">i &lt; n</code> untouched.
            </li>
          </ol>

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
              <text x="20" y="24" fill="#c4c4cc" fontSize="12" fontWeight="600">
                3-Phase Insert Interval: intervals=[[1,2],[3,5],[6,7],[8,10],[12,16]], new=[4,8]
              </text>

              {/* Phase labels */}
              <rect x="20" y="40" width="105" height="20" rx="4" fill="rgba(59, 130, 246, 0.16)" />
              <text x="72" y="54" fill="#93c5fd" fontSize="10" textAnchor="middle" fontWeight="600">
                Phase 1: Before
              </text>

              <rect x="135" y="40" width="320" height="20" rx="4" fill="rgba(244, 63, 94, 0.18)" />
              <text x="295" y="54" fill="#fda4af" fontSize="10" textAnchor="middle" fontWeight="600">
                Phase 2: Overlap &amp; Merge (start &le; 8)
              </text>

              <rect x="465" y="40" width="195" height="20" rx="4" fill="rgba(168, 85, 247, 0.16)" />
              <text x="562" y="54" fill="#d8b4fe" fontSize="10" textAnchor="middle" fontWeight="600">
                Phase 3: Remaining After
              </text>

              {/* Existing intervals row */}
              <rect x="25" y="74" width="60" height="24" rx="5" fill="#18181c" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="55" y="90" fill="#93c5fd" fontSize="11" textAnchor="middle">[1, 2]</text>

              <rect x="135" y="74" width="85" height="24" rx="5" fill="#18181c" stroke="#f43f5e" strokeWidth="1.5" />
              <text x="177" y="90" fill="#fda4af" fontSize="11" textAnchor="middle">[3, 5]</text>

              <rect x="240" y="74" width="75" height="24" rx="5" fill="#18181c" stroke="#f43f5e" strokeWidth="1.5" />
              <text x="277" y="90" fill="#fda4af" fontSize="11" textAnchor="middle">[6, 7]</text>

              <rect x="335" y="74" width="95" height="24" rx="5" fill="#18181c" stroke="#f43f5e" strokeWidth="1.5" />
              <text x="382" y="90" fill="#fda4af" fontSize="11" textAnchor="middle">[8, 10]</text>

              <rect x="490" y="74" width="130" height="24" rx="5" fill="#18181c" stroke="#a855f7" strokeWidth="1.5" />
              <text x="555" y="90" fill="#d8b4fe" fontSize="11" textAnchor="middle">[12, 16]</text>

              {/* newInterval bar */}
              <rect x="175" y="108" width="175" height="22" rx="5" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 2" />
              <text x="262" y="123" fill="#fcd34d" fontSize="11" textAnchor="middle" fontWeight="600">
                newInterval = [4, 8]
              </text>

              {/* Output row */}
              <text x="20" y="158" fill="#71717a" fontSize="11" fontWeight="600">Output:</text>
              <rect x="80" y="142" width="60" height="24" rx="5" fill="rgba(16, 185, 129, 0.16)" stroke="#10b981" strokeWidth="1.5" />
              <text x="110" y="158" fill="#6ee7b7" fontSize="11" textAnchor="middle">[1, 2]</text>

              <rect x="155" y="142" width="275" height="24" rx="5" fill="rgba(16, 185, 129, 0.24)" stroke="#10b981" strokeWidth="2" />
              <text x="292" y="158" fill="#6ee7b7" fontSize="11" textAnchor="middle" fontWeight="700">
                [min(3,4), max(10,8)] = [3, 10]
              </text>

              <rect x="490" y="142" width="130" height="24" rx="5" fill="rgba(16, 185, 129, 0.16)" stroke="#10b981" strokeWidth="1.5" />
              <text x="555" y="158" fill="#6ee7b7" fontSize="11" textAnchor="middle">[12, 16]</text>
            </svg>
          </div>

          <h3 className="ds-h3">3. Meeting Rooms I (Conflict) &amp; Meeting Rooms II (Min Rooms)</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-card-title">Meeting Rooms I — Conflict Check</div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Sort by start time. A person cannot attend all meetings iff any adjacent pair
                strictly overlaps: <code className="ds-code">arr[i][0] &lt; arr[i - 1][1]</code>.
                Back-to-back meetings like <code className="ds-code">[1, 3]</code> and{" "}
                <code className="ds-code">[3, 5]</code> are valid (<code className="ds-code">3 &lt; 3</code>{" "}
                is <code className="ds-code">false</code>).
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">Meeting Rooms II — Min-Heap / Sweep Line</div>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Sort by start time and store active meeting <strong className="ds-strong">end times</strong>{" "}
                in a Min-Heap. If <code className="ds-code">pq.peek() &le; meeting[0]</code>, poll
                the freed room before pushing <code className="ds-code">meeting[1]</code>.
                Alternatively, sort <code className="ds-code">starts[]</code> and{" "}
                <code className="ds-code">ends[]</code> separately and sweep two pointers.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Dry-Run Trace: Merge Intervals on [[1, 4], [6, 7], [3, 5]]</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>Sorted Interval</th>
                <th>Last in Result</th>
                <th>Condition (curr[0] &le; last[1])</th>
                <th>Action &amp; Result State</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Init</td>
                <td>
                  <code className="ds-code">[1, 4]</code>
                </td>
                <td>—</td>
                <td>Seed first interval</td>
                <td>
                  <code className="ds-code">[[1, 4]]</code>
                </td>
              </tr>
              <tr>
                <td>i = 1</td>
                <td>
                  <code className="ds-code">[3, 5]</code>
                </td>
                <td>
                  <code className="ds-code">[1, 4]</code>
                </td>
                <td>
                  <code className="ds-code">3 &le; 4</code> (True)
                </td>
                <td>
                  Update end = <code className="ds-code">max(4, 5) = 5</code> →{" "}
                  <code className="ds-code">[[1, 5]]</code>
                </td>
              </tr>
              <tr>
                <td>i = 2</td>
                <td>
                  <code className="ds-code">[6, 7]</code>
                </td>
                <td>
                  <code className="ds-code">[1, 5]</code>
                </td>
                <td>
                  <code className="ds-code">6 &le; 5</code> (False)
                </td>
                <td>
                  Append new → <code className="ds-code">[[1, 5], [6, 7]]</code>
                </td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    /* ================================================================
       SECTION 3: TEMPLATES & TRICKS
       ================================================================ */
    {
      id: "miTemplatesTricks",
      labelText: "Pattern 05 · Templates",
      labelColor: tokens.accent5,
      title: "Production Templates & Edge-Case Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">Template 1: Merge Intervals (In-Place Write Pointer)</h3>
          <pre className="ds-pre">
            <code>{`Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
int[][] res = new int[intervals.length][2];
int e = 0;
res[0] = intervals[0];

for (int i = 1; i < intervals.length; i++) {
    if (intervals[i][0] <= res[e][1]) {
        res[e][1] = Math.max(res[e][1], intervals[i][1]);
    } else {
        e++;
        res[e] = intervals[i];
    }
}
return Arrays.copyOfRange(res, 0, e + 1);`}</code>
          </pre>

          <h3 className="ds-h3">Template 2: 3-Phase Insert Interval — O(n)</h3>
          <pre className="ds-pre">
            <code>{`List<int[]> res = new ArrayList<>();
int i = 0, n = intervals.length;

// Phase 1: strictly before newInterval
while (i < n && intervals[i][1] < newInterval[0]) {
    res.add(intervals[i++]);
}
// Phase 2: overlapping intervals absorbed into newInterval
while (i < n && intervals[i][0] <= newInterval[1]) {
    newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
    newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
    i++;
}
res.add(newInterval);
// Phase 3: strictly after newInterval
while (i < n) {
    res.add(intervals[i++]);
}
return res.toArray(new int[res.size()][]);`}</code>
          </pre>

          <h3 className="ds-h3">Template 3: Meeting Rooms II (Min-Heap of End Times)</h3>
          <pre className="ds-pre">
            <code>{`Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
PriorityQueue<Integer> minHeap = new PriorityQueue<>();

for (int[] meeting : intervals) {
    // Reuse earliest-finishing room if it ends at or before next start
    if (!minHeap.isEmpty() && minHeap.peek() <= meeting[0]) {
        minHeap.poll();
    }
    minHeap.offer(meeting[1]);
}
return minHeap.size();`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Insights</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">
                  Always use <code className="ds-code">Math.max(curr[1], next[1])</code>:
                </strong>{" "}
                When a wide interval <code className="ds-code">[1, 10]</code> is followed by a
                nested interval <code className="ds-code">[2, 5]</code>, blindly assigning{" "}
                <code className="ds-code">curr[1] = next[1]</code> shrinks the merged range to{" "}
                <code className="ds-code">[1, 5]</code> and loses <code className="ds-code">[5, 10]</code>.
              </li>
              <li>
                <strong className="ds-strong">
                  In-place write pointer <code className="ds-code">e</code>:
                </strong>{" "}
                Instead of allocating an <code className="ds-code">ArrayList&lt;int[]&gt;</code>{" "}
                and converting via <code className="ds-code">toArray</code>, tracking the last
                merged index <code className="ds-code">e</code> and returning{" "}
                <code className="ds-code">Arrays.copyOfRange(res, 0, e + 1)</code> avoids dynamic
                resizing overhead.
              </li>
              <li>
                <strong className="ds-strong">
                  Min-Heap stores end times, not full intervals:
                </strong>{" "}
                In Meeting Rooms II, only the earliest end time matters for deciding whether a room
                becomes free—so <code className="ds-code">PriorityQueue&lt;Integer&gt;</code> is
                all you need.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">
                  Comparator overflow (<code className="ds-code">Integer.compare</code>):
                </strong>{" "}
                Never write <code className="ds-code">(a, b) -&gt; a[0] - b[0]</code>. If{" "}
                <code className="ds-code">a[0] = -2_000_000_000</code> and{" "}
                <code className="ds-code">b[0] = 2_000_000_000</code>, subtraction overflows
                32-bit <code className="ds-code">int</code> and flips the sort order. Always use{" "}
                <code className="ds-code">Integer.compare(a[0], b[0])</code>.
              </li>
              <li>
                <strong className="ds-strong">
                  Touching intervals <code className="ds-code">[1, 5]</code> &amp;{" "}
                  <code className="ds-code">[5, 8]</code>:
                </strong>{" "}
                In <strong className="ds-strong">Merge / Insert Interval</strong>, touching
                endpoints merge into <code className="ds-code">[1, 8]</code> (use{" "}
                <code className="ds-code">&lt;=</code>). In{" "}
                <strong className="ds-strong">Meeting Rooms I &amp; II</strong>, back-to-back
                meetings do <em>not</em> conflict and reuse the same room (use strict{" "}
                <code className="ds-code">&lt;</code> for conflict,{" "}
                <code className="ds-code">&lt;=</code> for room reuse).
              </li>
              <li>
                <strong className="ds-strong">Empty input in Insert Interval:</strong> When{" "}
                <code className="ds-code">intervals</code> is empty (<code className="ds-code">n == 0</code>),
                Phases 1 and 3 skip cleanly and <code className="ds-code">newInterval</code> is
                returned as a 1-element array.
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
      id: "miProblems",
      labelText: "Pattern 05 · Canonical",
      labelColor: tokens.accent5,
      title: "Merge Intervals — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={MI_GROUPS} accent={tokens.accent5} />,
    },
  ],
};
