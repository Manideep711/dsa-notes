import React from "react";
import { tokens } from "../../../tokens";
import { PatternProblems } from "../../../PatternProblems";

const FS_GROUPS = [
  {
    pattern: "Fast & Slow Pointers (Floyd's Tortoise & Hare)",
    summary:
      "Move slow by 1 step and fast by 2 steps to detect cycles, locate cycle entry points, find midpoints, or detect implicit sequence loops in O(1) space.",
    problems: [
      {
        id: "pat-fs-1",
        title: "Q1. Linked List Cycle",
        url: "https://leetcode.com/problems/linked-list-cycle/",
        complexity: "O(N) Time / O(1) Space",
        hint: "If a cycle exists, fast (2 steps) gains 1 node per iteration on slow (1 step) and must eventually collide with slow.",
        approach:
          "Initialize slow = head and fast = head. While fast != null && fast.next != null, advance slow = slow.next and fast = fast.next.next. If slow == fast, return true; if fast reaches null, return false.",
        code: `public class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
      },
      {
        id: "pat-fs-2",
        title: "Q2. Linked List Cycle II",
        url: "https://leetcode.com/problems/linked-list-cycle-ii/",
        complexity: "O(N) Time / O(1) Space",
        hint: "After slow and fast meet inside the cycle, reset slow to head and move both pointers 1 step at a time; they meet at the cycle start.",
        approach:
          "First detect the meeting point using slow (1x) and fast (2x). Since distance from head to cycle start equals distance from meeting point to cycle start (modulo cycle length), resetting slow = head and stepping both by 1 locates the exact entry node.",
        code: `public class Solution {
    public ListNode detectCycle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                slow = head;
                while (slow != fast) {
                    slow = slow.next;
                    fast = fast.next;
                }
                return slow;
            }
        }
        return null;
    }
}`,
      },
      {
        id: "pat-fs-3",
        title: "Q3. Middle of the Linked List",
        url: "https://leetcode.com/problems/middle-of-the-linked-list/",
        complexity: "O(N) Time / O(1) Space",
        hint: "When fast reaches the end (fast == null || fast.next == null), slow is at the exact middle (second middle for even length).",
        approach:
          "Start both slow and fast at head. Move slow by 1 and fast by 2 while fast != null && fast.next != null. Return slow.",
        code: `class Solution {
    public ListNode middleNode(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }
}`,
      },
      {
        id: "pat-fs-4",
        title: "Q4. Happy Number",
        url: "https://leetcode.com/problems/happy-number/",
        complexity: "O(log N) Time / O(1) Space",
        hint: "Repeatedly summing the squares of digits either reaches 1 or enters a cycle. Apply Floyd's cycle detection on the implicit sequence.",
        approach:
          "Define sumSquares(x) as the sum of squares of digits of x. Run slow = sumSquares(slow) and fast = sumSquares(sumSquares(fast)) until fast == 1 or slow == fast. Return fast == 1 || slow == 1.",
        code: `class Solution {
    public boolean isHappy(int n) {
        int slow = n, fast = n;
        do {
            slow = sumSquares(slow);
            fast = sumSquares(sumSquares(fast));
            if (fast == 1) return true;
        } while (slow != fast);
        return slow == 1;
    }

    private int sumSquares(int num) {
        int sum = 0;
        while (num > 0) {
            int d = num % 10;
            sum += d * d;
            num /= 10;
        }
        return sum;
    }
}`,
      },
    ],
  },
];

export const fastSlowPatternTab = {
  id: "patFastSlow",
  label: "Fast & Slow Pointers",
  colorVar: tokens.accent2,
  sections: [
    /* ================================================================
       SECTION 1: MENTAL MODEL
       ================================================================ */
    {
      id: "fsMentalModel",
      labelText: "Pattern 02 · Mental Model",
      labelColor: tokens.accent2,
      title: "Fast & Slow Pointers — Floyd's Tortoise & Hare",
      navLabel: "Mental Model",
      render: () => (
        <>
          <p className="ds-p">
            Also known as <strong className="ds-strong">Floyd&apos;s Cycle Detection</strong> (or
            the <strong className="ds-strong">Tortoise &amp; Hare</strong> technique), Fast &amp;
            Slow Pointers is a specialized two-pointer pattern for sequential structures where
            elements link to a single deterministic next state—such as{" "}
            <strong className="ds-strong">linked lists</strong>,{" "}
            <strong className="ds-strong">circular arrays</strong>, and{" "}
            <strong className="ds-strong">implicit number transformations</strong>.
          </p>

          <p className="ds-p">
            A naive solution stores every visited node or value in a{" "}
            <code className="ds-code">HashSet</code> / <code className="ds-code">ArrayList</code>{" "}
            (costing <span className="tc tc-bad">O(n) space</span>), or runs nested loops /
            two-pass length counting (costing <span className="tc tc-bad">O(n²) time</span> or extra
            traversals because linked lists have no <code className="ds-code">.length</code> or{" "}
            <code className="ds-code">.size()</code> property). By advancing{" "}
            <code className="ds-code">slow</code> by <strong className="ds-strong">1 step</strong>{" "}
            and <code className="ds-code">fast</code> by <strong className="ds-strong">2 steps</strong>,
            you achieve <span className="tc tc-n">O(n) time</span> and{" "}
            <span className="tc tc-1">O(1) space</span> with zero extra allocations and no input
            mutation.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-title">Singly vs Doubly Linked Node</div>
              <p className="ds-p">
                A singly linked <code className="ds-code">ListNode</code> holds{" "}
                <code className="ds-code">val</code> and <code className="ds-code">next</code>{" "}
                (defaulting to <code className="ds-code">null</code>). A doubly linked node adds{" "}
                <code className="ds-code">prev</code>. Because there is no random-access index or{" "}
                <code className="ds-code">.length</code>, relative pointer speed is how we measure
                position.
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">HashSet vs Floyd&apos;s O(1) Space</div>
              <p className="ds-p">
                A <code className="ds-code">HashSet&lt;ListNode&gt;</code> detects cycles in{" "}
                <span className="tc tc-n">O(n)</span> time by checking{" "}
                <code className="ds-code">seen.contains(curr)</code>, but consumes{" "}
                <span className="tc tc-bad">O(n)</span> heap memory. Floyd&apos;s uses two scalar
                references (<code className="ds-code">slow</code>,{" "}
                <code className="ds-code">fast</code>) for strict{" "}
                <span className="tc tc-1">O(1)</span> auxiliary space.
              </p>
            </div>
          </div>

          <div className="callout proof">
            <div className="callout-label">
              Relative-Velocity Proof: Why Fast (2x) Never Skips Past Slow (1x)
            </div>
            <p className="ds-p">
              Suppose both pointers have entered a cycle of length <code className="ds-code">C</code>,
              and the forward distance from <code className="ds-code">fast</code> to{" "}
              <code className="ds-code">slow</code> along the cycle is{" "}
              <code className="ds-code">G</code> nodes (<code className="ds-code">0 ≤ G &lt; C</code>).
              In every iteration:
            </p>
            <ul className="ds-ul">
              <li>
                <code className="ds-code">fast</code> advances <code className="ds-code">+2</code>{" "}
                steps; <code className="ds-code">slow</code> advances{" "}
                <code className="ds-code">+1</code> step.
              </li>
              <li>
                Their relative velocity is <code className="ds-code">2 − 1 = 1</code> node per
                step, so the gap strictly shrinks:{" "}
                <code className="ds-code">G → G − 1 → G − 2 → … → 1 → 0</code>.
              </li>
              <li>
                Even at the tightest near-miss (<code className="ds-code">G = 1</code>, where{" "}
                <code className="ds-code">fast</code> is 1 node behind{" "}
                <code className="ds-code">slow</code>), the next step moves{" "}
                <code className="ds-code">fast</code> by <code className="ds-code">+2</code> and{" "}
                <code className="ds-code">slow</code> by <code className="ds-code">+1</code>, landing
                both on the <strong className="ds-strong">exact same node</strong> (
                <code className="ds-code">G = 0</code>). Thus <code className="ds-code">fast</code>{" "}
                can never jump over <code className="ds-code">slow</code>, and collision is
                guaranteed within at most <code className="ds-code">C</code> steps after both enter
                the cycle.
              </li>
            </ul>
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
              <text x="20" y="24" fill="#8b949e" fontSize="11.5" fontWeight="600">
                Relative Velocity in a Cycle: fast (+2) closes gap on slow (+1) by 1 node/step
              </text>

              {/* Cycle Ring Nodes (5 nodes) */}
              {[
                { id: "A", x: 110, y: 74, stroke: "#58a6ff", tag: "fast (2x)" },
                { id: "B", x: 210, y: 58, stroke: "#30363d", tag: "" },
                { id: "C", x: 310, y: 74, stroke: "#3fb950", tag: "slow (1x)" },
                { id: "D", x: 265, y: 138, stroke: "#30363d", tag: "" },
                { id: "E", x: 155, y: 138, stroke: "#30363d", tag: "" },
              ].map((n) => (
                <g key={n.id}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="18"
                    fill="#161b22"
                    stroke={n.stroke}
                    strokeWidth="2"
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    fill="#e6edf3"
                    fontSize="12"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {n.id}
                  </text>
                  {n.tag && (
                    <text
                      x={n.x}
                      y={n.y - 24}
                      fill={n.stroke}
                      fontSize="10.5"
                      fontWeight="600"
                      textAnchor="middle"
                    >
                      {n.tag}
                    </text>
                  )}
                </g>
              ))}

              {/* Cycle directed edges */}
              <line x1="128" y1="71" x2="188" y2="61" stroke="#8b949e" strokeWidth="1.5" />
              <polygon points="192,60 184,57 186,65" fill="#8b949e" />

              <line x1="228" y1="61" x2="288" y2="71" stroke="#8b949e" strokeWidth="1.5" />
              <polygon points="292,72 284,66 283,74" fill="#8b949e" />

              <line x1="300" y1="90" x2="276" y2="120" stroke="#8b949e" strokeWidth="1.5" />
              <polygon points="274,123 282,119 275,114" fill="#8b949e" />

              <line x1="247" y1="138" x2="177" y2="138" stroke="#8b949e" strokeWidth="1.5" />
              <polygon points="173,138 181,134 181,142" fill="#8b949e" />

              <line x1="144" y1="123" x2="122" y2="93" stroke="#8b949e" strokeWidth="1.5" />
              <polygon points="120,90 121,98 128,93" fill="#8b949e" />

              {/* Gap brace annotation */}
              <text x="210" y="102" fill="#f59e0b" fontSize="11" fontWeight="700" textAnchor="middle">
                Gap G = 2 → 1 → 0
              </text>
              <text x="210" y="173" fill="#8b949e" fontSize="10.5" textAnchor="middle">
                Step 1: fast→C, slow→D (G=1) · Step 2: fast→E, slow→E (Meet!)
              </text>

              {/* Right-side Termination Summary Box */}
              <rect
                x="380"
                y="42"
                width="280"
                height="122"
                rx="8"
                fill="#161b22"
                stroke="#30363d"
                strokeWidth="1.5"
              />
              <text x="396" y="64" fill="#e6edf3" fontSize="11.5" fontWeight="700">
                Two Possible Outcomes
              </text>
              <text x="396" y="88" fill="#3fb950" fontSize="10.5" fontWeight="600">
                1. Cycle Exists:
              </text>
              <text x="396" y="104" fill="#c9d1d9" fontSize="10">
                slow == fast inside cycle in O(N)
              </text>
              <text x="396" y="128" fill="#f85149" fontSize="10.5" fontWeight="600">
                2. No Cycle (Acyclic):
              </text>
              <text x="396" y="144" fill="#c9d1d9" fontSize="10">
                fast == null || fast.next == null
              </text>
              <text x="396" y="158" fill="#8b949e" fontSize="9.5">
                (fast reaches end → slow is at midpoint)
              </text>
            </svg>
          </div>

          <h3 className="ds-h3">When to Use vs When NOT to Use</h3>
          <div className="prop-grid">
            <div className="callout info">
              <div className="callout-label">When to Use (Signal Clues)</div>
              <ul className="ds-ul">
                <li>
                  <strong className="ds-strong">Cycle detection or loop entry:</strong> Linked
                  lists, circular arrays, or functional graphs where a node may be revisited.
                </li>
                <li>
                  <strong className="ds-strong">Single-pass midpoint / k-fraction split:</strong>{" "}
                  Finding the middle of a linked list without knowing its length (also used in
                  Linked List Palindrome &amp; Merge Sort).
                </li>
                <li>
                  <strong className="ds-strong">Repeated deterministic transforms:</strong>{" "}
                  Sequences like digit-square sums (<code className="ds-code">Happy Number</code>)
                  where each state maps to one next state.
                </li>
                <li>
                  <strong className="ds-strong">Strict O(1) space constraint:</strong> Problems
                  explicitly forbidding <code className="ds-code">HashSet</code> or auxiliary
                  arrays.
                </li>
              </ul>
            </div>

            <div className="callout warn">
              <div className="callout-label">When NOT to Use</div>
              <ul className="ds-ul">
                <li>
                  <strong className="ds-strong">General graphs (out-degree &gt; 1):</strong>{" "}
                  Floyd&apos;s requires each state to have at most one outgoing edge{" "}
                  <code className="ds-code">f(x)</code>. Multi-branch graphs need BFS/DFS with a{" "}
                  <code className="ds-code">visited</code> set.
                </li>
                <li>
                  <strong className="ds-strong">Need all visited elements or frequencies:</strong>{" "}
                  If you must query arbitrary past elements or count duplicates, use a{" "}
                  <code className="ds-code">HashMap</code> / <code className="ds-code">HashSet</code>.
                </li>
                <li>
                  <strong className="ds-strong">Random-access arrays with sorted order:</strong>{" "}
                  Use Binary Search (<span className="tc tc-log">O(log n)</span>) or opposite-end
                  Two Pointers instead.
                </li>
              </ul>
            </div>
          </div>
        </>
      ),
    },

    /* ================================================================
       SECTION 2: VARIANTS & DRY RUN
       ================================================================ */
    {
      id: "fsVariantsDryRun",
      labelText: "Pattern 02 · Variants & Dry Run",
      labelColor: tokens.accent2,
      title: "Four Core Variants, Mathematical Proof & Step-by-Step Dry Runs",
      navLabel: "Variants & Dry Run",
      render: () => (
        <>
          <h3 className="ds-h3">The 4 Canonical Variants</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Variant</th>
                <th>Init</th>
                <th>Loop Condition</th>
                <th>Step Rule</th>
                <th>Return / Post-Step</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong className="ds-strong">1. Cycle Detection</strong>
                </td>
                <td>
                  <code className="ds-code">slow = head, fast = head</code>
                </td>
                <td>
                  <code className="ds-code">fast != null &amp;&amp; fast.next != null</code>
                </td>
                <td>
                  <code className="ds-code">slow = slow.next</code>
                  <br />
                  <code className="ds-code">fast = fast.next.next</code>
                </td>
                <td>
                  If <code className="ds-code">slow == fast</code> return{" "}
                  <code className="ds-code">true</code>; after loop return{" "}
                  <code className="ds-code">false</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">2. Cycle Entry Point</strong>
                </td>
                <td>
                  <code className="ds-code">slow = head, fast = head</code>
                </td>
                <td>
                  Phase 1: <code className="ds-code">fast != null &amp;&amp; fast.next != null</code>
                  <br />
                  Phase 2: <code className="ds-code">slow != fast</code>
                </td>
                <td>
                  Phase 1: <code className="ds-code">1x / 2x</code>
                  <br />
                  Phase 2: <code className="ds-code">1x / 1x</code>
                </td>
                <td>
                  On collision, reset <code className="ds-code">slow = head</code>, step both by 1,
                  return <code className="ds-code">slow</code>.
                </td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">3. Middle Node</strong>
                </td>
                <td>
                  <code className="ds-code">slow = head, fast = head</code> (2nd mid)
                  <br />
                  <code className="ds-code">fast = head.next</code> (1st mid)
                </td>
                <td>
                  <code className="ds-code">fast != null &amp;&amp; fast.next != null</code>
                </td>
                <td>
                  <code className="ds-code">slow = slow.next</code>
                  <br />
                  <code className="ds-code">fast = fast.next.next</code>
                </td>
                <td>
                  Return <code className="ds-code">slow</code> when loop exits.
                </td>
              </tr>
              <tr>
                <td>
                  <strong className="ds-strong">4. Implicit Number Cycle</strong>
                </td>
                <td>
                  <code className="ds-code">slow = n, fast = n</code>
                </td>
                <td>
                  <code className="ds-code">do &#123; ... &#125; while (slow != fast)</code>
                </td>
                <td>
                  <code className="ds-code">slow = next(slow)</code>
                  <br />
                  <code className="ds-code">fast = next(next(fast))</code>
                </td>
                <td>
                  Return <code className="ds-code">true</code> early if{" "}
                  <code className="ds-code">fast == 1</code>; else{" "}
                  <code className="ds-code">slow == 1</code>.
                </td>
              </tr>
            </tbody>
          </table>

          <div className="callout proof">
            <div className="callout-label">
              Cycle Entry Point Proof: Why X = Z (mod C)
            </div>
            <p className="ds-p">
              Let <code className="ds-code">X</code> be the distance from{" "}
              <code className="ds-code">head</code> to the cycle entry node,{" "}
              <code className="ds-code">C</code> be the total length of the cycle, and{" "}
              <code className="ds-code">Z</code> be the remaining forward distance from the Phase-1
              meeting node back to the cycle entry node (so <code className="ds-code">C − Z</code> is
              the distance from the cycle entry to the meeting node).
            </p>
            <ul className="ds-ul">
              <li>
                Distance traveled by <code className="ds-code">slow</code>:{" "}
                <code className="ds-code">d(slow) = X + (C − Z)</code>.
              </li>
              <li>
                Distance traveled by <code className="ds-code">fast</code>:{" "}
                <code className="ds-code">d(fast) = X + (C − Z) + k·C</code> (for{" "}
                <code className="ds-code">k ≥ 1</code> extra full laps).
              </li>
              <li>
                Since <code className="ds-code">fast</code> moves at twice{" "}
                <code className="ds-code">slow</code>&apos;s speed:{" "}
                <code className="ds-code">2(X + C − Z) = X + C − Z + k·C</code>.
              </li>
              <li>
                Simplifying gives <code className="ds-code">X + C − Z = k·C</code>, hence{" "}
                <code className="ds-code">X = (k − 1)·C + Z</code>, i.e.{" "}
                <code className="ds-code">X ≡ Z (mod C)</code>.
              </li>
              <li>
                <strong className="ds-strong">Conclusion:</strong> Resetting{" "}
                <code className="ds-code">slow = head</code> and moving both pointers{" "}
                <strong className="ds-strong">1 step at a time</strong> advances{" "}
                <code className="ds-code">slow</code> by <code className="ds-code">X</code> to the
                cycle entry, while <code className="ds-code">fast</code> advances{" "}
                <code className="ds-code">(k − 1)·C + Z</code> from the meeting node—landing on the{" "}
                <strong className="ds-strong">exact same cycle entry node</strong>!
              </li>
            </ul>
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
              <text x="20" y="24" fill="#8b949e" fontSize="11.5" fontWeight="600">
                Cycle Entry Geometry (3 → 2 → 0 → -4 → 2): X = 1, C = 3, Z = 1 ⇒ X = Z
              </text>

              {/* Nodes */}
              {[
                { val: "3", x: 90, stroke: "#8b949e", label: "head" },
                { val: "2", x: 230, stroke: "#d2a8ff", label: "entry" },
                { val: "0", x: 370, stroke: "#58a6ff", label: "" },
                { val: "-4", x: 510, stroke: "#3fb950", label: "meet (P1)" },
              ].map((n) => (
                <g key={n.val}>
                  <circle
                    cx={n.x}
                    cy="78"
                    r="23"
                    fill="#161b22"
                    stroke={n.stroke}
                    strokeWidth="2"
                  />
                  <text
                    x={n.x}
                    y="83"
                    fill="#e6edf3"
                    fontSize="13.5"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {n.val}
                  </text>
                  {n.label && (
                    <text
                      x={n.x}
                      y="47"
                      fill={n.stroke}
                      fontSize="10.5"
                      fontWeight="600"
                      textAnchor="middle"
                    >
                      {n.label}
                    </text>
                  )}
                </g>
              ))}

              {/* Forward arrows */}
              {[113, 253, 393].map((x1) => (
                <g key={x1}>
                  <line
                    x1={x1}
                    y1="78"
                    x2={x1 + 90}
                    y2="78"
                    stroke="#8b949e"
                    strokeWidth="1.6"
                  />
                  <polygon
                    points={`${x1 + 94},78 ${x1 + 86},73 ${x1 + 86},83`}
                    fill="#8b949e"
                  />
                </g>
              ))}

              {/* Back edge from -4 to 2 */}
              <path
                d="M 510 101 Q 370 150 230 101"
                fill="none"
                stroke="#d2a8ff"
                strokeWidth="1.8"
                strokeDasharray="5 3"
              />
              <polygon points="230,101 238,105 232,112" fill="#d2a8ff" />

              {/* Distance annotations */}
              <text x="160" y="68" fill="#f59e0b" fontSize="11" fontWeight="600" textAnchor="middle">
                X = 1
              </text>
              <text x="370" y="68" fill="#58a6ff" fontSize="11" fontWeight="600" textAnchor="middle">
                C − Z = 2
              </text>
              <text x="370" y="142" fill="#d2a8ff" fontSize="11" fontWeight="600" textAnchor="middle">
                Z = 1 (back-edge)
              </text>
              <text x="340" y="172" fill="#8b949e" fontSize="10.5" textAnchor="middle">
                Phase 2: slow resets to head (3), fast stays at (-4); both step +1 ⇒ collide at entry (2)
              </text>
            </svg>
          </div>

          <h3 className="ds-h3">Middle Node: Odd vs Even List Behavior</h3>
          <div className="prop-grid">
            <div className="prop-card">
              <div className="prop-title">Odd Length (N = 5): 1 → 2 → 3 → 4 → 5</div>
              <p className="ds-p">
                Init: <code className="ds-code">slow = 1, fast = 1</code>.
                <br />
                Step 1: <code className="ds-code">slow = 2, fast = 3</code>.
                <br />
                Step 2: <code className="ds-code">slow = 3, fast = 5</code>.
                <br />
                Now <code className="ds-code">fast.next == null</code> → loop stops, returning{" "}
                <strong className="ds-strong">3</strong> (exact middle).
              </p>
            </div>
            <div className="prop-card">
              <div className="prop-title">Even Length (N = 6): 1 → 2 → 3 → 4 → 5 → 6</div>
              <p className="ds-p">
                Init: <code className="ds-code">slow = 1, fast = 1</code>.
                <br />
                Step 1: <code className="ds-code">slow = 2, fast = 3</code>. Step 2:{" "}
                <code className="ds-code">slow = 3, fast = 5</code>.
                <br />
                Step 3: <code className="ds-code">slow = 4, fast = null</code>.
                <br />
                Loop stops, returning <strong className="ds-strong">4</strong> (the{" "}
                <em>second</em> middle). Start <code className="ds-code">fast = head.next</code> to
                get <strong className="ds-strong">3</strong> (the <em>first</em> middle).
              </p>
            </div>
          </div>

          <h3 className="ds-h3">
            Dry Run 1 — Cycle Entry (<code className="ds-code">3 → 2 → 0 → -4 → (2)</code>)
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Phase / Step</th>
                <th>slow</th>
                <th>fast</th>
                <th>Condition / Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Init</td>
                <td>3</td>
                <td>3</td>
                <td>Both start at head; advance before comparing</td>
              </tr>
              <tr>
                <td>Phase 1 · Step 1</td>
                <td>2</td>
                <td>0</td>
                <td>slow ≠ fast</td>
              </tr>
              <tr>
                <td>Phase 1 · Step 2</td>
                <td>0</td>
                <td>2</td>
                <td>slow ≠ fast (fast wrapped -4 → 2)</td>
              </tr>
              <tr>
                <td>Phase 1 · Step 3</td>
                <td>-4</td>
                <td>-4</td>
                <td>slow == fast → collision! Reset slow = head (3)</td>
              </tr>
              <tr>
                <td>Phase 2 · Step 1</td>
                <td>2</td>
                <td>2</td>
                <td>Both moved +1 (3→2 and -4→2); slow == fast → return 2</td>
              </tr>
            </tbody>
          </table>

          <h3 className="ds-h3">
            Dry Run 2 — Implicit Number Cycle (<code className="ds-code">Happy Number: n = 2</code>)
          </h3>
          <p className="ds-p">
            Each number maps to <code className="ds-code">sumSquares(x)</code> via{" "}
            <code className="ds-code">x % 10</code> and <code className="ds-code">x /= 10</code>{" "}
            (for example, <code className="ds-code">145 → 1² + 4² + 5² = 1 + 16 + 25 = 42</code>).
            For <code className="ds-code">n = 19</code>, the chain hits{" "}
            <code className="ds-code">19 → 82 → 68 → 100 → 1</code> (Happy). For{" "}
            <code className="ds-code">n = 2</code>, the chain enters the 8-node cycle{" "}
            <code className="ds-code">4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4</code>:
          </p>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>slow (1x)</th>
                <th>fast (2x)</th>
                <th>State</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Init</td>
                <td>2</td>
                <td>2</td>
                <td>do-while starts</td>
              </tr>
              <tr>
                <td>1</td>
                <td>4</td>
                <td>16</td>
                <td>2→4; 2→4→16</td>
              </tr>
              <tr>
                <td>2</td>
                <td>16</td>
                <td>58</td>
                <td>4→16; 16→37→58</td>
              </tr>
              <tr>
                <td>3</td>
                <td>37</td>
                <td>145</td>
                <td>16→37; 58→89→145</td>
              </tr>
              <tr>
                <td>4</td>
                <td>58</td>
                <td>20</td>
                <td>37→58; 145→42→20</td>
              </tr>
              <tr>
                <td>5</td>
                <td>89</td>
                <td>16</td>
                <td>58→89; 20→4→16</td>
              </tr>
              <tr>
                <td>6</td>
                <td>145</td>
                <td>58</td>
                <td>89→145; 16→37→58</td>
              </tr>
              <tr>
                <td>7</td>
                <td>42</td>
                <td>145</td>
                <td>145→42; 58→89→145</td>
              </tr>
              <tr>
                <td>8</td>
                <td>20</td>
                <td>20</td>
                <td>slow == fast == 20 ≠ 1 → return false</td>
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
      id: "fsTemplatesTricks",
      labelText: "Pattern 02 · Templates & Tricks",
      labelColor: tokens.accent2,
      title: "Production Java Templates, Edge Cases & Common Traps",
      navLabel: "Templates & Tricks",
      render: () => (
        <>
          <h3 className="ds-h3">Template 1 — Cycle Detection &amp; Entry Point (Linked List)</h3>
          <pre className="ds-pre">
            <code>{`public ListNode detectCycle(ListNode head) {
    ListNode slow = head, fast = head;

    // Phase 1: Detect collision inside cycle (1x vs 2x)
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow == fast) {
            // Phase 2: Reset slow to head; advance both by 1x
            slow = head;
            while (slow != fast) {
                slow = slow.next;
                fast = fast.next;
            }
            return slow; // Exact cycle entry node
        }
    }
    return null; // No cycle
}`}</code>
          </pre>

          <h3 className="ds-h3">Template 2 — Middle of Linked List (Second vs First Middle)</h3>
          <pre className="ds-pre">
            <code>{`// Returns the middle node (second middle for even-length lists)
public ListNode middleNode(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}

// Variant: Returns the FIRST middle for even-length lists (useful for Merge Sort split)
public ListNode firstMiddleNode(ListNode head) {
    if (head == null) return null;
    ListNode slow = head, fast = head.next;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}`}</code>
          </pre>

          <h3 className="ds-h3">Template 3 — Implicit Sequence Cycle (Happy Number)</h3>
          <pre className="ds-pre">
            <code>{`public boolean isHappy(int n) {
    int slow = n, fast = n;
    do {
        slow = sumSquares(slow);
        fast = sumSquares(sumSquares(fast));
        if (fast == 1) return true;
    } while (slow != fast);
    return slow == 1;
}

private int sumSquares(int num) {
    int sum = 0;
    while (num > 0) {
        int d = num % 10;
        sum += d * d;
        num /= 10;
    }
    return sum;
}`}</code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">Key Tricks &amp; Mental Shortcuts</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Short-circuit guard order matters:</strong> Always
                write <code className="ds-code">fast != null &amp;&amp; fast.next != null</code>{" "}
                (never reversed). Checking <code className="ds-code">fast.next</code> first throws
                a <code className="ds-code">NullPointerException</code> on even-length acyclic
                lists when <code className="ds-code">fast</code> lands on{" "}
                <code className="ds-code">null</code>.
              </li>
              <li>
                <strong className="ds-strong">Phase 2 moves BOTH pointers by 1 step:</strong> A
                classic bug is keeping <code className="ds-code">fast = fast.next.next</code> in
                Phase 2. Both <code className="ds-code">slow</code> and{" "}
                <code className="ds-code">fast</code> must move{" "}
                <code className="ds-code">1</code> step at a time because they are covering equal
                distances <code className="ds-code">X ≡ Z (mod C)</code>.
              </li>
              <li>
                <strong className="ds-strong">Why Happy Number always terminates:</strong> For any
                number with 4+ digits, <code className="ds-code">sumSquares(x) &lt; x</code>, and
                for 3-digit numbers the maximum is <code className="ds-code">9² + 9² + 9² = 243</code>.
                Thus the sequence is strictly bounded and must either reach{" "}
                <code className="ds-code">1</code> or cycle in{" "}
                <span className="tc tc-log">O(log N)</span> steps.
              </li>
              <li>
                <strong className="ds-strong">Generalizing to Palindrome Linked List:</strong> Use
                Fast &amp; Slow to locate the middle, reverse the second half in-place, and compare
                both halves in <span className="tc tc-n">O(n)</span> time and{" "}
                <span className="tc tc-1">O(1)</span> space.
              </li>
            </ul>
          </div>

          <div className="callout warn">
            <div className="callout-label">Common Bugs &amp; Edge-Case Pitfalls</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Comparing before advancing:</strong> Since{" "}
                <code className="ds-code">slow</code> and <code className="ds-code">fast</code>{" "}
                both initialize to <code className="ds-code">head</code>, checking{" "}
                <code className="ds-code">if (slow == fast)</code> before moving triggers an
                immediate false positive on every list. Always advance first (or use{" "}
                <code className="ds-code">do-while</code>).
              </li>
              <li>
                <strong className="ds-strong">Empty or 1-node list:</strong> When{" "}
                <code className="ds-code">head == null</code> or{" "}
                <code className="ds-code">head.next == null</code> (with no self-loop), the{" "}
                <code className="ds-code">while (fast != null &amp;&amp; fast.next != null)</code>{" "}
                loop skips cleanly and returns <code className="ds-code">false</code> /{" "}
                <code className="ds-code">null</code> / <code className="ds-code">head</code>.
              </li>
              <li>
                <strong className="ds-strong">Happy Number edge case n = 1:</strong> In the{" "}
                <code className="ds-code">do-while</code> template,{" "}
                <code className="ds-code">sumSquares(1) = 1</code>, so{" "}
                <code className="ds-code">fast == 1</code> immediately returns{" "}
                <code className="ds-code">true</code>.
              </li>
              <li>
                <strong className="ds-strong">Even-length middle off-by-one:</strong>{" "}
                <code className="ds-code">fast = head</code> returns the{" "}
                <em>second</em> middle; <code className="ds-code">fast = head.next</code> returns
                the <em>first</em> middle. Know which one the problem requires!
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
      id: "fsProblems",
      labelText: "Pattern 02 · Canonical",
      labelColor: tokens.accent2,
      title: "Fast & Slow Pointers — Canonical Problems",
      navLabel: "Canonical Problems",
      render: () => <PatternProblems groups={FS_GROUPS} accent={tokens.accent2} />,
    },
  ],
};
