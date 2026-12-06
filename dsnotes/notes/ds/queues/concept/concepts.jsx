import React from "react";
import { tokens } from "../../../../tokens";

export const queueConceptsTab = {
  id: "queueConcepts",
  label: "Queue & Variants",
  colorVar: tokens.accent2,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "q1",
      labelText: "Section 01",
      labelColor: tokens.accent2,
      title: "Queue Fundamentals (FIFO) & Linear Array Drawback",
      navLabel: "Queue Fundamentals",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Queue</strong> is a linear{" "}
            <strong className="ds-strong">FIFO</strong> (First-In, First-Out /
            First-Come, First-Served) data structure. Like a movie ticket counter
            line, new elements join at the <strong className="ds-strong">rear</strong>{" "}
            (<code className="ds-code">enqueue</code> / <code className="ds-code">offer</code>)
            and leave from the <strong className="ds-strong">front</strong>{" "}
            (<code className="ds-code">dequeue</code> / <code className="ds-code">poll</code>).
          </p>

          <table className="ds-tbl">
            <thead>
              <tr><th>Operation</th><th>Java Queue / Deque</th><th>Behavior</th><th>Time</th></tr>
            </thead>
            <tbody>
              {[
                ["enqueue(x)", "q.offer(x)", "Insert x at rear end", "O(1)"],
                ["dequeue()", "q.poll()", "Remove & return front element", "O(1)"],
                ["peek()", "q.peek()", "Inspect front element without removing", "O(1)"],
                ["isEmpty()", "q.isEmpty()", "Check if size == 0 (front == -1)", "O(1)"],
              ].map(([op, jv, b, t]) => (
                <tr key={op}>
                  <td><code className="ds-code">{op}</code></td>
                  <td><code className="ds-code">{jv}</code></td>
                  <td>{b}</td>
                  <td><span className="tc tc-1">{t}</span></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="callout warn">
            <div className="callout-label">Linear Array Queue Drawback: Wasted Slots</div>
            In a naive fixed-size array queue (<code className="ds-code">capacity = 5</code>),
            once <code className="ds-code">rear == capacity - 1</code>,{" "}
            <code className="ds-code">isFull()</code> returns <code className="ds-code">true</code>{" "}
            even if earlier elements were dequeued and slots <code className="ds-code">0..front-1</code>{" "}
            are empty! Those slots stay unusable until the very last element is removed and{" "}
            <code className="ds-code">front = rear = -1</code> resets.
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 500 135" width="100%" style={{ maxWidth: 500, height: "auto" }}>
              <text x="16" y="22" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                Linear Array Queue (capacity = 5) — front=2, rear=4 → reports FULL!
              </text>
              {[0, 1, 2, 3, 4].map((idx) => {
                const x = 30 + idx * 88;
                const wasted = idx < 2;
                const val = wasted ? "—" : idx === 2 ? "9" : idx === 3 ? "11" : "19";
                return (
                  <g key={idx}>
                    <rect
                      x={x}
                      y={38}
                      width="76"
                      height="42"
                      rx="6"
                      fill={wasted ? "#18181c" : `${tokens.accent2}20`}
                      stroke={wasted ? "#3f3f46" : tokens.accent2}
                      strokeWidth="1.5"
                      strokeDasharray={wasted ? "4 3" : "none"}
                    />
                    <text
                      x={x + 38}
                      y={64}
                      textAnchor="middle"
                      fill={wasted ? tokens.muted : "#e4e4e7"}
                      fontFamily="JetBrains Mono"
                      fontSize="13"
                      fontWeight="600"
                    >
                      {val}
                    </text>
                    <text x={x + 38} y={96} textAnchor="middle" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="10">
                      idx {idx}
                    </text>
                  </g>
                );
              })}
              <text x="68" y="118" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="10">
                wasted slots
              </text>
              <text x="244" y="118" textAnchor="middle" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="10">
                ↑ front
              </text>
              <text x="420" y="118" textAnchor="middle" fill={tokens.accent} fontFamily="JetBrains Mono" fontSize="10">
                ↑ rear (blocked)
              </text>
            </svg>
          </figure>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "q2",
      labelText: "Section 02",
      labelColor: tokens.accent2,
      title: "Circular Queue: (rear + 1) % n vs size Counter",
      navLabel: "Circular Queue",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Circular Queue</strong> reclaims wasted front
            slots by wrapping indices around the array using{" "}
            <strong className="ds-strong">modulo arithmetic</strong>:{" "}
            <code className="ds-code">(idx + 1) % capacity</code>.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">WASTED-SLOT SENTINEL</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                No <code className="ds-code">size</code> variable. Start{" "}
                <code className="ds-code">front = rear = 0</code> and leave{" "}
                <strong className="ds-strong">1 slot permanently empty</strong> so{" "}
                <code className="ds-code">front == rear</code> means empty, while{" "}
                <code className="ds-code">(rear + 1) % n == front</code> means full.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>SIZE COUNTER (SHASHCODE)</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Track <code className="ds-code">size</code> explicitly (<code className="ds-code">0..capacity</code>)
                with <code className="ds-code">front = rear = -1</code>.{" "}
                <code className="ds-code">isEmpty()</code> is <code className="ds-code">size == 0</code>,{" "}
                <code className="ds-code">isFull()</code> is <code className="ds-code">size == capacity</code>,
                and all <code className="ds-code">n</code> slots are usable!
              </p>
            </div>
          </div>

          <div className="trick-box">
            <div className="trick-title">Why front == rear Still Means Single Element</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                Because <code className="ds-code">enqueue</code> stops when{" "}
                <code className="ds-code">size == capacity</code>, <code className="ds-code">rear</code>{" "}
                can never lap <code className="ds-code">front</code> from behind.
              </li>
              <li>
                Only <code className="ds-code">front</code> catches up to <code className="ds-code">rear</code>{" "}
                during deletions — so <code className="ds-code">front == rear</code> unambiguously
                signals the last element, and deleting it resets{" "}
                <code className="ds-code">front = rear = -1</code>.
              </li>
            </ul>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">class</span> <span className="type">MyCircularQueue</span> {"{\n"}
              {"  "}<span className="kw">int</span>[] q; <span className="kw">int</span> front = -<span className="num">1</span>, rear = -<span className="num">1</span>, size = <span className="num">0</span>, cap;{"\n"}
              {"  "}<span className="fn">MyCircularQueue</span>(<span className="kw">int</span> k) {"{"} cap = k; q = <span className="kw">new int</span>[k]; {"}\n\n"}
              {"  "}<span className="kw">boolean</span> <span className="fn">enqueue</span>(<span className="kw">int</span> val) {"{\n"}
              {"    "}<span className="kw">if</span> (size == cap) <span className="kw">return false</span>;{"\n"}
              {"    "}<span className="kw">if</span> (size == <span className="num">0</span>) front = rear = <span className="num">0</span>;{"\n"}
              {"    "}<span className="kw">else</span> rear = (rear + <span className="num">1</span>) % cap;{"\n"}
              {"    "}q[rear] = val; size++;{"\n"}
              {"    "}<span className="kw">return true</span>;{"\n"}
              {"  }\n\n"}
              {"  "}<span className="kw">int</span> <span className="fn">dequeue</span>() {"{\n"}
              {"    "}<span className="kw">if</span> (size == <span className="num">0</span>) <span className="kw">return</span> -<span className="num">1</span>;{"\n"}
              {"    "}<span className="kw">int</span> val = q[front];{"\n"}
              {"    "}<span className="kw">if</span> (front == rear) front = rear = -<span className="num">1</span>; <span className="cm">// single element</span>{"\n"}
              {"    "}<span className="kw">else</span> front = (front + <span className="num">1</span>) % cap;{"\n"}
              {"    "}size--;{"\n"}
              {"    "}<span className="kw">return</span> val;{"\n"}
              {"  }\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },

    // ─── Section 03 ────────────────────────────────────────────────────────
    {
      id: "q3",
      labelText: "Section 03",
      labelColor: tokens.accent2,
      title: "Deque (Double-Ended Queue) & Variants",
      navLabel: "Deque & Variants",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Deque</strong> (Double-Ended Queue) supports
            insertion and deletion at <strong className="ds-strong">both</strong>{" "}
            <code className="ds-code">front</code> and <code className="ds-code">rear</code>{" "}
            in <span className="tc tc-1">O(1)</span> time.
          </p>

          <div className="trick-box">
            <div className="trick-title">Circular Array Deque Pointer Rules (front = rear = 0)</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Move Backward</strong> (<code className="ds-code">insertAtFront</code> /{" "}
                <code className="ds-code">deleteAtRear</code>):{" "}
                <code className="ds-code">ptr = (ptr - 1 + cap) % cap</code> — adding{" "}
                <code className="ds-code">+ cap</code> prevents negative indices!
              </li>
              <li>
                <strong className="ds-strong">Move Forward</strong> (<code className="ds-code">insertAtRear</code> /{" "}
                <code className="ds-code">deleteAtFront</code>):{" "}
                <code className="ds-code">ptr = (ptr + 1) % cap</code>.
              </li>
              <li>
                <strong className="ds-strong">Java Collections:</strong> Use{" "}
                <code className="ds-code">Deque&lt;Integer&gt; dq = new ArrayDeque&lt;&gt;()</code>{" "}
                (<code className="ds-code">offerFirst</code> / <code className="ds-code">offerLast</code> /{" "}
                <code className="ds-code">pollFirst</code> / <code className="ds-code">pollLast</code>).
              </li>
            </ul>
          </div>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">INPUT-RESTRICTED DEQUE</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Insertion allowed at <strong className="ds-strong">one end only</strong>{" "}
                (typically <code className="ds-code">rear</code>); deletion allowed at both{" "}
                <code className="ds-code">front</code> and <code className="ds-code">rear</code>.
              </p>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>OUTPUT-RESTRICTED DEQUE</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                Deletion allowed at <strong className="ds-strong">one end only</strong>{" "}
                (typically <code className="ds-code">front</code>); insertion allowed at both{" "}
                <code className="ds-code">front</code> and <code className="ds-code">rear</code>.
              </p>
            </div>
          </div>
        </>
      ),
    },

    // ─── Section 04 ────────────────────────────────────────────────────────
    {
      id: "q4",
      labelText: "Section 04",
      labelColor: tokens.accent2,
      title: "Queue using Stacks (LC 232) & Stack using Queues (LC 225)",
      navLabel: "Queue ↔ Stack",
      render: () => (
        <>
          <p className="ds-p">
            Reversing LIFO twice yields FIFO: we can simulate a{" "}
            <strong className="ds-strong">Queue with two Stacks</strong>, or simulate a{" "}
            <strong className="ds-strong">Stack with two Queues</strong> by shifting
            elements to maintain the required order.
          </p>

          <table className="ds-tbl">
            <thead>
              <tr><th>Simulation</th><th>Push / Enqueue</th><th>Pop / Dequeue</th><th>Peek</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Queue via 2 Stacks</strong> (compromise dequeue)</td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-n">O(2k)</span></td>
                <td><span className="tc tc-n">O(2k)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Queue via 2 Stacks</strong> (compromise enqueue)</td>
                <td><span className="tc tc-n">O(2k)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Stack via 2 Queues</strong> (compromise push)</td>
                <td><span className="tc tc-n">O(2k)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>

          <div className="callout info">
            <div className="callout-label">ShashCode Optimization Note</div>
            In Queue-via-Stacks, compromising <code className="ds-code">enqueue</code>{" "}
            makes both <code className="ds-code">dequeue()</code> and <code className="ds-code">peek()</code>{" "}
            run in <code className="ds-code">O(1)</code> without shifting elements back and forth on every read.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// 1. Queue using 2 Stacks (O(1) enqueue, O(2k) dequeue/peek)</span>{"\n"}
              <span className="kw">class</span> <span className="type">QueueUsingStacks</span> {"{\n"}
              {"  "}<span className="type">Deque</span>&lt;<span className="type">Integer</span>&gt; s1 = <span className="kw">new</span> <span className="type">ArrayDeque</span>&lt;&gt;(), s2 = <span className="kw">new</span> <span className="type">ArrayDeque</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">void</span> <span className="fn">enqueue</span>(<span className="kw">int</span> x) {"{"} s1.<span className="fn">push</span>(x); {"}\n"}
              {"  "}<span className="kw">int</span> <span className="fn">dequeue</span>() {"{\n"}
              {"    "}<span className="kw">if</span> (s1.<span className="fn">isEmpty</span>()) <span className="kw">return</span> -<span className="num">1</span>;{"\n"}
              {"    "}<span className="kw">while</span> (!s1.<span className="fn">isEmpty</span>()) s2.<span className="fn">push</span>(s1.<span className="fn">pop</span>());{"\n"}
              {"    "}<span className="kw">int</span> val = s2.<span className="fn">pop</span>();{"\n"}
              {"    "}<span className="kw">while</span> (!s2.<span className="fn">isEmpty</span>()) s1.<span className="fn">push</span>(s2.<span className="fn">pop</span>());{"\n"}
              {"    "}<span className="kw">return</span> val;{"\n"}
              {"  }\n"}
              {"}\n\n"}
              <span className="cm">// 2. Stack using 2 Queues (O(2k) push, O(1) pop/peek)</span>{"\n"}
              <span className="kw">class</span> <span className="type">StackUsingQueues</span> {"{\n"}
              {"  "}<span className="type">Queue</span>&lt;<span className="type">Integer</span>&gt; q1 = <span className="kw">new</span> <span className="type">LinkedList</span>&lt;&gt;(), q2 = <span className="kw">new</span> <span className="type">LinkedList</span>&lt;&gt;();{"\n"}
              {"  "}<span className="kw">void</span> <span className="fn">push</span>(<span className="kw">int</span> x) {"{\n"}
              {"    "}<span className="kw">while</span> (!q1.<span className="fn">isEmpty</span>()) q2.<span className="fn">offer</span>(q1.<span className="fn">poll</span>());{"\n"}
              {"    "}q1.<span className="fn">offer</span>(x);{"\n"}
              {"    "}<span className="kw">while</span> (!q2.<span className="fn">isEmpty</span>()) q1.<span className="fn">offer</span>(q2.<span className="fn">poll</span>());{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">int</span> <span className="fn">pop</span>() {"{"} <span className="kw">return</span> q1.<span className="fn">isEmpty</span>() ? -<span className="num">1</span> : q1.<span className="fn">poll</span>(); {"}\n"}
              {"  "}<span className="kw">int</span> <span className="fn">peek</span>() {"{"} <span className="kw">return</span> q1.<span className="fn">isEmpty</span>() ? -<span className="num">1</span> : q1.<span className="fn">peek</span>(); {"}\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
