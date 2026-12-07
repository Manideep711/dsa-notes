import React from "react";
import { tokens } from "../../../../tokens";

export const queueQuestionsTab = {
  id: "queueQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    // ─── Q1: Time Needed to Buy Tickets (LC 2073) ──────────────────────────
    {
      id: "qiq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "Time Needed to Buy Tickets (LC 2073)",
      navLabel: "Buy Tickets (LC 2073)",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            There are <code className="ds-code">n</code> people standing in a queue to buy
            tickets, where person <code className="ds-code">0</code> is at the front and person{" "}
            <code className="ds-code">n - 1</code> is at the back. You are given a 0-indexed
            integer array <code className="ds-code">tickets</code> where{" "}
            <code className="ds-code">tickets[i]</code> is the number of tickets person{" "}
            <code className="ds-code">i</code> wants to buy, and an integer{" "}
            <code className="ds-code">k</code>.
            <br />
            Each person takes <strong className="ds-strong">1 second</strong> to buy{" "}
            <strong className="ds-strong">1 ticket</strong>. If they still need more tickets,
            they instantaneously go to the back of the line. If they have{" "}
            <code className="ds-code">0</code> tickets left, they leave the line. Return the
            total time taken for person <code className="ds-code">k</code> to finish buying all
            their tickets.
          </div>

          <p className="ds-p">
            <strong className="ds-strong">Constraints:</strong>{" "}
            <code className="ds-code">1 &lt;= n &lt;= 100</code>,{" "}
            <code className="ds-code">1 &lt;= tickets[i] &lt;= 100</code>,{" "}
            <code className="ds-code">0 &lt;= k &lt; n</code>.
          </p>

          <h3 className="ds-h3">Approach 1 — Brute Force (Queue Simulation)</h3>
          <p className="ds-p">
            The most direct way to solve this is to simulate the exact process described in the
            problem using a <strong className="ds-strong">Queue</strong> of indices{" "}
            <code className="ds-code">0 .. n - 1</code>:
          </p>
          <ol className="ds-steps">
            <li>
              <div>
                Push all indices <code className="ds-code">0, 1, ..., n - 1</code> into a{" "}
                <code className="ds-code">Queue</code> and set{" "}
                <code className="ds-code">time = 0</code>.
              </div>
            </li>
            <li>
              <div>
                Poll the front person <code className="ds-code">idx</code>, give them 1 ticket (
                <code className="ds-code">tickets[idx]--</code>), and increment{" "}
                <code className="ds-code">time++</code>.
              </div>
            </li>
            <li>
              <div>
                If <code className="ds-code">idx == k</code> and{" "}
                <code className="ds-code">tickets[k] == 0</code>, stop immediately and return{" "}
                <code className="ds-code">time</code>.
              </div>
            </li>
            <li>
              <div>
                Otherwise, if <code className="ds-code">tickets[idx] &gt; 0</code>, push{" "}
                <code className="ds-code">idx</code> back to the rear of the queue.
              </div>
            </li>
          </ol>
          <p className="ds-p">
            While easy to code, this rotates the queue repeatedly and takes{" "}
            <span className="tc tc-bad">O(n &times; tickets[k])</span> time and{" "}
            <span className="tc tc-n">O(n)</span> extra space. Can we compute the exact answer in
            a single pass without any queue?
          </p>

          <h3 className="ds-h3">Approach 2 — Optimal Single-Pass Math (O(n))</h3>
          <p className="ds-p">
            Instead of simulating every second, think from{" "}
            <strong className="ds-strong">person k&apos;s perspective</strong>: how many
            tickets can each person <code className="ds-code">i</code> buy{" "}
            <em>before</em> person <code className="ds-code">k</code> finishes?
          </p>

          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent2}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>
                Case 1: i &le; k (In front of or at k)
              </h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Everyone at index <code className="ds-code">i &le; k</code> gets a turn{" "}
                <em>before</em> <code className="ds-code">k</code> in every single round,
                including <code className="ds-code">k</code>&apos;s final round. If they need
                fewer than <code className="ds-code">tickets[k]</code> tickets, they leave early;
                otherwise they buy at most <code className="ds-code">tickets[k]</code> tickets.
                <br />
                <strong className="ds-strong">Contribution:</strong>{" "}
                <code className="ds-code">min(tickets[i], tickets[k])</code>
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent5}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent5 }}>
                Case 2: i &gt; k (Behind k)
              </h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                The instant person <code className="ds-code">k</code> buys their{" "}
                <code className="ds-code">tickets[k]</code>-th ticket, the clock stops! People
                behind <code className="ds-code">k</code> only get to go ahead of{" "}
                <code className="ds-code">k</code> during <code className="ds-code">k</code>
                &apos;s first <code className="ds-code">tickets[k] - 1</code> rounds.
                <br />
                <strong className="ds-strong">Contribution:</strong>{" "}
                <code className="ds-code">min(tickets[i], tickets[k] - 1)</code>
              </p>
            </div>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Spot the Off-by-One Boundary</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Why does i &gt; k subtract 1?</strong> When{" "}
                <code className="ds-code">k</code> finishes their last ticket, we do{" "}
                <em>not</em> wait for people behind <code className="ds-code">k</code> to take
                another turn. So anyone with <code className="ds-code">i &gt; k</code> can
                contribute at most <code className="ds-code">tickets[k] - 1</code> seconds.
              </li>
              <li>
                <strong className="ds-strong">One-liner formula:</strong> Both cases merge cleanly
                into{" "}
                <code className="ds-code">
                  min(tickets[i], tickets[k] - (i &gt; k ? 1 : 0))
                </code>
                .
              </li>
              <li>
                <strong className="ds-strong">Interview strategy:</strong> Always mention the
                Queue simulation first (shows you understand the problem mechanics), then derive
                this <code className="ds-code">O(n)</code> math optimization.
              </li>
            </ul>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 165" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <text x="16" y="22" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                tickets = [2, 3, 2, 1], k = 1 (target needs 3 tickets)
              </text>
              {/* Zone brackets */}
              <rect
                x="24"
                y="34"
                width="238"
                height="112"
                rx="8"
                fill={`${tokens.accent2}0d`}
                stroke={tokens.accent2}
                strokeDasharray="4 3"
                strokeWidth="1.2"
              />
              <text x="143" y="50" textAnchor="middle" fill={tokens.accent2} fontFamily="JetBrains Mono" fontSize="10">
                i &le; k: max = tickets[k] = 3
              </text>

              <rect
                x="278"
                y="34"
                width="238"
                height="112"
                rx="8"
                fill={`${tokens.accent5}0d`}
                stroke={tokens.accent5}
                strokeDasharray="4 3"
                strokeWidth="1.2"
              />
              <text x="397" y="50" textAnchor="middle" fill={tokens.accent5} fontFamily="JetBrains Mono" fontSize="10">
                i &gt; k: max = tickets[k] - 1 = 2
              </text>

              {[
                { idx: 0, val: 2, add: 2, x: 42, color: tokens.accent2, tag: "min(2,3)=2" },
                { idx: 1, val: 3, add: 3, x: 158, color: "#f43f5e", tag: "k: min(3,3)=3" },
                { idx: 2, val: 2, add: 2, x: 296, color: tokens.accent5, tag: "min(2,2)=2" },
                { idx: 3, val: 1, add: 1, x: 412, color: tokens.accent5, tag: "min(1,2)=1" },
              ].map((item) => (
                <g key={item.idx}>
                  <rect
                    x={item.x}
                    y="62"
                    width="86"
                    height="44"
                    rx="6"
                    fill="#1a1f2e"
                    stroke={item.color}
                    strokeWidth="1.8"
                  />
                  <text
                    x={item.x + 43}
                    y="82"
                    textAnchor="middle"
                    fill="#e4e4e7"
                    fontFamily="JetBrains Mono"
                    fontSize="13"
                    fontWeight="600"
                  >
                    idx {item.idx}: {item.val}
                  </text>
                  <text
                    x={item.x + 43}
                    y="99"
                    textAnchor="middle"
                    fill={item.color}
                    fontFamily="JetBrains Mono"
                    fontSize="10"
                  >
                    +{item.add}s
                  </text>
                  <text
                    x={item.x + 43}
                    y="128"
                    textAnchor="middle"
                    fill={tokens.muted}
                    fontFamily="JetBrains Mono"
                    fontSize="10"
                  >
                    {item.tag}
                  </text>
                </g>
              ))}
            </svg>
            <figcaption>
              Total time = 2 + 3 + 2 + 1 = 8 seconds. People after k stop contributing once k
              buys its 3rd ticket.
            </figcaption>
          </figure>

          <h3 className="ds-h3">Dry Run — tickets = [2, 3, 2, 1], k = 1</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Index i</th>
                <th>tickets[i]</th>
                <th>Position vs k (1)</th>
                <th>Cap</th>
                <th>Contribution</th>
                <th>Running Time</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["0", "2", "i <= k", "tickets[1] = 3", "min(2, 3) = 2", "2"],
                ["1", "3", "i <= k (target)", "tickets[1] = 3", "min(3, 3) = 3", "5"],
                ["2", "2", "i > k", "tickets[1] - 1 = 2", "min(2, 2) = 2", "7"],
                ["3", "1", "i > k", "tickets[1] - 1 = 2", "min(1, 2) = 1", "8 (answer)"],
              ].map(([i, val, pos, cap, contrib, run]) => (
                <tr key={i}>
                  <td style={{ color: tokens.accent }}>{i}</td>
                  <td><code className="ds-code">{val}</code></td>
                  <td style={{ color: "#c8d3e0", fontSize: 12 }}>{pos}</td>
                  <td><code className="ds-code">{cap}</code></td>
                  <td style={{ color: tokens.accent2 }}>{contrib}</td>
                  <td style={{ color: tokens.accent3, fontWeight: 600 }}>{run}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="ds-h3">Java Implementation</h3>
          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="cm">// Approach 1: Brute Force Queue Simulation — O(n * tickets[k]) time, O(n) space</span>
<span class="kw">public int</span> <span class="fn">timeRequiredToBuyQueue</span>(<span class="kw">int</span>[] tickets, <span class="kw">int</span> k) {
    <span class="type">Queue</span>&lt;<span class="type">Integer</span>&gt; q = <span class="kw">new</span> <span class="type">LinkedList</span>&lt;&gt;();
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; tickets.length; i++) {
        q.<span class="fn">offer</span>(i);
    }

    <span class="kw">int</span> time = <span class="num">0</span>;
    <span class="kw">while</span> (!q.<span class="fn">isEmpty</span>()) {
        <span class="kw">int</span> idx = q.<span class="fn">poll</span>();
        tickets[idx]--;
        time++;

        <span class="kw">if</span> (idx == k &amp;&amp; tickets[idx] == <span class="num">0</span>) {
            <span class="kw">return</span> time;
        }
        <span class="kw">if</span> (tickets[idx] &gt; <span class="num">0</span>) {
            q.<span class="fn">offer</span>(idx);
        }
    }
    <span class="kw">return</span> time;
}

<span class="cm">// Approach 2: Optimal Single-Pass Math — O(n) time, O(1) space</span>
<span class="kw">public int</span> <span class="fn">timeRequiredToBuy</span>(<span class="kw">int</span>[] tickets, <span class="kw">int</span> k) {
    <span class="kw">int</span> time = <span class="num">0</span>;
    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; tickets.length; i++) {
        <span class="kw">if</span> (i &lt;= k) {
            time += Math.<span class="fn">min</span>(tickets[i], tickets[k]);
        } <span class="kw">else</span> {
            time += Math.<span class="fn">min</span>(tickets[i], tickets[k] - <span class="num">1</span>);
        }
    }
    <span class="kw">return</span> time;
}`,
              }}
            />
          </pre>

          <h3 className="ds-h3">Complexity Comparison</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time Complexity</th>
                <th>Space Complexity</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Queue Simulation</strong></td>
                <td><span className="tc tc-bad">O(n &times; tickets[k])</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td style={{ color: "#c8d3e0", fontSize: 12 }}>Mutates input array; intuitive simulation</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Single-Pass Math</strong></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td style={{ color: "#c8d3e0", fontSize: 12 }}>Read-only, zero extra memory, optimal</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Q2: Gas Station / Circular Tour (LC 134) ───────────────────────────
    {
      id: "qiq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Gas Station / Circular Tour (LC 134)",
      navLabel: "Gas Station (LC 134)",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            There are <code className="ds-code">n</code> gas stations along a circular route,
            where the amount of gas at the <code className="ds-code">i</code>-th station is{" "}
            <code className="ds-code">gas[i]</code>. You have a car with an unlimited gas tank
            and it costs <code className="ds-code">cost[i]</code> of gas to travel from station{" "}
            <code className="ds-code">i</code> to its next station{" "}
            <code className="ds-code">(i + 1) % n</code>. You begin the journey with an empty
            tank at one of the gas stations.
            <br />
            Return the starting gas station&apos;s index if you can travel around the circuit
            once in the clockwise direction; otherwise return{" "}
            <code className="ds-code">-1</code>. If a solution exists, it is guaranteed to be{" "}
            <strong className="ds-strong">unique</strong>.
          </div>

          <h3 className="ds-h3">Approach 1 — Brute Force (Try Every Start)</h3>
          <p className="ds-p">
            Test every index <code className="ds-code">start = 0 .. n - 1</code> as a potential
            starting station. Walk <code className="ds-code">n</code> steps clockwise using{" "}
            <code className="ds-code">(start + step) % n</code>, updating{" "}
            <code className="ds-code">tank += gas[idx] - cost[idx]</code>. If{" "}
            <code className="ds-code">tank &lt; 0</code> at any point, abort and try{" "}
            <code className="ds-code">start + 1</code>. This takes{" "}
            <span className="tc tc-bad">O(n&sup2;)</span> time and{" "}
            <span className="tc tc-1">O(1)</span> space.
          </p>

          <h3 className="ds-h3">Approach 2 — Greedy Single Pass (O(n))</h3>
          <p className="ds-p">
            We can eliminate redundant checks using two fundamental observations:
          </p>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>
                1. Global Feasibility Check
              </h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                If <code className="ds-code">sum(gas) &lt; sum(cost)</code>, the total fuel
                available in the entire circle is less than the total fuel needed—no starting
                point can ever succeed (<code className="ds-code">-1</code>). Conversely, if{" "}
                <code className="ds-code">totalTank &gt;= 0</code>, a valid start is guaranteed
                to exist.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent2}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent2 }}>
                2. Greedy Reset Rule
              </h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Suppose we start at <code className="ds-code">start</code> and run out of fuel (
                <code className="ds-code">tank &lt; 0</code>) at station{" "}
                <code className="ds-code">i</code>. Then{" "}
                <strong className="ds-strong">no station j between start and i</strong> can be a
                valid start either! So we jump directly to{" "}
                <code className="ds-code">start = i + 1</code> and reset{" "}
                <code className="ds-code">tank = 0</code>.
              </p>
            </div>
          </div>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Why Can We Skip Stations [start .. i]?</div>
            <ul className="ds-ul">
              <li>
                When traveling from <code className="ds-code">start</code> to{" "}
                <code className="ds-code">j</code> (<code className="ds-code">start &lt; j &le; i</code>),
                we reached <code className="ds-code">j</code> with{" "}
                <code className="ds-code">tank &ge; 0</code> and <em>still</em> crashed at{" "}
                <code className="ds-code">i</code>.
              </li>
              <li>
                If we had started fresh at <code className="ds-code">j</code> with{" "}
                <code className="ds-code">tank = 0</code>, we would have{" "}
                <strong>equal or less</strong> fuel at every step from{" "}
                <code className="ds-code">j</code> to <code className="ds-code">i</code>, so we
                are guaranteed to fail at or before <code className="ds-code">i</code>!
              </li>
              <li>
                Because of this, we never need to wrap around the array a second time—one linear
                pass (<code className="ds-code">0 .. n - 1</code>) is enough.
              </li>
            </ul>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 140" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <text x="16" y="22" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                Why start jumps from 0 directly to i + 1 when tank &lt; 0 at i
              </text>
              {[
                { label: "start", x: 30, color: tokens.accent2 },
                { label: "j", x: 145, color: tokens.muted },
                { label: "i (fail)", x: 260, color: "#f43f5e" },
                { label: "i + 1 (new start)", x: 395, color: tokens.accent3 },
              ].map((node, idx) => (
                <g key={node.label}>
                  <rect
                    x={node.x}
                    y="48"
                    width={idx === 3 ? 115 : 85}
                    height="36"
                    rx="6"
                    fill="#1a1f2e"
                    stroke={node.color}
                    strokeWidth="1.6"
                  />
                  <text
                    x={node.x + (idx === 3 ? 57.5 : 42.5)}
                    y="71"
                    textAnchor="middle"
                    fill={node.color}
                    fontFamily="JetBrains Mono"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
              <line x1="115" y1="66" x2="143" y2="66" stroke={tokens.accent2} strokeWidth="1.5" />
              <line x1="230" y1="66" x2="258" y2="66" stroke="#f43f5e" strokeWidth="1.5" />
              <path
                d="M 72 84 Q 230 128 450 86"
                fill="none"
                stroke={tokens.accent3}
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text x="245" y="124" textAnchor="middle" fill={tokens.accent3} fontFamily="JetBrains Mono" fontSize="10">
                arrived at j with tank &ge; 0 &amp; still failed at i &rArr; skip [start..i]
              </text>
            </svg>
            <figcaption>
              Any intermediate station j starts with tank = 0 (&le; what we carried from start),
              so it cannot survive past i.
            </figcaption>
          </figure>

          <h3 className="ds-h3">
            Dry Run — gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]
          </h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>i</th>
                <th>gas[i] - cost[i]</th>
                <th>tank (after)</th>
                <th>totalTank</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["0", "1 - 3 = -2", "-2 (< 0)", "-2", "Reset: start = 1, tank = 0"],
                ["1", "2 - 4 = -2", "-2 (< 0)", "-4", "Reset: start = 2, tank = 0"],
                ["2", "3 - 5 = -2", "-2 (< 0)", "-6", "Reset: start = 3, tank = 0"],
                ["3", "4 - 1 = +3", "3", "-3", "Keep start = 3"],
                ["4", "5 - 2 = +3", "6", "0 (>= 0)", "Return start = 3"],
              ].map(([i, diff, tank, total, act]) => (
                <tr key={i}>
                  <td style={{ color: tokens.accent }}>{i}</td>
                  <td><code className="ds-code">{diff}</code></td>
                  <td style={{ color: tank.includes("<") ? "#f43f5e" : tokens.accent2 }}>{tank}</td>
                  <td><code className="ds-code">{total}</code></td>
                  <td style={{ color: tokens.accent3, fontSize: 12, fontWeight: 500 }}>{act}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="ds-h3">Java Implementation</h3>
          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">public int</span> <span class="fn">canCompleteCircuit</span>(<span class="kw">int</span>[] gas, <span class="kw">int</span>[] cost) {
    <span class="kw">int</span> totalTank = <span class="num">0</span>;
    <span class="kw">int</span> currTank = <span class="num">0</span>;
    <span class="kw">int</span> start = <span class="num">0</span>;

    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; gas.length; i++) {
        <span class="kw">int</span> diff = gas[i] - cost[i];
        totalTank += diff;
        currTank += diff;

        <span class="cm">// Cannot reach station i + 1 from current start</span>
        <span class="kw">if</span> (currTank &lt; <span class="num">0</span>) {
            start = i + <span class="num">1</span>;
            currTank = <span class="num">0</span>;
        }
    }

    <span class="kw">return</span> totalTank &gt;= <span class="num">0</span> ? start : -<span class="num">1</span>;
}`,
              }}
            />
          </pre>

          <h3 className="ds-h3">Complexity Comparison</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time Complexity</th>
                <th>Space Complexity</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Brute Force Simulation</strong></td>
                <td><span className="tc tc-bad">O(n&sup2;)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td style={{ color: "#c8d3e0", fontSize: 12 }}>Tries every starting index</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Greedy Single Pass</strong></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td style={{ color: "#c8d3e0", fontSize: 12 }}>Optimal; skips failed prefixes</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Q3: First Non-Repeating Character in a Stream ───────────────────────
    {
      id: "qiq3",
      labelText: "Question 03",
      labelColor: tokens.accent5,
      title: "First Non-Repeating Character in a Stream",
      navLabel: "First Non-Repeating Stream",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            Given an input stream <code className="ds-code">s</code> of lowercase English
            letters (<code className="ds-code">&apos;a&apos;..&apos;z&apos;</code>) arriving
            one character at a time, after each character arrives, determine the{" "}
            <strong className="ds-strong">first non-repeating character</strong> seen so far.
            If no non-repeating character exists at that moment, append{" "}
            <code className="ds-code">&apos;#&apos;</code> to the answer.
            <br />
            <strong className="ds-strong">Example:</strong>{" "}
            <code className="ds-code">s = &quot;aabcbd&quot;</code> &rarr;{" "}
            <code className="ds-code">&quot;a#bbcc&quot;</code>.
          </div>

          <h3 className="ds-h3">Approach 1 — Brute Force (Re-scan Prefix)</h3>
          <p className="ds-p">
            After inserting character <code className="ds-code">s[i]</code> and updating its
            frequency in <code className="ds-code">freq[26]</code>, scan from index{" "}
            <code className="ds-code">0</code> to <code className="ds-code">i</code> to find the
            earliest character with <code className="ds-code">freq == 1</code>. Because we
            re-scan the growing prefix at every step, total time is{" "}
            <span className="tc tc-bad">O(n&sup2;)</span>.
          </p>

          <h3 className="ds-h3">Approach 2 — Queue + int[26] Frequency Array (O(n))</h3>
          <p className="ds-p">
            We need two pieces of information simultaneously: how many times each character has
            appeared (<code className="ds-code">int[26] freq</code>) and the{" "}
            <strong className="ds-strong">arrival order</strong> of candidates (FIFO{" "}
            <code className="ds-code">Queue&lt;Character&gt;</code>).
          </p>
          <ol className="ds-steps">
            <li>
              <div>
                Read the next character <code className="ds-code">ch</code> and increment{" "}
                <code className="ds-code">freq[ch - &apos;a&apos;]++</code>.
              </div>
            </li>
            <li>
              <div>
                If <code className="ds-code">freq[ch - &apos;a&apos;] == 1</code>,{" "}
                <code className="ds-code">ch</code> is a brand-new candidate—push it into the{" "}
                <code className="ds-code">Queue</code>.
              </div>
            </li>
            <li>
              <div>
                Clean stale candidates at the front: while{" "}
                <code className="ds-code">!q.isEmpty() &amp;&amp; freq[q.peek() - &apos;a&apos;] &gt; 1</code>
                , call <code className="ds-code">q.poll()</code>.
              </div>
            </li>
            <li>
              <div>
                If <code className="ds-code">q.isEmpty()</code>, append{" "}
                <code className="ds-code">&apos;#&apos;</code>; otherwise append{" "}
                <code className="ds-code">q.peek()</code>.
              </div>
            </li>
          </ol>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Amortized O(1) &amp; Why Not Just freq[26]?</div>
            <ul className="ds-ul">
              <li>
                <strong className="ds-strong">Why not scan freq[26] directly?</strong> An array{" "}
                <code className="ds-code">freq[26]</code> is ordered alphabetically (
                <code className="ds-code">&apos;a&apos;</code> to{" "}
                <code className="ds-code">&apos;z&apos;</code>), <em>not</em> by arrival time!
                If <code className="ds-code">&apos;b&apos;</code> arrived before{" "}
                <code className="ds-code">&apos;a&apos;</code>, scanning{" "}
                <code className="ds-code">freq[26]</code> would wrongly return{" "}
                <code className="ds-code">&apos;a&apos;</code>.
              </li>
              <li>
                <strong className="ds-strong">Why is the while-loop still O(n) total?</strong>{" "}
                Each distinct character is pushed into the queue{" "}
                <strong className="ds-strong">at most once</strong> (only when{" "}
                <code className="ds-code">freq == 1</code>) and polled{" "}
                <strong className="ds-strong">at most once</strong>. So the queue never holds
                more than 26 elements, and total queue operations across the entire stream are{" "}
                <code className="ds-code">&le; 26</code>!
              </li>
            </ul>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 130" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <text x="16" y="22" fill={tokens.muted} fontFamily="JetBrains Mono" fontSize="11">
                Stream &quot;aabcbd&quot; — Queue keeps arrival order; front evicted if freq &gt; 1
              </text>
              {[
                { ch: "a", q: "[a]", out: "a", x: 18, color: tokens.accent3 },
                { ch: "a", q: "[]", out: "#", x: 105, color: "#f43f5e" },
                { ch: "b", q: "[b]", out: "b", x: 192, color: tokens.accent3 },
                { ch: "c", q: "[b,c]", out: "b", x: 279, color: tokens.accent2 },
                { ch: "b", q: "[c]", out: "c", x: 366, color: "#f43f5e" },
                { ch: "d", q: "[c,d]", out: "c", x: 453, color: tokens.accent3 },
              ].map((step, idx) => (
                <g key={idx}>
                  <rect
                    x={step.x}
                    y="38"
                    width="74"
                    height="72"
                    rx="6"
                    fill="#1a1f2e"
                    stroke={step.color}
                    strokeWidth="1.4"
                  />
                  <text
                    x={step.x + 37}
                    y="56"
                    textAnchor="middle"
                    fill="#e4e4e7"
                    fontFamily="JetBrains Mono"
                    fontSize="11"
                    fontWeight="600"
                  >
                    in: &apos;{step.ch}&apos;
                  </text>
                  <text
                    x={step.x + 37}
                    y="75"
                    textAnchor="middle"
                    fill={tokens.muted}
                    fontFamily="JetBrains Mono"
                    fontSize="10"
                  >
                    q: {step.q}
                  </text>
                  <text
                    x={step.x + 37}
                    y="96"
                    textAnchor="middle"
                    fill={step.color}
                    fontFamily="JetBrains Mono"
                    fontSize="12"
                    fontWeight="600"
                  >
                    &rarr; {step.out}
                  </text>
                </g>
              ))}
            </svg>
            <figcaption>
              Result string built step by step: &quot;a#bbcc&quot;.
            </figcaption>
          </figure>

          <h3 className="ds-h3">Dry Run — s = &quot;aabcbd&quot;</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Step</th>
                <th>Char</th>
                <th>freq Update</th>
                <th>Queue Action</th>
                <th>Queue After</th>
                <th>Output</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["1", "'a'", "freq[a] = 1", "offer('a')", "[a]", "'a'"],
                ["2", "'a'", "freq[a] = 2", "poll('a') since freq[a] > 1", "[]", "'#'"],
                ["3", "'b'", "freq[b] = 1", "offer('b')", "[b]", "'b'"],
                ["4", "'c'", "freq[c] = 1", "offer('c'); peek 'b' (freq=1)", "[b, c]", "'b'"],
                ["5", "'b'", "freq[b] = 2", "poll('b') since freq[b] > 1", "[c]", "'c'"],
                ["6", "'d'", "freq[d] = 1", "offer('d'); peek 'c' (freq=1)", "[c, d]", "'c'"],
              ].map(([st, ch, fr, act, qa, out]) => (
                <tr key={st}>
                  <td style={{ color: tokens.accent }}>{st}</td>
                  <td><code className="ds-code">{ch}</code></td>
                  <td><code className="ds-code">{fr}</code></td>
                  <td style={{ color: "#c8d3e0", fontSize: 12 }}>{act}</td>
                  <td><code className="ds-code">{qa}</code></td>
                  <td style={{ color: out === "'#'" ? "#f43f5e" : tokens.accent3, fontWeight: 600 }}>
                    {out}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="ds-h3">Java Implementation</h3>
          <pre className="ds-pre">
            <code
              dangerouslySetInnerHTML={{
                __html: `<span class="kw">public</span> <span class="type">String</span> <span class="fn">firstNonRepeating</span>(<span class="type">String</span> s) {
    <span class="kw">int</span>[] freq = <span class="kw">new int</span>[<span class="num">26</span>];
    <span class="type">Queue</span>&lt;<span class="type">Character</span>&gt; q = <span class="kw">new</span> <span class="type">LinkedList</span>&lt;&gt;();
    <span class="type">StringBuilder</span> ans = <span class="kw">new</span> <span class="type">StringBuilder</span>();

    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i &lt; s.<span class="fn">length</span>(); i++) {
        <span class="kw">char</span> ch = s.<span class="fn">charAt</span>(i);
        freq[ch - <span class="str">'a'</span>]++;

        <span class="kw">if</span> (freq[ch - <span class="str">'a'</span>] == <span class="num">1</span>) {
            q.<span class="fn">offer</span>(ch); <span class="cm">// push each distinct char at most once</span>
        }

        <span class="kw">while</span> (!q.<span class="fn">isEmpty</span>() &amp;&amp; freq[q.<span class="fn">peek</span>() - <span class="str">'a'</span>] &gt; <span class="num">1</span>) {
            q.<span class="fn">poll</span>();
        }

        ans.<span class="fn">append</span>(q.<span class="fn">isEmpty</span>() ? <span class="str">'#'</span> : q.<span class="fn">peek</span>());
    }
    <span class="kw">return</span> ans.<span class="fn">toString</span>();
}`,
              }}
            />
          </pre>

          <h3 className="ds-h3">Complexity Comparison</h3>
          <table className="ds-tbl">
            <thead>
              <tr>
                <th>Approach</th>
                <th>Time Complexity</th>
                <th>Space Complexity</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong className="ds-strong">Brute Force Prefix Scan</strong></td>
                <td><span className="tc tc-bad">O(n&sup2;)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td style={{ color: "#c8d3e0", fontSize: 12 }}>Re-scans 0..i at every arrival</td>
              </tr>
              <tr>
                <td><strong className="ds-strong">Queue + int[26]</strong></td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
                <td style={{ color: "#c8d3e0", fontSize: 12 }}>Queue size &le; 26, amortized O(1)/char</td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
