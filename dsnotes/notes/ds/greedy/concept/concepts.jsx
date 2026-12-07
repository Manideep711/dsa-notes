import React from "react";
import { tokens } from "../../../../tokens";

export const greedyConceptsTab = {
  id: "greedyConcepts",
  label: "Greedy Foundations",
  colorVar: tokens.accent3,
  sections: [
    // ─── Section 01 ────────────────────────────────────────────────────────
    {
      id: "gr1",
      labelText: "Section 01",
      labelColor: tokens.accent3,
      title: "When Does Greedy Work? (Greedy vs. DP)",
      navLabel: "Greedy vs DP",
      render: () => (
        <>
          <p className="ds-p">
            A <strong className="ds-strong">Greedy Algorithm</strong> builds a solution
            step-by-step by always picking the{" "}
            <strong className="ds-strong">locally optimal choice</strong> right now,
            hoping it leads to a globally optimal answer — without ever backtracking or
            reconsidering past choices.
          </p>

          <div className="prop-grid">
            <div className="prop-card">
              <h4 className="ds-h4">TWO REQUIRED PROPERTIES</h4>
              <ul className="ds-ul" style={{ marginBottom: 0 }}>
                <li><strong className="ds-strong">Greedy Choice Property:</strong> A global optimum can be reached by making a locally optimal choice.</li>
                <li><strong className="ds-strong">Optimal Substructure:</strong> An optimal solution contains optimal solutions to its subproblems.</li>
              </ul>
            </div>
            <div className="prop-card">
              <h4 className="ds-h4" style={{ color: tokens.accent }}>GREEDY VS. DYNAMIC PROGRAMMING</h4>
              <p className="ds-p" style={{ marginBottom: 0 }}>
                If a local choice can be <strong className="ds-strong">invalidated</strong>{" "}
                by future choices (like 0/1 Knapsack or Coin Change with arbitrary coins{" "}
                <code className="ds-code">[1, 3, 4]</code> for target <code className="ds-code">6</code>),
                Greedy fails and you must use <strong className="ds-strong">DP</strong>.
              </p>
            </div>
          </div>

          <div className="callout warn">
            <div className="callout-label">Counterexample Test — Always Try to Break Greedy First!</div>
            Before coding a greedy solution in an interview, test a small adversarial
            case. For example, for Coin Change with coins <code className="ds-code">[1, 3, 4]</code>{" "}
            and target <code className="ds-code">6</code>: Greedy picks <code className="ds-code">4 + 1 + 1</code>{" "}
            (3 coins), while DP finds <code className="ds-code">3 + 3</code> (2 coins).
          </div>
        </>
      ),
    },

    // ─── Section 02 ────────────────────────────────────────────────────────
    {
      id: "gr2",
      labelText: "Section 02",
      labelColor: tokens.accent3,
      title: "Fractional Knapsack & Job Sequencing",
      navLabel: "Fractional Knapsack",
      render: () => (
        <>
          <p className="ds-p">
            Unlike 0/1 Knapsack (where items cannot be split),{" "}
            <strong className="ds-strong">Fractional Knapsack</strong> allows taking a
            fraction of an item. Because you can fill every remaining kilogram with the
            highest <strong className="ds-strong">value-per-weight ratio</strong>, Greedy
            is provably optimal!
          </p>

          <div className="trick-box">
            <div className="trick-title">Interview Tip — Avoid Floating-Point Precision Bugs</div>
            When sorting items by <code className="ds-code">value / weight</code> descending,
            never divide integers (<code className="ds-code">a.val / a.wt</code> truncates!).
            Use <code className="ds-code">Double.compare((double) b.val / b.wt, (double) a.val / a.wt)</code>{" "}
            or cross-multiply: <code className="ds-code">Long.compare((long) b.val * a.wt, (long) a.val * b.wt)</code>.
          </div>

          <pre className="ds-pre">
            <code>
              <span className="kw">double</span> <span className="fn">fractionalKnapsack</span>(<span className="kw">int</span> W, <span className="type">Item</span>[] items) {"{\n"}
              {"  "}<span className="type">Arrays</span>.<span className="fn">sort</span>(items, (a, b) -&gt; <span className="type">Long</span>.<span className="fn">compare</span>((<span className="kw">long</span>) b.val * a.wt, (<span className="kw">long</span>) a.val * b.wt));{"\n"}
              {"  "}<span className="kw">double</span> total = <span className="num">0.0</span>;{"\n"}
              {"  "}<span className="kw">for</span> (<span className="type">Item</span> it : items) {"{\n"}
              {"    "}<span className="kw">if</span> (W &gt;= it.wt) {"{\n"}
              {"      "}total += it.val; W -= it.wt;{"\n"}
              {"    "}<span className="kw">{"}"} else</span> {"{\n"}
              {"      "}total += ((<span className="kw">double</span>) it.val / it.wt) * W;{"\n"}
              {"      "}<span className="kw">break</span>;{"\n"}
              {"    }\n"}
              {"  }\n"}
              {"  "}<span className="kw">return</span> total;{"\n"}
              {"}"}
            </code>
          </pre>
        </>
      ),
    },
  ],
};
