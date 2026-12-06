import React from "react";
import { tokens } from "../../../../tokens";

export const llConceptsTab = {
  id: "llConcepts",
  label: "LL Basics & Reversal",
  colorVar: tokens.accent2,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "ll1",
      labelText: "Section 01",
      labelColor: tokens.accent2,
      title: "Node Structure & Memory Model",
      navLabel: "Node & Memory",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Linked List</strong> is a linear data
            structure whose elements (<strong className="ds-strong">nodes</strong>)
            are <strong className="ds-strong">not</strong> stored in contiguous
            memory. Each node lives anywhere on the heap and holds two fields:{" "}
            <code className="ds-code">data</code> (or <code className="ds-code">val</code>)
            and a reference <code className="ds-code">next</code> pointing to the
            following node.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">ARRAY (CONTIGUOUS)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                <span className="tc tc-1">O(1)</span> random access via{" "}
                <code className="ds-code">arr[i]</code>, but fixed capacity and{" "}
                <span className="tc tc-n">O(N)</span> shifting on front/middle
                insertions &amp; deletions.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>LINKED LIST (CHAINED)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Dynamic size with <span className="tc tc-1">O(1)</span> head
                insert/delete (just rewire references), at the cost of{" "}
                <span className="tc tc-n">O(N)</span> sequential traversal to
                reach index <code className="ds-code">i</code>.
              </p>
            </div>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 120" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <defs>
                <marker id="ll-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent2} />
                </marker>
              </defs>
              <text x="36" y="22" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">head</text>
              <line x1="36" y1="28" x2="36" y2="48" stroke={tokens.accent} strokeWidth="1.8" markerEnd="url(#ll-arrow)" />

              {[
                { x: 16, val: "10", addr: "0x1A" },
                { x: 146, val: "20", addr: "0x4F" },
                { x: 276, val: "35", addr: "0x92" },
              ].map((n, i) => (
                <g key={i}>
                  <rect x={n.x} y="52" width="94" height="38" rx="6" fill="#18181c" stroke={tokens.accent2} strokeWidth="1.6" />
                  <line x1={n.x + 48} y1="52" x2={n.x + 48} y2="90" stroke="#3f3f46" strokeWidth="1.4" />
                  <text x={n.x + 24} y="75" textAnchor="middle" fill={tokens.text} fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">{n.val}</text>
                  <text x={n.x + 71} y="75" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10">next</text>
                  <text x={n.x + 47} y="108" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10">{n.addr}</text>
                  <line x1={n.x + 94} y1="71" x2={n.x + 128} y2="71" stroke={tokens.accent2} strokeWidth="1.8" markerEnd="url(#ll-arrow)" />
                </g>
              ))}

              <rect x="408" y="57" width="64" height="28" rx="5" fill="#18181c" stroke="#3f3f46" strokeDasharray="4 3" />
              <text x="440" y="75" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">null</text>
            </svg>
            <figcaption>
              Singly Linked List: nodes scattered on the heap, linked via next pointers
            </figcaption>
          </figure>

          <div className="trick-box">
            <div className="trick-title">ShashCode Golden Rules for Linked Lists</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Never Mutate <code className="ds-code">head</code> Directly:</strong>{" "}
                Always copy <code className="ds-code">Node temp = head;</code> before
                traversing — losing <code className="ds-code">head</code> loses the entire list!
              </li>
              <li>
                <strong className="ds-strong">1-Based Position Insert/Delete:</strong>{" "}
                To insert at <code className="ds-code">position</code>, stop{" "}
                <code className="ds-code">temp</code> at <code className="ds-code">position - 1</code>{" "}
                (<code className="ds-code">counter &lt; position - 1</code>), then wire{" "}
                <code className="ds-code">newNode.next = temp.next; temp.next = newNode;</code>{" "}
                — <strong className="ds-strong">order matters</strong> so you don't drop the tail!
              </li>
              <li>
                <strong className="ds-strong">Guard Empty &amp; Single-Node Lists:</strong>{" "}
                Always check <code className="ds-code">head == null</code> and{" "}
                <code className="ds-code">head.next == null</code> before dereferencing{" "}
                <code className="ds-code">.next</code>.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">Node</span>&lt;<span className="type">T</span>&gt; {"{\n"}
              {"  "}<span className="type">T</span> data;{"\n"}
              {"  "}<span className="type">Node</span>&lt;<span className="type">T</span>&gt; next;{"\n"}
              {"  "}<span className="fn">Node</span>(<span className="type">T</span> data) {"{ "}
              <span className="kw">this</span>.data = data; <span className="kw">this</span>.next = <span className="kw">null</span>; {"}\n"}
              {"}\n\n"}
              <span className="cmt">// Insert at 1-based position (ShashCode MyLinkedList)</span>{"\n"}
              <span className="kw">public void</span> <span className="fn">insertNode</span>(<span className="kw">int</span> data, <span className="kw">int</span> position) {"{\n"}
              {"  "}<span className="kw">if</span> (position &gt; size + <span className="num">1</span> || position &lt;= <span className="num">0</span>) <span className="kw">return</span>;{"\n"}
              {"  "}<span className="kw">if</span> (position == <span className="num">1</span>) {"{ "}
              <span className="fn">insertHead</span>(data); <span className="kw">return</span>; {"}\n"}
              {"  "}<span className="kw">if</span> (position == size + <span className="num">1</span>) {"{ "}
              <span className="fn">insertTail</span>(data); <span className="kw">return</span>; {"}\n\n"}
              {"  "}<span className="kw">int</span> counter = <span className="num">1</span>;{"\n"}
              {"  "}<span className="type">Node</span>&lt;<span className="type">Integer</span>&gt; newNode = <span className="kw">new</span> <span className="type">Node</span>&lt;&gt;(data);{"\n"}
              {"  "}<span className="type">Node</span>&lt;<span className="type">Integer</span>&gt; temp = head;{"\n"}
              {"  "}<span className="kw">while</span> (counter &lt; position - <span className="num">1</span> &amp;&amp; temp != <span className="kw">null</span>) {"{\n"}
              {"    "}counter++;{"\n"}
              {"    "}temp = temp.next;{"\n"}
              {"  }\n"}
              {"  "}newNode.next = temp.next;{"\n"}
              {"  "}temp.next = newNode;{"\n"}
              {"  "}size++;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "ll2",
      labelText: "Section 02",
      labelColor: tokens.accent2,
      title: "Singly vs. Doubly Linked List",
      navLabel: "Singly vs Doubly",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Doubly Linked List (DLL)</strong> adds a{" "}
            <code className="ds-code">prev</code> pointer alongside{" "}
            <code className="ds-code">next</code>, and typically maintains both{" "}
            <code className="ds-code">head</code> and <code className="ds-code">tail</code>{" "}
            references. That extra pointer unlocks bidirectional traversal and{" "}
            <span className="tc tc-1">O(1)</span> deletion when given a node reference
            (crucial for <strong className="ds-strong">LRU Cache</strong>).
          </p>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 120" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <defs>
                <marker id="dll-next" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent2} />
                </marker>
                <marker id="dll-prev" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent3} />
                </marker>
              </defs>

              <text x="120" y="20" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">head</text>
              <line x1="120" y1="25" x2="120" y2="45" stroke={tokens.accent} strokeWidth="1.6" markerEnd="url(#dll-next)" />

              <text x="414" y="20" textAnchor="middle" fill={tokens.accent4} fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">tail</text>
              <line x1="414" y1="25" x2="414" y2="45" stroke={tokens.accent4} strokeWidth="1.6" markerEnd="url(#dll-next)" />

              <text x="26" y="73" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="11">null</text>
              <line x1="68" y1="69" x2="46" y2="69" stroke={tokens.accent3} strokeWidth="1.6" markerEnd="url(#dll-prev)" />

              {[
                { x: 70, val: "5" },
                { x: 217, val: "10" },
                { x: 364, val: "20" },
              ].map((n, i) => (
                <g key={i}>
                  <rect x={n.x} y="49" width="100" height="40" rx="6" fill="#18181c" stroke={tokens.accent2} strokeWidth="1.6" />
                  <line x1={n.x + 30} y1="49" x2={n.x + 30} y2="89" stroke="#3f3f46" strokeWidth="1.2" />
                  <line x1={n.x + 70} y1="49" x2={n.x + 70} y2="89" stroke="#3f3f46" strokeWidth="1.2" />
                  <text x={n.x + 15} y="73" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="9">prev</text>
                  <text x={n.x + 50} y="74" textAnchor="middle" fill={tokens.text} fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">{n.val}</text>
                  <text x={n.x + 85} y="73" textAnchor="middle" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="9">next</text>
                  {i < 2 && (
                    <>
                      <line x1={n.x + 100} y1="62" x2={n.x + 145} y2="62" stroke={tokens.accent2} strokeWidth="1.6" markerEnd="url(#dll-next)" />
                      <line x1={n.x + 147} y1="76" x2={n.x + 102} y2="76" stroke={tokens.accent3} strokeWidth="1.6" markerEnd="url(#dll-prev)" />
                    </>
                  )}
                </g>
              ))}

              <line x1="464" y1="69" x2="492" y2="69" stroke={tokens.accent2} strokeWidth="1.6" markerEnd="url(#dll-next)" />
              <text x="514" y="73" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="11">null</text>
            </svg>
            <figcaption>
              Doubly Linked List: every internal link has both next (blue) and prev (green) pointers
            </figcaption>
          </figure>

          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Feature / Operation</th>
                <th>Singly Linked List</th>
                <th>Doubly Linked List</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Pointers per Node</td>
                <td><code className="ds-code">1</code> (<code className="ds-code">next</code>)</td>
                <td><code className="ds-code">2</code> (<code className="ds-code">prev</code> + <code className="ds-code">next</code>)</td>
              </tr>
              <tr>
                <td>Traversal</td>
                <td>Forward only</td>
                <td>Forward &amp; Backward (<code className="ds-code">tail → prev</code>)</td>
              </tr>
              <tr>
                <td>Insert at Head / Tail (with <code className="ds-code">tail</code>)</td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td>Delete Tail (even with <code className="ds-code">tail</code>)</td>
                <td><span className="tc tc-n">O(N)</span> (need <code className="ds-code">prev</code>)</td>
                <td><span className="tc tc-1">O(1)</span> (<code className="ds-code">tail = tail.prev</code>)</td>
              </tr>
              <tr>
                <td>Delete Arbitrary Node (given ref)</td>
                <td><span className="tc tc-n">O(N)</span> (must find predecessor)</td>
                <td><span className="tc tc-1">O(1)</span> (<code className="ds-code">node.prev.next = node.next</code>)</td>
              </tr>
              <tr>
                <td>Classic Use Cases</td>
                <td>Stacks, Queues, Adjacency Lists</td>
                <td>LRU / LFU Cache, Deque, Browser History</td>
              </tr>
            </tbody>
          </table>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">DoublyNode</span>&lt;<span className="type">T</span>&gt; {"{\n"}
              {"  "}<span className="type">T</span> data;{"\n"}
              {"  "}<span className="type">DoublyNode</span>&lt;<span className="type">T</span>&gt; next, prev;{"\n"}
              {"  "}<span className="fn">DoublyNode</span>(<span className="type">T</span> data) {"{ "}
              <span className="kw">this</span>.data = data; {"}\n"}
              {"}\n\n"}
              <span className="cmt">// Middle insertion between temp and currentNode (4 pointer updates)</span>{"\n"}
              <span className="type">DoublyNode</span>&lt;<span className="type">Integer</span>&gt; currentNode = temp.next;{"\n"}
              newNode.next = currentNode;{"\n"}
              currentNode.prev = newNode;{"\n"}
              temp.next = newNode;{"\n"}
              newNode.prev = temp;
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "ll3",
      labelText: "Section 03",
      labelColor: tokens.accent2,
      title: "The Dummy Head (Sentinel) Trick",
      navLabel: "Dummy Head Trick",
      render: () => (
        <>
          <p className="ds-p">
            Many Linked List bugs happen at the boundary when{" "}
            <code className="ds-code">head</code> itself might change (deleting the
            first node, merging two sorted lists, or building a new result list).
            A <strong className="ds-strong">Dummy Head</strong> (sentinel node) sits
            just before <code className="ds-code">head</code> so{" "}
            <strong className="ds-strong">every real node has a non-null predecessor</strong>.
          </p>

          <div className="ds-steps">
            <div className="ds-step">
              <div className="ds-step-num">1</div>
              <div>
                <strong className="ds-strong">Create the sentinel:</strong>{" "}
                <code className="ds-code">ListNode dummy = new ListNode(-1);</code>{" "}
                (optionally <code className="ds-code">dummy.next = head;</code> if
                modifying in-place).
              </div>
            </div>
            <div className="ds-step">
              <div className="ds-step-num">2</div>
              <div>
                <strong className="ds-strong">Keep a moving pointer:</strong>{" "}
                <code className="ds-code">ListNode tail = dummy;</code> (or{" "}
                <code className="ds-code">prev = dummy;</code>) — never move{" "}
                <code className="ds-code">dummy</code> itself!
              </div>
            </div>
            <div className="ds-step">
              <div className="ds-step-num">3</div>
              <div>
                <strong className="ds-strong">Return <code className="ds-code">dummy.next</code>:</strong>{" "}
                Automatically handles empty results (<code className="ds-code">null</code>)
                and updated heads with zero <code className="ds-code">if (ansHead == null)</code>{" "}
                boilerplate.
              </div>
            </div>
          </div>

          <div className="callout info">
            <div className="callout-label">Where Dummy Head Shines</div>
            <strong>Merge Two Sorted Lists (LC 21)</strong>,{" "}
            <strong>Add Two Numbers (LC 2)</strong>,{" "}
            <strong>Remove Nth Node From End (LC 19)</strong>,{" "}
            <strong>Partition List (LC 86)</strong>, and{" "}
            <strong>Odd Even / Sort 0s-1s-2s</strong>.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cmt">// Example: Merge Two Sorted Lists in O(N + M) time, O(1) space</span>{"\n"}
              <span className="kw">public</span> <span className="type">ListNode</span> <span className="fn">mergeTwoLists</span>(<span className="type">ListNode</span> l1, <span className="type">ListNode</span> l2) {"{\n"}
              {"  "}<span className="type">ListNode</span> dummy = <span className="kw">new</span> <span className="type">ListNode</span>(-<span className="num">1</span>);{"\n"}
              {"  "}<span className="type">ListNode</span> tail = dummy;{"\n\n"}
              {"  "}<span className="kw">while</span> (l1 != <span className="kw">null</span> &amp;&amp; l2 != <span className="kw">null</span>) {"{\n"}
              {"    "}<span className="kw">if</span> (l1.val &lt;= l2.val) {"{\n"}
              {"      "}tail.next = l1; l1 = l1.next;{"\n"}
              {"    "} {"}"} <span className="kw">else</span> {"{\n"}
              {"      "}tail.next = l2; l2 = l2.next;{"\n"}
              {"    }\n"}
              {"    "}tail = tail.next;{"\n"}
              {"  }\n"}
              {"  "}tail.next = (l1 != <span className="kw">null</span>) ? l1 : l2;{"\n"}
              {"  "}<span className="kw">return</span> dummy.next;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "ll4",
      labelText: "Section 04",
      labelColor: tokens.accent2,
      title: "Reverse Linked List — Iterative & Recursive",
      navLabel: "Reverse LL",
      render: () => (
        <>
          <p className="ds-p">
            Reversing a singly linked list is the{" "}
            <strong className="ds-strong">single most reused subroutine</strong>{" "}
            in Linked List interviews (used in Palindrome LL, Reorder List, Add
            Two Numbers II, and Reverse Nodes in k-Group). The goal is to flip
            every <code className="ds-code">cur.next</code> arrow backwards without
            losing the remaining suffix.
          </p>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 135" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <defs>
                <marker id="rev-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent2} />
                </marker>
                <marker id="rev-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent3} />
                </marker>
                <marker id="rev-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={tokens.accent} />
                </marker>
              </defs>

              <text x="16" y="22" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                Step: save nextNode = cur.next → flip cur.next = prev → advance prev, cur
              </text>

              <text x="44" y="54" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="11">null</text>
              <line x1="100" y1="50" x2="66" y2="50" stroke={tokens.accent3} strokeWidth="1.8" markerEnd="url(#rev-green)" />

              {[
                { x: 100, v: "1", tag: "prev", c: tokens.accent3 },
                { x: 225, v: "2", tag: "cur", c: tokens.accent },
                { x: 350, v: "3", tag: "nextNode", c: tokens.accent2 },
                { x: 460, v: "4", tag: "", c: tokens.muted },
              ].map((n, i) => (
                <g key={i}>
                  <rect x={n.x} y="34" width="54" height="32" rx="6" fill="#18181c" stroke={n.c} strokeWidth="1.6" />
                  <text x={n.x + 27} y="55" textAnchor="middle" fill={tokens.text} fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">{n.v}</text>
                  {n.tag && (
                    <text x={n.x + 27} y="84" textAnchor="middle" fill={n.c} fontFamily="JetBrains Mono" fontSize="11" fontWeight="600">{n.tag}</text>
                  )}
                </g>
              ))}

              {/* Flipped link 2 -> 1 */}
              <path d="M 225 50 Q 190 22 156 44" fill="none" stroke={tokens.accent} strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#rev-amber)" />
              {/* Forward link 3 -> 4 */}
              <line x1="404" y1="50" x2="456" y2="50" stroke={tokens.accent2} strokeWidth="1.8" markerEnd="url(#rev-blue)" />
              <text x="260" y="114" textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10.5">
                When cur == null, prev points to the new head (4)
              </text>
            </svg>
            <figcaption>
              3-Pointer Iterative Reversal: prev (reversed prefix), cur (active node), nextNode (saved suffix)
            </figcaption>
          </figure>

          <pre className="ds-pre">
            <code>
              <span className="cmt">// 1. Iterative Reversal — O(N) time, O(1) space (ShashCode Lecture 147)</span>{"\n"}
              <span className="kw">public</span> <span className="type">ListNode</span> <span className="fn">reverseList</span>(<span className="type">ListNode</span> head) {"{\n"}
              {"  "}<span className="type">ListNode</span> prev = <span className="kw">null</span>;{"\n"}
              {"  "}<span className="type">ListNode</span> cur = head;{"\n"}
              {"  "}<span className="kw">while</span> (cur != <span className="kw">null</span>) {"{\n"}
              {"    "}<span className="type">ListNode</span> nextNode = cur.next; <span className="cmt">// save rest of list</span>{"\n"}
              {"    "}cur.next = prev;              <span className="cmt">// flip pointer</span>{"\n"}
              {"    "}prev = cur;                   <span className="cmt">// advance prev</span>{"\n"}
              {"    "}cur = nextNode;               <span className="cmt">// advance cur</span>{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> prev;{"\n"}
              {"}\n\n"}
              <span className="cmt">// 2. Recursive Reversal — O(N) time, O(N) stack space</span>{"\n"}
              <span className="kw">public</span> <span className="type">ListNode</span> <span className="fn">reverseListRec</span>(<span className="type">ListNode</span> head) {"{\n"}
              {"  "}<span className="kw">if</span> (head == <span className="kw">null</span> || head.next == <span className="kw">null</span>) <span className="kw">return</span> head;{"\n"}
              {"  "}<span className="type">ListNode</span> newHead = <span className="fn">reverseListRec</span>(head.next);{"\n"}
              {"  "}head.next.next = head; <span className="cmt">// reverse the link from child back to head</span>{"\n"}
              {"  "}head.next = <span className="kw">null</span>;      <span className="cmt">// break old forward link!</span>{"\n"}
              {"  "}<span className="kw">return</span> newHead;{"\n"}
              {"}"}
            </code>
          </pre>

          <div className="callout warn">
            <div className="callout-label">Recursive Pitfall: Forgetting <code className="ds-code">head.next = null;</code></div>
            If you omit <code className="ds-code">head.next = null;</code>, the
            original first node and second node point to each other, creating a{" "}
            <strong className="ds-strong">2-node cycle</strong> at the tail of the
            reversed list!
          </div>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time</th><th>Auxiliary Space</th><th>Interview Preference</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Iterative (3 pointers)</td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td>Preferred — zero stack overflow risk on <code className="ds-code">10⁵</code> nodes</td>
              </tr>
              <tr>
                <td>Recursive</td>
                <td><span className="tc tc-n">O(N)</span></td>
                <td><span className="tc tc-n">O(N)</span> call stack</td>
                <td>Great for understanding recursion &amp; tree-like pointer rewiring</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
