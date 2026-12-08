import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const SORT_GROUPS = [
  {
    pattern: "Core Sorting Algorithms — Quadratic vs Divide & Conquer",
    summary:
      "Master how O(N²) elementary sorts (Bubble, Selection, Insertion) contrast with O(N log N) divide-and-conquer sorts (Merge Sort, Quick Sort).",
    problems: [
      {
        id: "pat-sort-1",
        title: "Q1. Bubble Sort",
        url: "https://www.geeksforgeeks.org/problems/bubble-sort/1",
        complexity: "O(N²) Worst / O(N) Best / O(1) Space",
        hint: "Repeatedly swap adjacent out-of-order elements; after pass i, the largest remaining element settles at index n - 1 - i.",
        approach:
          "Run n - 1 passes. In each pass, compare adjacent pairs up to n - 1 - i and swap if arr[j] > arr[j + 1]. Track a swapped flag to break early if the array is already sorted.",
        code: `class Solution {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int tmp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = tmp;
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
    }
}`,
      },
      {
        id: "pat-sort-2",
        title: "Q2. Selection Sort",
        url: "https://www.geeksforgeeks.org/problems/selection-sort/1",
        complexity: "O(N²) Time / O(1) Space",
        hint: "Find the minimum element in the unsorted suffix [i..n - 1] and swap it once into position i.",
        approach:
          "For each index i from 0 to n - 2, scan j from i + 1 to n - 1 to locate minIdx, then swap arr[i] with arr[minIdx]. Performs at most N - 1 swaps.",
        code: `class Solution {
    void selectionSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            int tmp = arr[i];
            arr[i] = arr[minIdx];
            arr[minIdx] = tmp;
        }
    }
}`,
      },
      {
        id: "pat-sort-3",
        title: "Q3. Insertion Sort",
        url: "https://www.geeksforgeeks.org/problems/insertion-sort/1",
        complexity: "O(N²) Worst / O(N) Best / O(1) Space",
        hint: "Take key = arr[i] and shift larger elements in the sorted prefix [0..i - 1] one slot right until key fits.",
        approach:
          "Ideal for small or nearly-sorted arrays. For i = 1..n - 1, save key = arr[i] and shift arr[j] > key rightward while j >= 0, then place key at arr[j + 1].",
        code: `class Solution {
    public void insertionSort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }
}`,
      },
      {
        id: "pat-sort-4",
        title: "Q4. Merge Sort",
        url: "https://leetcode.com/problems/sort-an-array/",
        complexity: "O(N log N) Time / O(N) Space",
        hint: "Recursively split [l..r] at mid, sort both halves, and merge two sorted subarrays using a temporary buffer.",
        approach:
          "Divide the array into [l..mid] and [mid + 1..r] until l >= r. Merge the two sorted halves stably in O(N) using a temporary array.",
        code: `class Solution {
    public int[] sortArray(int[] nums) {
        mergeSort(nums, 0, nums.length - 1);
        return nums;
    }

    private void mergeSort(int[] arr, int l, int r) {
        if (l >= r) return;
        int mid = l + (r - l) / 2;
        mergeSort(arr, l, mid);
        mergeSort(arr, mid + 1, r);
        merge(arr, l, mid, r);
    }

    private void merge(int[] arr, int l, int mid, int r) {
        int[] temp = new int[r - l + 1];
        int i = l, j = mid + 1, k = 0;
        while (i <= mid && j <= r) {
            temp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];
        }
        while (i <= mid) temp[k++] = arr[i++];
        while (j <= r) temp[k++] = arr[j++];
        System.arraycopy(temp, 0, arr, l, temp.length);
    }
}`,
      },
      {
        id: "pat-sort-5",
        title: "Q5. Quick Sort",
        url: "https://www.geeksforgeeks.org/problems/quick-sort/1",
        complexity: "O(N log N) Avg / O(N²) Worst / O(log N) Space",
        hint: "Pick a pivot (e.g., arr[high]), partition elements <= pivot to the left, place pivot in its final index, and recurse.",
        approach:
          "Lomuto partition places pivot = arr[high] at its sorted position p by swapping every element <= pivot to the left boundary i. Recurse on [low..p - 1] and [p + 1..high].",
        code: `class Solution {
    static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            int p = partition(arr, low, high);
            quickSort(arr, low, p - 1);
            quickSort(arr, p + 1, high);
        }
    }

    static int partition(int[] arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                int tmp = arr[i];
                arr[i] = arr[j];
                arr[j] = tmp;
            }
        }
        int tmp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = tmp;
        return i + 1;
    }
}`,
      },
    ],
  },
];

export const sortingPatternTab = {
  id: "patSorting",
  label: "Sorting Algorithms",
  colorVar: tokens.accent2,
  sections: [
    {
      id: "sortMentalModel",
      labelText: "Pattern 07",
      labelColor: tokens.accent2,
      title: "Sorting Algorithms — Mental Model",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            Sorting is rarely just the final answer — it is a{" "}
            <strong className="ds-strong">preprocessing multiplier</strong>.
            Paying an upfront <span className="tc tc-nlogn">O(N log N)</span>{" "}
            cost converts chaotic, unordered data into a monotonic sequence,
            immediately unlocking{" "}
            <strong className="ds-strong">Two Pointers</strong>,{" "}
            <strong className="ds-strong">Binary Search</strong>,{" "}
            <strong className="ds-strong">Greedy matching</strong>,{" "}
            <strong className="ds-strong">Merge Intervals</strong>, and{" "}
            <strong className="ds-strong">O(N) deduplication</strong>.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-card-title">Preprocessing Multiplier</div>
              <p className="ds-p">
                Many <span className="tc tc-bad">O(N²)</span> brute-force pair or
                interval problems drop to{" "}
                <span className="tc tc-nlogn">O(N log N)</span> once sorted,
                because monotonicity lets you discard whole subranges in{" "}
                <span className="tc tc-1">O(1)</span> or{" "}
                <span className="tc tc-log">O(log N)</span>.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-card-title">Comparison Lower Bound</div>
              <p className="ds-p">
                Any comparison-based sort must distinguish{" "}
                <code className="ds-code">N!</code> permutations using binary
                decisions, giving an information-theoretic lower bound of{" "}
                <span className="tc tc-nlogn">Ω(N log N)</span> comparisons in
                the worst/average case.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Stability — Why Equal Keys Matter</h3>
          <p className="ds-p">
            A sorting algorithm is <strong className="ds-strong">stable</strong>{" "}
            if two elements with equal keys (<code className="ds-code">a == b</code>)
            keep their <strong className="ds-strong">original relative order</strong>{" "}
            after sorting. Stability is essential for multi-key sorting (e.g.,
            sort records by <code className="ds-code">name</code>, then stably
            sort by <code className="ds-code">score</code> so ties stay
            alphabetical) and radix-based pipelines.
          </p>

          <div className="callout info">
            <div className="callout-label">When to Pick Which Sort</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Merge Sort:</strong> Need{" "}
                <span className="tc tc-nlogn">O(N log N)</span> worst-case
                guarantee, <em>stability</em>, linked-list sorting (
                <span className="tc tc-1">O(1)</span> extra space on lists), or
                counting inversions.
              </li>
              <li>
                <strong className="ds-strong">Quick Sort / QuickSelect:</strong>{" "}
                Need fast in-place sorting with top cache locality, or{" "}
                <span className="tc tc-n">O(N)</span> average Kth-largest
                selection via <code className="ds-code">partition()</code>.
              </li>
              <li>
                <strong className="ds-strong">Insertion Sort:</strong> Input is
                tiny (<code className="ds-code">N &lt;= 32</code>) or nearly
                sorted (<span className="tc tc-n">O(N)</span> best case) — used
                as the base case inside hybrid TimSort.
              </li>
              <li>
                <strong className="ds-strong">Selection Sort:</strong> Writes
                are expensive (flash memory / large structs): performs at most{" "}
                <code className="ds-code">N - 1</code> swaps total.
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">O(N²) vs O(N log N) vs Linear Comparison</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Best</th>
                <th>Average</th>
                <th>Worst</th>
                <th>Space</th>
                <th>Stable?</th>
                <th>Key Trait</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Bubble Sort</strong></td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td><span className="tc tc-bad">O(N²)</span></td>
                <td><span className="tc tc-bad">O(N²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Yes</td>
                <td>Adjacent swaps; early-exit flag</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Selection Sort</strong></td>
                <td><span className="tc tc-bad">O(N²)</span></td>
                <td><span className="tc tc-bad">O(N²)</span></td>
                <td><span className="tc tc-bad">O(N²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>No</td>
                <td>Min-scan; at most N - 1 swaps</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Insertion Sort</strong></td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td><span className="tc tc-bad">O(N²)</span></td>
                <td><span className="tc tc-bad">O(N²)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Yes</td>
                <td>Right-shifts; fast on small/nearly-sorted</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Merge Sort</strong></td>
                <td><span className="tc tc-nlogn">O(N log N)</span></td>
                <td><span className="tc tc-nlogn">O(N log N)</span></td>
                <td><span className="tc tc-nlogn">O(N log N)</span></td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td>Yes</td>
                <td>Guaranteed N log N; external/list sort</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Quick Sort</strong></td>
                <td><span className="tc tc-nlogn">O(N log N)</span></td>
                <td><span className="tc tc-nlogn">O(N log N)</span></td>
                <td><span className="tc tc-bad">O(N²)</span></td>
                <td><span className="tc tc-log">O(log N)</span></td>
                <td>No</td>
                <td>In-place partition; cache-friendly</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Counting / Cyclic</strong></td>
                <td><span className="tc tc-n">O(N + K)</span></td>
                <td><span className="tc tc-n">O(N + K)</span></td>
                <td><span className="tc tc-n">O(N + K)</span></td>
                <td><span className="tc tc-n">O(K) / O(1)</span></td>
                <td>Yes / No</td>
                <td>Non-comparison; bounded integer keys</td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">Preprocessing Multiplier &amp; Stability Model</h3>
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
              {/* Left: Preprocessing Multiplier */}
              <text x="168" y="22" textAnchor="middle" fill="#3b82f6" fontSize="11.5" fontWeight="700">
                Sorting as a Preprocessing Multiplier
              </text>
              <rect x="28" y="34" width="120" height="28" rx={5} fill="#161b22" stroke="#64748b" />
              <text x="88" y="52" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
                Unordered Array
              </text>
              <line x1="148" y1="48" x2="184" y2="48" stroke="#3b82f6" strokeWidth="1.8" />
              <polygon points="184,44 192,48 184,52" fill="#3b82f6" />
              <rect x="194" y="34" width="118" height="28" rx={5} fill="#1e293b" stroke="#3b82f6" />
              <text x="253" y="52" textAnchor="middle" fill="#93c5fd" fontSize="10.5" fontWeight="700">
                Sort: O(N log N)
              </text>

              <line x1="253" y1="62" x2="90" y2="86" stroke="#475569" strokeWidth="1.3" />
              <line x1="253" y1="62" x2="253" y2="86" stroke="#475569" strokeWidth="1.3" />

              <rect x="28" y="86" width="130" height="24" rx={4} fill="#064e3b" stroke="#10b981" />
              <text x="93" y="102" textAnchor="middle" fill="#a7f3d0" fontSize="10">
                Two Pointers O(N)
              </text>
              <rect x="180" y="86" width="132" height="24" rx={4} fill="#064e3b" stroke="#10b981" />
              <text x="246" y="102" textAnchor="middle" fill="#a7f3d0" fontSize="10">
                Binary Search O(log N)
              </text>

              <rect x="28" y="120" width="130" height="24" rx={4} fill="#064e3b" stroke="#10b981" />
              <text x="93" y="136" textAnchor="middle" fill="#a7f3d0" fontSize="10">
                Merge Intervals O(N)
              </text>
              <rect x="180" y="120" width="132" height="24" rx={4} fill="#064e3b" stroke="#10b981" />
              <text x="246" y="136" textAnchor="middle" fill="#a7f3d0" fontSize="10">
                Greedy Match O(N)
              </text>

              <text x="170" y="168" textAnchor="middle" fill="#94a3b8" fontSize="9.8">
                Brute O(N²) -&gt; Sort + Linear/Log = O(N log N)
              </text>

              {/* Divider */}
              <line x1="340" y1="16" x2="340" y2="170" stroke="#30363d" strokeDasharray="4 4" />

              {/* Right: Stability */}
              <text x="510" y="22" textAnchor="middle" fill="#f59e0b" fontSize="11.5" fontWeight="700">
                Stability: Preserving Equal-Key Order
              </text>
              <rect x="372" y="34" width="276" height="26" rx={5} fill="#161b22" stroke="#64748b" />
              <text x="510" y="51" textAnchor="middle" fill="#f8fafc" fontSize="10.5">
                Input: [ (5, A),  (2, B),  (5, C) ]
              </text>

              <line x1="450" y1="60" x2="430" y2="84" stroke="#10b981" strokeWidth="1.5" />
              <line x1="570" y1="60" x2="590" y2="84" stroke="#ef4444" strokeWidth="1.5" />

              <rect x="360" y="84" width="144" height="44" rx={5} fill="#064e3b" stroke="#10b981" />
              <text x="432" y="101" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="700">
                Stable (Merge / Insert)
              </text>
              <text x="432" y="118" textAnchor="middle" fill="#f8fafc" fontSize="10">
                [(2,B), (5,A), (5,C)]
              </text>

              <rect x="516" y="84" width="144" height="44" rx={5} fill="#450a0a" stroke="#ef4444" />
              <text x="588" y="101" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="700">
                Unstable (Quick / Select)
              </text>
              <text x="588" y="118" textAnchor="middle" fill="#f8fafc" fontSize="10">
                [(2,B), (5,C), (5,A)]
              </text>

              <text x="510" y="150" textAnchor="middle" fill="#94a3b8" fontSize="9.8">
                A before C preserved via &lt;= in Merge Sort
              </text>
              <text x="510" y="168" textAnchor="middle" fill="#64748b" fontSize="9.5">
                Critical for multi-key sorts &amp; tie-breaking
              </text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "sortVariantsDryRun",
      labelText: "Variants & Trace",
      labelColor: tokens.accent2,
      title: "Sorting Variants & Step-by-Step Dry Run",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">1. Elementary O(N²) Sorts</h3>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Bubble Sort:</strong> Repeatedly
              compares adjacent pairs <code className="ds-code">arr[j] &gt; arr[j + 1]</code>{" "}
              and swaps out-of-order elements. After pass{" "}
              <code className="ds-code">i</code>, the{" "}
              <code className="ds-code">i + 1</code> largest elements have
              bubbled to the end, so the inner loop stops at{" "}
              <code className="ds-code">n - 1 - i</code>. Adding a{" "}
              <code className="ds-code">swapped</code> flag exits in{" "}
              <span className="tc tc-n">O(N)</span> if already sorted.{" "}
              <em>Trace on [5, 6, 1, 3]:</em> Pass 0 →{" "}
              <code className="ds-code">[5, 1, 3, 6]</code>; Pass 1 →{" "}
              <code className="ds-code">[1, 3, 5, 6]</code>; Pass 2 → zero
              swaps, break!
            </li>
            <li>
              <strong className="ds-strong">Selection Sort:</strong> Divides the
              array into a sorted prefix <code className="ds-code">[0..i-1]</code>{" "}
              and unsorted suffix <code className="ds-code">[i..n-1]</code>.
              Scans for <code className="ds-code">minIdx</code> in{" "}
              <code className="ds-code">[i+1..n-1]</code> and performs a single
              swap with <code className="ds-code">arr[i]</code>. Always{" "}
              <span className="tc tc-bad">O(N²)</span> comparisons, unstable
              (long-distance swap can jump over equal keys), but at most{" "}
              <code className="ds-code">N - 1</code> writes.{" "}
              <em>Trace on [64, 25, 12, 22, 11]:</em>{" "}
              <code className="ds-code">[11, 25, 12, 22, 64]</code> →{" "}
              <code className="ds-code">[11, 12, 25, 22, 64]</code> →{" "}
              <code className="ds-code">[11, 12, 22, 25, 64]</code>.
            </li>
            <li>
              <strong className="ds-strong">Insertion Sort:</strong> Assumes{" "}
              <code className="ds-code">arr[0]</code> is sorted. For each{" "}
              <code className="ds-code">i = 1..n-1</code>, saves{" "}
              <code className="ds-code">key = arr[i]</code> and shifts elements{" "}
              <code className="ds-code">arr[j] &gt; key</code> one slot right (
              <code className="ds-code">arr[j + 1] = arr[j]</code>), then places{" "}
              <code className="ds-code">key</code> at{" "}
              <code className="ds-code">arr[j + 1]</code>.{" "}
              <em>Trace on [12, 11, 13, 5, 6]:</em>{" "}
              <code className="ds-code">[11, 12, 13, 5, 6]</code> →{" "}
              <code className="ds-code">[11, 12, 13, 5, 6]</code> →{" "}
              <code className="ds-code">[5, 11, 12, 13, 6]</code> →{" "}
              <code className="ds-code">[5, 6, 11, 12, 13]</code>.
            </li>
          </ul>

          <h3 className="ds-h3">2. Divide &amp; Conquer O(N log N) Sorts</h3>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Merge Sort:</strong> Splits{" "}
              <code className="ds-code">[l..r]</code> at{" "}
              <code className="ds-code">mid = l + (r - l) / 2</code> until single
              elements remain (<code className="ds-code">l &gt;= r</code>), then
              merges two sorted halves in <span className="tc tc-n">O(N)</span>{" "}
              using a temporary buffer. Depth is{" "}
              <code className="ds-code">log₂ N</code> and each level does{" "}
              <code className="ds-code">N</code> work → guaranteed{" "}
              <span className="tc tc-nlogn">O(N log N)</span> in all cases.
            </li>
            <li>
              <strong className="ds-strong">Quick Sort (Lomuto vs Hoare):</strong>{" "}
              Picks a pivot and partitions the array so elements{" "}
              <code className="ds-code">&lt;= pivot</code> sit left and{" "}
              <code className="ds-code">&gt; pivot</code> sit right, then
              recurses on both sides:
              <ul className="ds-ul">
                <li>
                  <strong className="ds-strong">Lomuto Partition:</strong>{" "}
                  <code className="ds-code">pivot = arr[high]</code>,{" "}
                  <code className="ds-code">i = low - 1</code>. Single{" "}
                  <code className="ds-code">j</code> scan swaps{" "}
                  <code className="ds-code">arr[j] &lt;= pivot</code> into{" "}
                  <code className="ds-code">++i</code>, then places pivot at{" "}
                  <code className="ds-code">i + 1</code>. Easy to code and puts
                  pivot at its exact final index <code className="ds-code">p</code>.
                </li>
                <li>
                  <strong className="ds-strong">Hoare Partition:</strong>{" "}
                  Two pointers <code className="ds-code">i</code> (from left) and{" "}
                  <code className="ds-code">j</code> (from right) walk inward
                  and swap inversions. Performs ~3x fewer swaps on average and
                  handles all-equal arrays cleanly, though the pivot is not
                  guaranteed to land at index <code className="ds-code">j</code>.
                </li>
              </ul>
            </li>
          </ul>

          <div className="callout proof">
            <div className="callout-label">Non-Comparison Note: Counting &amp; Cyclic Sort</div>
            <p className="ds-p">
              When keys are bounded integers in <code className="ds-code">[0..K]</code>,{" "}
              <strong className="ds-strong">Counting Sort</strong> (and{" "}
              <strong className="ds-strong">Radix Sort</strong>) bypasses
              comparisons to run in <span className="tc tc-n">O(N + K)</span>.
              When the array is a permutation or range{" "}
              <code className="ds-code">[0..N-1]</code> or{" "}
              <code className="ds-code">[1..N]</code>,{" "}
              <strong className="ds-strong">Cyclic Sort</strong> swaps each
              value <code className="ds-code">nums[i]</code> directly to its
              target index in <span className="tc tc-n">O(N)</span> time and{" "}
              <span className="tc tc-1">O(1)</span> space.
            </p>
          </div>

          <h3 className="ds-h3">
            Step-by-Step Dry Run — Lomuto Partition on{" "}
            <code className="ds-code">[10, 80, 30, 90, 40]</code> (
            <code className="ds-code">pivot = 40</code>)
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th><code className="ds-code">j</code></th>
                <th><code className="ds-code">arr[j]</code></th>
                <th><code className="ds-code">&lt;= 40?</code></th>
                <th><code className="ds-code">i</code></th>
                <th>Action</th>
                <th>Array State</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Init</td>
                <td>—</td>
                <td>—</td>
                <td>—</td>
                <td><code className="ds-code">-1</code></td>
                <td>Set <code className="ds-code">pivot = arr[4] = 40</code></td>
                <td><code className="ds-code">[10, 80, 30, 90, 40]</code></td>
              </tr>
              <tr>
                <td>1</td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">10</code></td>
                <td>Yes</td>
                <td><code className="ds-code">0</code></td>
                <td><code className="ds-code">i++</code>, swap <code className="ds-code">arr[0] &lt;-&gt; arr[0]</code></td>
                <td><code className="ds-code">[10, 80, 30, 90, 40]</code></td>
              </tr>
              <tr>
                <td>2</td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">80</code></td>
                <td>No</td>
                <td><code className="ds-code">0</code></td>
                <td>Skip (<code className="ds-code">80 &gt; 40</code>)</td>
                <td><code className="ds-code">[10, 80, 30, 90, 40]</code></td>
              </tr>
              <tr>
                <td>3</td>
                <td><code className="ds-code">2</code></td>
                <td><code className="ds-code">30</code></td>
                <td>Yes</td>
                <td><code className="ds-code">1</code></td>
                <td><code className="ds-code">i++</code>, swap <code className="ds-code">arr[1] (80) &lt;-&gt; arr[2] (30)</code></td>
                <td><code className="ds-code">[10, 30, 80, 90, 40]</code></td>
              </tr>
              <tr>
                <td>4</td>
                <td><code className="ds-code">3</code></td>
                <td><code className="ds-code">90</code></td>
                <td>No</td>
                <td><code className="ds-code">1</code></td>
                <td>Skip (<code className="ds-code">90 &gt; 40</code>)</td>
                <td><code className="ds-code">[10, 30, 80, 90, 40]</code></td>
              </tr>
              <tr>
                <td>Final</td>
                <td>—</td>
                <td>—</td>
                <td>—</td>
                <td><code className="ds-code">1</code></td>
                <td>Swap <code className="ds-code">arr[i+1] (80) &lt;-&gt; arr[4] (40)</code>, return <code className="ds-code">p = 2</code></td>
                <td><code className="ds-code">[10, 30, 40, 90, 80]</code></td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">Merge Sort Tree vs. Quick Sort Partitioning</h3>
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
              {/* Left: Merge Sort */}
              <text x="168" y="22" textAnchor="middle" fill="#3b82f6" fontSize="11.5" fontWeight="700">
                Merge Sort (Divide -&gt; Stable Merge)
              </text>
              <rect x="88" y="34" width="160" height="24" rx={5} fill="#161b22" stroke="#3b82f6" />
              <text x="168" y="50" textAnchor="middle" fill="#f8fafc" fontSize="11">
                [38, 27, 43, 10]
              </text>
              <line x1="128" y1="58" x2="92" y2="76" stroke="#475569" strokeWidth="1.5" />
              <line x1="208" y1="58" x2="244" y2="76" stroke="#475569" strokeWidth="1.5" />

              <rect x="40" y="76" width="104" height="24" rx={5} fill="#161b22" stroke="#64748b" />
              <text x="92" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                [38, 27]
              </text>
              <rect x="192" y="76" width="104" height="24" rx={5} fill="#161b22" stroke="#64748b" />
              <text x="244" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                [43, 10]
              </text>

              <line x1="92" y1="100" x2="92" y2="114" stroke="#10b981" strokeWidth="1.5" />
              <line x1="244" y1="100" x2="244" y2="114" stroke="#10b981" strokeWidth="1.5" />

              <rect x="40" y="114" width="104" height="22" rx={5} fill="#064e3b" stroke="#10b981" />
              <text x="92" y="129" textAnchor="middle" fill="#a7f3d0" fontSize="10.5">
                [27, 38]
              </text>
              <rect x="192" y="114" width="104" height="22" rx={5} fill="#064e3b" stroke="#10b981" />
              <text x="244" y="129" textAnchor="middle" fill="#a7f3d0" fontSize="10.5">
                [10, 43]
              </text>

              <line x1="92" y1="136" x2="140" y2="149" stroke="#10b981" strokeWidth="1.5" />
              <line x1="244" y1="136" x2="196" y2="149" stroke="#10b981" strokeWidth="1.5" />
              <rect x="88" y="149" width="160" height="24" rx={5} fill="#064e3b" stroke="#10b981" />
              <text x="168" y="165" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">
                [10, 27, 38, 43]
              </text>

              {/* Divider */}
              <line x1="340" y1="16" x2="340" y2="170" stroke="#30363d" strokeDasharray="4 4" />

              {/* Right: Quick Sort */}
              <text x="510" y="22" textAnchor="middle" fill="#f59e0b" fontSize="11.5" fontWeight="700">
                Quick Sort (Lomuto Partition)
              </text>
              <rect x="382" y="34" width="256" height="26" rx={5} fill="#161b22" stroke="#64748b" />
              <text x="510" y="51" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                [10, 80, 30, 90, | pivot=40]
              </text>

              <line x1="510" y1="60" x2="510" y2="86" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="510" y="77" textAnchor="middle" fill="#94a3b8" fontSize="10">
                scan j: swap &lt;= 40 to left
              </text>

              <rect x="366" y="90" width="94" height="28" rx={5} fill="#1e293b" stroke="#3b82f6" />
              <text x="413" y="108" textAnchor="middle" fill="#93c5fd" fontSize="11">
                [10, 30]
              </text>
              <rect x="470" y="90" width="80" height="28" rx={5} fill="#451a03" stroke="#f59e0b" strokeWidth="2" />
              <text x="510" y="108" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">
                40 (p)
              </text>
              <rect x="560" y="90" width="94" height="28" rx={5} fill="#1e293b" stroke="#a855f7" />
              <text x="607" y="108" textAnchor="middle" fill="#d8b4fe" fontSize="11">
                [90, 80]
              </text>

              <text x="413" y="140" textAnchor="middle" fill="#94a3b8" fontSize="10">
                &lt;= pivot
              </text>
              <text x="510" y="140" textAnchor="middle" fill="#f59e0b" fontSize="10">
                final idx
              </text>
              <text x="607" y="140" textAnchor="middle" fill="#94a3b8" fontSize="10">
                &gt; pivot
              </text>
              <text x="510" y="165" textAnchor="middle" fill="#64748b" fontSize="10">
                Recurse [low..p-1] &amp; [p+1..high]
              </text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "sortTemplatesTricks",
      labelText: "Templates & Tricks",
      labelColor: tokens.accent2,
      title: "Production Java Templates & Interview Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">1. Production Merge Sort Template (Stable, O(N log N))</h3>
          <pre className="ds-pre">
            <code>{`void mergeSort(int[] arr, int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSort(arr, l, mid);
    mergeSort(arr, mid + 1, r);

    int[] tmp = new int[r - l + 1];
    int i = l, j = mid + 1, k = 0;
    while (i <= mid && j <= r) {
        // Use <= (not <) to preserve stability for equal keys
        tmp[k++] = (arr[i] <= arr[j]) ? arr[i++] : arr[j++];
    }
    while (i <= mid) tmp[k++] = arr[i++];
    while (j <= r) tmp[k++] = arr[j++];
    System.arraycopy(tmp, 0, arr, l, tmp.length);
}`}</code>
          </pre>

          <h3 className="ds-h3">2. Production Quick Sort Template (Randomized Lomuto)</h3>
          <pre className="ds-pre">
            <code>{`private static final java.util.Random RNG = new java.util.Random();

void quickSort(int[] arr, int low, int high) {
    if (low >= high) return;
    int p = partition(arr, low, high);
    quickSort(arr, low, p - 1);
    quickSort(arr, p + 1, high);
}

int partition(int[] arr, int low, int high) {
    // Randomize pivot into arr[high] to prevent O(N^2) on sorted input
    int randIdx = low + RNG.nextInt(high - low + 1);
    swap(arr, randIdx, high);

    int pivot = arr[high], i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            swap(arr, ++i, j);
        }
    }
    swap(arr, i + 1, high);
    return i + 1;
}

void swap(int[] arr, int a, int b) {
    int tmp = arr[a]; arr[a] = arr[b]; arr[b] = tmp;
}`}</code>
          </pre>

          <h3 className="ds-h3">3. Insertion Sort Template (Shift-Based, O(N) Best Case)</h3>
          <pre className="ds-pre">
            <code>{`void insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">High-Yield Sorting Tricks</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Bubble Sort Early-Exit Flag:</strong>{" "}
                Track <code className="ds-code">boolean swapped = false</code>{" "}
                per pass; if a full pass makes zero swaps, break immediately —
                cuts best-case to <span className="tc tc-n">O(N)</span>.
              </li>
              <li>
                <strong className="ds-strong">Shift vs. 3-Line Swap in Insertion Sort:</strong>{" "}
                Saving <code className="ds-code">key = arr[i]</code> and
                shifting right cuts array writes by 3x compared to swapping
                adjacent pairs inside the inner loop.
              </li>
              <li>
                <strong className="ds-strong">Counting Inversions via Merge Sort:</strong>{" "}
                Whenever <code className="ds-code">arr[j] &lt; arr[i]</code>{" "}
                during merge, every remaining element in{" "}
                <code className="ds-code">[i..mid]</code> forms an inversion
                with <code className="ds-code">arr[j]</code> → add{" "}
                <code className="ds-code">mid - i + 1</code>.
              </li>
              <li>
                <strong className="ds-strong">Safe Comparator Overflow Rule:</strong>{" "}
                Never write <code className="ds-code">(a, b) -&gt; a - b</code>{" "}
                when values can be near{" "}
                <code className="ds-code">Integer.MIN_VALUE</code> /{" "}
                <code className="ds-code">MAX_VALUE</code> — use{" "}
                <code className="ds-code">Integer.compare(a, b)</code>.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Critical Interview Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">
                  Java <code className="ds-code">Arrays.sort(int[])</code> vs{" "}
                  <code className="ds-code">Arrays.sort(T[])</code>:
                </strong>{" "}
                Primitive <code className="ds-code">Arrays.sort(int[])</code>{" "}
                uses <strong className="ds-strong">Dual-Pivot Quicksort</strong>{" "}
                (unstable, <span className="tc tc-bad">O(N²)</span> on crafted
                adversarial inputs), whereas object{" "}
                <code className="ds-code">Arrays.sort(T[])</code> and{" "}
                <code className="ds-code">Collections.sort()</code> use{" "}
                <strong className="ds-strong">TimSort</strong> (hybrid Merge +
                Insertion Sort, stable,{" "}
                <span className="tc tc-nlogn">O(N log N)</span> worst case).
              </li>
              <li>
                <strong className="ds-strong">
                  The <code className="ds-code">&lt;=</code> Stability Trap:
                </strong>{" "}
                In Merge Sort, writing{" "}
                <code className="ds-code">arr[i] &lt; arr[j]</code> instead of{" "}
                <code className="ds-code">arr[i] &lt;= arr[j]</code> pulls equal
                keys from the right subarray first and silently{" "}
                <em>destroys stability</em>.
              </li>
              <li>
                <strong className="ds-strong">
                  Quick Sort <span className="tc tc-bad">O(N²)</span> Trap:
                </strong>{" "}
                Always picking <code className="ds-code">arr[high]</code> or{" "}
                <code className="ds-code">arr[low]</code> on an already-sorted
                or reverse-sorted array yields{" "}
                <code className="ds-code">0</code> and{" "}
                <code className="ds-code">N - 1</code> partitions. Always
                randomize the pivot or use median-of-three.
              </li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "sortProblems",
      labelText: "Canonical",
      labelColor: tokens.accent2,
      title: "Sorting Algorithms — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={SORT_GROUPS} accent={tokens.accent2} />,
    },
  ],
};
