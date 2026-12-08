import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const KWAY_PROBLEMS = [
  {
    pattern: "K-way Merge",
    summary:
      "Keep a Min-Heap of size K holding the current frontier element from each sorted sequence; pop the global minimum and advance that sequence's pointer.",
    problems: [
      {
        id: "pat-kw-1",
        title: "Merge K Sorted Arrays",
        url: "https://www.geeksforgeeks.org/problems/merge-k-sorted-arrays/1",
        complexity: "O(N log K) time · O(K) space",
        hint: "Push {value, arrayIndex, elementIndex} for the 0th element of each non-empty array into a Min-Heap.",
        approach:
          "Seed a Min-Heap with the first element of each of the K arrays. Repeatedly poll the smallest entry, append its value to the output, and push the next element from the same array if one exists.",
        code: `class Solution {
    public static ArrayList<Integer> mergeKArrays(int[][] arr, int K) {
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int i = 0; i < K; i++) {
            if (arr[i].length > 0) pq.offer(new int[]{arr[i][0], i, 0});
        }
        ArrayList<Integer> res = new ArrayList<>();
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            res.add(cur[0]);
            int r = cur[1], c = cur[2];
            if (c + 1 < arr[r].length) {
                pq.offer(new int[]{arr[r][c + 1], r, c + 1});
            }
        }
        return res;
    }
}`,
      },
      {
        id: "pat-kw-2",
        title: "23. Merge k Sorted Lists",
        url: "https://leetcode.com/problems/merge-k-sorted-lists/",
        complexity: "O(N log K) time · O(K) space",
        hint: "Store ListNode references directly in a Min-Heap ordered by node.val, and push node.next after polling.",
        approach:
          "Add every non-null list head into a Min-Heap. Attach a dummy head, repeatedly poll the smallest ListNode, link it to tail.next, and if node.next != null push node.next.",
        code: `class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> Integer.compare(a.val, b.val));
        for (ListNode head : lists) {
            if (head != null) pq.offer(head);
        }
        ListNode dummy = new ListNode(0), tail = dummy;
        while (!pq.isEmpty()) {
            ListNode cur = pq.poll();
            tail.next = cur;
            tail = cur;
            if (cur.next != null) pq.offer(cur.next);
        }
        return dummy.next;
    }
}`,
      },
      {
        id: "pat-kw-3",
        title: "373. Find K Pairs with Smallest Sums",
        url: "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/",
        complexity: "O(K log K) time · O(K) space",
        hint: "Seed the Min-Heap with (nums1[i], nums2[0]) for i in [0, min(n1, k)) so you only advance the second index j -> j + 1 and never generate duplicate pairs.",
        approach:
          "Push {nums1[i] + nums2[0], i, 0} for i = 0..min(nums1.length, k) - 1. Pop up to K times; after popping (i, j), push (i, j + 1) if j + 1 < nums2.length.",
        code: `class Solution {
    public List<List<Integer>> kSmallestPairs(int[] nums1, int[] nums2, int k) {
        List<List<Integer>> res = new ArrayList<>();
        if (nums1.length == 0 || nums2.length == 0 || k == 0) return res;
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int i = 0; i < Math.min(nums1.length, k); i++) {
            pq.offer(new int[]{nums1[i] + nums2[0], i, 0});
        }
        while (k-- > 0 && !pq.isEmpty()) {
            int[] cur = pq.poll();
            int i = cur[1], j = cur[2];
            res.add(Arrays.asList(nums1[i], nums2[j]));
            if (j + 1 < nums2.length) {
                pq.offer(new int[]{nums1[i] + nums2[j + 1], i, j + 1});
            }
        }
        return res;
    }
}`,
      },
      {
        id: "pat-kw-4",
        title: "632. Smallest Range Covering Elements from K Lists",
        url: "https://leetcode.com/problems/smallest-range-covering-elements-from-k-lists/",
        complexity: "O(N log K) time · O(K) space",
        hint: "Track the current maximum across the K heap elements while popping the minimum from the Min-Heap.",
        approach:
          "Insert the 0th element of all K lists into a Min-Heap while tracking maxVal. In each step, pop minVal; [minVal, maxVal] is a valid range covering all K lists. Advance that list's pointer and update maxVal until any list is exhausted.",
        code: `class Solution {
    public int[] smallestRange(List<List<Integer>> nums) {
        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        int maxVal = Integer.MIN_VALUE;
        for (int i = 0; i < nums.size(); i++) {
            int v = nums.get(i).get(0);
            pq.offer(new int[]{v, i, 0});
            maxVal = Math.max(maxVal, v);
        }
        int bestL = 0, bestR = Integer.MAX_VALUE;
        while (pq.size() == nums.size()) {
            int[] cur = pq.poll();
            int minVal = cur[0], r = cur[1], c = cur[2];
            if (maxVal - minVal < bestR - bestL) {
                bestL = minVal;
                bestR = maxVal;
            }
            if (c + 1 < nums.get(r).size()) {
                int nextVal = nums.get(r).get(c + 1);
                pq.offer(new int[]{nextVal, r, c + 1});
                maxVal = Math.max(maxVal, nextVal);
            }
        }
        return new int[]{bestL, bestR};
    }
}`,
      },
    ],
  },
];

export const kwayMergePatternTab = {
  id: "kwayMerge",
  label: "K-way Merge",
  colorVar: tokens.accent4,
  sections: [
    /* ================================================================
       SECTION 1 — MENTAL MODEL
    ================================================================ */
    {
      id: "kwayMentalModel",
      labelText: "Pattern 13 · Mental Model",
      labelColor: tokens.accent4,
      title: "Mental Model & O(N log K) Frontier Invariant",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            <strong className="ds-strong">K-way Merge</strong> generalizes the classic 2-way merge step of Merge Sort
            to <code className="ds-code">K</code> already-sorted sequences (arrays, linked lists, matrix rows, or
            virtual pair sums). Instead of scanning all <code className="ds-code">K</code> list heads on every output
            element (<span className="tc tc-bad">O(N &middot; K)</span>) or dumping all{" "}
            <code className="ds-code">N</code> elements into a heap upfront (
            <span className="tc tc-bad">O(N log N)</span>), we maintain a{" "}
            <strong className="ds-strong">Min-Heap of size at most K</strong> holding only the{" "}
            <em>current frontier</em>—one unconsumed minimum element from each active sequence.
          </p>

          <div className="callout proof">
            <div className="callout-label">The Frontier Invariant</div>
            <p className="ds-p" style={{ margin: 0 }}>
              Because every sequence <code className="ds-code">S_i</code> is sorted in non-decreasing order, its
              head <code className="ds-code">S_i[ptr_i]</code> is the smallest remaining element in{" "}
              <code className="ds-code">S_i</code>. Therefore, the global minimum across all{" "}
              <code className="ds-code">N</code> remaining elements <em>must</em> be the minimum of those{" "}
              <code className="ds-code">K</code> frontier heads. Polling the heap root takes{" "}
              <span className="tc tc-log">O(log K)</span>, and immediately pushing the next element from that same
              sequence restores the invariant—yielding{" "}
              <span className="tc tc-nlogn">O(N log K)</span> total time and{" "}
              <span className="tc tc-1" style={{ borderColor: tokens.accent4, color: tokens.accent4 }}>
                O(K)
              </span>{" "}
              auxiliary heap space.
            </p>
          </div>

          <div className="callout info">
            <div className="callout-label">When to Use (Signal Clues)</div>
            <ul className="ds-ul">
              <li>
                You are given <code className="ds-code">K</code> already-sorted arrays, linked lists, or a row/column
                sorted matrix.
              </li>
              <li>
                Asked to merge all sequences into one sorted output, extract the{" "}
                <code className="ds-code">K</code>th smallest element, find <code className="ds-code">K</code> pairs
                with smallest sums, or find the smallest range covering at least one element from each list.
              </li>
              <li>
                <strong className="ds-strong">Metadata rule:</strong> Whenever an array or matrix entry is pushed into
                the heap, bundle <code className="ds-code">{"{value, sequenceIdx, elemIdx}"}</code> so that after
                popping the minimum, you know <em>which</em> sequence to advance next.
              </li>
            </ul>
          </div>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 style={{ color: tokens.accent4, margin: "0 0 6px" }}>1. Seed the Frontier</h4>
              <p className="ds-p" style={{ margin: 0 }}>
                Push the 0th element (or head node) of each non-empty sequence into the Min-Heap. Heap size starts at{" "}
                <code className="ds-code">&le; K</code>.
              </p>
            </div>
            <div className="prop-card">
              <h4 style={{ color: tokens.accent2, margin: "0 0 6px" }}>2. Poll Global Minimum</h4>
              <p className="ds-p" style={{ margin: 0 }}>
                Pop the root in <code className="ds-code">O(log K)</code>. Append its value (or link its{" "}
                <code className="ds-code">ListNode</code>) to the output.
              </p>
            </div>
            <div className="prop-card">
              <h4 style={{ color: tokens.accent3, margin: "0 0 6px" }}>3. Replenish from Same Source</h4>
              <p className="ds-p" style={{ margin: 0 }}>
                If the popped element&apos;s sequence has a next element (<code className="ds-code">idx + 1 &lt; len</code>{" "}
                or <code className="ds-code">cur.next != null</code>), push it into the heap.
              </p>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 700 200"
              style={{
                width: "100%",
                height: "auto",
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="20" y="24" fill="#94a3b8" fontSize="12" fontWeight="700">
                SVG 1 · K-WAY MERGE FRONTIER INVARIANT (K = 3, HEAP SIZE ≤ K)
              </text>

              {/* Sequence A0 */}
              <rect x="20" y="44" width="195" height="36" rx="6" fill="#161b22" stroke="#334155" />
              <text x="32" y="66" fill="#94a3b8" fontSize="11">A0:</text>
              <rect x="58" y="51" width="32" height="22" rx="4" fill="#14532d" stroke="#4ade80" />
              <text x="74" y="66" fill="#dcfce7" fontSize="12" fontWeight="700" textAnchor="middle">1</text>
              <text x="108" y="66" fill="#cbd5e1" fontSize="12">4</text>
              <text x="140" y="66" fill="#cbd5e1" fontSize="12">5</text>
              <text x="168" y="66" fill="#64748b" fontSize="10">ptr=0</text>

              {/* Sequence A1 */}
              <rect x="20" y="90" width="195" height="36" rx="6" fill="#161b22" stroke="#334155" />
              <text x="32" y="112" fill="#94a3b8" fontSize="11">A1:</text>
              <rect x="58" y="97" width="32" height="22" rx="4" fill="#1e293b" stroke="#38bdf8" />
              <text x="74" y="112" fill="#e0f2fe" fontSize="12" fontWeight="700" textAnchor="middle">1</text>
              <text x="108" y="112" fill="#cbd5e1" fontSize="12">3</text>
              <text x="140" y="112" fill="#cbd5e1" fontSize="12">4</text>
              <text x="168" y="112" fill="#64748b" fontSize="10">ptr=0</text>

              {/* Sequence A2 */}
              <rect x="20" y="136" width="195" height="36" rx="6" fill="#161b22" stroke="#334155" />
              <text x="32" y="158" fill="#94a3b8" fontSize="11">A2:</text>
              <rect x="58" y="143" width="32" height="22" rx="4" fill="#1e293b" stroke="#f59e0b" />
              <text x="74" y="158" fill="#fef3c7" fontSize="12" fontWeight="700" textAnchor="middle">2</text>
              <text x="108" y="158" fill="#cbd5e1" fontSize="12">6</text>
              <text x="168" y="158" fill="#64748b" fontSize="10">ptr=0</text>

              {/* Arrow to Heap */}
              <line x1="222" y1="108" x2="258" y2="108" stroke="#60a5fa" strokeWidth="2" />
              <polygon points="258,103 266,108 258,113" fill="#60a5fa" />
              <text x="241" y="98" fill="#93c5fd" fontSize="9" textAnchor="middle">seed</text>

              {/* Min-Heap Box */}
              <rect x="270" y="44" width="200" height="128" rx="8" fill="#161b22" stroke="#60a5fa" strokeWidth="1.5" />
              <text x="370" y="64" fill="#93c5fd" fontSize="11" fontWeight="700" textAnchor="middle">
                Min-Heap (size K = 3)
              </text>
              <rect x="284" y="74" width="172" height="24" rx="4" fill="#14532d" stroke="#4ade80" />
              <text x="370" y="90" fill="#dcfce7" fontSize="11" textAnchor="middle">
                {"{val:1, arr:0, idx:0}"} ← root
              </text>
              <rect x="284" y="104" width="172" height="24" rx="4" fill="#1e293b" stroke="#38bdf8" />
              <text x="370" y="120" fill="#e0f2fe" fontSize="11" textAnchor="middle">
                {"{val:1, arr:1, idx:0}"}
              </text>
              <rect x="284" y="134" width="172" height="24" rx="4" fill="#1e293b" stroke="#f59e0b" />
              <text x="370" y="150" fill="#fef3c7" fontSize="11" textAnchor="middle">
                {"{val:2, arr:2, idx:0}"}
              </text>

              {/* Arrow to Output */}
              <line x1="476" y1="86" x2="512" y2="86" stroke="#4ade80" strokeWidth="2" />
              <polygon points="512,81 520,86 512,91" fill="#4ade80" />
              <text x="496" y="77" fill="#86efac" fontSize="10" textAnchor="middle">poll</text>

              {/* Output + Replenish Box */}
              <rect x="524" y="44" width="156" height="128" rx="8" fill="#161b22" stroke="#334155" />
              <text x="602" y="64" fill="#94a3b8" fontSize="11" fontWeight="700" textAnchor="middle">
                Output &amp; Advance
              </text>
              <text x="602" y="88" fill="#4ade80" fontSize="12" fontWeight="700" textAnchor="middle">
                out: [1, ...]
              </text>
              <line x1="538" y1="102" x2="666" y2="102" stroke="#334155" strokeDasharray="3 3" />
              <text x="602" y="122" fill="#cbd5e1" fontSize="10" textAnchor="middle">
                Push next from A0:
              </text>
              <rect x="536" y="132" width="132" height="24" rx="4" fill="#1e293b" stroke="#fbbf24" />
              <text x="602" y="148" fill="#fde68a" fontSize="10" textAnchor="middle">
                {"{val:4, arr:0, idx:1}"}
              </text>

              <text x="20" y="190" fill="#64748b" fontSize="10">
                Each pop triggers at most 1 push from the same array → heap never exceeds K entries → O(N log K).
              </text>
            </svg>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 2 — VARIANTS & DRY RUN
    ================================================================ */
    {
      id: "kwayVariantsDryRun",
      labelText: "Pattern 13 · Variants & Trace",
      labelColor: tokens.accent4,
      title: "4 Core Variants, Step-by-Step Dry Run & Pair-Sum Geometry",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">The 4 Canonical K-way Merge Variants</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Variant</th>
                <th>Heap Entry</th>
                <th>Seeding Rule</th>
                <th>Advance Rule</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">1. K Sorted Arrays</strong></td>
                <td><code className="ds-code">{"{val, arrIdx, elemIdx}"}</code></td>
                <td>Push <code className="ds-code">(i, 0)</code> for each non-empty array</td>
                <td>If <code className="ds-code">c + 1 &lt; arr[r].length</code>, push <code className="ds-code">(r, c + 1)</code></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">2. K Sorted Linked Lists</strong></td>
                <td><code className="ds-code">ListNode</code> ordered by <code className="ds-code">val</code></td>
                <td>Push each non-null <code className="ds-code">head</code></td>
                <td>Link <code className="ds-code">cur.next = node</code>; if <code className="ds-code">node.next != null</code>, push <code className="ds-code">node.next</code></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">3. Kth Smallest in Sorted Matrix</strong></td>
                <td><code className="ds-code">{"{matrix[r][c], r, c}"}</code></td>
                <td>Push <code className="ds-code">(r, 0)</code> for <code className="ds-code">r &lt; min(N, K)</code></td>
                <td>Poll <code className="ds-code">K</code> times; if <code className="ds-code">c + 1 &lt; N</code>, push <code className="ds-code">(r, c + 1)</code></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">4. K Pairs with Smallest Sums</strong></td>
                <td><code className="ds-code">{"{nums1[i]+nums2[j], i, j}"}</code></td>
                <td>Push <code className="ds-code">(i, 0)</code> for <code className="ds-code">i &lt; min(n1, K)</code></td>
                <td>Poll <code className="ds-code">K</code> times; if <code className="ds-code">j + 1 &lt; n2</code>, push <code className="ds-code">(i, j + 1)</code></td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">Step-by-Step Dry Run: Merge 3 Sorted Arrays</h3>
          <p className="ds-p">
            Trace <code className="ds-code">A0 = [1, 4, 5]</code>, <code className="ds-code">A1 = [1, 3, 4]</code>,{" "}
            <code className="ds-code">A2 = [2, 6]</code> using a Min-Heap of{" "}
            <code className="ds-code">{"{val, arrIdx, elemIdx}"}</code>:
          </p>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>Polled Root</th>
                <th>Action / Next Push</th>
                <th>Min-Heap Frontier (after step)</th>
                <th>Merged Output</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Init</td>
                <td>—</td>
                <td>Seed index <code className="ds-code">0</code> of all 3 arrays</td>
                <td><code className="ds-code">{"{1,0,0}, {1,1,0}, {2,2,0}"}</code></td>
                <td><code className="ds-code">[]</code></td>
              </tr>
              <tr>
                <td>1</td>
                <td><code className="ds-code">{"{1, 0, 0}"}</code></td>
                <td>Append <code className="ds-code">1</code>; push <code className="ds-code">A0[1] = {"{4, 0, 1}"}</code></td>
                <td><code className="ds-code">{"{1,1,0}, {2,2,0}, {4,0,1}"}</code></td>
                <td><code className="ds-code">[1]</code></td>
              </tr>
              <tr>
                <td>2</td>
                <td><code className="ds-code">{"{1, 1, 0}"}</code></td>
                <td>Append <code className="ds-code">1</code>; push <code className="ds-code">A1[1] = {"{3, 1, 1}"}</code></td>
                <td><code className="ds-code">{"{2,2,0}, {3,1,1}, {4,0,1}"}</code></td>
                <td><code className="ds-code">[1, 1]</code></td>
              </tr>
              <tr>
                <td>3</td>
                <td><code className="ds-code">{"{2, 2, 0}"}</code></td>
                <td>Append <code className="ds-code">2</code>; push <code className="ds-code">A2[1] = {"{6, 2, 1}"}</code></td>
                <td><code className="ds-code">{"{3,1,1}, {4,0,1}, {6,2,1}"}</code></td>
                <td><code className="ds-code">[1, 1, 2]</code></td>
              </tr>
              <tr>
                <td>4</td>
                <td><code className="ds-code">{"{3, 1, 1}"}</code></td>
                <td>Append <code className="ds-code">3</code>; push <code className="ds-code">A1[2] = {"{4, 1, 2}"}</code></td>
                <td><code className="ds-code">{"{4,0,1}, {4,1,2}, {6,2,1}"}</code></td>
                <td><code className="ds-code">[1, 1, 2, 3]</code></td>
              </tr>
              <tr>
                <td>5</td>
                <td><code className="ds-code">{"{4, 0, 1}"}</code></td>
                <td>Append <code className="ds-code">4</code>; push <code className="ds-code">A0[2] = {"{5, 0, 2}"}</code></td>
                <td><code className="ds-code">{"{4,1,2}, {5,0,2}, {6,2,1}"}</code></td>
                <td><code className="ds-code">[1, 1, 2, 3, 4]</code></td>
              </tr>
              <tr>
                <td>6</td>
                <td><code className="ds-code">{"{4, 1, 2}"}</code></td>
                <td>Append <code className="ds-code">4</code>; <code className="ds-code">A1</code> exhausted</td>
                <td><code className="ds-code">{"{5,0,2}, {6,2,1}"}</code></td>
                <td><code className="ds-code">[1, 1, 2, 3, 4, 4]</code></td>
              </tr>
              <tr>
                <td>7–8</td>
                <td><code className="ds-code">{"{5,0,2}"}</code>, <code className="ds-code">{"{6,2,1}"}</code></td>
                <td>Append <code className="ds-code">5</code>, then <code className="ds-code">6</code>; heap empty</td>
                <td><code className="ds-code">[]</code></td>
                <td><code className="ds-code">[1, 1, 2, 3, 4, 4, 5, 6]</code></td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">How K Pairs with Smallest Sums Maps to K-way Merge</h3>
          <p className="ds-p">
            Given sorted <code className="ds-code">nums1 = [1, 7, 11]</code> and{" "}
            <code className="ds-code">nums2 = [2, 4, 6]</code>, every <code className="ds-code">nums1[i]</code> paired
            with all elements of <code className="ds-code">nums2</code> forms a sorted virtual row:{" "}
            <code className="ds-code">[1+2, 1+4, 1+6]</code>, <code className="ds-code">[7+2, 7+4, 7+6]</code>,{" "}
            <code className="ds-code">[11+2, 11+4, 11+6]</code>. By seeding only the first column{" "}
            <code className="ds-code">(i, 0)</code> for <code className="ds-code">i &lt; min(nums1.length, k)</code> and
            advancing only <code className="ds-code">j + 1</code>, we merge these virtual sorted lists with{" "}
            <strong className="ds-strong">zero duplicate pairs</strong> and no <code className="ds-code">visited</code>{" "}
            set in <span className="tc tc-nlogn">O(K log K)</span>.
          </p>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 700 205"
              style={{
                width: "100%",
                height: "auto",
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <text x="20" y="24" fill="#94a3b8" fontSize="12" fontWeight="700">
                SVG 2 · K PAIRS WITH SMALLEST SUMS (nums1=[1,7,11], nums2=[2,4,6], k=3)
              </text>

              {/* Column Headers */}
              <text x="130" y="50" fill="#7dd3fc" fontSize="11" textAnchor="middle">j=0 (2)</text>
              <text x="230" y="50" fill="#7dd3fc" fontSize="11" textAnchor="middle">j=1 (4)</text>
              <text x="330" y="50" fill="#7dd3fc" fontSize="11" textAnchor="middle">j=2 (6)</text>

              {/* Row 0 */}
              <text x="24" y="78" fill="#fbbf24" fontSize="11">i=0 (1)</text>
              <rect x="85" y="58" width="90" height="30" rx="5" fill="#14532d" stroke="#4ade80" strokeWidth="1.5" />
              <text x="130" y="77" fill="#dcfce7" fontSize="11" fontWeight="700" textAnchor="middle">(1,2) = 3</text>
              <rect x="185" y="58" width="90" height="30" rx="5" fill="#14532d" stroke="#4ade80" strokeWidth="1.5" />
              <text x="230" y="77" fill="#dcfce7" fontSize="11" fontWeight="700" textAnchor="middle">(1,4) = 5</text>
              <rect x="285" y="58" width="90" height="30" rx="5" fill="#14532d" stroke="#4ade80" strokeWidth="1.5" />
              <text x="330" y="77" fill="#dcfce7" fontSize="11" fontWeight="700" textAnchor="middle">(1,6) = 7</text>

              {/* Horizontal advance arrows in Row 0 */}
              <line x1="175" y1="73" x2="183" y2="73" stroke="#4ade80" strokeWidth="2" />
              <line x1="275" y1="73" x2="283" y2="73" stroke="#4ade80" strokeWidth="2" />

              {/* Row 1 */}
              <text x="24" y="118" fill="#fbbf24" fontSize="11">i=1 (7)</text>
              <rect x="85" y="98" width="90" height="30" rx="5" fill="#1e293b" stroke="#60a5fa" />
              <text x="130" y="117" fill="#bfdbfe" fontSize="11" textAnchor="middle">(7,2) = 9</text>
              <rect x="185" y="98" width="90" height="30" rx="5" fill="#161b22" stroke="#334155" />
              <text x="230" y="117" fill="#64748b" fontSize="11" textAnchor="middle">(7,4) = 11</text>
              <rect x="285" y="98" width="90" height="30" rx="5" fill="#161b22" stroke="#334155" />
              <text x="330" y="117" fill="#64748b" fontSize="11" textAnchor="middle">(7,6) = 13</text>

              {/* Row 2 */}
              <text x="24" y="158" fill="#fbbf24" fontSize="11">i=2 (11)</text>
              <rect x="85" y="138" width="90" height="30" rx="5" fill="#1e293b" stroke="#60a5fa" />
              <text x="130" y="157" fill="#bfdbfe" fontSize="11" textAnchor="middle">(11,2)=13</text>
              <rect x="185" y="138" width="90" height="30" rx="5" fill="#161b22" stroke="#334155" />
              <text x="230" y="157" fill="#64748b" fontSize="11" textAnchor="middle">(11,4)=15</text>
              <rect x="285" y="138" width="90" height="30" rx="5" fill="#161b22" stroke="#334155" />
              <text x="330" y="157" fill="#64748b" fontSize="11" textAnchor="middle">(11,6)=17</text>

              {/* Right explanation box */}
              <rect x="405" y="56" width="275" height="114" rx="8" fill="#161b22" stroke="#334155" />
              <text x="420" y="78" fill="#93c5fd" fontSize="11" fontWeight="700">
                Seeding &amp; Pop Sequence (k = 3)
              </text>
              <text x="420" y="98" fill="#cbd5e1" fontSize="10.5">
                1. Seed j=0: {"{3,0,0}, {9,1,0}, {13,2,0}"}
              </text>
              <text x="420" y="116" fill="#4ade80" fontSize="10.5">
                2. Pop (1,2)=3 → push (0,1)=5
              </text>
              <text x="420" y="134" fill="#4ade80" fontSize="10.5">
                3. Pop (1,4)=5 → push (0,2)=7
              </text>
              <text x="420" y="152" fill="#4ade80" fontSize="10.5">
                4. Pop (1,6)=7 → k=0, stop!
              </text>

              <text x="20" y="192" fill="#94a3b8" fontSize="10">
                Only advance j → j + 1 along the popped row: guarantees each (i, j) is visited at most once.
              </text>
            </svg>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 3 — PRODUCTION JAVA TEMPLATES & TRICKS
    ================================================================ */
    {
      id: "kwayTemplatesTricks",
      labelText: "Pattern 13 · Templates",
      labelColor: tokens.accent4,
      title: "Production Java Templates & Edge-Case Pitfalls",
      navLabel: "Java Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">Template 1: Merge K Sorted Arrays</h3>
          <pre className="ds-pre">
            <code>{`List<Integer> mergeKSortedArrays(int[][] arrays) {
    List<Integer> res = new ArrayList<>();
    if (arrays == null || arrays.length == 0) return res;

    // {val, arrIdx, elemIdx}
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    for (int i = 0; i < arrays.length; i++) {
        if (arrays[i].length > 0) {
            pq.offer(new int[]{arrays[i][0], i, 0});
        }
    }

    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        res.add(cur[0]);
        int r = cur[1], c = cur[2];
        if (c + 1 < arrays[r].length) {
            pq.offer(new int[]{arrays[r][c + 1], r, c + 1});
        }
    }
    return res;
}`}</code>
          </pre>

          <h3 className="ds-h3">Template 2: Merge K Sorted Linked Lists</h3>
          <pre className="ds-pre">
            <code>{`public ListNode mergeKLists(ListNode[] lists) {
    if (lists == null || lists.length == 0) return null;

    PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> Integer.compare(a.val, b.val));
    for (ListNode node : lists) {
        if (node != null) pq.offer(node);
    }

    ListNode result = new ListNode(0);
    ListNode current = result;

    while (!pq.isEmpty()) {
        ListNode minNode = pq.poll();
        current.next = minNode;
        current = current.next;
        if (minNode.next != null) {
            pq.offer(minNode.next);
        }
    }
    return result.next;
}`}</code>
          </pre>

          <h3 className="ds-h3">Template 3: Find K Pairs with Smallest Sums</h3>
          <pre className="ds-pre">
            <code>{`public List<List<Integer>> kSmallestPairs(int[] nums1, int[] nums2, int k) {
    List<List<Integer>> result = new ArrayList<>();
    if (nums1.length == 0 || nums2.length == 0 || k == 0) return result;

    // {sum, i, j}
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
    for (int i = 0; i < Math.min(nums1.length, k); i++) {
        pq.offer(new int[]{nums1[i] + nums2[0], i, 0});
    }

    while (k-- > 0 && !pq.isEmpty()) {
        int[] cur = pq.poll();
        int i = cur[1], j = cur[2];
        result.add(Arrays.asList(nums1[i], nums2[j]));
        if (j + 1 < nums2.length) {
            pq.offer(new int[]{nums1[i] + nums2[j + 1], i, j + 1});
        }
    }
    return result;
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">High-Leverage Tips &amp; Tricks</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Base-case guard first:</strong> Always check{" "}
                <code className="ds-code">lists == null || lists.length == 0</code> or{" "}
                <code className="ds-code">k == 0</code> before allocating the{" "}
                <code className="ds-code">PriorityQueue</code>.
              </li>
              <li>
                <strong className="ds-strong">Dummy head for Linked Lists:</strong> Initialize{" "}
                <code className="ds-code">ListNode result = new ListNode(0), current = result;</code>, attach each
                polled <code className="ds-code">minNode</code> via <code className="ds-code">current.next = minNode</code>
                , advance <code className="ds-code">current = current.next</code>, and return{" "}
                <code className="ds-code">result.next</code>. No special-casing the first node!
              </li>
              <li>
                <strong className="ds-strong">Cap initial seeding at <code className="ds-code">Math.min(n, k)</code>:</strong>{" "}
                In both <em>Kth Smallest in Sorted Matrix</em> and <em>K Pairs with Smallest Sums</em>, the answer can
                never involve row <code className="ds-code">i &ge; k</code>. Seeding at most{" "}
                <code className="ds-code">k</code> rows bounds heap size to <code className="ds-code">O(k)</code> even
                when <code className="ds-code">nums1.length = 10^5</code>.
              </li>
              <li>
                <strong className="ds-strong">Overflow-safe comparators:</strong> Always write{" "}
                <code className="ds-code">(a, b) -&gt; Integer.compare(a[0], b[0])</code> instead of{" "}
                <code className="ds-code">a[0] - b[0]</code>.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Pushing all N elements upfront:</strong> Putting every element into the
                heap before polling degrades time from <span className="tc tc-nlogn">O(N log K)</span> to{" "}
                <span className="tc tc-bad">O(N log N)</span> and space to <span className="tc tc-bad">O(N)</span>.
              </li>
              <li>
                <strong className="ds-strong">Forgetting <code className="ds-code">k--</code>:</strong> In{" "}
                <code className="ds-code">kSmallestPairs</code>, forgetting to decrement <code className="ds-code">k</code>{" "}
                inside <code className="ds-code">while (k &gt; 0 &amp;&amp; !pq.isEmpty())</code> extracts all{" "}
                <code className="ds-code">N &middot; M</code> pairs instead of stopping at <code className="ds-code">K</code>.
              </li>
              <li>
                <strong className="ds-strong">Empty sub-arrays or null heads:</strong> Guard{" "}
                <code className="ds-code">arrays[i].length &gt; 0</code> and{" "}
                <code className="ds-code">node != null</code> during seeding to avoid{" "}
                <code className="ds-code">ArrayIndexOutOfBoundsException</code> or{" "}
                <code className="ds-code">NullPointerException</code> inside the comparator.
              </li>
              <li>
                <strong className="ds-strong">Advancing both <code className="ds-code">i+1</code> and <code className="ds-code">j+1</code> in Pair Sums:</strong>{" "}
                If you push both <code className="ds-code">(i+1, j)</code> and <code className="ds-code">(i, j+1)</code>,
                pair <code className="ds-code">(1, 1)</code> is reached twice unless you maintain a{" "}
                <code className="ds-code">visited</code> set. Seeding column <code className="ds-code">0</code> and
                advancing only <code className="ds-code">j + 1</code> eliminates duplicates cleanly.
              </li>
            </ul>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 4 — CANONICAL PROBLEMS
    ================================================================ */
    {
      id: "kwayMergePractice",
      labelText: "Pattern 13 · Practice",
      labelColor: tokens.accent4,
      title: "Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={KWAY_PROBLEMS} accent={tokens.accent4} />,
    },
  ],
};
