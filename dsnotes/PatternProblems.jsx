import React, { useEffect, useState } from "react";
import { tokens } from "./tokens";

function loadSolved() {
  try {
    const raw = localStorage.getItem("dsnotes:solved");
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function PatternProblems({ groups, accent = tokens.accent }) {
  const [solved, setSolved] = useState(loadSolved);
  const [openHints, setOpenHints] = useState({});
  const [openSolutions, setOpenSolutions] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem("dsnotes:solved", JSON.stringify([...solved]));
    } catch {
      // ignore storage errors
    }
  }, [solved]);

  const totalCount = groups.reduce((s, g) => s + g.problems.length, 0);
  const solvedCount = groups.reduce(
    (s, g) => s + g.problems.filter((p) => solved.has(p.id)).length,
    0,
  );

  function toggleSolved(id) {
    setSolved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="pp-wrap">
      <div className="pp-header">
        <div>
          <div className="pp-kicker" style={{ color: accent }}>
            Pattern-Grouped Practice Sheet
          </div>
          <div className="pp-sub">
            Try solving each problem using the pattern first — reveal the Hint or Java Solution only when needed.
          </div>
        </div>
        <div className="pp-counter">
          <span style={{ color: tokens.accent3 }}>{solvedCount}</span> / {totalCount} solved
        </div>
      </div>

      {groups.map((group) => (
        <div key={group.pattern} className="pp-group">
          <div className="pp-group-head">
            <span className="pp-group-title">{group.pattern}</span>
            <span className="pp-group-count">{group.problems.length} problems</span>
          </div>
          {group.summary && <p className="pp-group-summary">{group.summary}</p>}

          <div className="pp-list">
            {group.problems.map((p) => {
              const isSolved = solved.has(p.id);
              const showHint = !!openHints[p.id];
              const showSol = !!openSolutions[p.id];

              return (
                <div key={p.id} className={`pp-item${isSolved ? " is-solved" : ""}`}>
                  <div className="pp-row">
                    <button
                      type="button"
                      className={`pp-check${isSolved ? " checked" : ""}`}
                      onClick={() => toggleSolved(p.id)}
                      title={isSolved ? "Mark unsolved" : "Mark solved"}
                    >
                      {isSolved ? "✓" : ""}
                    </button>

                    <div className="pp-main">
                      <div className="pp-title-row">
                        <span className="pp-title">{p.title}</span>
                        {p.url && p.url.startsWith("http") && (
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noreferrer"
                            className="pp-ext"
                          >
                            {p.url.includes("leetcode") ? "LC ↗" : "GFG ↗"}
                          </a>
                        )}
                      </div>
                      <div className="pp-meta">
                        <span className="pp-tag">{p.complexity || "O(N)"}</span>
                      </div>
                    </div>

                    <div className="pp-actions">
                      <button
                        type="button"
                        className={`pp-btn${showHint ? " active" : ""}`}
                        onClick={() =>
                          setOpenHints((prev) => ({ ...prev, [p.id]: !prev[p.id] }))
                        }
                      >
                        {showHint ? "Hide Hint" : "Hint"}
                      </button>
                      <button
                        type="button"
                        className={`pp-btn primary${showSol ? " active" : ""}`}
                        onClick={() =>
                          setOpenSolutions((prev) => ({ ...prev, [p.id]: !prev[p.id] }))
                        }
                      >
                        {showSol ? "Hide Solution" : "Solution"}
                      </button>
                    </div>
                  </div>

                  {showHint && (
                    <div className="pp-drawer hint">
                      <div className="pp-drawer-label">Pattern Hint</div>
                      <div>{p.hint}</div>
                    </div>
                  )}

                  {showSol && (
                    <div className="pp-drawer sol">
                      <div className="pp-drawer-label">Approach &amp; Java Solution</div>
                      {p.approach && <p className="ds-p" style={{ marginBottom: 10 }}>{p.approach}</p>}
                      <pre className="ds-pre" style={{ margin: 0 }}>
                        <code>{p.code}</code>
                      </pre>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
