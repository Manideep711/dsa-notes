import React from "react";
import { tokens } from "../../../../tokens";

export const llPatternsTab = {
  id: "llPatterns",
  label: "Two-Pointer & K-Group",
  colorVar: tokens.accent4,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "llp1",
      labelText: "Section 01",
      labelColor: tokens.accent4,
      title: "Fast & Slow Pointer — Middle of Linked List",
      navLabel: "Fast & Slow Pointer",
      render: () => (
        <>
          <p className="ds-p">
            Instead of doing two passes (count length <code className="ds-code">N</code>,
            then walk <code className="ds-code">N / 2</code> steps), move{" "}
            <strong className="ds-strong">two pointers at a 1 : 2 speed ratio</strong>:{" "}
            <code className="ds-code">slow</code> advances{" "}
            <code className="ds-code">1</code> step while{" "}
            <code className="ds-code">fast</code> advances{" "}
            <code className="ds-code">2</code> steps. When{" "}
            <code className="ds-code">fast</code> hits the end,{" "}
            <code className="ds-code">slow</code> sits at the middle in a{" "}
            <strong className="ds-strong">single pass</strong> (<span className="tc tc-n">O(N)</span>{" "}
            time, <span className="tc tc-1">O(1)</span> space).
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">2ND MIDDLE (LC 876 STANDARD)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Loop condition:{" "}
                <code className="ds-code">while (fast != null &amp;&amp; fast.next != null)</code>.
                For <code className="ds-code">[1, 2, 3, 4, 5, 6]</code>, returns{" "}
                <strong className="ds-strong">4</strong> (index 3).
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>1ST MIDDLE (SPLIT / MERGE SORT)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Loop condition:{" "}
                <code className="ds-code">while (fast.next != null &amp;&amp; fast.next.next != null)</code>.
                For <code className="ds-code">[1, 2, 3, 4, 5, 6]</code>, returns{" "}
                <strong className="ds-strong">3</strong> so you can cleanly cut{" "}
                <code className="ds-code">slow.next = null</code>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Dry Run: Odd vs. Even Length (LC 876)</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>List</th>
                <th>Step 0</th>
                <th>Step 1</th>
                <th>Step 2</th>
                <th>Step 3</th>
                <th>Returned <code className="ds-code">slow</code></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="ds-code">[1, 2, 3, 4, 5]</code> (Odd)</td>
                <td><code className="ds-code">s=1, f=1</code></td>
                <td><code className="ds-code">s=2, f=3</code></td>
                <td><code className="ds-code">s=3, f=5</code></td>
                <td><code className="ds-code">f.next == null</code> → stop</td>
                <td><span className="tc tc-1">3</span></td>
              </tr>
              <tr>
                <td><code className="ds-code">[1, 2, 3, 4, 5, 6]</code> (Even)</td>
                <td><code className="ds-code">s=1, f=1</code></td>
                <td><code className="ds-code">s=2, f=3</code></td>
                <td><code className="ds-code">s=3, f=5</code></td>
                <td><code className="ds-code">s=4, f=null</code> → stop</td>
                <td><span className="tc tc-1">4</span></td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="cmt">// ShashCode Lecture 143 — Middle of the Linked List (LC 876)</span>{"\n"}
              <span className="kw">public</span> <span className="type">ListNode</span> <span className="fn">middleNode</span>(<span className="type">ListNode</span> head) {"{\n"}
              {"  "}<span className="type">ListNode</span> slow = head;{"\n"}
              {"  "}<span className="type">ListNode</span> fast = head;{"\n"}
              {"  "}<span className="kw">while</span> (fast != <span className="kw">null</span> &amp;&amp; fast.next != <span className="kw">null</span>) {"{\n"}
              {"    "}slow = slow.next;{"\n"}
              {"    "}fast = fast.next.next;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> slow;{"\n"}
              {"}"}
            </code>
          </pre>

          <div className="trick-box">
            <div className="trick-title">ShashCode Fast &amp; Slow Family of Problems</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Delete Middle Node (LC 2095):</strong>{" "}
                Keep a <code className="ds-code">prev</code> pointer trailing{" "}
                <code className="ds-code">slow</code> (or start <code className="ds-code">fast = head.next.next</code>)
                so <code className="ds-code">slow</code> stops one node before the middle.
              </li>
              <li>
                <strong className="ds-strong">Palindrome Linked List (LC 234):</strong>{" "}
                Find middle → reverse second half → compare both halves.
              </li>
              <li>
                <strong className="ds-strong">Remove Nth Node From End (LC 19):</strong>{" "}
                Same two-pointer idea with a fixed gap of <code className="ds-code">N</code>{" "}
                nodes instead of a 2x speed ratio.
              </li>
            </ul>
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "llp2",
      labelText: "Section 02",
      labelColor: tokens.accent4,
      title: "Floyd's Cycle Detection & Cycle Start Proof",
      navLabel: "Cycle Detection",
      render: () => (
        <>
          <p className="ds-p">
            In <strong className="ds-strong">Floyd's Tortoise &amp; Hare Algorithm</strong>,{" "}
            <code className="ds-code">slow</code> moves 1 step and{" "}
            <code className="ds-code">fast</code> moves 2 steps. If there is no
            cycle, <code className="ds-code">fast</code> reaches{" "}
            <code className="ds-code">null</code>. If there is a cycle, once both
            enter the loop, <code className="ds-code">fast</code> closes the
            distance to <code className="ds-code">slow</code> by{" "}
            <code className="ds-code">2 - 1 = 1</code> node per step — so it{" "}
            <strong className="ds-strong">cannot skip over</strong>{" "}
            <code className="ds-code">slow</code> and is guaranteed to collide!
          </p>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 165" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <defs>
                <marker id="cyc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent2} />
                </marker>
                <marker id="cyc-loop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent4} />
                </marker>
              </defs>

              {/* Head to Entry */}
              <circle cx="48" cy="76" r="16" fill="#18181c" stroke={tokens.accent} strokeWidth="1.8" />
              <text x="48" y="80" textAnchor="middle" fill={tokens.text} fontFamily="JetBrains Mono" fontSize="11">H</text>
              <text x="48" y="106" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="10">head</text>

              <line x1="64" y1="76" x2="184" y2="76" stroke={tokens.accent2} strokeWidth="2" markerEnd="url(#cyc-arrow)" />
              <text x="125" y="64" textAnchor="middle" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">L₁</text>

              {/* Cycle Circle */}
              <circle cx="290" cy="76" r="56" fill="none" stroke={tokens.accent4} strokeWidth="2" strokeDasharray="5 3" />

              {/* Entry Node */}
              <circle cx="234" cy="76" r="16" fill={`${tokens.accent3}22`} stroke={tokens.accent3} strokeWidth="2" />
              <text x="234" y="80" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">E</text>
              <text x="206" y="114" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="10">entry</text>

              {/* Meeting Node */}
              <circle cx="332" cy="39" r="16" fill={`${tokens.accent5}22`} stroke={tokens.accent5} strokeWidth="2" />
              <text x="332" y="43" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">M</text>
              <text x="382" y="34" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="10">meet (slow==fast)</text>

              <text x="275" y="36" textAnchor="middle" fill={tokens.text} fontFamily="JetBrains Mono" fontSize="11">x</text>
              <text x="315" y="122" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">C - x</text>
              <text x="456" y="80" textAnchor="middle" fill={tokens.accent4} fontFamily="JetBrains Mono" fontSize="11">Cycle len = C</text>
            </svg>
            <figcaption>
              Floyd's Cycle Geometry: L₁ (head → entry), x (entry → meet), C (cycle length)
            </figcaption>
          </figure>

          <div className="callout proof">
            <div className="callout-label">Mathematical Proof — Finding the Cycle Start (LC 142)</div>
            When <code className="ds-code">slow</code> and <code className="ds-code">fast</code>{" "}
            first meet at <code className="ds-code">M</code>:
            <ul className="ds-ul" style={{ marginTop: 8, marginBottom: 0 }}>
              <li>
                Distance walked by <code className="ds-code">slow</code>:{" "}
                <code className="ds-code">L₁ + x</code>
              </li>
              <li>
                Distance walked by <code className="ds-code">fast</code>:{" "}
                <code className="ds-code">L₁ + x + n · C</code> (completed{" "}
                <code className="ds-code">n ≥ 1</code> extra laps)
              </li>
              <li>
                Since <code className="ds-code">fast</code> is 2x faster:{" "}
                <code className="ds-code">2(L₁ + x) = L₁ + x + n · C</code>{" "}
                ⇒ <strong className="ds-strong"><code className="ds-code">L₁ = n · C - x = (n - 1)C + (C - x)</code></strong>.
              </li>
              <li>
                <strong className="ds-strong">Conclusion:</strong> Reset{" "}
                <code className="ds-code">slow = head</code> and move both{" "}
                <code className="ds-code">slow</code> and{" "}
                <code className="ds-code">fast</code> by <strong className="ds-strong">1 step</strong>{" "}
                each. After <code className="ds-code">L₁</code> steps,{" "}
                <code className="ds-code">slow</code> reaches entry{" "}
                <code className="ds-code">E</code>, and <code className="ds-code">fast</code>{" "}
                completes <code className="ds-code">(n-1)C + (C-x)</code> from{" "}
                <code className="ds-code">M</code> — colliding at{" "}
                <strong className="ds-strong">exact cycle start <code className="ds-code">E</code></strong>!
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cmt">// ShashCode Lecture 149 — Cycle Detection (LC 141) &amp; Cycle Start (LC 142)</span>{"\n"}
              <span className="kw">public</span> <span className="type">ListNode</span> <span className="fn">detectCycle</span>(<span className="type">ListNode</span> head) {"{\n"}
              {"  "}<span className="type">ListNode</span> slow = head, fast = head;{"\n"}
              {"  "}<span className="kw">boolean</span> hasCycle = <span className="kw">false</span>;{"\n\n"}
              {"  "}<span className="kw">while</span> (fast != <span className="kw">null</span> &amp;&amp; fast.next != <span className="kw">null</span>) {"{\n"}
              {"    "}slow = slow.next;{"\n"}
              {"    "}fast = fast.next.next;{"\n"}
              {"    "}<span className="kw">if</span> (slow == fast) {"{ "}hasCycle = <span className="kw">true</span>; <span className="kw">break</span>; {"}\n"}
              {"  }\n"}
              {"  "}<span className="kw">if</span> (!hasCycle) <span className="kw">return null</span>;{"\n\n"}
              {"  "}<span className="cmt">// Phase 2: reset slow to head, advance both by 1 step</span>{"\n"}
              {"  "}slow = head;{"\n"}
              {"  "}<span className="kw">while</span> (slow != fast) {"{\n"}
              {"    "}slow = slow.next;{"\n"}
              {"    "}fast = fast.next;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> slow; <span className="cmt">// cycle entry node</span>{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "llp3",
      labelText: "Section 03",
      labelColor: tokens.accent4,
      title: "Reverse Nodes in k-Group (LC 25 vs. GFG)",
      navLabel: "Reverse k-Group",
      render: () => (
        <>
          <p className="ds-p">
            Given a linked list and integer <code className="ds-code">k</code>,
            reverse every <code className="ds-code">k</code> consecutive nodes in{" "}
            <span className="tc tc-n">O(N)</span> time and{" "}
            <span className="tc tc-1">O(1)</span> extra space. The key insight is
            tracking <strong className="ds-strong">two group-boundary pointers</strong>:{" "}
            <code className="ds-code">curHead</code> (start of the current group,
            which becomes its <strong className="ds-strong">tail</strong> after
            reversal) and <code className="ds-code">prevHead</code> (tail of the
            previous reversed group).
          </p>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 130" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <defs>
                <marker id="kg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent3} />
                </marker>
                <marker id="kg-gray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.muted} />
                </marker>
              </defs>

              <text x="16" y="20" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                k = 3 on [1, 2, 3, 4, 5, 6, 7, 8] → stitch prevHead (1) to new group head (6)
              </text>

              {/* Group 1 reversed: 3 -> 2 -> 1 */}
              <rect x="16" y="34" width="170" height="48" rx="8" fill={`${tokens.accent3}12`} stroke={tokens.accent3} strokeDasharray="4 3" />
              {[
                { x: 26, v: "3" },
                { x: 80, v: "2" },
                { x: 134, v: "1" },
              ].map((n, i) => (
                <g key={i}>
                  <rect x={n.x} y="43" width="38" height="30" rx="5" fill="#18181c" stroke={tokens.accent3} strokeWidth="1.5" />
                  <text x={n.x + 19} y="63" textAnchor="middle" fill={tokens.text} fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">{n.v}</text>
                  {i < 2 && <line x1={n.x + 38} y1="58" x2={n.x + 52} y2="58" stroke={tokens.accent3} strokeWidth="1.6" markerEnd="url(#kg-arrow)" />}
                </g>
              ))}
              <text x="153" y="100" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="10">prevHead</text>

              {/* Stitch arrow */}
              <line x1="172" y1="58" x2="206" y2="58" stroke={tokens.accent} strokeWidth="2" markerEnd="url(#kg-arrow)" />

              {/* Group 2 reversed: 6 -> 5 -> 4 */}
              <rect x="208" y="34" width="170" height="48" rx="8" fill={`${tokens.accent4}12`} stroke={tokens.accent4} strokeDasharray="4 3" />
              {[
                { x: 218, v: "6" },
                { x: 272, v: "5" },
                { x: 326, v: "4" },
              ].map((n, i) => (
                <g key={i}>
                  <rect x={n.x} y="43" width="38" height="30" rx="5" fill="#18181c" stroke={tokens.accent4} strokeWidth="1.5" />
                  <text x={n.x + 19} y="63" textAnchor="middle" fill={tokens.text} fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">{n.v}</text>
                  {i < 2 && <line x1={n.x + 38} y1="58" x2={n.x + 52} y2="58" stroke={tokens.accent3} strokeWidth="1.6" markerEnd="url(#kg-arrow)" />}
                </g>
              ))}
              <text x="237" y="100" textAnchor="middle" fill={tokens.accent4} fontFamily="JetBrains Mono" fontSize="10">prev (new head)</text>

              {/* Remainder 7 -> 8 */}
              <line x1="364" y1="58" x2="398" y2="58" stroke={tokens.muted} strokeWidth="1.6" markerEnd="url(#kg-gray)" />
              <rect x="402" y="43" width="38" height="30" rx="5" fill="#18181c" stroke="#3f3f46" strokeWidth="1.5" />
              <text x="421" y="63" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="12">7</text>
              <line x1="440" y1="58" x2="462" y2="58" stroke={tokens.muted} strokeWidth="1.6" markerEnd="url(#kg-gray)" />
              <rect x="466" y="43" width="38" height="30" rx="5" fill="#18181c" stroke="#3f3f46" strokeWidth="1.5" />
              <text x="485" y="63" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="12">8</text>
              <text x="453" y="100" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10">curHead (LC 25)</text>
            </svg>
            <figcaption>
              Reverse Nodes in k-Group: stitch prevHead.next = prev after each k-node reversal
            </figcaption>
          </figure>

          <div className="callout warn">
            <div className="callout-label">LeetCode 25 vs. GFG — Crucial Variant Difference</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">LeetCode 25:</strong> If fewer than{" "}
                <code className="ds-code">k</code> nodes remain at the end,{" "}
                <strong className="ds-strong">leave them as-is</strong> (compute{" "}
                <code className="ds-code">groups = n / k</code>, then attach{" "}
                <code className="ds-code">prevHead.next = curHead</code>).
              </li>
              <li>
                <strong className="ds-strong">GFG Variant:</strong> Reverse even
                the final partial group (<code className="ds-code">while (curHead != null)</code>{" "}
                with <code className="ds-code">while (j &lt; k &amp;&amp; cur != null)</code>).
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cmt">// ShashCode Lecture 151 — Reverse Nodes in k-Group (LC 25)</span>{"\n"}
              <span className="kw">private int</span> <span className="fn">findLen</span>(<span className="type">ListNode</span> head) {"{\n"}
              {"  "}<span className="kw">int</span> c = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">while</span> (head != <span className="kw">null</span>) {"{ "}head = head.next; c++; {"}\n"}
              {"  "}<span className="kw">return</span> c;{"\n"}
              {"}\n\n"}
              <span className="kw">public</span> <span className="type">ListNode</span> <span className="fn">reverseKGroup</span>(<span className="type">ListNode</span> head, <span className="kw">int</span> k) {"{\n"}
              {"  "}<span className="kw">if</span> (head == <span className="kw">null</span> || k &lt;= <span className="num">1</span>) <span className="kw">return</span> head;{"\n"}
              {"  "}<span className="kw">int</span> n = <span className="fn">findLen</span>(head);{"\n"}
              {"  "}<span className="kw">int</span> groups = n / k;{"\n"}
              {"  "}<span className="type">ListNode</span> curHead = head, cur = head, prevHead = <span className="kw">null</span>;{"\n\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> g = <span className="num">0</span>; g &lt; groups; g++) {"{\n"}
              {"    "}<span className="type">ListNode</span> prev = <span className="kw">null</span>;{"\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; k; i++) {"{\n"}
              {"      "}<span className="type">ListNode</span> nextNode = cur.next;{"\n"}
              {"      "}cur.next = prev;{"\n"}
              {"      "}prev = cur;{"\n"}
              {"      "}cur = nextNode;{"\n"}
              {"    }\n"}
              {"    "}<span className="kw">if</span> (prevHead == <span className="kw">null</span>) head = prev; <span className="cmt">// first group sets new head</span>{"\n"}
              {"    "}<span className="kw">else</span> prevHead.next = prev;             <span className="cmt">// stitch previous tail</span>{"\n"}
              {"    "}prevHead = curHead;{"\n"}
              {"    "}curHead = cur;{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">if</span> (prevHead != <span className="kw">null</span>) prevHead.next = curHead; <span className="cmt">// attach leftover &lt; k nodes</span>{"\n"}
              {"  "}<span className="kw">return</span> head;{"\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Metric</th><th>Complexity</th><th>Why?</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Time Complexity</td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td>One pass for <code className="ds-code">findLen</code> + one pass reversing <code className="ds-code">groups · k</code> nodes</td>
              </tr>
              <tr>
                <td>Auxiliary Space</td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Iterative pointer rewiring (avoids <span className="tc tc-n">O(N/k)</span> recursion stack)</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
