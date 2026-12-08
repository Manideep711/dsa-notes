import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const BS_GROUPS = [
  {
    pattern: "Binary Search — Classic, Rotated & Answer Space",
    summary:
      "Halve the search space each step whenever the array is sorted or a feasibility predicate is monotonic over a numeric range.",
    problems: [
      {
        id: "pat-bs-1",
        title: "Q1. Binary Search",
        url: "https://leetcode.com/problems/binary-search/",
        complexity: "O(log N) Time / O(1) Space",
        hint: "Compute mid = low + (high - low) / 2 to avoid overflow, then discard the half that cannot contain target.",
        approach:
          "Maintain inclusive bounds [low, high]. While low <= high, compare nums[mid] with target: return mid if equal, move low = mid + 1 if smaller, or high = mid - 1 if larger.",
        code: `class Solution {
    public int search(int[] nums, int target) {
        int low = 0, high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }
}`,
      },
      {
        id: "pat-bs-2",
        title: "Q2. Search a 2D Matrix",
        url: "https://leetcode.com/problems/search-a-2d-matrix/",
        complexity: "O(log(M * N)) Time / O(1) Space",
        hint: "Treat the M x N matrix as a single sorted 1D array of length M * N. Index mid maps to row = mid / N and col = mid % N.",
        approach:
          "Run standard binary search over [0, m * n - 1]. Convert mid to 2D coordinates via matrix[mid / n][mid % n] and compare against target.",
        code: `class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        int m = matrix.length, n = matrix[0].length;
        int low = 0, high = m * n - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            int val = matrix[mid / n][mid % n];
            if (val == target) return true;
            if (val < target) low = mid + 1;
            else high = mid - 1;
        }
        return false;
    }
}`,
      },
      {
        id: "pat-bs-3",
        title: "Q3. Search in Rotated Sorted Array",
        url: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
        complexity: "O(log N) Time / O(1) Space",
        hint: "At least one half [low..mid] or [mid..high] is guaranteed to be sorted. Identify the sorted half and check if target lies inside it.",
        approach:
          "If nums[low] <= nums[mid], the left half is sorted; check if target is in [nums[low], nums[mid]) to go left, else go right. Otherwise the right half [mid..high] is sorted; check (nums[mid], nums[high]] to go right, else go left.",
        code: `class Solution {
    public int search(int[] nums, int target) {
        int low = 0, high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            if (nums[low] <= nums[mid]) {
                if (target >= nums[low] && target < nums[mid]) high = mid - 1;
                else low = mid + 1;
            } else {
                if (target > nums[mid] && target <= nums[high]) low = mid + 1;
                else high = mid - 1;
            }
        }
        return -1;
    }
}`,
      },
      {
        id: "pat-bs-4",
        title: "Q4. Capacity To Ship Packages Within D Days",
        url: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
        complexity: "O(N log(Sum)) Time / O(1) Space",
        hint: "The answer lies between max(weights) and sum(weights). Binary search the minimum capacity C for which greedy day simulation needs <= days.",
        approach:
          "Set low = max weight (minimum possible capacity) and high = sum of all weights. For each mid capacity, greedily pack weights in order and count days needed. If daysNeeded <= days, record ans = mid and try smaller (high = mid - 1); else low = mid + 1.",
        code: `class Solution {
    public int shipWithinDays(int[] weights, int days) {
        int low = 0, high = 0;
        for (int w : weights) {
            low = Math.max(low, w);
            high += w;
        }
        int ans = high;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (canShip(weights, days, mid)) {
                ans = mid;
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return ans;
    }

    private boolean canShip(int[] weights, int days, int cap) {
        int usedDays = 1, curr = 0;
        for (int w : weights) {
            if (curr + w > cap) {
                usedDays++;
                curr = 0;
            }
            curr += w;
        }
        return usedDays <= days;
    }
}`,
      },
    ],
  },
];

export const binarySearchPatternTab = {
  id: "patBinarySearch",
  label: "Binary Search",
  colorVar: tokens.accent,
  sections: [
    {
      id: "bsMentalModel",
      labelText: "Pattern 06",
      labelColor: tokens.accent,
      title: "Binary Search — Mental Model & Monotonicity",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            A linear scan inspects elements one by one in{" "}
            <span className="tc tc-n">O(N)</span> time. Binary search is a{" "}
            <strong className="ds-strong">divide-and-conquer</strong>{" "}
            strategy—effectively a <em>smart brute force</em>—that probes the
            midpoint of a candidate range and discards half of the remaining
            possibilities on every check:{" "}
            <code className="ds-code">N → N/2 → N/4 → … → 1</code>. That cuts
            runtime to <span className="tc tc-log">O(log₂ N)</span> while
            working in-place with <span className="tc tc-1">O(1)</span> extra
            space.
          </p>

          <p className="ds-p">
            Binary search does <strong className="ds-strong">not</strong>{" "}
            require a literal sorted array—it requires a{" "}
            <strong className="ds-strong">monotonic predicate</strong>. If a
            boolean condition <code className="ds-code">P(x)</code> transitions
            from <code className="ds-code">F, F, F, T, T, T</code> (or{" "}
            <code className="ds-code">T, T, T, F, F, F</code>) without ever
            flipping back, testing <code className="ds-code">P(mid)</code>{" "}
            tells you with 100% certainty which side holds the exact boundary.
          </p>

          <div className="callout info">
            <div className="callout-label">When to Use (Signal Clues)</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Sorted or Rotated Array:</strong>{" "}
                Find a target, lower/upper bound, or first/last occurrence in{" "}
                <span className="tc tc-log">O(log N)</span>. Even after rotation,
                at least one half <code className="ds-code">[low..mid]</code> or{" "}
                <code className="ds-code">[mid..high]</code> remains sorted.
              </li>
              <li>
                <strong className="ds-strong">Sorted 2D Matrix:</strong> Rows
                are sorted and each row&apos;s first element exceeds the
                previous row&apos;s last—map a virtual 1D index{" "}
                <code className="ds-code">mid</code> via{" "}
                <code className="ds-code">row = mid / cols</code> and{" "}
                <code className="ds-code">col = mid % cols</code>.
              </li>
              <li>
                <strong className="ds-strong">Binary Search on Answer:</strong>{" "}
                Asked for the <em>minimum possible</em> or{" "}
                <em>maximum possible</em> value X (minimum ship capacity,
                minimum eating speed, minimum days, largest minimum distance)
                where <code className="ds-code">canDo(X)</code> flips
                monotonically from <code className="ds-code">false</code> to{" "}
                <code className="ds-code">true</code>.
              </li>
              <li>
                <strong className="ds-strong">Numeric Range / Oracle:</strong>{" "}
                Guess a hidden number or find the{" "}
                <code className="ds-code">firstBadVersion</code> within{" "}
                <code className="ds-code">[1, N]</code> using a custom check.
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Search Space vs. Answer Space</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <h4>1. Search Space (Index Bounds)</h4>
              <p>
                Bounds are indices <code className="ds-code">[0, n - 1]</code>{" "}
                (or <code className="ds-code">[0, m * n - 1]</code> in a 2D
                grid). You compare <code className="ds-code">nums[mid]</code>{" "}
                directly against <code className="ds-code">target</code>. Each
                step is <span className="tc tc-1">O(1)</span>, giving{" "}
                <span className="tc tc-log">O(log N)</span> total time.
              </p>
            </div>
            <div className="prop-card">
              <h4>2. Answer Space (Value Bounds)</h4>
              <p>
                Bounds are problem values{" "}
                <code className="ds-code">[minAns, maxAns]</code> (e.g.,{" "}
                <code className="ds-code">[max(weights), sum(weights)]</code>).
                Each probe runs an <span className="tc tc-n">O(N)</span>{" "}
                feasibility check <code className="ds-code">canDo(mid)</code>,
                giving <span className="tc tc-nlogn">O(N log Range)</span>{" "}
                total time.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">
            Monotonic Predicate (<code className="ds-code">F, F, F, T, T, T</code>) &amp; Halving
          </h3>
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 185"
              style={{
                width: "100%",
                maxWidth: 680,
                background: "#0d1117",
                borderRadius: 10,
                display: "block",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="20" y="22" fill="#94a3b8" fontSize="11" fontWeight="700">
                Monotonic Predicate P(x): find first TRUE (minimum feasible X)
              </text>

              {[
                { idx: 0, val: "4", p: "F", color: "#ef4444", bg: "#2a1215" },
                { idx: 1, val: "5", p: "F", color: "#ef4444", bg: "#2a1215" },
                { idx: 2, val: "6", p: "T*", color: "#10b981", bg: "#064e3b", ans: true },
                { idx: 3, val: "7", p: "T", color: "#10b981", bg: "#0b2e26" },
                { idx: 4, val: "8", p: "T", color: "#10b981", bg: "#0b2e26" },
                { idx: 5, val: "9", p: "T", color: "#10b981", bg: "#0b2e26" },
              ].map((cell, i) => {
                const x = 20 + i * 64;
                return (
                  <g key={cell.idx}>
                    <rect
                      x={x}
                      y={34}
                      width={54}
                      height={44}
                      rx={6}
                      fill={cell.bg}
                      stroke={cell.ans ? "#f59e0b" : cell.color}
                      strokeWidth={cell.ans ? 2.2 : 1.2}
                    />
                    <text
                      x={x + 27}
                      y={53}
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="13"
                      fontWeight="700"
                    >
                      {cell.val}
                    </text>
                    <text
                      x={x + 27}
                      y={70}
                      textAnchor="middle"
                      fill={cell.color}
                      fontSize="11"
                      fontWeight="700"
                    >
                      {cell.p}
                    </text>
                  </g>
                );
              })}

              <text x="175" y="95" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="700">
                ▲ First T (ans = 6)
              </text>

              <text x="20" y="122" fill="#94a3b8" fontSize="10.5" fontWeight="600">
                Rule: If P(mid) == true → save ans = mid, shrink left (high = mid - 1)
              </text>
              <text x="20" y="140" fill="#94a3b8" fontSize="10.5" fontWeight="600">
                Rule: If P(mid) == false → discard left half (low = mid + 1)
              </text>
              <text x="20" y="164" fill="#3b82f6" fontSize="10" fontWeight="600">
                Classic Target: nums[mid] == target? return mid : (nums[mid] &lt; target ? low=mid+1 : high=mid-1)
              </text>

              <rect
                x="422"
                y="26"
                width="238"
                height="136"
                rx={8}
                fill="#161b22"
                stroke="#30363d"
              />
              <text x="438" y="48" fill="#f59e0b" fontSize="11" fontWeight="700">
                Two Search Modes
              </text>
              <text x="438" y="70" fill="#cbd5e1" fontSize="10">
                1) Index Space: [0 .. n-1]
              </text>
              <text x="438" y="86" fill="#94a3b8" fontSize="9.5">
                O(1) check → O(log N)
              </text>
              <text x="438" y="112" fill="#cbd5e1" fontSize="10">
                2) Answer Space: [min .. max]
              </text>
              <text x="438" y="128" fill="#94a3b8" fontSize="9.5">
                O(N) check → O(N log Range)
              </text>
              <text x="438" y="150" fill="#10b981" fontSize="10" fontWeight="600">
                Extra Space: O(1) in-place
              </text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "bsVariantsDryRun",
      labelText: "Variants & Trace",
      labelColor: tokens.accent,
      title: "Binary Search — Core Variants & Dry Runs",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">1. Exact Target (Classic Sorted Array)</h3>
          <p className="ds-p">
            Given <code className="ds-code">nums = [-1, 0, 3, 5, 9, 12]</code>{" "}
            and <code className="ds-code">target = 9</code>: start with{" "}
            <code className="ds-code">low = 0, high = 5</code>. Probe{" "}
            <code className="ds-code">mid = 2</code> (
            <code className="ds-code">nums[2] = 3 &lt; 9</code>), so discard{" "}
            <code className="ds-code">[0..2]</code> via{" "}
            <code className="ds-code">low = 3</code>. Next{" "}
            <code className="ds-code">mid = 4</code> (
            <code className="ds-code">nums[4] = 9 == target</code>) → return{" "}
            <code className="ds-code">4</code>. If the loop finishes without a
            match, return <code className="ds-code">-1</code>.
          </p>

          <h3 className="ds-h3">2. Lower Bound &amp; Upper Bound</h3>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Lower Bound:</strong> First index{" "}
              <code className="ds-code">i</code> where{" "}
              <code className="ds-code">nums[i] &gt;= target</code>. Initialize{" "}
              <code className="ds-code">ans = n</code>; whenever{" "}
              <code className="ds-code">nums[mid] &gt;= target</code>, record{" "}
              <code className="ds-code">ans = mid</code> and shrink left (
              <code className="ds-code">high = mid - 1</code>).
            </li>
            <li>
              <strong className="ds-strong">Upper Bound:</strong> First index{" "}
              <code className="ds-code">i</code> where{" "}
              <code className="ds-code">nums[i] &gt; target</code>. Identical
              logic with strict <code className="ds-code">&gt;</code>. Together,{" "}
              <code className="ds-code">[lowerBound, upperBound - 1]</code>{" "}
              gives the exact first and last occurrence of{" "}
              <code className="ds-code">target</code>.
            </li>
          </ul>

          <h3 className="ds-h3">3. Rotated Sorted Array</h3>
          <p className="ds-p">
            In <code className="ds-code">nums = [4, 5, 6, 7, 0, 1, 2]</code>,
            the array consists of two sorted segments:{" "}
            <code className="ds-code">[4, 5, 6, 7]</code> and{" "}
            <code className="ds-code">[0, 1, 2]</code>. At any{" "}
            <code className="ds-code">mid</code>,{" "}
            <strong className="ds-strong">at least one half is sorted</strong>:
          </p>
          <ul className="ds-ul">
            <li>
              If <code className="ds-code">nums[low] &lt;= nums[mid]</code>, the
              left half <code className="ds-code">[low..mid]</code> is sorted.
              Check if{" "}
              <code className="ds-code">
                nums[low] &lt;= target &amp;&amp; target &lt; nums[mid]
              </code>
              ; if yes, <code className="ds-code">high = mid - 1</code>, else{" "}
              <code className="ds-code">low = mid + 1</code>.
            </li>
            <li>
              Otherwise, the right half <code className="ds-code">[mid..high]</code>{" "}
              is sorted. Check if{" "}
              <code className="ds-code">
                nums[mid] &lt; target &amp;&amp; target &lt;= nums[high]
              </code>
              ; if yes, <code className="ds-code">low = mid + 1</code>, else{" "}
              <code className="ds-code">high = mid - 1</code>.
            </li>
          </ul>

          <h3 className="ds-h3">4. 2D Matrix Virtual Flattening</h3>
          <p className="ds-p">
            Instead of scanning rows in <span className="tc tc-n">O(M)</span> or
            binary searching each row in{" "}
            <span className="tc tc-nlogn">O(M log N)</span>, treat an{" "}
            <code className="ds-code">m × n</code> matrix as a single sorted 1D
            array of indices <code className="ds-code">[0, m * n - 1]</code>.
            Each row holds <code className="ds-code">cols = n</code> elements,
            so linear index <code className="ds-code">mid</code> maps directly
            to <code className="ds-code">row = mid / cols</code> and{" "}
            <code className="ds-code">col = mid % cols</code> in{" "}
            <span className="tc tc-log">O(log(M * N))</span> time.
          </p>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 185"
              style={{
                width: "100%",
                maxWidth: 680,
                background: "#0d1117",
                borderRadius: 10,
                display: "block",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="20" y="22" fill="#f59e0b" fontSize="11" fontWeight="700">
                2D Matrix (3x4): mid = 5 → row = 5/4 = 1, col = 5%4 = 1
              </text>
              {[
                ["1", "3", "5", "7"],
                ["10", "11", "16", "20"],
                ["23", "30", "34", "60"],
              ].map((row, r) =>
                row.map((val, c) => {
                  const x = 20 + c * 60;
                  const y = 34 + r * 42;
                  const isMid = r === 1 && c === 1;
                  return (
                    <g key={`${r}-${c}`}>
                      <rect
                        x={x}
                        y={y}
                        width={52}
                        height={34}
                        rx={5}
                        fill={isMid ? "#064e3b" : "#161b22"}
                        stroke={isMid ? "#10b981" : "#30363d"}
                        strokeWidth={isMid ? 2 : 1}
                      />
                      <text
                        x={x + 26}
                        y={y + 21}
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="12"
                        fontWeight="700"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })
              )}
              <text x="20" y="172" fill="#94a3b8" fontSize="10">
                Index range: [0 .. m*n-1] = [0 .. 11] | O(log(M*N))
              </text>

              <line x1="286" y1="16" x2="286" y2="172" stroke="#30363d" strokeDasharray="4 4" />

              <text x="306" y="22" fill="#3b82f6" fontSize="11" fontWeight="700">
                Rotated Array: nums[low] &lt;= nums[mid]?
              </text>
              {[
                { val: "4", role: "low", color: "#10b981" },
                { val: "5", role: "", color: "#10b981" },
                { val: "6", role: "", color: "#10b981" },
                { val: "7", role: "mid", color: "#f59e0b" },
                { val: "0", role: "tgt", color: "#ef4444" },
                { val: "1", role: "", color: "#334155" },
                { val: "2", role: "high", color: "#3b82f6" },
              ].map((b, i) => {
                const x = 306 + i * 52;
                return (
                  <g key={i}>
                    <rect
                      x={x}
                      y={42}
                      width={44}
                      height={36}
                      rx={6}
                      fill="#161b22"
                      stroke={b.color}
                      strokeWidth={b.role ? 2 : 1}
                    />
                    <text
                      x={x + 22}
                      y={64}
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="12.5"
                      fontWeight="700"
                    >
                      {b.val}
                    </text>
                    {b.role && (
                      <text
                        x={x + 22}
                        y={94}
                        textAnchor="middle"
                        fill={b.color}
                        fontSize="10"
                        fontWeight="600"
                      >
                        {b.role}
                      </text>
                    )}
                  </g>
                );
              })}
              <text x="306" y="122" fill="#10b981" fontSize="10" fontWeight="600">
                Left [4..7] is sorted (4 &lt;= 7)
              </text>
              <text x="306" y="140" fill="#cbd5e1" fontSize="10">
                target=0 not in [4, 7) → go right (low = mid+1)
              </text>
              <text x="306" y="160" fill="#94a3b8" fontSize="10">
                Next window: [0, 1, 2] → finds 0 at idx 4
              </text>
            </svg>
          </div>

          <h3 className="ds-h3">
            5. Binary Search on Answer — Dry Run (Ship Packages{" "}
            <code className="ds-code">weights = [3, 2, 2, 4, 1, 4], days = 3</code>)
          </h3>
          <p className="ds-p">
            Minimum capacity must carry the heaviest single package:{" "}
            <code className="ds-code">low = max(weights) = 4</code>. Maximum
            capacity ships everything in 1 day:{" "}
            <code className="ds-code">high = sum(weights) = 16</code>. (For{" "}
            <em>Koko Eating Bananas</em>, the analogous bounds are{" "}
            <code className="ds-code">low = 1</code> and{" "}
            <code className="ds-code">high = max(piles)</code>.)
          </p>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Probe</th>
                <th>low</th>
                <th>high</th>
                <th>mid</th>
                <th>Greedy Day Packing</th>
                <th>usedDays &lt;= 3?</th>
                <th>ans</th>
                <th>Next Move</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>4</td>
                <td>16</td>
                <td>10</td>
                <td>
                  <code className="ds-code">[3,2,2]</code>,{" "}
                  <code className="ds-code">[4,1]</code>,{" "}
                  <code className="ds-code">[4]</code> (3d)
                </td>
                <td>Yes (3 &lt;= 3)</td>
                <td>10</td>
                <td>
                  <code className="ds-code">high = 9</code>
                </td>
              </tr>
              <tr>
                <td>2</td>
                <td>4</td>
                <td>9</td>
                <td>6</td>
                <td>
                  <code className="ds-code">[3,2]</code>,{" "}
                  <code className="ds-code">[2,4]</code>,{" "}
                  <code className="ds-code">[1,4]</code> (3d)
                </td>
                <td>Yes (3 &lt;= 3)</td>
                <td>6</td>
                <td>
                  <code className="ds-code">high = 5</code>
                </td>
              </tr>
              <tr>
                <td>3</td>
                <td>4</td>
                <td>5</td>
                <td>4</td>
                <td>
                  <code className="ds-code">[3]</code>,{" "}
                  <code className="ds-code">[2,2]</code>,{" "}
                  <code className="ds-code">[4]</code>,{" "}
                  <code className="ds-code">[1]</code>,{" "}
                  <code className="ds-code">[4]</code> (5d)
                </td>
                <td>No (5 &gt; 3)</td>
                <td>6</td>
                <td>
                  <code className="ds-code">low = 5</code>
                </td>
              </tr>
              <tr>
                <td>4</td>
                <td>5</td>
                <td>5</td>
                <td>5</td>
                <td>
                  <code className="ds-code">[3,2]</code>,{" "}
                  <code className="ds-code">[2]</code>,{" "}
                  <code className="ds-code">[4,1]</code>,{" "}
                  <code className="ds-code">[4]</code> (4d)
                </td>
                <td>No (4 &gt; 3)</td>
                <td>6</td>
                <td>
                  <code className="ds-code">low = 6 &gt; high</code> → return{" "}
                  <strong className="ds-strong">6</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
    {
      id: "bsTemplatesTricks",
      labelText: "Templates & Edge Cases",
      labelColor: tokens.accent,
      title: "Binary Search — Production Java Templates & Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Exact Target Template</h3>
          <pre className="ds-pre">
            <code>{`int searchExact(int[] nums, int target) {
    int low = 0, high = nums.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`}</code>
          </pre>

          <h3 className="ds-h3">2. Lower Bound &amp; Upper Bound Template</h3>
          <pre className="ds-pre">
            <code>{`// First index i where nums[i] >= target (use '>' for upperBound)
int lowerBound(int[] nums, int target) {
    int low = 0, high = nums.length - 1;
    int ans = nums.length;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] >= target) {
            ans = mid;       // candidate found, try further left
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return ans;
}`}</code>
          </pre>

          <h3 className="ds-h3">3. Rotated Sorted Array Template</h3>
          <pre className="ds-pre">
            <code>{`int searchRotated(int[] nums, int target) {
    int low = 0, high = nums.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        if (nums[low] <= nums[mid]) {
            if (target >= nums[low] && target < nums[mid]) high = mid - 1;
            else low = mid + 1;
        } else {
            if (target > nums[mid] && target <= nums[high]) low = mid + 1;
            else high = mid - 1;
        }
    }
    return -1;
}`}</code>
          </pre>

          <h3 className="ds-h3">4. 2D Matrix Virtual Flattening Template</h3>
          <pre className="ds-pre">
            <code>{`boolean searchMatrix(int[][] matrix, int target) {
    int rows = matrix.length, cols = matrix[0].length;
    int low = 0, high = rows * cols - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        int val = matrix[mid / cols][mid % cols];
        if (val == target) return true;
        if (val < target) low = mid + 1;
        else high = mid - 1;
    }
    return false;
}`}</code>
          </pre>

          <h3 className="ds-h3">5. Binary Search on Answer Template</h3>
          <pre className="ds-pre">
            <code>{`int minFeasible(int[] weights, int days) {
    int low = 0, high = 0;
    for (int w : weights) {
        low = Math.max(low, w);
        high += w;
    }
    int ans = high;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (canShip(weights, days, mid)) {
            ans = mid;       // feasible: record and push left for minimum
            high = mid - 1;  // (for maximum feasible, use low = mid + 1)
        } else {
            low = mid + 1;
        }
    }
    return ans;
}`}</code>
          </pre>

          <h3 className="ds-h3">Complexity Summary</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Variant</th>
                <th>Time</th>
                <th>Space</th>
                <th>Key Invariant</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Exact / Lower / Upper Bound</td>
                <td>
                  <span className="tc tc-log">O(log N)</span>
                </td>
                <td>
                  <span className="tc tc-1">O(1)</span>
                </td>
                <td>Array is globally sorted</td>
              </tr>
              <tr>
                <td>Rotated Sorted Array</td>
                <td>
                  <span className="tc tc-log">O(log N)</span>
                </td>
                <td>
                  <span className="tc tc-1">O(1)</span>
                </td>
                <td>At least one half around mid is sorted</td>
              </tr>
              <tr>
                <td>Sorted 2D Matrix</td>
                <td>
                  <span className="tc tc-log">O(log(M * N))</span>
                </td>
                <td>
                  <span className="tc tc-1">O(1)</span>
                </td>
                <td>
                  <code className="ds-code">row = mid / cols</code>,{" "}
                  <code className="ds-code">col = mid % cols</code>
                </td>
              </tr>
              <tr>
                <td>Answer Space (Ship / Koko)</td>
                <td>
                  <span className="tc tc-nlogn">O(N log Range)</span>
                </td>
                <td>
                  <span className="tc tc-1">O(1)</span>
                </td>
                <td>Monotonic feasibility predicate</td>
              </tr>
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">Pro Tricks &amp; Shortcuts</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Record-and-Shrink (<code className="ds-code">ans = mid</code>):</strong>{" "}
                Pair <code className="ds-code">while (low &lt;= high)</code>{" "}
                with an explicit <code className="ds-code">ans = mid</code>{" "}
                variable. That eliminates off-by-one ambiguity between{" "}
                <code className="ds-code">high = mid</code> and{" "}
                <code className="ds-code">high = mid - 1</code>.
              </li>
              <li>
                <strong className="ds-strong">Answer-Space Bounds Cheat Sheet:</strong>{" "}
                For <em>Ship Packages</em>, use{" "}
                <code className="ds-code">[max(weights), sum(weights)]</code>;
                for <em>Koko Eating Bananas</em>, use{" "}
                <code className="ds-code">[1, max(piles)]</code> with ceiling
                division <code className="ds-code">(p + mid - 1) / mid</code>.
              </li>
              <li>
                <strong className="ds-strong">Rotated Array with Duplicates (LC 81):</strong>{" "}
                If{" "}
                <code className="ds-code">
                  nums[low] == nums[mid] &amp;&amp; nums[mid] == nums[high]
                </code>
                , you cannot tell which half is sorted—shrink both ends (
                <code className="ds-code">low++</code>,{" "}
                <code className="ds-code">high--</code>) and continue.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Common Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">
                  Integer overflow in <code className="ds-code">(low + high) / 2</code>:
                </strong>{" "}
                When <code className="ds-code">low + high</code> exceeds{" "}
                <code className="ds-code">2³¹ - 1</code>, it overflows to a
                negative index. Always write{" "}
                <code className="ds-code">low + (high - low) / 2</code>.
              </li>
              <li>
                <strong className="ds-strong">
                  <code className="ds-code">low &lt;= high</code> vs{" "}
                  <code className="ds-code">low &lt; high</code>:
                </strong>{" "}
                With <code className="ds-code">low &lt;= high</code>, both
                branches must strictly move past <code className="ds-code">mid</code>{" "}
                (<code className="ds-code">mid + 1</code> or{" "}
                <code className="ds-code">mid - 1</code>) or you risk an
                infinite loop when <code className="ds-code">low == high</code>.
                With <code className="ds-code">low &lt; high</code> and{" "}
                <code className="ds-code">high = mid</code>, return{" "}
                <code className="ds-code">low</code> on exit.
              </li>
              <li>
                <strong className="ds-strong">
                  2D matrix <code className="ds-code">rows</code> vs{" "}
                  <code className="ds-code">cols</code> mix-up:
                </strong>{" "}
                Always divide and modulo by column count{" "}
                <code className="ds-code">cols = matrix[0].length</code>, never
                row count <code className="ds-code">rows</code>.
              </li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "bsProblems",
      labelText: "Canonical",
      labelColor: tokens.accent,
      title: "Binary Search — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={BS_GROUPS} accent={tokens.accent} />,
    },
  ],
};
