import React from "react";
import { tokens } from "../../../../tokens";

export const greedyQuestionsTab = {
  id: "greedyQuestions",
  label: "Interview Questions",
  colorVar: tokens.accent5,
  sections: [
    // ─── Question 01 ────────────────────────────────────────────────────────
    {
      id: "grq1",
      labelText: "Question 01",
      labelColor: tokens.accent5,
      title: "N Meetings in One Room & Minimum Platforms",
      navLabel: "Meetings & Platforms",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            <strong className="ds-strong">Part A (N Meetings in One Room):</strong> Given{" "}
            <code className="ds-code">n</code> meetings with{" "}
            <code className="ds-code">start[i]</code> and{" "}
            <code className="ds-code">end[i]</code>, find the{" "}
            <strong className="ds-strong">maximum number of meetings</strong> that can be
            held in a single room (if one meeting ends at time <code className="ds-code">t</code>,
            the next must have <code className="ds-code">start &gt; t</code>).
            <br />
            <strong className="ds-strong">Part B (Minimum Platforms):</strong> Given train{" "}
            <code className="ds-code">arr[i]</code> and <code className="ds-code">dep[i]</code>{" "}
            times, find the <strong className="ds-strong">minimum number of platforms</strong>{" "}
            needed so no train ever waits.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>Brute Force</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                <strong className="ds-strong">N Meetings:</strong> Try all subsets or DP over
                sorted intervals — <code className="ds-code">O(2ⁿ)</code> or{" "}
                <code className="ds-code">O(n²)</code>.<br />
                <strong className="ds-strong">Platforms:</strong> For every train, count how
                many other trains overlap with its interval —{" "}
                <code className="ds-code">O(n²)</code>.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Optimal Greedy</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                <strong className="ds-strong">N Meetings:</strong> Sort by{" "}
                <strong className="ds-strong">end time ascending</strong> and greedily pick
                non-overlapping meetings — <code className="ds-code">O(n log n)</code>.<br />
                <strong className="ds-strong">Platforms:</strong> Sort{" "}
                <code className="ds-code">arr[]</code> and <code className="ds-code">dep[]</code>{" "}
                independently and run a <strong className="ds-strong">two-pointer sweep</strong>{" "}
                — <code className="ds-code">O(n log n)</code>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — Two Contrasting Interval Patterns</h3>
          <p className="ds-p">
            Even though both problems deal with <code className="ds-code">[start, end]</code>{" "}
            intervals, they ask opposite questions and therefore need{" "}
            <strong className="ds-strong">different greedy strategies</strong>:
          </p>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">N Meetings (1 room, max intervals):</strong>{" "}
              Always pick the meeting that <strong className="ds-strong">finishes earliest</strong>.
              If a meeting starts at <code className="ds-code">0</code> and ends at{" "}
              <code className="ds-code">10</code>, picking it blocks the entire day. Picking
              one that ends at <code className="ds-code">2</code> frees the room early and
              leaves the maximum remaining time for future meetings.
            </li>
            <li>
              <strong className="ds-strong">Minimum Platforms (all intervals, min rooms):</strong>{" "}
              We cannot skip any train! The number of platforms needed equals the{" "}
              <strong className="ds-strong">maximum number of trains present at the station at the same time</strong>.
              We do not care which train pairs with which departure — we only care about the
              chronological timeline of arrivals (<code className="ds-code">+1</code> platform)
              and departures (<code className="ds-code">-1</code> platform).
            </li>
          </ul>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Boundary &amp; Tie-Breaking Traps</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">N Meetings:</strong> If meeting B starts at the{" "}
                <em>exact</em> end time of meeting A (<code className="ds-code">start == prevEnd</code>),
                some variants disallow it (<code className="ds-code">start &gt; prevEnd</code>, e.g. GFG N Meetings),
                while others allow it (<code className="ds-code">start &gt;= prevEnd</code>, e.g. LeetCode Non-overlapping Intervals). Always clarify!
              </li>
              <li>
                <strong className="ds-strong">Minimum Platforms:</strong> If a train arrives at
                the exact same time another departs (<code className="ds-code">arr[i] &lt;= dep[j]</code>),
                you <strong className="ds-strong">need an extra platform</strong> because both
                trains occupy the station at that instant. Always use{" "}
                <code className="ds-code">&lt;=</code> when advancing the arrival pointer!
              </li>
              <li>
                <strong className="ds-strong">Why independent sorting works for Platforms:</strong>{" "}
                Sorting <code className="ds-code">arr[]</code> and <code className="ds-code">dep[]</code>{" "}
                separately breaks the link between a train&apos;s arrival and its own departure,
                and that is completely fine — we only track the <em>count</em> of active trains.
              </li>
            </ul>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 205" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <text x="16" y="18" fill={tokens.accent5} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                N Meetings (Sort by End) vs Minimum Platforms (Two-Pointer Sweep)
              </text>
              {/* Timeline axis */}
              <line x1="30" y1="100" x2="510" y2="100" stroke="#334155" strokeWidth="1.5" />
              {[0, 2, 4, 6, 8, 10].map((t) => {
                const x = 40 + t * 44;
                return (
                  <g key={t}>
                    <line x1={x} y1="96" x2={x} y2="104" stroke="#64748b" strokeWidth="1.2" />
                    <text x={x} y="116" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">
                      {t}
                    </text>
                  </g>
                );
              })}

              {/* N Meetings bars */}
              <rect x="84" y="32" width="44" height="20" rx="4" fill={`${tokens.accent3}28`} stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="106" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="JetBrains Mono">[1,2] ✓</text>

              <rect x="172" y="32" width="44" height="20" rx="4" fill={`${tokens.accent3}28`} stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="194" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="JetBrains Mono">[3,4] ✓</text>

              <rect x="40" y="60" width="264" height="20" rx="4" fill={`${tokens.danger}22`} stroke={tokens.danger} strokeWidth="1.5" />
              <text x="172" y="74" textAnchor="middle" fill="#fca5a5" fontSize="10" fontFamily="JetBrains Mono">[0,6] ✗ skipped (blocks 1..6)</text>

              <rect x="260" y="32" width="88" height="20" rx="4" fill={`${tokens.accent3}28`} stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="304" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="JetBrains Mono">[5,7] ✓</text>

              <rect x="392" y="32" width="44" height="20" rx="4" fill={`${tokens.accent3}28`} stroke={tokens.accent3} strokeWidth="1.5" />
              <text x="414" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="JetBrains Mono">[8,9] ✓</text>

              {/* Platforms sweep summary */}
              <rect x="30" y="132" width="480" height="58" rx="8" fill="#111827" stroke="#1e293b" strokeWidth="1.5" />
              <text x="44" y="152" fill={tokens.accent2} fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">
                Platforms Sweep (Trains: [900,910], [940,1200], [950,1120], [1100,1130]):
              </text>
              <text x="44" y="172" fill="#cbd5e1" fontSize="10.5" fontFamily="JetBrains Mono">
                arr: [900, 940, 950, 1100]  |  dep: [910, 1120, 1130, 1200]  →  peak overlap = 3
              </text>
            </svg>
            <figcaption>
              Top: N Meetings picks earliest-ending [1,2] → [3,4] → [5,7] → [8,9] (4 meetings). Bottom: Platforms tracks peak concurrent arrivals.
            </figcaption>
          </figure>

          <div className="trick-box">
            <div className="trick-title">Dry Run — Minimum Platforms (arr = [900, 940, 950, 1100], dep = [910, 1200, 1120, 1130])</div>
            <p className="ds-p" style={{ marginBottom: 8 }}>
              After sorting: <code className="ds-code">arr = [900, 940, 950, 1100]</code>,{" "}
              <code className="ds-code">dep = [910, 1120, 1130, 1200]</code>.
            </p>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr><th>Compare</th><th>Condition</th><th>Action</th><th>platforms</th><th>maxPlatforms</th></tr>
              </thead>
              <tbody>
                {[
                  ["arr[0]=900 vs dep[0]=910", "900 <= 910", "Train arrives → i++", "0 → 1", "1"],
                  ["arr[1]=940 vs dep[0]=910", "940 > 910", "Train departs → j++", "1 → 0", "1"],
                  ["arr[1]=940 vs dep[1]=1120", "940 <= 1120", "Train arrives → i++", "0 → 1", "1"],
                  ["arr[2]=950 vs dep[1]=1120", "950 <= 1120", "Train arrives → i++", "1 → 2", "2"],
                  ["arr[3]=1100 vs dep[1]=1120", "1100 <= 1120", "Train arrives → i++", "2 → 3", "3 ✓"],
                ].map(([cmp, cond, act, p, mp]) => (
                  <tr key={cmp + cond}>
                    <td><code className="ds-code">{cmp}</code></td>
                    <td style={{ color: "#c8d3e0" }}>{cond}</td>
                    <td style={{ color: "#94a3b8", fontSize: 12 }}>{act}</td>
                    <td style={{ color: tokens.accent2 }}>{p}</td>
                    <td style={{ color: tokens.accent3, fontWeight: 600 }}>{mp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="cm">// Part A: N Meetings in One Room — O(n log n)</span>{"\n"}
              <span className="kw">int</span> <span className="fn">maxMeetings</span>(<span className="kw">int</span>[] start, <span className="kw">int</span>[] end) {"{\n"}
              {"  "}<span className="kw">int</span> n = start.length;{"\n"}
              {"  "}<span className="kw">int</span>[][] meetings = <span className="kw">new</span> <span className="kw">int</span>[n][<span className="num">2</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{"} meetings[i][<span className="num">0</span>] = start[i]; meetings[i][<span className="num">1</span>] = end[i]; {"}"}{"\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">sort</span>(meetings, (a, b) -&gt; <span className="type">Integer</span>.<span className="fn">compare</span>(a[<span className="num">1</span>], b[<span className="num">1</span>]));{"\n\n"}
              {"  "}<span className="kw">int</span> count = <span className="num">1</span>, prevEnd = meetings[<span className="num">0</span>][<span className="num">1</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">1</span>; i &lt; n; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (meetings[i][<span className="num">0</span>] &gt; prevEnd) {"{\n"}
              {"      "}count++;{"\n"}
              {"      "}prevEnd = meetings[i][<span className="num">1</span>];{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> count;{"\n"}
              {"}\n\n"}
              <span className="cm">// Part B: Minimum Platforms — O(n log n)</span>{"\n"}
              <span className="kw">int</span> <span className="fn">findPlatform</span>(<span className="kw">int</span>[] arr, <span className="kw">int</span>[] dep) {"{\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">sort</span>(arr);{"\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">sort</span>(dep);{"\n"}
              {"  "}<span className="kw">int</span> i = <span className="num">0</span>, j = <span className="num">0</span>, platforms = <span className="num">0</span>, maxPlatforms = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">while</span> (i &lt; arr.length) {"{\n"}
              {"    "}<span className="kw">if</span> (arr[i] &lt;= dep[j]) {"{\n"}
              {"      "}platforms++;{"\n"}
              {"      "}maxPlatforms = <span className="type">Math</span>.<span className="fn">max</span>(maxPlatforms, platforms);{"\n"}
              {"      "}i++;{"\n"}
              {"    "} {"}"} <span className="kw">else</span> {"{\n"}
              {"      "}platforms--;{"\n"}
              {"      "}j++;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> maxPlatforms;{"\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Problem</th><th>Time</th><th>Space</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>N Meetings in One Room</td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
              </tr>
              <tr>
                <td>Minimum Platforms</td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-1">O(1)</span> <span style={{ color: "#64748b", fontSize: 12 }}>(in-place sort)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },

    // ─── Question 02 ────────────────────────────────────────────────────────
    {
      id: "grq2",
      labelText: "Question 02",
      labelColor: tokens.accent5,
      title: "Job Sequencing with Deadlines",
      navLabel: "Job Sequencing",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            You are given <code className="ds-code">n</code> jobs where each job{" "}
            <code className="ds-code">i</code> has a <code className="ds-code">deadline[i]</code>{" "}
            (1-indexed) and a <code className="ds-code">profit[i]</code>. Every job takes{" "}
            <strong className="ds-strong">1 unit of time</strong> to finish, and only{" "}
            <strong className="ds-strong">one job</strong> can run at a time. Return the{" "}
            <strong className="ds-strong">number of jobs completed</strong> and the{" "}
            <strong className="ds-strong">maximum total profit</strong>.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>Brute Force</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Generate all valid subsets/permutations of jobs and check if each job can finish
                before its deadline — <code className="ds-code">O(n! · n)</code>.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Optimal Greedy</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Sort jobs by <strong className="ds-strong">profit descending</strong>, then place
                each job in the <strong className="ds-strong">latest free slot</strong>{" "}
                <code className="ds-code">≤ deadline[i]</code>. Linear scan takes{" "}
                <code className="ds-code">O(n log n + n · D)</code>; DSU brings slot lookup down
                to <code className="ds-code">O(n log n)</code>.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — Why Delay Each Job as Late as Possible?</h3>
          <p className="ds-p">
            Since every job takes the exact same duration (1 unit), we obviously want to pick{" "}
            <strong className="ds-strong">higher-profit jobs first</strong>. The subtle question
            is: <em>which time slot should we give a job?</em>
          </p>
          <p className="ds-p">
            Suppose a job has <code className="ds-code">deadline = 4</code>. Should we schedule it
            at slot 1 or slot 4? Always schedule it at <strong className="ds-strong">slot 4</strong>{" "}
            (its latest possible slot)! Why? Because slot 1 can be used by urgent jobs with{" "}
            <code className="ds-code">deadline = 1</code>, whereas slot 4 cannot. Delaying
            flexible jobs to the end keeps earlier slots open for tight-deadline jobs.
          </p>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Slot Array vs DSU Optimization</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">1-indexed slots:</strong> Slots run from{" "}
                <code className="ds-code">1</code> to <code className="ds-code">maxDeadline</code>.
                Slot <code className="ds-code">0</code> is invalid (a job with deadline 1 runs in
                <code className="ds-code">[0, 1]</code>, which we label slot <code className="ds-code">1</code>).
              </li>
              <li>
                <strong className="ds-strong">Follow-up: What if maxDeadline is large (10⁵)?</strong>{" "}
                Walking backwards <code className="ds-code">for (t = d; t &gt;= 1; t--)</code>{" "}
                can degrade to <code className="ds-code">O(n²)</code>. Use{" "}
                <strong className="ds-strong">Disjoint Set Union (Path Compression)</strong> where{" "}
                <code className="ds-code">find(t)</code> returns the latest free slot{" "}
                <code className="ds-code">≤ t</code>, and occupying slot <code className="ds-code">s</code>{" "}
                merges <code className="ds-code">parent[s] = find(s - 1)</code>!
              </li>
            </ul>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 165" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <text x="16" y="18" fill={tokens.accent5} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                Sorted Jobs by Profit: J1(d=4,p=100), J4(d=4,p=70), J3(d=2,p=50), J5(d=3,p=30), J2(d=1,p=20)
              </text>
              {[
                { slot: "Slot 1", job: "J5 (p=30)", color: tokens.accent3, note: "d=3 → 3,2 full → 1" },
                { slot: "Slot 2", job: "J3 (p=50)", color: tokens.accent2, note: "d=2 → placed at 2" },
                { slot: "Slot 3", job: "J4 (p=70)", color: tokens.accent, note: "d=4 → 4 full → 3" },
                { slot: "Slot 4", job: "J1 (p=100)", color: tokens.accent5, note: "d=4 → placed at 4" },
              ].map((s, idx) => {
                const x = 24 + idx * 126;
                return (
                  <g key={s.slot}>
                    <rect x={x} y="38" width="114" height="62" rx="8" fill="#111827" stroke={s.color} strokeWidth="1.8" />
                    <text x={x + 57} y="56" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">
                      {s.slot}
                    </text>
                    <text x={x + 57} y="76" textAnchor="middle" fill={s.color} fontSize="12" fontFamily="JetBrains Mono" fontWeight="700">
                      {s.job}
                    </text>
                    <text x={x + 57} y="116" textAnchor="middle" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono">
                      {s.note}
                    </text>
                  </g>
                );
              })}
              <text x="270" y="146" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">
                J2 (d=1, p=20) skipped (Slot 1 full) → 4 jobs, Max Profit = 250
              </text>
            </svg>
            <figcaption>
              Each job takes the rightmost free slot ≤ its deadline, leaving Slot 1 free until J5 needs it.
            </figcaption>
          </figure>

          <div className="trick-box">
            <div className="trick-title">Dry Run — Step-by-Step Slot Assignment</div>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr><th>Job (Deadline, Profit)</th><th>Scan From</th><th>Assigned Slot</th><th>Slots [1..4]</th><th>Total Profit</th></tr>
              </thead>
              <tbody>
                {[
                  ["J1 (d=4, p=100)", "4", "Slot 4", "[-, -, -, J1]", "100"],
                  ["J4 (d=4, p=70)", "4 → 3", "Slot 3", "[-, -, J4, J1]", "170"],
                  ["J3 (d=2, p=50)", "2", "Slot 2", "[-, J3, J4, J1]", "220"],
                  ["J5 (d=3, p=30)", "3 → 2 → 1", "Slot 1", "[J5, J3, J4, J1]", "250"],
                  ["J2 (d=1, p=20)", "1 → 0", "Skipped", "[J5, J3, J4, J1]", "250 ✓"],
                ].map(([j, sc, asg, sl, tp]) => (
                  <tr key={j}>
                    <td><code className="ds-code">{j}</code></td>
                    <td style={{ color: "#94a3b8" }}>{sc}</td>
                    <td style={{ color: tokens.accent2 }}>{asg}</td>
                    <td><code className="ds-code">{sl}</code></td>
                    <td style={{ color: tokens.accent3, fontWeight: 600 }}>{tp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">int</span>[] <span className="fn">jobSequencing</span>(<span className="kw">int</span>[] deadline, <span className="kw">int</span>[] profit) {"{\n"}
              {"  "}<span className="kw">int</span> n = deadline.length, maxD = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">int</span>[][] jobs = <span className="kw">new</span> <span className="kw">int</span>[n][<span className="num">2</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">0</span>; i &lt; n; i++) {"{\n"}
              {"    "}jobs[i][<span className="num">0</span>] = deadline[i];{"\n"}
              {"    "}jobs[i][<span className="num">1</span>] = profit[i];{"\n"}
              {"    "}maxD = <span className="type">Math</span>.<span className="fn">max</span>(maxD, deadline[i]);{"\n"}
              {"  }\n"}
              {"  "}<span className="cm">// Sort by profit descending</span>{"\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">sort</span>(jobs, (a, b) -&gt; <span className="type">Integer</span>.<span className="fn">compare</span>(b[<span className="num">1</span>], a[<span className="num">1</span>]));{"\n\n"}
              {"  "}<span className="kw">boolean</span>[] occupied = <span className="kw">new</span> <span className="kw">boolean</span>[maxD + <span className="num">1</span>];{"\n"}
              {"  "}<span className="kw">int</span> count = <span className="num">0</span>, totalProfit = <span className="num">0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span>[] job : jobs) {"{\n"}
              {"    "}<span className="kw">for</span> (<span className="kw">int</span> t = job[<span className="num">0</span>]; t &gt;= <span className="num">1</span>; t--) {"{\n"}
              {"      "}<span className="kw">if</span> (!occupied[t]) {"{\n"}
              {"        "}occupied[t] = <span className="kw">true</span>;{"\n"}
              {"        "}count++;{"\n"}
              {"        "}totalProfit += job[<span className="num">1</span>];{"\n"}
              {"        "}<span className="kw">break</span>;{"\n"}
              {"      }\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> <span className="kw">new</span> <span className="kw">int</span>[]{"{"}count, totalProfit{"}"};{"\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time</th><th>Space</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Greedy + Linear Slot Scan</td>
                <td><span className="tc tc-nlogn">O(n log n + n · D)</span></td>
                <td><span className="tc tc-n">O(n + D)</span></td>
              </tr>
              <tr>
                <td>Greedy + DSU (Path Compression)</td>
                <td><span className="tc tc-nlogn">O(n log n)</span></td>
                <td><span className="tc tc-n">O(n + D)</span></td>
              </tr>
            </tbody>
          </table>
          <p className="ds-p" style={{ color: "#64748b", fontSize: 13 }}>
            D = maximum deadline among all jobs.
          </p>
        </>
      ),
    },

    // ─── Question 03 ────────────────────────────────────────────────────────
    {
      id: "grq3",
      labelText: "Question 03",
      labelColor: tokens.accent5,
      title: "Candy (LC 135 — Two-Pass Greedy)",
      navLabel: "Candy (LC 135)",
      render: () => (
        <>
          <div className="callout info">
            <div className="callout-label">Problem</div>
            There are <code className="ds-code">n</code> children standing in a line, each with
            an integer rating <code className="ds-code">ratings[i]</code>. Distribute candies
            such that:
            <br />1. Every child gets <strong className="ds-strong">at least 1 candy</strong>.
            <br />2. Children with a <strong className="ds-strong">higher rating</strong> get
            more candies than their immediate neighbors.
            <br />Return the <strong className="ds-strong">minimum total candies</strong> needed.
          </div>

          <h3 className="ds-h3">Brute Force → Optimal</h3>
          <div className="prop-grid">
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.danger}` }}>
              <h4 className="ds-h4" style={{ color: tokens.danger }}>Brute Force</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Start everyone at 1 candy and repeatedly loop through the array incrementing any
                child whose neighbor condition is violated until no changes occur —{" "}
                <code className="ds-code">O(n²)</code>.
              </p>
            </div>
            <div className="prop-card" style={{ borderLeft: `3px solid ${tokens.accent3}` }}>
              <h4 className="ds-h4" style={{ color: tokens.accent3 }}>Optimal Two-Pass Greedy</h4>
              <p className="ds-p" style={{ color: "#c8d3e0", marginBottom: 0 }}>
                Split the two-sided neighbor constraint into two independent one-sided passes:
                left-to-right for left neighbors, right-to-left for right neighbors, then take{" "}
                <code className="ds-code">max(left[i], right[i])</code> —{" "}
                <code className="ds-code">O(n)</code> time.
              </p>
            </div>
          </div>

          <h3 className="ds-h3">Core Intuition — Why One Pass Fails &amp; Two Passes Succeed</h3>
          <p className="ds-p">
            In a single left-to-right pass, you know if <code className="ds-code">ratings[i] &gt; ratings[i - 1]</code>,
            but you do <strong className="ds-strong">not</strong> yet know how long a decreasing
            slope to your right will be! For example, in <code className="ds-code">[5, 4, 3, 2, 1]</code>,
            index 0 must receive <code className="ds-code">5</code> candies because of 4 children
            to its right, which you only discover after scanning from the right.
          </p>
          <ul className="ds-ul">
            <li>
              <strong className="ds-strong">Pass 1 (Left → Right):</strong> Satisfy only the{" "}
              <em>left neighbor</em> rule. Start with <code className="ds-code">left[i] = 1</code>.
              If <code className="ds-code">ratings[i] &gt; ratings[i - 1]</code>, set{" "}
              <code className="ds-code">left[i] = left[i - 1] + 1</code>.
            </li>
            <li>
              <strong className="ds-strong">Pass 2 (Right → Left):</strong> Satisfy only the{" "}
              <em>right neighbor</em> rule. Start with <code className="ds-code">right[i] = 1</code>.
              If <code className="ds-code">ratings[i] &gt; ratings[i + 1]</code>, set{" "}
              <code className="ds-code">right[i] = right[i + 1] + 1</code>.
            </li>
            <li>
              <strong className="ds-strong">Combine with max:</strong> Setting{" "}
              <code className="ds-code">candies[i] = Math.max(left[i], right[i])</code>{" "}
              guarantees <em>both</em> left and right constraints hold simultaneously with the
              minimum possible value!
            </li>
          </ul>

          <div className="trick-box">
            <div className="trick-title">Interview Tips — Equal Ratings &amp; O(1) Space Note</div>
            <ul className="ds-ul" style={{ marginBottom: 0 }}>
              <li>
                <strong className="ds-strong">Strict inequality only:</strong> If{" "}
                <code className="ds-code">ratings[i] == ratings[i - 1]</code>, the higher-rating
                child gets more, so equal-rated neighbors do <strong className="ds-strong">not</strong>{" "}
                need equal candies — the lower-constraint one resets to <code className="ds-code">1</code>.
              </li>
              <li>
                <strong className="ds-strong">In-place Right Pass:</strong> You do not even need a
                separate <code className="ds-code">right[]</code> array. Keep a single{" "}
                <code className="ds-code">candies[]</code> array after the left pass, then walk
                right-to-left updating{" "}
                <code className="ds-code">candies[i] = Math.max(candies[i], candies[i + 1] + 1)</code>{" "}
                whenever <code className="ds-code">ratings[i] &gt; ratings[i + 1]</code>.
              </li>
            </ul>
          </div>

          <figure className="diagram-wrap">
            <svg viewBox="0 0 540 185" width="100%" style={{ maxWidth: 540, height: "auto" }}>
              <text x="16" y="18" fill={tokens.accent5} fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                Two-Pass Candy on ratings = [1, 3, 4, 5, 2]
              </text>
              {[
                { idx: 0, r: 1, l: 1, rt: 1, m: 1 },
                { idx: 1, r: 3, l: 2, rt: 1, m: 2 },
                { idx: 2, r: 4, l: 3, rt: 1, m: 3 },
                { idx: 3, r: 5, l: 4, rt: 2, m: 4 },
                { idx: 4, r: 2, l: 1, rt: 1, m: 1 },
              ].map((c) => {
                const x = 35 + c.idx * 98;
                return (
                  <g key={c.idx}>
                    <rect x={x} y="34" width="76" height="114" rx="8" fill="#111827" stroke="#252b3d" strokeWidth="1.5" />
                    <text x={x + 38} y="54" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontFamily="JetBrains Mono" fontWeight="700">
                      r = {c.r}
                    </text>
                    <text x={x + 38} y="76" textAnchor="middle" fill={tokens.accent2} fontSize="10.5" fontFamily="JetBrains Mono">
                      L: {c.l}
                    </text>
                    <text x={x + 38} y="96" textAnchor="middle" fill={tokens.accent} fontSize="10.5" fontFamily="JetBrains Mono">
                      R: {c.rt}
                    </text>
                    <line x1={x + 12} y1="108" x2={x + 64} y2="108" stroke="#334155" strokeWidth="1" />
                    <text x={x + 38} y="130" textAnchor="middle" fill={tokens.accent3} fontSize="12" fontFamily="JetBrains Mono" fontWeight="700">
                      max = {c.m}
                    </text>
                  </g>
                );
              })}
              <text x="270" y="172" textAnchor="middle" fill={tokens.accent3} fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">
                Total = 1 + 2 + 3 + 4 + 1 = 11 candies
              </text>
            </svg>
            <figcaption>
              Peak at rating 5 gets max(4, 2) = 4, satisfying both its left slope (1→3→4→5) and right drop (5→2).
            </figcaption>
          </figure>

          <div className="trick-box">
            <div className="trick-title">Dry Run — ratings = [1, 2, 87, 87, 87, 2, 1]</div>
            <table className="ds-tbl" style={{ margin: 0 }}>
              <thead>
                <tr><th>Index (Rating)</th><th>Left Pass</th><th>Right Pass</th><th>max(L, R)</th><th>Why?</th></tr>
              </thead>
              <tbody>
                {[
                  ["0 (1)", "1", "1", "1", "base minimum"],
                  ["1 (2)", "2", "1", "2", "2 > 1 (left)"],
                  ["2 (87)", "3", "1", "3", "87 > 2 (left); equal to right 87"],
                  ["3 (87)", "1", "1", "1", "equal to both neighbors → resets to 1"],
                  ["4 (87)", "1", "3", "3", "87 > 2 > 1 (right slope length 3)"],
                  ["5 (2)", "1", "2", "2", "2 > 1 (right)"],
                  ["6 (1)", "1", "1", "1", "base minimum"],
                ].map(([idx, l, r, m, why]) => (
                  <tr key={idx}>
                    <td><code className="ds-code">{idx}</code></td>
                    <td style={{ color: tokens.accent2 }}>{l}</td>
                    <td style={{ color: tokens.accent }}>{r}</td>
                    <td style={{ color: tokens.accent3, fontWeight: 600 }}>{m}</td>
                    <td style={{ color: "#94a3b8", fontSize: 12 }}>{why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="ds-p" style={{ color: tokens.accent3, marginTop: 8, marginBottom: 0 }}>
              Total = 1 + 2 + 3 + 1 + 3 + 2 + 1 = 13 ✓
            </p>
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">public</span> <span className="kw">int</span> <span className="fn">candy</span>(<span className="kw">int</span>[] ratings) {"{\n"}
              {"  "}<span className="kw">int</span> n = ratings.length;{"\n"}
              {"  "}<span className="kw">int</span>[] candies = <span className="kw">new</span> <span className="kw">int</span>[n];{"\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">fill</span>(candies, <span className="num">1</span>);{"\n\n"}
              {"  "}<span className="cm">// Pass 1: Left → Right</span>{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = <span className="num">1</span>; i &lt; n; i++) {"{\n"}
              {"    "}<span className="kw">if</span> (ratings[i] &gt; ratings[i - <span className="num">1</span>]) {"{\n"}
              {"      "}candies[i] = candies[i - <span className="num">1</span>] + <span className="num">1</span>;{"\n"}
              {"    }\n"}
              {"  }\n\n"}
              {"  "}<span className="cm">// Pass 2: Right → Left</span>{"\n"}
              {"  "}<span className="kw">int</span> total = candies[n - <span className="num">1</span>];{"\n"}
              {"  "}<span className="kw">for</span> (<span className="kw">int</span> i = n - <span className="num">2</span>; i &gt;= <span className="num">0</span>; i--) {"{\n"}
              {"    "}<span className="kw">if</span> (ratings[i] &gt; ratings[i + <span className="num">1</span>]) {"{\n"}
              {"      "}candies[i] = <span className="type">Math</span>.<span className="fn">max</span>(candies[i], candies[i + <span className="num">1</span>] + <span className="num">1</span>);{"\n"}
              {"    }\n"}
              {"    "}total += candies[i];{"\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> total;{"\n"}
              {"}"}
            </code>
          </pre>

          <table className="ds-tbl">
            <thead>
              <tr><th>Approach</th><th>Time</th><th>Space</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Two-Pass Greedy</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-n">O(n)</span></td>
              </tr>
              <tr>
                <td>Slope Counting (Up/Down/Peak)</td>
                <td><span className="tc tc-n">O(n)</span></td>
                <td><span className="tc tc-1">O(1)</span></td>
              </tr>
            </tbody>
          </table>
        </>
      ),
    },
  ],
};
