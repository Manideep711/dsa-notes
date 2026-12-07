import React from "react";
import { tokens } from "../../../../tokens";

export const llQuestionsTab = {
  id: "llQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    {
      id: "llq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "Add Two Numbers (LC 2)",
      navLabel: "Add Two Numbers",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            You are given two non-empty linked lists representing two non-negative integers. The
            digits are stored in <strong className="ds-strong">reverse order</strong> (ones place at
            the head), and each node contains a single digit. Add the two numbers and return the
            sum as a linked list (also in reverse order). You may assume the two numbers do not
            contain any leading zero, except the number <code className="ds-code">0</code> itself.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <p className="ds-p">
            A <strong className="ds-strong">brute force</strong> approach converts both linked
            lists into integers, adds them, and builds a new linked list from the digits of the
            sum. However, linked lists can have up to 100 digits — far beyond Java's{" "}
            <code className="ds-code">long</code> limit (~19 digits), causing overflow unless you
            use <code className="ds-code">BigInteger</code>.
          </p>
          <p className="ds-p">
            The <strong className="ds-strong">optimal approach</strong> mimics elementary-school
            addition directly on the linked lists, digit by digit, in a single pass with no integer
            conversion.
          </p>

          <h3 className="ds-h3">Core Intuition — Why Reverse Order Helps</h3>
          <p className="ds-p">
            In normal addition (e.g., <code className="ds-code">342 + 465</code>), you always start
            from the <strong className="ds-strong">rightmost digit (ones place)</strong> and move
            left so that any carry propagates to the next higher place value. Because a singly
            linked list can only be traversed forward (<code className="ds-code">head → next</code>),
            storing digits in reverse order puts the ones place right at{" "}
            <code className="ds-code">head</code>!
          </p>
          <ol className="ds-steps">
            <li>
              <div>
                Create a <code className="ds-code">dummy</code> node (<code className="ds-code">-1</code>)
                and a <code className="ds-code">tail</code> pointer starting at{" "}
                <code className="ds-code">dummy</code>. Initialize{" "}
                <code className="ds-code">carry = 0</code>.
              </div>
            </li>
            <li>
              <div>
                Loop while <code className="ds-code">l1 != null || l2 != null || carry != 0</code>.
              </div>
            </li>
            <li>
              <div>
                Read <code className="ds-code">v1 = (l1 != null) ? l1.val : 0</code> and{" "}
                <code className="ds-code">v2 = (l2 != null) ? l2.val : 0</code>.
              </div>
            </li>
            <li>
              <div>
                Compute <code className="ds-code">sum = v1 + v2 + carry</code>. Append a new node
                with value <code className="ds-code">sum % 10</code> to{" "}
                <code className="ds-code">tail.next</code>, advance{" "}
                <code className="ds-code">tail</code>, and update{" "}
                <code className="ds-code">carry = sum / 10</code>.
              </div>
            </li>
            <li>
              <div>
                Advance <code className="ds-code">l1</code> and <code className="ds-code">l2</code>{" "}
                if non-null. Return <code className="ds-code">dummy.next</code>.
              </div>
            </li>
          </ol>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 205">
              {/* Labels */}
              <text x="16" y="42" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">l1 (342):</text>
              <text x="16" y="92" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">l2 (465):</text>
              <text x="16" y="156" fill="#10b981" fontSize="11" fontFamily="JetBrains Mono">sum (807):</text>

              {/* l1 nodes */}
              <rect x="145" y="22" width="44" height="30" rx="6" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.5"/>
              <text x="167" y="42" textAnchor="middle" fill="#3b82f6" fontSize="13" fontFamily="JetBrains Mono">2</text>
              <line x1="189" y1="37" x2="233" y2="37" stroke="#475569" strokeWidth="1.5"/>
              <polygon points="233,33 241,37 233,41" fill="#475569"/>

              <rect x="242" y="22" width="44" height="30" rx="6" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.5"/>
              <text x="264" y="42" textAnchor="middle" fill="#3b82f6" fontSize="13" fontFamily="JetBrains Mono">4</text>
              <line x1="286" y1="37" x2="330" y2="37" stroke="#475569" strokeWidth="1.5"/>
              <polygon points="330,33 338,37 330,41" fill="#475569"/>

              <rect x="339" y="22" width="44" height="30" rx="6" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.5"/>
              <text x="361" y="42" textAnchor="middle" fill="#3b82f6" fontSize="13" fontFamily="JetBrains Mono">3</text>
              <text x="405" y="41" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono">→ null</text>

              {/* l2 nodes */}
              <rect x="145" y="72" width="44" height="30" rx="6" fill="#1a1f2e" stroke="#a855f7" strokeWidth="1.5"/>
              <text x="167" y="92" textAnchor="middle" fill="#a855f7" fontSize="13" fontFamily="JetBrains Mono">5</text>
              <line x1="189" y1="87" x2="233" y2="87" stroke="#475569" strokeWidth="1.5"/>
              <polygon points="233,83 241,87 233,91" fill="#475569"/>

              <rect x="242" y="72" width="44" height="30" rx="6" fill="#1a1f2e" stroke="#a855f7" strokeWidth="1.5"/>
              <text x="264" y="92" textAnchor="middle" fill="#a855f7" fontSize="13" fontFamily="JetBrains Mono">6</text>
              <line x1="286" y1="87" x2="330" y2="87" stroke="#475569" strokeWidth="1.5"/>
              <polygon points="330,83 338,87 330,91" fill="#475569"/>

              <rect x="339" y="72" width="44" height="30" rx="6" fill="#1a1f2e" stroke="#a855f7" strokeWidth="1.5"/>
              <text x="361" y="92" textAnchor="middle" fill="#a855f7" fontSize="13" fontFamily="JetBrains Mono">4</text>
              <text x="405" y="91" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono">→ null</text>

              {/* Carry annotations */}
              <text x="264" y="14" textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono">carry=0</text>
              <text x="361" y="14" textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono">carry=1</text>
              <path d="M 280 120 Q 315 110 342 120" fill="none" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="3,3"/>
              <text x="311" y="112" textAnchor="middle" fill="#f59e0b" fontSize="9" fontFamily="JetBrains Mono">+1</text>

              {/* Dummy + Sum nodes */}
              <rect x="82" y="136" width="42" height="30" rx="6" fill="#1a1f2e" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3,3"/>
              <text x="103" y="155" textAnchor="middle" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono">-1</text>
              <text x="103" y="180" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono">dummy</text>
              <line x1="124" y1="151" x2="139" y2="151" stroke="#475569" strokeWidth="1.5"/>
              <polygon points="139,147 145,151 139,155" fill="#475569"/>

              <rect x="145" y="136" width="44" height="30" rx="6" fill="#1a1f2e" stroke="#10b981" strokeWidth="1.8"/>
              <text x="167" y="156" textAnchor="middle" fill="#10b981" fontSize="13" fontFamily="JetBrains Mono">7</text>
              <line x1="189" y1="151" x2="233" y2="151" stroke="#10b981" strokeWidth="1.5"/>
              <polygon points="233,147 241,151 233,155" fill="#10b981"/>

              <rect x="242" y="136" width="44" height="30" rx="6" fill="#1a1f2e" stroke="#10b981" strokeWidth="1.8"/>
              <text x="264" y="156" textAnchor="middle" fill="#10b981" fontSize="13" fontFamily="JetBrains Mono">0</text>
              <line x1="286" y1="151" x2="330" y2="151" stroke="#10b981" strokeWidth="1.5"/>
              <polygon points="330,147 338,151 330,155" fill="#10b981"/>

              <rect x="339" y="136" width="44" height="30" rx="6" fill="#1a1f2e" stroke="#10b981" strokeWidth="1.8"/>
              <text x="361" y="156" textAnchor="middle" fill="#10b981" fontSize="13" fontFamily="JetBrains Mono">8</text>
              <text x="405" y="155" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono">→ null</text>

              <text x="167" y="184" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">2+5+0=7</text>
              <text x="264" y="184" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">4+6+0=10</text>
              <text x="361" y="184" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">3+4+1=8</text>
            </svg>
            <figcaption>
              Dummy node (-1) anchors the result list; carry propagates left-to-right from ones to hundreds.
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run — l1 = [9, 9], l2 = [1] (Final Carry Edge Case)</div>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>Step</th>
                  <th>v1</th>
                  <th>v2</th>
                  <th>carry in</th>
                  <th>sum</th>
                  <th>New Node (sum % 10)</th>
                  <th>carry out (sum / 10)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["1", "9", "1", "0", "10", "0", "1"],
                  ["2", "9", "0 (null)", "1", "10", "0", "1"],
                  ["3", "0 (null)", "0 (null)", "1", "1", "1", "0 (loop ends)"],
                ].map(([step, v1, v2, cin, sum, node, cout]) => (
                  <tr key={step}>
                    <td style={{ color: tokens.accent5 }}>{step}</td>
                    <td><code className="ds-code">{v1}</code></td>
                    <td><code className="ds-code">{v2}</code></td>
                    <td style={{ color: "#f59e0b" }}>{cin}</td>
                    <td>{sum}</td>
                    <td style={{ color: tokens.accent3, fontWeight: 600 }}>{node}</td>
                    <td style={{ color: "#94a3b8" }}>{cout}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="ds-p" style={{ color: tokens.accent3, marginTop: 8, marginBottom: 0 }}>
              Result: <code className="ds-code">dummy.next → 0 → 0 → 1</code> (represents 100) ✓
            </p>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Use a Dummy Head:</strong> Without{" "}
                <code className="ds-code">dummy</code>, you need a special{" "}
                <code className="ds-code">if (head == null)</code> branch for the very first node.
                With <code className="ds-code">dummy</code>, every insertion is uniformly{" "}
                <code className="ds-code">tail.next = new ListNode(...)</code>.
              </li>
              <li>
                <strong className="ds-strong">Final <code className="ds-code">carry &gt; 0</code> check:</strong>{" "}
                Putting <code className="ds-code">carry != 0</code> directly inside the{" "}
                <code className="ds-code">while</code> condition automatically creates the extra
                most-significant digit (e.g., <code className="ds-code">99 + 1 = 100</code>) with no
                post-loop cleanup.
              </li>
              <li>
                <strong className="ds-strong">Follow-up (LC 445):</strong> If digits are in{" "}
                <em>forward</em> order, either reverse both lists first, add, and reverse the result,
                or push digits onto two stacks.
              </li>
            </ul>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public</span> <span class="type">ListNode</span> <span class="fn">addTwoNumbers</span>(<span class="type">ListNode</span> l1, <span class="type">ListNode</span> l2) {
        <span class="type">ListNode</span> dummy = <span class="kw">new</span> <span class="type">ListNode</span>(-<span class="num">1</span>);
        <span class="type">ListNode</span> tail = dummy;
        <span class="kw">int</span> carry = <span class="num">0</span>;

        <span class="kw">while</span> (l1 != <span class="kw">null</span> || l2 != <span class="kw">null</span> || carry != <span class="num">0</span>) {
            <span class="kw">int</span> v1 = (l1 != <span class="kw">null</span>) ? l1.val : <span class="num">0</span>;
            <span class="kw">int</span> v2 = (l2 != <span class="kw">null</span>) ? l2.val : <span class="num">0</span>;

            <span class="kw">int</span> sum = v1 + v2 + carry;
            tail.next = <span class="kw">new</span> <span class="type">ListNode</span>(sum % <span class="num">10</span>);
            tail = tail.next;
            carry = sum / <span class="num">10</span>;

            <span class="kw">if</span> (l1 != <span class="kw">null</span>) l1 = l1.next;
            <span class="kw">if</span> (l2 != <span class="kw">null</span>) l2 = l2.next;
        }
        <span class="kw">return</span> dummy.next;
    }
}`}} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time</th>
                <th>Space (Auxiliary)</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Convert to Integer</td>
                <td><span className="tc tc-n">O(max(m, n))</span></td>
                <td><span className="tc tc-n">O(max(m, n))</span></td>
                <td style={{ color: "#f43f5e", fontSize: 12 }}>Overflows 64-bit int/long</td>
              </tr>
              <tr>
                <td>Dummy Head + Carry</td>
                <td><span className="tc tc-n">O(max(m, n))</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td style={{ color: "#10b981", fontSize: 12 }}>O(max(m,n)) only for output list</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
    {
      id: "llq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Palindrome Linked List (LC 234)",
      navLabel: "Palindrome Linked List",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given the <code className="ds-code">head</code> of a singly linked list, return{" "}
            <code className="ds-code">true</code> if it is a <strong className="ds-strong">palindrome</strong>{" "}
            (reads the same forwards and backwards), or <code className="ds-code">false</code>{" "}
            otherwise. <strong className="ds-strong">Follow-up:</strong> Solve in{" "}
            <code className="ds-code">O(n)</code> time and <code className="ds-code">O(1)</code>{" "}
            extra space.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <p className="ds-p">
            In an array, checking a palindrome is trivial with two pointers from both ends. In a
            singly linked list, you <strong className="ds-strong">cannot move backwards</strong>.
          </p>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Brute Force (O(n) Space):</strong> Copy all node values
              into an <code className="ds-code">ArrayList</code> (or push onto a{" "}
              <code className="ds-code">Stack</code>) and compare from both ends. Simple, but uses{" "}
              <code className="ds-code">O(n)</code> extra memory.
            </li>
            <li>
              <strong className="ds-strong">Optimal (O(1) Space):</strong> If we reverse the{" "}
              <strong className="ds-strong">second half</strong> of the linked list in-place, both
              halves now point inward toward the middle — so we can walk forward on both halves and
              compare node by node!
            </li>
          </ul>

          <h3 className="ds-h3">Core Intuition — 4-Step In-Place Pipeline</h3>
          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Find the Middle:</strong> Use{" "}
                <code className="ds-code">slow</code> (1 step) and <code className="ds-code">fast</code>{" "}
                (2 steps). When <code className="ds-code">fast == null || fast.next == null</code>,{" "}
                <code className="ds-code">slow</code> sits at the start of the second half.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Reverse the Second Half:</strong> Call{" "}
                <code className="ds-code">secondHalf = reverse(slow)</code> using standard 3-pointer
                reversal.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Compare Both Halves:</strong> Walk{" "}
                <code className="ds-code">p1 = head</code> and{" "}
                <code className="ds-code">p2 = secondHalf</code> while{" "}
                <code className="ds-code">p2 != null</code>. If any values differ, mark{" "}
                <code className="ds-code">isPalin = false</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Restore the List:</strong> Call{" "}
                <code className="ds-code">reverse(secondHalf)</code> to restore the original pointer
                direction before returning <code className="ds-code">isPalin</code>.
              </div>
            </li>
          </ol>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 190">
              {/* Phase 1 */}
              <text x="14" y="34" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">1. Find Mid:</text>
              {[1, 2, 3, 2, 1].map((v, i) => {
                const x = 115 + i * 74;
                const isMid = i === 2;
                return (
                  <g key={`p1-${i}`}>
                    <rect
                      x={x}
                      y={16}
                      width="38"
                      height="26"
                      rx="6"
                      fill="#1a1f2e"
                      stroke={isMid ? "#f59e0b" : "#3b82f6"}
                      strokeWidth={isMid ? "2" : "1.4"}
                    />
                    <text
                      x={x + 19}
                      y={34}
                      textAnchor="middle"
                      fill={isMid ? "#f59e0b" : "#3b82f6"}
                      fontSize="12"
                      fontFamily="JetBrains Mono"
                    >
                      {v}
                    </text>
                    {i < 4 && (
                      <>
                        <line x1={x + 38} y1="29" x2={x + 67} y2="29" stroke="#475569" strokeWidth="1.4"/>
                        <polygon points={`${x + 67},25 ${x + 73},29 ${x + 67},33`} fill="#475569"/>
                      </>
                    )}
                  </g>
                );
              })}
              <text x="282" y="56" textAnchor="middle" fill="#f59e0b" fontSize="9" fontFamily="JetBrains Mono">slow</text>
              <text x="430" y="56" textAnchor="middle" fill="#a855f7" fontSize="9" fontFamily="JetBrains Mono">fast</text>

              {/* Phase 2 */}
              <text x="14" y="102" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">2. Reverse 2nd:</text>
              <rect x="115" y="84" width="38" height="26" rx="6" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.4"/>
              <text x="134" y="102" textAnchor="middle" fill="#3b82f6" fontSize="12" fontFamily="JetBrains Mono">1</text>
              <line x1="153" y1="97" x2="182" y2="97" stroke="#475569" strokeWidth="1.4"/>
              <polygon points="182,93 188,97 182,101" fill="#475569"/>

              <rect x="189" y="84" width="38" height="26" rx="6" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.4"/>
              <text x="208" y="102" textAnchor="middle" fill="#3b82f6" fontSize="12" fontFamily="JetBrains Mono">2</text>
              <line x1="227" y1="97" x2="256" y2="97" stroke="#475569" strokeWidth="1.4"/>
              <polygon points="256,93 262,97 256,101" fill="#475569"/>

              {/* Reversed second half */}
              <rect x="263" y="84" width="38" height="26" rx="6" fill="#1a1f2e" stroke="#10b981" strokeWidth="1.6"/>
              <text x="282" y="102" textAnchor="middle" fill="#10b981" fontSize="12" fontFamily="JetBrains Mono">3</text>
              <text x="282" y="124" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono">→ null</text>

              <polygon points="308,93 302,97 308,101" fill="#10b981"/>
              <line x1="308" y1="97" x2="337" y2="97" stroke="#10b981" strokeWidth="1.6"/>
              <rect x="337" y="84" width="38" height="26" rx="6" fill="#1a1f2e" stroke="#10b981" strokeWidth="1.6"/>
              <text x="356" y="102" textAnchor="middle" fill="#10b981" fontSize="12" fontFamily="JetBrains Mono">2</text>

              <polygon points="382,93 376,97 382,101" fill="#10b981"/>
              <line x1="382" y1="97" x2="411" y2="97" stroke="#10b981" strokeWidth="1.6"/>
              <rect x="411" y="84" width="38" height="26" rx="6" fill="#1a1f2e" stroke="#10b981" strokeWidth="1.6"/>
              <text x="430" y="102" textAnchor="middle" fill="#10b981" fontSize="12" fontFamily="JetBrains Mono">1</text>

              {/* Compare pointers */}
              <text x="134" y="148" textAnchor="middle" fill="#3b82f6" fontSize="10" fontFamily="JetBrains Mono">p1 →</text>
              <text x="430" y="148" textAnchor="middle" fill="#10b981" fontSize="10" fontFamily="JetBrains Mono">← p2 (secondHalf)</text>
              <text x="282" y="175" textAnchor="middle" fill="#10b981" fontSize="11" fontFamily="JetBrains Mono">
                Compare: (1==1), (2==2), (3==3) → true! Then reverse(secondHalf) to restore.
              </text>
            </svg>
            <figcaption>
              Reversing the second half lets both halves be traversed forward simultaneously in O(1) space.
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run — Odd vs Even Length</div>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>Input</th>
                  <th>slow stops at</th>
                  <th>Reversed 2nd half (p2)</th>
                  <th>Comparisons (while p2 != null)</th>
                  <th>Output</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code className="ds-code">[1, 2, 2, 1]</code></td>
                  <td>index 2 (<code className="ds-code">2</code>)</td>
                  <td><code className="ds-code">1 → 2 → null</code></td>
                  <td style={{ color: "#c8d3e0", fontSize: 12 }}>1==1, 2==2</td>
                  <td style={{ color: tokens.accent3, fontWeight: 600 }}>true</td>
                </tr>
                <tr>
                  <td><code className="ds-code">[1, 2, 3, 2, 1]</code></td>
                  <td>index 2 (<code className="ds-code">3</code>)</td>
                  <td><code className="ds-code">1 → 2 → 3 → null</code></td>
                  <td style={{ color: "#c8d3e0", fontSize: 12 }}>1==1, 2==2, 3==3</td>
                  <td style={{ color: tokens.accent3, fontWeight: 600 }}>true</td>
                </tr>
                <tr>
                  <td><code className="ds-code">[1, 2, 3, 4]</code></td>
                  <td>index 2 (<code className="ds-code">3</code>)</td>
                  <td><code className="ds-code">4 → 3 → null</code></td>
                  <td style={{ color: "#f43f5e", fontSize: 12 }}>1 != 4 → stop</td>
                  <td style={{ color: "#f43f5e", fontWeight: 600 }}>false</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Why <code className="ds-code">while (p2 != null)</code> works for both odd &amp; even:</strong>{" "}
                For even length, both halves have length <code className="ds-code">n/2</code>. For
                odd length, the middle element is the last node of <code className="ds-code">p2</code>{" "}
                and compares against itself (<code className="ds-code">3 == 3</code>), so no
                separate odd/even logic is needed.
              </li>
              <li>
                <strong className="ds-strong">Restore the input list:</strong> In production and
                interviews, mutating the caller's list is bad practice. Reversing{" "}
                <code className="ds-code">secondHalf</code> once more before returning leaves the
                list completely intact!
              </li>
              <li>
                <strong className="ds-strong">Don't return early on mismatch</strong> if you plan
                to restore the list — set a boolean <code className="ds-code">isPalin = false</code>,
                <code className="ds-code">break</code>, restore, and then return.
              </li>
            </ul>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public boolean</span> <span class="fn">isPalindrome</span>(<span class="type">ListNode</span> head) {
        <span class="kw">if</span> (head == <span class="kw">null</span> || head.next == <span class="kw">null</span>) <span class="kw">return true</span>;

        <span class="cm">// 1. Find middle</span>
        <span class="type">ListNode</span> slow = head, fast = head;
        <span class="kw">while</span> (fast != <span class="kw">null</span> &amp;&amp; fast.next != <span class="kw">null</span>) {
            slow = slow.next;
            fast = fast.next.next;
        }

        <span class="cm">// 2. Reverse second half</span>
        <span class="type">ListNode</span> secondHalf = <span class="fn">reverse</span>(slow);

        <span class="cm">// 3. Compare both halves</span>
        <span class="type">ListNode</span> p1 = head, p2 = secondHalf;
        <span class="kw">boolean</span> isPalin = <span class="kw">true</span>;
        <span class="kw">while</span> (p2 != <span class="kw">null</span>) {
            <span class="kw">if</span> (p1.val != p2.val) {
                isPalin = <span class="kw">false</span>;
                <span class="kw">break</span>;
            }
            p1 = p1.next;
            p2 = p2.next;
        }

        <span class="cm">// 4. Restore original list structure</span>
        <span class="fn">reverse</span>(secondHalf);
        <span class="kw">return</span> isPalin;
    }

    <span class="kw">private</span> <span class="type">ListNode</span> <span class="fn">reverse</span>(<span class="type">ListNode</span> head) {
        <span class="type">ListNode</span> prev = <span class="kw">null</span>, curr = head;
        <span class="kw">while</span> (curr != <span class="kw">null</span>) {
            <span class="type">ListNode</span> next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        <span class="kw">return</span> prev;
    }
}`}} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time</th>
                <th>Space</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>ArrayList / Stack Copy</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
              </tr>
              <tr>
                <td>Slow/Fast + In-Place Reverse (+ Restore)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
    {
      id: "llq3",
      labelText: "Question 03",
      labelColor: tokens.accent5,
      title: "Intersection of Two Linked Lists (LC 160)",
      navLabel: "Intersection of Two Lists",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given the heads of two singly linked lists <code className="ds-code">headA</code> and{" "}
            <code className="ds-code">headB</code>, return the node at which the two lists
            intersect. If the two linked lists have no intersection at all, return{" "}
            <code className="ds-code">null</code>. The lists must retain their original structure,
            and there are no cycles anywhere.
          </div>

          <div className="callout warn">
            <div className="callout-label">Compare Node References, NOT Values!</div>
            Intersection means both lists share the <strong className="ds-strong">exact same node object in memory</strong>{" "}
            (<code className="ds-code">pA == pB</code>), not just equal values (<code className="ds-code">pA.val == pB.val</code>).
            Two separate lists can have identical values at different addresses without intersecting.
          </div>

          <h3 className="ds-h3">Brute Force → Better → Optimal</h3>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Brute Force:</strong> For every node in List A, scan all
              nodes in List B checking <code className="ds-code">nodeA == nodeB</code>. Time{" "}
              <code className="ds-code">O(m × n)</code>, Space <code className="ds-code">O(1)</code>.
            </li>
            <li>
              <strong className="ds-strong">Better 1 (HashSet):</strong> Store every{" "}
              <code className="ds-code">ListNode</code> reference from List A in a{" "}
              <code className="ds-code">HashSet&lt;ListNode&gt;</code>, then walk List B and return
              the first node found in the set. Time <code className="ds-code">O(m + n)</code>,
              Space <code className="ds-code">O(m)</code>.
            </li>
            <li>
              <strong className="ds-strong">Better 2 (Length Difference):</strong> Compute{" "}
              <code className="ds-code">lenA</code> and <code className="ds-code">lenB</code>, advance
              the longer list by <code className="ds-code">|lenA - lenB|</code> steps so both
              pointers align at the same distance from the end, then walk together until{" "}
              <code className="ds-code">pA == pB</code>. Time <code className="ds-code">O(m + n)</code>,
              Space <code className="ds-code">O(1)</code>.
            </li>
            <li>
              <strong className="ds-strong">Optimal (Two-Pointer Head-Swap):</strong> Eliminate the
              length-counting pass completely by swapping heads when a pointer hits{" "}
              <code className="ds-code">null</code>!
            </li>
          </ul>

          <h3 className="ds-h3">Core Intuition — Why the Head-Swap Trick Works</h3>
          <p className="ds-p">
            Suppose List A has <code className="ds-code">a</code> unique nodes before the
            intersection, List B has <code className="ds-code">b</code> unique nodes before the
            intersection, and both share <code className="ds-code">c</code> common tail nodes. Why do
            two pointers starting at <code className="ds-code">headA</code> and{" "}
            <code className="ds-code">headB</code> miss each other on the first pass? Only because{" "}
            <code className="ds-code">a ≠ b</code>!
          </p>
          <div className="callout proof">
            <div className="callout-label">Distance Proof</div>
            When <code className="ds-code">pA</code> finishes List A and jumps to{" "}
            <code className="ds-code">headB</code>, and <code className="ds-code">pB</code>{" "}
            finishes List B and jumps to <code className="ds-code">headA</code>:<br />
            • <code className="ds-code">pA</code> travels: <code className="ds-code">a + c + b</code> steps to reach the intersection.<br />
            • <code className="ds-code">pB</code> travels: <code className="ds-code">b + c + a</code> steps to reach the intersection.<br />
            Since <code className="ds-code">a + c + b == b + c + a</code>, they are{" "}
            <strong className="ds-strong">guaranteed to meet at the exact intersection node</strong>!
            And if there is no intersection (<code className="ds-code">c = 0</code>), both travel{" "}
            <code className="ds-code">m + n</code> steps and hit <code className="ds-code">null</code>{" "}
            together (<code className="ds-code">null == null</code>).
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 185">
              {/* List A */}
              <text x="16" y="42" fill="#3b82f6" fontSize="11" fontFamily="JetBrains Mono">headA</text>
              <rect x="85" y="24" width="38" height="26" rx="6" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.5"/>
              <text x="104" y="41" textAnchor="middle" fill="#3b82f6" fontSize="12" fontFamily="JetBrains Mono">4</text>
              <line x1="123" y1="37" x2="155" y2="37" stroke="#475569" strokeWidth="1.4"/>
              <polygon points="155,33 161,37 155,41" fill="#475569"/>

              <rect x="162" y="24" width="38" height="26" rx="6" fill="#1a1f2e" stroke="#3b82f6" strokeWidth="1.5"/>
              <text x="181" y="41" textAnchor="middle" fill="#3b82f6" fontSize="12" fontFamily="JetBrains Mono">1</text>
              <line x1="200" y1="37" x2="264" y2="68" stroke="#475569" strokeWidth="1.4"/>
              <polygon points="262,63 268,70 259,70" fill="#475569"/>

              {/* List B */}
              <text x="16" y="114" fill="#a855f7" fontSize="11" fontFamily="JetBrains Mono">headB</text>
              <rect x="65" y="96" width="38" height="26" rx="6" fill="#1a1f2e" stroke="#a855f7" strokeWidth="1.5"/>
              <text x="84" y="113" textAnchor="middle" fill="#a855f7" fontSize="12" fontFamily="JetBrains Mono">5</text>
              <line x1="103" y1="109" x2="127" y2="109" stroke="#475569" strokeWidth="1.4"/>
              <polygon points="127,105 133,109 127,113" fill="#475569"/>

              <rect x="134" y="96" width="38" height="26" rx="6" fill="#1a1f2e" stroke="#a855f7" strokeWidth="1.5"/>
              <text x="153" y="113" textAnchor="middle" fill="#a855f7" fontSize="12" fontFamily="JetBrains Mono">6</text>
              <line x1="172" y1="109" x2="196" y2="109" stroke="#475569" strokeWidth="1.4"/>
              <polygon points="196,105 202,109 196,113" fill="#475569"/>

              <rect x="203" y="96" width="38" height="26" rx="6" fill="#1a1f2e" stroke="#a855f7" strokeWidth="1.5"/>
              <text x="222" y="113" textAnchor="middle" fill="#a855f7" fontSize="12" fontFamily="JetBrains Mono">1</text>
              <line x1="241" y1="109" x2="264" y2="82" stroke="#475569" strokeWidth="1.4"/>
              <polygon points="259,80 268,79 264,87" fill="#475569"/>

              {/* Shared tail */}
              <rect x="270" y="61" width="42" height="28" rx="6" fill="#1a1f2e" stroke="#10b981" strokeWidth="2"/>
              <text x="291" y="79" textAnchor="middle" fill="#10b981" fontSize="12" fontFamily="JetBrains Mono">8</text>
              <text x="291" y="52" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="JetBrains Mono">intersect</text>
              <line x1="312" y1="75" x2="342" y2="75" stroke="#10b981" strokeWidth="1.5"/>
              <polygon points="342,71 348,75 342,79" fill="#10b981"/>

              <rect x="349" y="61" width="42" height="28" rx="6" fill="#1a1f2e" stroke="#10b981" strokeWidth="1.5"/>
              <text x="370" y="79" textAnchor="middle" fill="#10b981" fontSize="12" fontFamily="JetBrains Mono">4</text>
              <line x1="391" y1="75" x2="421" y2="75" stroke="#10b981" strokeWidth="1.5"/>
              <polygon points="421,71 427,75 421,79" fill="#10b981"/>

              <rect x="428" y="61" width="42" height="28" rx="6" fill="#1a1f2e" stroke="#10b981" strokeWidth="1.5"/>
              <text x="449" y="79" textAnchor="middle" fill="#10b981" fontSize="12" fontFamily="JetBrains Mono">5</text>
              <text x="492" y="79" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono">→ null</text>

              {/* Swap dashed paths */}
              <path d="M 498 62 Q 498 14 104 14 Q 84 14 84 92" fill="none" stroke="#3b82f6" strokeWidth="1.2" strokeDasharray="4,3"/>
              <text x="300" y="12" textAnchor="middle" fill="#3b82f6" fontSize="9" fontFamily="JetBrains Mono">pA == null → headB</text>

              <path d="M 498 88 Q 498 156 104 156 Q 104 156 104 54" fill="none" stroke="#a855f7" strokeWidth="1.2" strokeDasharray="4,3"/>
              <text x="300" y="170" textAnchor="middle" fill="#a855f7" fontSize="9" fontFamily="JetBrains Mono">pB == null → headA</text>
            </svg>
            <figcaption>
              pA walks A then B (2 + 3 + 3 = 8 steps); pB walks B then A (3 + 3 + 2 = 8 steps). They meet at node(8).
            </figcaption>
          </div>

          <div className="trick-box">
            <div className="trick-title">Dry Run — A = [4, 1, 8, 4, 5], B = [5, 6, 1, 8, 4, 5]</div>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr>
                  <th>Step</th>
                  <th>pA</th>
                  <th>pB</th>
                  <th>pA == pB?</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["0 (init)", "4 (A)", "5 (B)", "No"],
                  ["1", "1 (A)", "6 (B)", "No"],
                  ["2", "8 (shared)", "1 (B)", "No"],
                  ["3", "4 (shared)", "8 (shared)", "No"],
                  ["4", "5 (shared)", "4 (shared)", "No"],
                  ["5", "null → swaps", "5 (shared)", "No"],
                  ["6", "5 (headB)", "null → swaps", "No"],
                  ["7", "6 (B)", "4 (headA)", "No"],
                  ["8", "1 (B)", "1 (A)", "No (different nodes!)"],
                  ["9", "8 (shared)", "8 (shared)", "YES → return node(8) ✓"],
                ].map(([step, pa, pb, eq]) => (
                  <tr key={step}>
                    <td style={{ color: tokens.accent5 }}>{step}</td>
                    <td><code className="ds-code">{pa}</code></td>
                    <td><code className="ds-code">{pb}</code></td>
                    <td style={{ color: eq.startsWith("YES") ? tokens.accent3 : "#94a3b8", fontWeight: eq.startsWith("YES") ? 600 : 400 }}>{eq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Never modify <code className="ds-code">headA</code> or <code className="ds-code">headB</code> directly:</strong>{" "}
                Always use local pointers <code className="ds-code">pA</code> and{" "}
                <code className="ds-code">pB</code>.
              </li>
              <li>
                <strong className="ds-strong">Why <code className="ds-code">pA == null</code> (not <code className="ds-code">pA.next == null</code>)?</strong>{" "}
                Allowing <code className="ds-code">pA</code> to actually step onto{" "}
                <code className="ds-code">null</code> before swapping is essential for the{" "}
                <em>no-intersection</em> case — it guarantees both pointers hit{" "}
                <code className="ds-code">null</code> at the exact same iteration (<code className="ds-code">m + n</code>)
                instead of looping forever!
              </li>
            </ul>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">public class</span> <span class="type">Solution</span> {
    <span class="kw">public</span> <span class="type">ListNode</span> <span class="fn">getIntersectionNode</span>(<span class="type">ListNode</span> headA, <span class="type">ListNode</span> headB) {
        <span class="kw">if</span> (headA == <span class="kw">null</span> || headB == <span class="kw">null</span>) <span class="kw">return null</span>;

        <span class="type">ListNode</span> pA = headA;
        <span class="type">ListNode</span> pB = headB;

        <span class="kw">while</span> (pA != pB) {
            pA = (pA == <span class="kw">null</span>) ? headB : pA.next;
            pB = (pB == <span class="kw">null</span>) ? headA : pB.next;
        }
        <span class="kw">return</span> pA; <span class="cm">// intersection node, or null if no intersection</span>
    }
}`}} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time</th>
                <th>Space</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Brute Force (Nested Loops)</td>
                <td><span className="tc tc-bad">O(m × n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>HashSet of Node References</td>
                <td><span className="tc tc-n">O(m + n)</span></td>
                <td><span className="tc tc-n">O(m)</span></td>
              </tr>
              <tr>
                <td>Length Difference Alignment</td>
                <td><span className="tc tc-n">O(m + n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Two-Pointer Head-Swap</td>
                <td><span className="tc tc-n">O(m + n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
    {
      id: "llq4",
      labelText: "Question 04",
      labelColor: tokens.accent5,
      title: "Sort Linked List of 0s, 1s, 2s & Odd Even Linked List (LC 328)",
      navLabel: "Sort 0s 1s 2s & Odd Even List",
      render: () => (
        <>
          {/* ── PART A: SORT 0s, 1s, 2s ── */}
          <div className="callout info">
            <div className="callout-label">Part A — Problem: Sort a Linked List of 0s, 1s, 2s</div>
            Given a singly linked list whose nodes contain only <code className="ds-code">0</code>,{" "}
            <code className="ds-code">1</code>, and <code className="ds-code">2</code>, segregate them
            so that all <code className="ds-code">0</code>s appear first, followed by all{" "}
            <code className="ds-code">1</code>s, followed by all <code className="ds-code">2</code>s.
          </div>

          <h3 className="ds-h3">Counting (Data Replacement) vs. 3-Dummy-Head Relinking</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent4}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent4 }}>Approach 1 — Count &amp; Overwrite</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Count occurrences of <code className="ds-code">0, 1, 2</code> in one pass, then overwrite node values in a second pass. Takes <code className="ds-code">O(n)</code> time and <code className="ds-code">O(1)</code> space — <strong className="ds-strong">but fails if modifying node data is disallowed</strong> (e.g. nodes hold objects).
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Approach 2 — 3 Dummy Heads (Link Relinking)</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Maintain three separate chains (<code className="ds-code">zeroHead</code>,{" "}
                <code className="ds-code">oneHead</code>, <code className="ds-code">twoHead</code>) with
                corresponding tail pointers. Detach each node and append it to its bucket in{" "}
                <strong className="ds-strong">one pass</strong>, then stitch the three chains together.
              </p>
            </div>
          </div>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 175">
              {/* zeroHead chain */}
              <text x="14" y="34" fill={tokens.accent3} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">zeroHead</text>
              <rect x="84" y="18" width="40" height="24" rx="5" fill="#1a1f2e" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3,2"/>
              <text x="104" y="34" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">-1</text>
              <line x1="124" y1="30" x2="148" y2="30" stroke={tokens.accent3} strokeWidth="1.4"/>
              <polygon points="148,26 154,30 148,34" fill={tokens.accent3}/>
              <rect x="155" y="18" width="36" height="24" rx="5" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.5"/>
              <text x="173" y="34" textAnchor="middle" fill={tokens.accent3} fontSize="12" fontFamily="JetBrains Mono">0</text>
              <line x1="191" y1="30" x2="215" y2="30" stroke={tokens.accent3} strokeWidth="1.4"/>
              <polygon points="215,26 221,30 215,34" fill={tokens.accent3}/>
              <rect x="222" y="18" width="36" height="24" rx="5" fill="#1a1f2e" stroke={tokens.accent3} strokeWidth="1.5"/>
              <text x="240" y="34" textAnchor="middle" fill={tokens.accent3} fontSize="12" fontFamily="JetBrains Mono">0</text>
              <text x="240" y="12" textAnchor="middle" fill={tokens.accent3} fontSize="9" fontFamily="JetBrains Mono">zeroTail</text>

              {/* oneHead chain */}
              <text x="14" y="84" fill={tokens.accent2} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">oneHead</text>
              <rect x="84" y="68" width="40" height="24" rx="5" fill="#1a1f2e" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3,2"/>
              <text x="104" y="84" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">-1</text>
              <line x1="124" y1="80" x2="148" y2="80" stroke={tokens.accent2} strokeWidth="1.4"/>
              <polygon points="148,76 154,80 148,84" fill={tokens.accent2}/>
              <rect x="155" y="68" width="36" height="24" rx="5" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.5"/>
              <text x="173" y="84" textAnchor="middle" fill={tokens.accent2} fontSize="12" fontFamily="JetBrains Mono">1</text>
              <line x1="191" y1="80" x2="215" y2="80" stroke={tokens.accent2} strokeWidth="1.4"/>
              <polygon points="215,76 221,80 215,84" fill={tokens.accent2}/>
              <rect x="222" y="68" width="36" height="24" rx="5" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.5"/>
              <text x="240" y="84" textAnchor="middle" fill={tokens.accent2} fontSize="12" fontFamily="JetBrains Mono">1</text>
              <text x="240" y="62" textAnchor="middle" fill={tokens.accent2} fontSize="9" fontFamily="JetBrains Mono">oneTail</text>

              {/* twoHead chain */}
              <text x="14" y="134" fill={tokens.accent5} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">twoHead</text>
              <rect x="84" y="118" width="40" height="24" rx="5" fill="#1a1f2e" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3,2"/>
              <text x="104" y="134" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">-1</text>
              <line x1="124" y1="130" x2="148" y2="130" stroke={tokens.accent5} strokeWidth="1.4"/>
              <polygon points="148,126 154,130 148,134" fill={tokens.accent5}/>
              <rect x="155" y="118" width="36" height="24" rx="5" fill="#1a1f2e" stroke={tokens.accent5} strokeWidth="1.5"/>
              <text x="173" y="134" textAnchor="middle" fill={tokens.accent5} fontSize="12" fontFamily="JetBrains Mono">2</text>
              <text x="173" y="112" textAnchor="middle" fill={tokens.accent5} fontSize="9" fontFamily="JetBrains Mono">twoTail</text>
              <text x="216" y="134" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono">→ null</text>

              {/* Stitch arrows */}
              <path d="M 258 30 Q 320 30 320 55 Q 320 75 196 75" fill="none" stroke={tokens.accent} strokeWidth="1.4" strokeDasharray="4,3"/>
              <path d="M 258 80 Q 320 80 320 105 Q 320 125 196 125" fill="none" stroke={tokens.accent} strokeWidth="1.4" strokeDasharray="4,3"/>

              {/* Stitch rules */}
              <rect x="342" y="20" width="206" height="122" rx="8" fill="rgba(251,191,36,0.06)" stroke={tokens.accent} strokeWidth="1.2"/>
              <text x="445" y="40" textAnchor="middle" fill={tokens.accent} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">Stitching Rules</text>
              <text x="354" y="62" fill="#e2e8f0" fontSize="9.5" fontFamily="JetBrains Mono">1. zeroTail.next =</text>
              <text x="364" y="76" fill={tokens.accent2} fontSize="9.5" fontFamily="JetBrains Mono">oneHead.next != null</text>
              <text x="364" y="90" fill={tokens.accent2} fontSize="9.5" fontFamily="JetBrains Mono">? oneHead.next : twoHead.next</text>
              <text x="354" y="110" fill="#e2e8f0" fontSize="9.5" fontFamily="JetBrains Mono">2. oneTail.next = twoHead.next</text>
              <text x="354" y="128" fill="#e2e8f0" fontSize="9.5" fontFamily="JetBrains Mono">3. twoTail.next = null</text>
              <text x="280" y="164" textAnchor="middle" fill={tokens.accent3} fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">Result: 0 → 0 → 1 → 1 → 2 → null (zeroHead.next)</text>
            </svg>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public</span> <span class="type">Node</span> <span class="fn">segregate</span>(<span class="type">Node</span> head) {
        <span class="kw">if</span> (head == <span class="kw">null</span> || head.next == <span class="kw">null</span>) <span class="kw">return</span> head;

        <span class="type">Node</span> zeroHead = <span class="kw">new</span> <span class="type">Node</span>(-<span class="num">1</span>), zeroTail = zeroHead;
        <span class="type">Node</span> oneHead  = <span class="kw">new</span> <span class="type">Node</span>(-<span class="num">1</span>), oneTail  = oneHead;
        <span class="type">Node</span> twoHead  = <span class="kw">new</span> <span class="type">Node</span>(-<span class="num">1</span>), twoTail  = twoHead;

        <span class="type">Node</span> curr = head;
        <span class="kw">while</span> (curr != <span class="kw">null</span>) {
            <span class="type">Node</span> next = curr.next;
            curr.next = <span class="kw">null</span>; <span class="cm">// detach node from original chain</span>
            <span class="kw">if</span> (curr.data == <span class="num">0</span>) {
                zeroTail.next = curr;
                zeroTail = curr;
            } <span class="kw">else if</span> (curr.data == <span class="num">1</span>) {
                oneTail.next = curr;
                oneTail = curr;
            } <span class="kw">else</span> {
                twoTail.next = curr;
                twoTail = curr;
            }
            curr = next;
        }

        <span class="cm">// Stitch 0s -> 1s (if present) -> 2s</span>
        zeroTail.next = (oneHead.next != <span class="kw">null</span>) ? oneHead.next : twoHead.next;
        oneTail.next = twoHead.next;
        twoTail.next = <span class="kw">null</span>;

        <span class="kw">return</span> zeroHead.next;
    }
}`}} /></pre>

          {/* ── PART B: ODD EVEN LINKED LIST (LC 328) ── */}
          <div className="callout info" style={{ marginTop: 22 }}>
            <div className="callout-label">Part B — Problem: Odd Even Linked List (LC 328)</div>
            Given the <code className="ds-code">head</code> of a singly linked list, group all nodes at{" "}
            <strong className="ds-strong">odd indices</strong> (1st, 3rd, 5th, ...) together followed by
            nodes at <strong className="ds-strong">even indices</strong> (2nd, 4th, 6th, ...), preserving
            relative order. Must run in <code className="ds-code">O(n)</code> time and{" "}
            <code className="ds-code">O(1)</code> space.
          </div>

          <h3 className="ds-h3">Two-Pointer In-Place Relinking</h3>
          <p className="ds-p">
            Notice this groups by <strong className="ds-strong">node position (1-indexed parity)</strong>,
            not node values. Keep <code className="ds-code">odd = head</code>,{" "}
            <code className="ds-code">even = head.next</code>, and save{" "}
            <code className="ds-code">evenHead = head.next</code>. In each step, hop{" "}
            <code className="ds-code">odd.next = even.next</code> (then advance{" "}
            <code className="ds-code">odd</code>) and <code className="ds-code">even.next = odd.next</code>{" "}
            (then advance <code className="ds-code">even</code>). Finally, attach{" "}
            <code className="ds-code">odd.next = evenHead</code>!
          </p>

          <div className="trick-box">
            <div className="trick-title">Interview Tips (0-1-2 Sort &amp; LC 328)</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Empty bucket edge case (0-1-2 Sort):</strong> Always check{" "}
                <code className="ds-code">oneHead.next != null</code> before linking{" "}
                <code className="ds-code">zeroTail.next</code>! If the list has no <code className="ds-code">1</code>s,{" "}
                <code className="ds-code">zeroTail.next</code> must skip directly to{" "}
                <code className="ds-code">twoHead.next</code>.
              </li>
              <li>
                <strong className="ds-strong">Prevent cycles with <code className="ds-code">curr.next = null</code> / <code className="ds-code">twoTail.next = null</code>:</strong>{" "}
                If you don't null-terminate the tail of the <code className="ds-code">2</code>s chain,
                the last <code className="ds-code">2</code> may still point to a <code className="ds-code">0</code>{" "}
                or <code className="ds-code">1</code> from the input, creating an infinite loop.
              </li>
              <li>
                <strong className="ds-strong">LC 328 Loop Guard:</strong>{" "}
                <code className="ds-code">while (even != null &amp;&amp; even.next != null)</code>{" "}
                handles both odd-length and even-length lists safely without{" "}
                <code className="ds-code">NullPointerException</code>.
              </li>
            </ul>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public</span> <span class="type">ListNode</span> <span class="fn">oddEvenList</span>(<span class="type">ListNode</span> head) {
        <span class="kw">if</span> (head == <span class="kw">null</span> || head.next == <span class="kw">null</span>) <span class="kw">return</span> head;

        <span class="type">ListNode</span> odd = head;
        <span class="type">ListNode</span> even = head.next;
        <span class="type">ListNode</span> evenHead = even;

        <span class="kw">while</span> (even != <span class="kw">null</span> &amp;&amp; even.next != <span class="kw">null</span>) {
            odd.next = even.next;
            odd = odd.next;
            even.next = odd.next;
            even = even.next;
        }

        odd.next = evenHead;
        <span class="kw">return</span> head;
    }
}`}} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Time</th>
                <th>Space</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sort 0s, 1s, 2s (3-Dummy-Head Relinking)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Odd Even Linked List (LC 328)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
    {
      id: "llq5",
      labelText: "Question 05",
      labelColor: tokens.accent5,
      title: "Merge Sort on Linked List (LC 148)",
      navLabel: "Merge Sort on Linked List",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given the <code className="ds-code">head</code> of a singly linked list, return the list after
            sorting it in ascending order. Aim for <code className="ds-code">O(n log n)</code> time
            and <code className="ds-code">O(log n)</code> recursion stack space (or{" "}
            <code className="ds-code">O(1)</code> auxiliary heap space by relinking nodes).
          </div>

          <h3 className="ds-h3">Why Merge Sort Fits Linked Lists Best</h3>
          <p className="ds-p">
            Arrays favor Quick Sort because of <code className="ds-code">O(1)</code> random indexing and
            cache locality. Singly linked lists lack random access, making Quick Sort awkward — whereas{" "}
            <strong className="ds-strong">Merge Sort</strong> only needs sequential traversal to split
            at the middle and <code className="ds-code">O(1)</code> pointer relinking to merge two
            sorted halves!
          </p>

          <ol className="ds-steps">
            <li>
              <div>
                <strong className="ds-strong">Base Case:</strong> If{" "}
                <code className="ds-code">head == null || head.next == null</code>, a 0- or 1-node list
                is already sorted — return <code className="ds-code">head</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Find Middle &amp; Sever (<code className="ds-code">prev.next = null</code>):</strong>{" "}
                Use <code className="ds-code">slow = head</code>, <code className="ds-code">fast = head</code>,
                and <code className="ds-code">prev = null</code>. While{" "}
                <code className="ds-code">fast != null &amp;&amp; fast.next != null</code>, advance{" "}
                <code className="ds-code">prev = slow</code>, <code className="ds-code">slow = slow.next</code>,{" "}
                <code className="ds-code">fast = fast.next.next</code>. Then cut the list with{" "}
                <code className="ds-code">prev.next = null</code> into{" "}
                <code className="ds-code">[head ... prev]</code> and{" "}
                <code className="ds-code">[slow ... end]</code>.
              </div>
            </li>
            <li>
              <div>
                <strong className="ds-strong">Recurse &amp; Merge:</strong> Recursively sort both halves (
                <code className="ds-code">h1 = sortList(head)</code>,{" "}
                <code className="ds-code">h2 = sortList(slow)</code>), then merge them with a dummy
                node by relinking the smaller node at each step.
              </div>
            </li>
          </ol>

          <div className="diagram-wrap">
            <svg width="100%" viewBox="0 0 560 190">
              {/* Top: 4 -> 2 -> 1 -> 3 */}
              <rect x="200" y="10" width="160" height="26" rx="6" fill="#1a1f2e" stroke={tokens.accent2} strokeWidth="1.5"/>
              <text x="280" y="27" textAnchor="middle" fill={tokens.accent2} fontSize="11.5" fontFamily="JetBrains Mono" fontWeight="bold">4 → 2 → 1 → 3</text>
              <text x="415" y="27" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono">prev=2, slow=1</text>

              {/* Split arrows */}
              <line x1="240" y1="36" x2="155" y2="62" stroke="#475569" strokeWidth="1.4"/>
              <line x1="320" y1="36" x2="405" y2="62" stroke="#475569" strokeWidth="1.4"/>

              {/* Level 1 */}
              <rect x="95" y="64" width="120" height="24" rx="6" fill="#1a1f2e" stroke={tokens.accent} strokeWidth="1.4"/>
              <text x="155" y="80" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono">4 → 2 → null</text>
              <rect x="345" y="64" width="120" height="24" rx="6" fill="#1a1f2e" stroke={tokens.accent} strokeWidth="1.4"/>
              <text x="405" y="80" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="JetBrains Mono">1 → 3 → null</text>

              {/* Split to base */}
              <line x1="130" y1="88" x2="85" y2="112" stroke="#475569" strokeWidth="1.3"/>
              <line x1="180" y1="88" x2="225" y2="112" stroke="#475569" strokeWidth="1.3"/>
              <line x1="380" y1="88" x2="335" y2="112" stroke="#475569" strokeWidth="1.3"/>
              <line x1="430" y1="88" x2="475" y2="112" stroke="#475569" strokeWidth="1.3"/>

              {/* Base nodes */}
              {[
                { x: 65, v: "4" },
                { x: 205, v: "2" },
                { x: 315, v: "1" },
                { x: 455, v: "3" },
              ].map((b) => (
                <g key={b.v}>
                  <rect x={b.x} y="114" width="40" height="22" rx="5" fill="#1a1f2e" stroke={tokens.accent5} strokeWidth="1.4"/>
                  <text x={b.x + 20} y="129" textAnchor="middle" fill={tokens.accent5} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">{b.v}</text>
                </g>
              ))}

              {/* Merge back */}
              <line x1="85" y1="136" x2="145" y2="154" stroke={tokens.accent3} strokeWidth="1.4"/>
              <line x1="225" y1="136" x2="165" y2="154" stroke={tokens.accent3} strokeWidth="1.4"/>
              <line x1="335" y1="136" x2="395" y2="154" stroke={tokens.accent3} strokeWidth="1.4"/>
              <line x1="475" y1="136" x2="415" y2="154" stroke={tokens.accent3} strokeWidth="1.4"/>

              <rect x="110" y="155" width="90" height="22" rx="5" fill="rgba(52,211,153,0.14)" stroke={tokens.accent3} strokeWidth="1.5"/>
              <text x="155" y="170" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">2 → 4</text>
              <rect x="360" y="155" width="90" height="22" rx="5" fill="rgba(52,211,153,0.14)" stroke={tokens.accent3} strokeWidth="1.5"/>
              <text x="405" y="170" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">1 → 3</text>

              <text x="280" y="170" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">merge → 1→2→3→4 ✓</text>
            </svg>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Severing <code className="ds-code">prev.next = null</code> is mandatory:</strong>{" "}
                Without cutting the link before <code className="ds-code">slow</code>,{" "}
                <code className="ds-code">sortList(head)</code> will recurse infinitely on the full
                list!
              </li>
              <li>
                <strong className="ds-strong">Relink existing nodes instead of <code className="ds-code">new ListNode()</code>:</strong>{" "}
                Allocating new nodes inside <code className="ds-code">merge()</code> creates{" "}
                <code className="ds-code">O(n log n)</code> garbage objects. Relinking{" "}
                <code className="ds-code">tail.next = h1</code> directly uses{" "}
                <code className="ds-code">O(1)</code> heap space per merge.
              </li>
              <li>
                <strong className="ds-strong">O(1) tail attachment:</strong> Unlike arrays where you
                need a <code className="ds-code">while</code> loop to copy leftover elements, in a
                linked list <code className="ds-code">tail.next = (h1 != null) ? h1 : h2;</code>{" "}
                attaches the entire remaining sorted tail in one step.
              </li>
            </ul>
          </div>

          <pre className="ds-pre"><code dangerouslySetInnerHTML={{__html:`<span class="kw">class</span> <span class="type">Solution</span> {
    <span class="kw">public</span> <span class="type">ListNode</span> <span class="fn">sortList</span>(<span class="type">ListNode</span> head) {
        <span class="kw">if</span> (head == <span class="kw">null</span> || head.next == <span class="kw">null</span>) <span class="kw">return</span> head;

        <span class="cm">// 1. Find middle and split into two halves</span>
        <span class="type">ListNode</span> prev = <span class="kw">null</span>, slow = head, fast = head;
        <span class="kw">while</span> (fast != <span class="kw">null</span> &amp;&amp; fast.next != <span class="kw">null</span>) {
            prev = slow;
            slow = slow.next;
            fast = fast.next.next;
        }
        prev.next = <span class="kw">null</span>; <span class="cm">// sever left half from right half</span>

        <span class="cm">// 2. Recursively sort both halves</span>
        <span class="type">ListNode</span> h1 = <span class="fn">sortList</span>(head);
        <span class="type">ListNode</span> h2 = <span class="fn">sortList</span>(slow);

        <span class="cm">// 3. Merge two sorted lists in-place</span>
        <span class="kw">return</span> <span class="fn">merge</span>(h1, h2);
    }

    <span class="kw">private</span> <span class="type">ListNode</span> <span class="fn">merge</span>(<span class="type">ListNode</span> h1, <span class="type">ListNode</span> h2) {
        <span class="type">ListNode</span> dummy = <span class="kw">new</span> <span class="type">ListNode</span>(-<span class="num">1</span>);
        <span class="type">ListNode</span> tail = dummy;

        <span class="kw">while</span> (h1 != <span class="kw">null</span> &amp;&amp; h2 != <span class="kw">null</span>) {
            <span class="kw">if</span> (h1.val &lt;= h2.val) {
                tail.next = h1;
                h1 = h1.next;
            } <span class="kw">else</span> {
                tail.next = h2;
                h2 = h2.next;
            }
            tail = tail.next;
        }

        tail.next = (h1 != <span class="kw">null</span>) ? h1 : h2;
        <span class="kw">return</span> dummy.next;
    }
}`}} /></pre>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time</th>
                <th>Space</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Copy to Array + Sort + Rebuild</td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
              </tr>
              <tr>
                <td>Top-Down Merge Sort (Recursive)</td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-log">O(log n)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
