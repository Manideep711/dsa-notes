import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const QUEUE_PROBLEMS = [
  {
    pattern: "Queue & Monotonic Deque",
    summary:
      "Use a FIFO queue for level-by-level processing and stream buffering, and a monotonic deque to track the min/max of a sliding window in O(1) amortized time.",
    problems: [
      {
        id: "pat-qu-1",
        title: "232. Implement Queue using Stacks",
        url: "https://leetcode.com/problems/implement-queue-using-stacks/",
        complexity: "O(1) amortized · O(N) space",
        hint: "Use two stacks: inStack for push, outStack for pop/peek. Only transfer inStack -> outStack when outStack is empty.",
        approach:
          "push(x) always pushes to inStack. shift() moves all elements from inStack to outStack ONLY if outStack is empty, preserving FIFO order. empty() checks that both stacks are empty.",
        code: `class MyQueue {
    private final Deque<Integer> in = new ArrayDeque<>();
    private final Deque<Integer> out = new ArrayDeque<>();

    public void push(int x) {
        in.push(x);
    }

    public int pop() {
        shift();
        return out.pop();
    }

    public int peek() {
        shift();
        return out.peek();
    }

    public boolean empty() {
        return in.isEmpty() && out.isEmpty();
    }

    private void shift() {
        if (out.isEmpty()) {
            while (!in.isEmpty()) out.push(in.pop());
        }
    }
}`,
      },
      {
        id: "pat-qu-2",
        title: "102. Binary Tree Level Order Traversal",
        url: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
        complexity: "O(N) time · O(N) space",
        hint: "Snapshot q.size() at the start of each level so you process only the nodes belonging to the current level.",
        approach:
          "Push root to a Queue. While non-empty, capture size = q.size() and loop size times: poll node, record its value, and enqueue non-null left and right children.",
        code: `class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int size = q.size();
            List<Integer> level = new ArrayList<>(size);
            for (int i = 0; i < size; i++) {
                TreeNode cur = q.poll();
                level.add(cur.val);
                if (cur.left != null) q.offer(cur.left);
                if (cur.right != null) q.offer(cur.right);
            }
            res.add(level);
        }
        return res;
    }
}`,
      },
      {
        id: "pat-qu-3",
        title: "239. Sliding Window Maximum",
        url: "https://leetcode.com/problems/sliding-window-maximum/",
        complexity: "O(N) time · O(K) space",
        hint: "Store indices in a decreasing monotonic deque. Evict out-of-window indices from the front and smaller values from the back.",
        approach:
          "For each index i: (1) pollFirst() if dq.peekFirst() <= i - k; (2) pollLast() while nums[dq.peekLast()] <= nums[i]; (3) offerLast(i); (4) once i >= k - 1, record nums[dq.peekFirst()].",
        code: `class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        int n = nums.length;
        int[] ans = new int[n - k + 1];
        Deque<Integer> dq = new ArrayDeque<>();
        for (int i = 0; i < n; i++) {
            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (i >= k - 1) ans[i - k + 1] = nums[dq.peekFirst()];
        }
        return ans;
    }
}`,
      },
      {
        id: "pat-qu-4",
        title: "933. Number of Recent Calls",
        url: "https://leetcode.com/problems/number-of-recent-calls/",
        complexity: "O(1) amortized · O(W) space",
        hint: "Enqueue each timestamp t, then evict timestamps from the front while they are strictly less than t - 3000.",
        approach:
          "Since timestamps arrive in strictly increasing order, a FIFO queue holds the active 3000ms window. Offer t, poll while q.peek() < t - 3000, and return q.size().",
        code: `class RecentCounter {
    private final Queue<Integer> q = new ArrayDeque<>();

    public int ping(int t) {
        q.offer(t);
        while (q.peek() < t - 3000) {
            q.poll();
        }
        return q.size();
    }
}`,
      },
    ],
  },
];

export const queuesPatternTab = {
  id: "queues",
  label: "Queue & Deque",
  colorVar: tokens.accent2,
  sections: [
    {
      id: "queuesMentalModel",
      labelText: "Mental Model",
      labelColor: tokens.accent2,
      title: "Queue & Deque — FIFO Ordering, Buffering & Double-Ended Control",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            Where a Stack enforces <strong className="ds-strong">LIFO</strong> (Last-In, First-Out), a{" "}
            <strong className="ds-strong">Queue</strong> enforces <strong className="ds-strong">FIFO</strong>{" "}
            (First-In, First-Out): elements enter at the <strong className="ds-strong">rear</strong> (enqueue) and
            leave from the <strong className="ds-strong">front</strong> (dequeue). Think of people standing in line at
            a ticket counter—whoever arrives first is served first. If you enqueue{" "}
            <code className="ds-code">10, 11, 12</code>, they must exit in exact arrival order:{" "}
            <code className="ds-code">10</code>, then <code className="ds-code">11</code>, then{" "}
            <code className="ds-code">12</code>.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <strong className="ds-strong">Core Primitives (O(1))</strong>
              <p className="ds-p">
                <code className="ds-code">offer(x)</code> appends at the rear,{" "}
                <code className="ds-code">poll()</code> removes from the front,{" "}
                <code className="ds-code">peek()</code> inspects the front without removing, and{" "}
                <code className="ds-code">isEmpty()</code> checks emptiness. Prefer{" "}
                <code className="ds-code">offer/poll/peek</code> (return <code className="ds-code">null</code>/
                <code className="ds-code">false</code>) over <code className="ds-code">add/remove/element</code>{" "}
                (throw exceptions).
              </p>
            </div>
            <div className="prop-card">
              <strong className="ds-strong">Order Preservation &amp; Buffering</strong>
              <p className="ds-p">
                Queues preserve exact arrival order while decoupling producers from consumers. Fixed-capacity{" "}
                <strong className="ds-strong">Circular Queues</strong> wrap indices with{" "}
                <code className="ds-code">(idx + 1) % cap</code> so neither enqueue nor dequeue ever shifts array
                elements.
              </p>
            </div>
            <div className="prop-card">
              <strong className="ds-strong">Wavefront / Level Guarantee</strong>
              <p className="ds-p">
                In trees and unweighted graphs, pushing neighbors into a FIFO queue guarantees every node at distance{" "}
                <code className="ds-code">d</code> is processed before any node at distance{" "}
                <code className="ds-code">d + 1</code>—making BFS optimal for level order, flood fill, and shortest
                paths.
              </p>
            </div>
            <div className="prop-card">
              <strong className="ds-strong">Double-Ended &amp; Monotonicity</strong>
              <p className="ds-p">
                A <strong className="ds-strong">Deque</strong> supports <span className="tc tc-1">O(1)</span>{" "}
                insertion and removal at <em>both</em> ends. Maintaining monotonic order inside a deque lets us evict
                expired indices from the front and dominated candidates from the back for{" "}
                <span className="tc tc-n">O(N)</span> sliding-window extrema.
              </p>
            </div>
          </div>

          <div className="callout info">
            <div className="callout-label">When to Use (Signal Clues)</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Level-by-Level / Wavefront Traversal:</strong> Binary tree level order,
                Breadth-First Search (BFS), flood fill, and shortest path in unweighted graphs.
              </li>
              <li>
                <strong className="ds-strong">First-Come, First-Served (FCFS) &amp; Buffering:</strong> OS CPU/task
                scheduling, producer-consumer pipelines, web request handling, and LRU cache eviction order.
              </li>
              <li>
                <strong className="ds-strong">Moving / Sliding Window Extrema:</strong> Tracking the max or min of a
                window of size <code className="ds-code">K</code> in <span className="tc tc-1">O(1)</span> amortized
                per step &rarr; <strong className="ds-strong">Monotonic Deque</strong>.
              </li>
              <li>
                <strong className="ds-strong">Time-Window Stream Counters:</strong> Retaining only recent events within{" "}
                <code className="ds-code">[t - W, t]</code> by polling expired timestamps from the front.
              </li>
            </ul>
          </div>

          <h3 className="ds-h3">Java Backing Choice: ArrayDeque vs LinkedList</h3>
          <p className="ds-p">
            Always initialize <code className="ds-code">Queue&lt;T&gt; q = new ArrayDeque&lt;&gt;();</code> or{" "}
            <code className="ds-code">Deque&lt;T&gt; dq = new ArrayDeque&lt;&gt;();</code> unless you explicitly need{" "}
            <code className="ds-code">null</code> elements. <code className="ds-code">ArrayDeque</code> uses a
            contiguous resizable circular array with zero per-node heap allocations, giving much better CPU cache
            locality and lower memory overhead than <code className="ds-code">LinkedList</code>.
          </p>

          <div className="diagram-wrap">
            <svg
              viewBox="0 0 720 220"
              style={{
                width: "100%",
                height: "auto",
                background: "#0d1117",
                borderRadius: 10,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {/* Left: FIFO Queue */}
              <text x="18" y="24" fill="#94a3b8" fontSize="11" fontWeight="700">
                1. SIMPLE FIFO QUEUE
              </text>
              <text x="18" y="42" fill="#cbd5e1" fontSize="10">
                poll() front · offer() rear
              </text>

              <text x="18" y="96" fill="#4ade80" fontSize="10">poll()</text>
              <line x1="60" y1="92" x2="82" y2="92" stroke="#4ade80" strokeWidth="2" />
              <polygon points="60,87 52,92 60,97" fill="#4ade80" />

              <rect x="86" y="72" width="40" height="40" rx="5" fill="#1e293b" stroke="#38bdf8" />
              <text x="106" y="96" fill="#e0f2fe" fontSize="11" textAnchor="middle">10</text>
              <rect x="131" y="72" width="40" height="40" rx="5" fill="#1e293b" stroke="#38bdf8" />
              <text x="151" y="96" fill="#e0f2fe" fontSize="11" textAnchor="middle">11</text>
              <rect x="176" y="72" width="40" height="40" rx="5" fill="#1e293b" stroke="#38bdf8" />
              <text x="196" y="96" fill="#e0f2fe" fontSize="11" textAnchor="middle">12</text>

              <line x1="222" y1="92" x2="244" y2="92" stroke="#f59e0b" strokeWidth="2" />
              <polygon points="222,87 215,92 222,97" fill="#f59e0b" />
              <text x="247" y="96" fill="#fcd34d" fontSize="10">offer(13)</text>

              <text x="106" y="130" fill="#94a3b8" fontSize="9" textAnchor="middle">front</text>
              <text x="196" y="130" fill="#94a3b8" fontSize="9" textAnchor="middle">rear</text>
              <text x="18" y="162" fill="#64748b" fontSize="9">Ticket counter: 10 out first</text>
              <text x="18" y="178" fill="#64748b" fontSize="9">Java: Queue&lt;T&gt; = ArrayDeque</text>

              {/* Divider 1 */}
              <line x1="306" y1="14" x2="306" y2="204" stroke="#334155" strokeDasharray="4 4" />

              {/* Middle: Circular Ring Buffer */}
              <text x="322" y="24" fill="#94a3b8" fontSize="11" fontWeight="700">
                2. CIRCULAR RING BUFFER
              </text>
              <text x="322" y="42" fill="#cbd5e1" fontSize="10">
                next = (idx + 1) % cap
              </text>

              <circle cx="404" cy="116" r="46" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="3 3" />
              <rect x="386" y="56" width="36" height="24" rx="4" fill="#14532d" stroke="#4ade80" />
              <text x="404" y="72" fill="#dcfce7" fontSize="10" textAnchor="middle">H:10</text>
              <rect x="434" y="104" width="36" height="24" rx="4" fill="#1e293b" stroke="#38bdf8" />
              <text x="452" y="120" fill="#e0f2fe" fontSize="10" textAnchor="middle">11</text>
              <rect x="386" y="152" width="36" height="24" rx="4" fill="#1e293b" stroke="#f59e0b" />
              <text x="404" y="168" fill="#fcd34d" fontSize="10" textAnchor="middle">T:12</text>
              <rect x="338" y="104" width="36" height="24" rx="4" fill="#0f172a" stroke="#475569" />
              <text x="356" y="120" fill="#64748b" fontSize="10" textAnchor="middle">free</text>

              <text x="322" y="198" fill="#64748b" fontSize="9">Zero element shifting on poll</text>

              {/* Divider 2 */}
              <line x1="498" y1="14" x2="498" y2="204" stroke="#334155" strokeDasharray="4 4" />

              {/* Right: Deque */}
              <text x="514" y="24" fill="#94a3b8" fontSize="11" fontWeight="700">
                3. DEQUE (BOTH ENDS)
              </text>
              <text x="514" y="42" fill="#cbd5e1" fontSize="10">
                O(1) add/remove front &amp; back
              </text>

              <text x="514" y="76" fill="#4ade80" fontSize="9">offerFirst / pollFirst</text>
              <rect x="524" y="88" width="174" height="40" rx="6" fill="#161b22" stroke="#334155" />
              <rect x="532" y="95" width="46" height="26" rx="4" fill="#14532d" stroke="#4ade80" />
              <text x="555" y="112" fill="#dcfce7" fontSize="10" textAnchor="middle">Front</text>
              <rect x="588" y="95" width="46" height="26" rx="4" fill="#1e293b" stroke="#60a5fa" />
              <text x="611" y="112" fill="#bfdbfe" fontSize="10" textAnchor="middle">Mid</text>
              <rect x="644" y="95" width="46" height="26" rx="4" fill="#1e293b" stroke="#f87171" />
              <text x="667" y="112" fill="#fecaca" fontSize="10" textAnchor="middle">Back</text>
              <text x="698" y="146" fill="#fca5a5" fontSize="9" textAnchor="end">offerLast / pollLast</text>

              <text x="514" y="176" fill="#64748b" fontSize="9">Supports both FIFO &amp; LIFO</text>
              <text x="514" y="192" fill="#64748b" fontSize="9">Basis for Monotonic Deque</text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "queuesVariantsDryRun",
      labelText: "Variants & Dry Run",
      labelColor: tokens.accent2,
      title: "Queue Variants, Priority Connection & Step-by-Step Dry Runs",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">Queue Family Comparison</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Variant</th>
                <th>Core Operations</th>
                <th>Key Invariant</th>
                <th>Primary Use Cases</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Simple Queue</strong></td>
                <td><code className="ds-code">offer</code> (rear), <code className="ds-code">poll</code> (front)</td>
                <td>Strict FIFO arrival order</td>
                <td>BFS level order, flood fill, recent calls</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Circular Queue</strong></td>
                <td>Fixed array with <code className="ds-code">(idx + 1) % cap</code></td>
                <td>Wrap-around pointers; no element shifting</td>
                <td>Bounded ring buffers, OS task scheduling</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Deque</strong></td>
                <td><code className="ds-code">offerFirst/Last</code>, <code className="ds-code">pollFirst/Last</code></td>
                <td>O(1) mutation at both front and rear</td>
                <td>Sliding window, palindrome checks, work-stealing</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Monotonic Deque</strong></td>
                <td>Evict expired front + dominated back</td>
                <td>Front is always window extremum; indices &gt; <code className="ds-code">i - k</code></td>
                <td>Sliding Window Maximum / Minimum</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Two-Stack Queue</strong></td>
                <td><code className="ds-code">in</code> stack &rarr; <code className="ds-code">out</code> stack</td>
                <td>Transfer <code className="ds-code">in &rarr; out</code> <em>only</em> when <code className="ds-code">out</code> is empty</td>
                <td>Amortized <span className="tc tc-1">O(1)</span> FIFO via LIFO stacks</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Priority Queue (Heap)</strong></td>
                <td><code className="ds-code">offer</code> / <code className="ds-code">poll</code> by priority</td>
                <td>Default Java <code className="ds-code">PriorityQueue</code> is a Min-Heap</td>
                <td>Kth largest via K-sized window, Dijkstra shortest path</td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">Dry Run 1: Two-Stack Queue Lazy Transfer</h3>
          <p className="ds-p">
            Suppose we execute <code className="ds-code">push(10, 11, 12, 13)</code>,{" "}
            <code className="ds-code">pop()</code>, <code className="ds-code">push(14, 15)</code>,{" "}
            <code className="ds-code">pop()</code>. A single stack reverses order (<code className="ds-code">13, 12, 11, 10</code>);
            pouring into a second stack reverses it a second time to restore FIFO (<code className="ds-code">10, 11, 12, 13</code>):
          </p>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">Push 10, 11, 12, 13:</strong>{" "}
              <code className="ds-code">in = [10, 11, 12, 13]</code> (top <code className="ds-code">13</code>),{" "}
              <code className="ds-code">out = []</code>.
            </li>
            <li>
              <strong className="ds-strong">Pop():</strong> <code className="ds-code">out</code> is empty, so transfer
              all of <code className="ds-code">in</code> to <code className="ds-code">out</code> &rarr;{" "}
              <code className="ds-code">out = [13, 12, 11, 10]</code> (top <code className="ds-code">10</code>). Pop
              returns <code className="ds-code">10</code>; <code className="ds-code">out = [13, 12, 11]</code>.
            </li>
            <li>
              <strong className="ds-strong">Push 14, 15:</strong> Push onto <code className="ds-code">in = [14, 15]</code>.
              We <em>must not</em> transfer into <code className="ds-code">out</code> while{" "}
              <code className="ds-code">out</code> still holds <code className="ds-code">[13, 12, 11]</code>—otherwise{" "}
              <code className="ds-code">14</code> and <code className="ds-code">15</code> would sit on top of{" "}
              <code className="ds-code">11</code> and jump ahead of <code className="ds-code">11, 12, 13</code>!
            </li>
            <li>
              <strong className="ds-strong">Pop():</strong> <code className="ds-code">out</code> is non-empty, so
              directly pop <code className="ds-code">11</code> in <span className="tc tc-1">O(1)</span>. Elements{" "}
              <code className="ds-code">14, 15</code> wait in <code className="ds-code">in</code> until{" "}
              <code className="ds-code">11, 12, 13</code> are all popped.
            </li>
          </ol>

          <h3 className="ds-h3">Dry Run 2: BFS Level-Order Snapshot (Tree [3, 9, 20, null, null, 15, 7])</h3>
          <ol className="ds-steps">
            <li>
              <strong className="ds-strong">Start:</strong> Enqueue <code className="ds-code">3</code>.{" "}
              <code className="ds-code">q = [3]</code>.
            </li>
            <li>
              <strong className="ds-strong">Level 0 (size = 1):</strong> Poll <code className="ds-code">3</code>, offer{" "}
              <code className="ds-code">9</code> and <code className="ds-code">20</code>. Record{" "}
              <code className="ds-code">[3]</code>. Now <code className="ds-code">q = [9, 20]</code>.
            </li>
            <li>
              <strong className="ds-strong">Level 1 (size = 2):</strong> Snapshot <code className="ds-code">size = 2</code>{" "}
              before looping. Poll <code className="ds-code">9</code> (no children), poll{" "}
              <code className="ds-code">20</code> (offer <code className="ds-code">15, 7</code>). Because the loop
              runs only <code className="ds-code">2</code> times, <code className="ds-code">15</code> and{" "}
              <code className="ds-code">7</code> stay queued for Level 2. Record <code className="ds-code">[9, 20]</code>.
            </li>
            <li>
              <strong className="ds-strong">Level 2 (size = 2):</strong> Poll <code className="ds-code">15</code> and{" "}
              <code className="ds-code">7</code>. Record <code className="ds-code">[15, 7]</code>. Queue is empty &rarr;
              return <code className="ds-code">[[3], [9, 20], [15, 7]]</code>.
            </li>
          </ol>

          <h3 className="ds-h3">Dry Run 3: Monotonic Decreasing Deque Trace (nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3)</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>i</th>
                <th>nums[i]</th>
                <th>Expired Front (idx &le; i - 3)</th>
                <th>Popped Back (&le; nums[i])</th>
                <th>Deque Indices (Values)</th>
                <th>Window Max</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>0</td>
                <td>1</td>
                <td>—</td>
                <td>—</td>
                <td><code className="ds-code">[0(1)]</code></td>
                <td>—</td>
              </tr>
              <tr>
                <td>1</td>
                <td>3</td>
                <td>—</td>
                <td><code className="ds-code">0(1)</code></td>
                <td><code className="ds-code">[1(3)]</code></td>
                <td>—</td>
              </tr>
              <tr>
                <td>2</td>
                <td>-1</td>
                <td>—</td>
                <td>—</td>
                <td><code className="ds-code">[1(3), 2(-1)]</code></td>
                <td><strong className="ds-strong">3</strong></td>
              </tr>
              <tr>
                <td>3</td>
                <td>-3</td>
                <td>—</td>
                <td>—</td>
                <td><code className="ds-code">[1(3), 2(-1), 3(-3)]</code></td>
                <td><strong className="ds-strong">3</strong></td>
              </tr>
              <tr>
                <td>4</td>
                <td>5</td>
                <td><code className="ds-code">1(3)</code> (1 &le; 1)</td>
                <td><code className="ds-code">3(-3), 2(-1)</code></td>
                <td><code className="ds-code">[4(5)]</code></td>
                <td><strong className="ds-strong">5</strong></td>
              </tr>
              <tr>
                <td>5</td>
                <td>3</td>
                <td>—</td>
                <td>—</td>
                <td><code className="ds-code">[4(5), 5(3)]</code></td>
                <td><strong className="ds-strong">5</strong></td>
              </tr>
              <tr>
                <td>6</td>
                <td>6</td>
                <td>—</td>
                <td><code className="ds-code">5(3), 4(5)</code></td>
                <td><code className="ds-code">[6(6)]</code></td>
                <td><strong className="ds-strong">6</strong></td>
              </tr>
              <tr>
                <td>7</td>
                <td>7</td>
                <td>—</td>
                <td><code className="ds-code">6(6)</code></td>
                <td><code className="ds-code">[7(7)]</code></td>
                <td><strong className="ds-strong">7</strong></td>
              </tr>
            </tbody>
          </table>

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
              {/* Left: Two-Stack Queue */}
              <text x="18" y="24" fill="#94a3b8" fontSize="11" fontWeight="700">
                TWO-STACK LAZY TRANSFER
              </text>
              <text x="18" y="42" fill="#cbd5e1" fontSize="10">
                Transfer in &rarr; out ONLY when out is empty
              </text>

              {/* in stack */}
              <rect x="24" y="62" width="76" height="104" rx="5" fill="#161b22" stroke="#38bdf8" />
              <text x="62" y="182" fill="#38bdf8" fontSize="10" textAnchor="middle">inStack</text>
              <rect x="32" y="134" width="60" height="24" rx="4" fill="#1e293b" stroke="#38bdf8" />
              <text x="62" y="150" fill="#e0f2fe" fontSize="10" textAnchor="middle">14</text>
              <rect x="32" y="104" width="60" height="24" rx="4" fill="#1e293b" stroke="#38bdf8" />
              <text x="62" y="120" fill="#e0f2fe" fontSize="10" textAnchor="middle">15 (top)</text>

              {/* arrow */}
              <line x1="108" y1="112" x2="174" y2="112" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3" />
              <polygon points="174,107 182,112 174,117" fill="#f59e0b" />
              <text x="143" y="96" fill="#fcd34d" fontSize="9" textAnchor="middle">pour if</text>
              <text x="143" y="130" fill="#fcd34d" fontSize="9" textAnchor="middle">out empty</text>

              {/* out stack */}
              <rect x="190" y="62" width="84" height="104" rx="5" fill="#161b22" stroke="#4ade80" />
              <text x="232" y="182" fill="#4ade80" fontSize="10" textAnchor="middle">outStack</text>
              <rect x="198" y="134" width="68" height="24" rx="4" fill="#1e293b" stroke="#60a5fa" />
              <text x="232" y="150" fill="#bfdbfe" fontSize="10" textAnchor="middle">13</text>
              <rect x="198" y="104" width="68" height="24" rx="4" fill="#1e293b" stroke="#60a5fa" />
              <text x="232" y="120" fill="#bfdbfe" fontSize="10" textAnchor="middle">12</text>
              <rect x="198" y="74" width="68" height="24" rx="4" fill="#14532d" stroke="#4ade80" />
              <text x="232" y="90" fill="#dcfce7" fontSize="10" textAnchor="middle">11 (pop)</text>

              {/* Divider */}
              <line x1="316" y1="14" x2="316" y2="186" stroke="#334155" strokeDasharray="4 4" />

              {/* Right: Monotonic Deque */}
              <text x="336" y="24" fill="#94a3b8" fontSize="11" fontWeight="700">
                MONOTONIC DEQUE (i = 4, nums[4] = 5, k = 3)
              </text>
              <text x="336" y="42" fill="#cbd5e1" fontSize="10">
                Evict expired front &amp; dominated back in O(1) amortized
              </text>

              <rect x="336" y="68" width="340" height="52" rx="6" fill="#161b22" stroke="#334155" />
              <rect x="346" y="78" width="82" height="32" rx="4" fill="#3f1d1d" stroke="#f87171" strokeDasharray="3 2" />
              <text x="387" y="98" fill="#fca5a5" fontSize="10" textAnchor="middle">1(3) expired</text>

              <rect x="438" y="78" width="82" height="32" rx="4" fill="#3f1d1d" stroke="#f59e0b" strokeDasharray="3 2" />
              <text x="479" y="98" fill="#fcd34d" fontSize="10" textAnchor="middle">2(-1),3(-3)</text>

              <rect x="530" y="78" width="136" height="32" rx="4" fill="#14532d" stroke="#4ade80" />
              <text x="598" y="98" fill="#dcfce7" fontSize="10" textAnchor="middle">offerLast: 4(5)</text>

              <text x="336" y="144" fill="#fca5a5" fontSize="10">1. idx 1 &le; 4 - 3 &rarr; pollFirst()</text>
              <text x="336" y="162" fill="#fcd34d" fontSize="10">2. -3 &le; 5, -1 &le; 5 &rarr; pollLast() twice</text>
              <text x="336" y="180" fill="#4ade80" fontSize="10">3. Front is 4(5) &rarr; Window Max = 5</text>
            </svg>
          </div>
        </>
      ),
    },
    {
      id: "queuesTemplatesTricks",
      labelText: "Templates & Tricks",
      labelColor: tokens.accent2,
      title: "Production Java Templates, Complexity & Edge-Case Pitfalls",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">Template 1: BFS Level-Order Traversal (Snapshot Size)</h3>
          <pre className="ds-pre">
            <code>{`List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> res = new ArrayList<>();
    if (root == null) return res;

    Queue<TreeNode> q = new ArrayDeque<>();
    q.offer(root);

    while (!q.isEmpty()) {
        int size = q.size(); // snapshot nodes in the current level
        List<Integer> level = new ArrayList<>(size);
        for (int i = 0; i < size; i++) {
            TreeNode cur = q.poll();
            level.add(cur.val);
            if (cur.left != null) q.offer(cur.left);
            if (cur.right != null) q.offer(cur.right);
        }
        res.add(level);
    }
    return res;
}`}</code>
          </pre>

          <h3 className="ds-h3">Template 2: Two-Stack Queue (Amortized O(1) Lazy Transfer)</h3>
          <pre className="ds-pre">
            <code>{`class MyQueue {
    private final Deque<Integer> in = new ArrayDeque<>();
    private final Deque<Integer> out = new ArrayDeque<>();

    public void push(int x) { in.push(x); }

    public int pop() {
        shift();
        return out.pop();
    }

    public int peek() {
        shift();
        return out.peek();
    }

    public boolean empty() { return in.isEmpty() && out.isEmpty(); }

    private void shift() {
        if (out.isEmpty()) {
            while (!in.isEmpty()) out.push(in.pop());
        }
    }
}`}</code>
          </pre>

          <h3 className="ds-h3">Template 3: Monotonic Decreasing Deque (Sliding Window Maximum)</h3>
          <pre className="ds-pre">
            <code>{`int[] maxSlidingWindow(int[] nums, int k) {
    int n = nums.length;
    int[] ans = new int[n - k + 1];
    Deque<Integer> dq = new ArrayDeque<>(); // stores indices, decreasing values

    for (int i = 0; i < n; i++) {
        if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
        while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
        dq.offerLast(i);
        if (i >= k - 1) ans[i - k + 1] = nums[dq.peekFirst()];
    }
    return ans;
}`}</code>
          </pre>

          <h3 className="ds-h3">Template 4: Fixed-Capacity Circular Ring Buffer</h3>
          <pre className="ds-pre">
            <code>{`class CircularQueue {
    private final int[] data;
    private int head = 0, tail = 0, size = 0;

    CircularQueue(int cap) { data = new int[cap]; }

    boolean offer(int x) {
        if (size == data.length) return false;
        data[tail] = x;
        tail = (tail + 1) % data.length;
        size++;
        return true;
    }

    Integer poll() {
        if (size == 0) return null;
        int val = data[head];
        head = (head + 1) % data.length;
        size--;
        return val;
    }
}`}</code>
          </pre>

          <h3 className="ds-h3">Template 5: PriorityQueue K-Window (Kth Largest Element)</h3>
          <pre className="ds-pre">
            <code>{`int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    for (int num : nums) {
        minHeap.offer(num);
        if (minHeap.size() > k) minHeap.poll(); // discard smallest outside K-window
    }
    return minHeap.peek();
}`}</code>
          </pre>

          <h3 className="ds-h3">Complexity Summary</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Pattern / Operation</th>
                <th>Time</th>
                <th>Space</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Simple / Circular Queue ops</td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td>Direct head/tail pointer update with modulo wrap</td>
              </tr>
              <tr>
                <td>Two-Stack Queue ops</td>
                <td><span className="tc tc-1">O(1)</span> amortized</td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td>Each item enters <code className="ds-code">in</code>, shifts once, exits <code className="ds-code">out</code></td>
              </tr>
              <tr>
                <td>BFS Level Order</td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td><span className="tc tc-n">O(W)</span></td>
                <td><code className="ds-code">W</code> is max level width (&le; N/2 in a binary tree)</td>
              </tr>
              <tr>
                <td>Monotonic Deque Window</td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td><span className="tc tc-1">O(K)</span></td>
                <td>Every index is pushed and popped at most once</td>
              </tr>
              <tr>
                <td>PriorityQueue K-Window</td>
                <td><span className="tc tc-nlogn">O(N log K)</span></td>
                <td><span className="tc tc-1">O(K)</span></td>
                <td>Heap height stays bounded at <code className="ds-code">log K</code></td>
              </tr>
            </tbody>
          </table>

          <div className="trick-box">
            <div className="trick-title">High-Leverage Tricks</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Snapshot <code className="ds-code">q.size()</code> before the BFS loop:</strong>{" "}
                Capturing <code className="ds-code">int size = q.size();</code> isolates the current level so newly
                enqueued children automatically wait for the next wave.
              </li>
              <li>
                <strong className="ds-strong">Store indices, not values, in a Monotonic Deque:</strong> Keeping indices
                lets you check both window expiration (<code className="ds-code">dq.peekFirst() &le; i - k</code>) and
                value dominance (<code className="ds-code">nums[dq.peekLast()] &le; nums[i]</code>).
              </li>
              <li>
                <strong className="ds-strong">Amortized O(1) Two-Stack Queue:</strong> Each element is pushed to{" "}
                <code className="ds-code">in</code> once, moved to <code className="ds-code">out</code> at most once,
                and popped from <code className="ds-code">out</code> once &rarr; at most 3 stack ops per item.
              </li>
              <li>
                <strong className="ds-strong">Min-Heap of size K for Kth Largest:</strong> Instead of sorting in{" "}
                <span className="tc tc-nlogn">O(N log N)</span> or popping <code className="ds-code">N - K</code>{" "}
                times, evict whenever <code className="ds-code">minHeap.size() &gt; k</code> so the{" "}
                <code className="ds-code">K</code> largest elements remain with the Kth largest at{" "}
                <code className="ds-code">peek()</code>.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Two-Stack Queue order corruption:</strong> Pouring{" "}
                <code className="ds-code">in &rarr; out</code> while <code className="ds-code">out</code> is non-empty
                places newer elements on top of older ones; also <code className="ds-code">empty()</code> must check{" "}
                <em>both</em> <code className="ds-code">in.isEmpty() &amp;&amp; out.isEmpty()</code>.
              </li>
              <li>
                <strong className="ds-strong"><code className="ds-code">ArrayDeque</code> rejects <code className="ds-code">null</code>:</strong>{" "}
                Missing <code className="ds-code">if (root == null) return res;</code> in BFS causes{" "}
                <code className="ds-code">q.offer(null)</code> to throw a{" "}
                <code className="ds-code">NullPointerException</code>.
              </li>
              <li>
                <strong className="ds-strong">Circular Queue full vs empty:</strong> When{" "}
                <code className="ds-code">head == tail</code>, you cannot tell empty from full without either a{" "}
                <code className="ds-code">size</code> counter or one wasted sentinel slot.
              </li>
              <li>
                <strong className="ds-strong">Monotonic Deque warm-up:</strong> Do not write to{" "}
                <code className="ds-code">ans[i - k + 1]</code> until <code className="ds-code">i &gt;= k - 1</code>,
                and always guard <code className="ds-code">!dq.isEmpty()</code> before peeking.
              </li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "queuesPractice",
      labelText: "Canonical Problems",
      labelColor: tokens.accent2,
      title: "Canonical Queue & Deque Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={QUEUE_PROBLEMS} accent={tokens.accent2} />,
    },
  ],
};
