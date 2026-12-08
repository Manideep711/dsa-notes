import { tokens } from "./tokens";

export const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

  :root {
    --bg: ${tokens.bg};
    --surface: ${tokens.surface};
    --surface-2: ${tokens.surface2};
    --border: ${tokens.border};
    --border-subtle: ${tokens.borderSubtle};
    --accent: ${tokens.accent};
    --accent-2: ${tokens.accent2};
    --accent-3: ${tokens.accent3};
    --accent-4: ${tokens.accent4};
    --accent-5: ${tokens.accent5};
    --danger: ${tokens.danger};
    --text: ${tokens.text};
    --text-secondary: ${tokens.textSecondary};
    --muted: ${tokens.muted};
    --code-bg: ${tokens.codeBg};
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; color-scheme: dark; }
  body, #root {
    background: var(--bg);
    color: var(--text);
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-weight: 400;
    line-height: 1.72;
    font-size: 15px;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button { font: inherit; color: inherit; }
  a { color: inherit; }
  ::selection { background: rgba(245, 158, 11, 0.25); color: #fff; }
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.14); border-radius: 999px; }
  ::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.24); }

  /* Syntax highlighting */
  .kw { color: #c792ea; }
  .fn { color: #82aaff; }
  .cm { color: #637777; font-style: italic; }
  .str { color: #c3e88d; }
  .num { color: #f78c6c; }
  .type { color: #ffcb6b; }
  .ann { color: var(--accent); }

  .hi { color: var(--accent); font-weight: 500; }
  .hi2 { color: var(--accent-2); font-weight: 500; }
  .hi3 { color: var(--accent-3); font-weight: 500; }
  .hi4 { color: var(--accent-4); font-weight: 500; }

  /* Prose & Typography */
  .ds-p { margin-bottom: 14px; color: var(--text-secondary); }
  .ds-ul { padding-left: 20px; margin: 10px 0 16px; }
  .ds-ul li { margin: 7px 0; color: var(--text-secondary); }
  .ds-ul li::marker { color: var(--muted); }
  .ds-strong { color: var(--text); font-weight: 600; }

  .section-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    margin-bottom: 6px;
    opacity: 0.9;
  }
  .ds-h2 {
    font-family: 'Inter', sans-serif;
    font-size: clamp(21px, 2.4vw, 26px);
    font-weight: 600;
    letter-spacing: -0.025em;
    line-height: 1.25;
    color: #fff;
    margin-bottom: 18px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--border-subtle);
  }
  .ds-h3 {
    font-weight: 600;
    font-size: 16.5px;
    letter-spacing: -0.015em;
    color: var(--accent-2);
    margin: 26px 0 10px;
  }
  .ds-h3.green { color: var(--accent-3); }
  .ds-h3.purple { color: var(--accent-4); }
  .ds-h3.amber { color: var(--accent); }
  .ds-h4 {
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: var(--accent-3);
    margin: 16px 0 8px;
    font-family: 'JetBrains Mono', monospace;
  }

  /* Code blocks */
  .ds-pre {
    position: relative;
    background: var(--code-bg);
    border: 1px solid var(--border-subtle);
    border-radius: 10px;
    padding: 16px 18px;
    overflow-x: auto;
    margin: 16px 0;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    line-height: 1.7;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
  }
  .ds-copy-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 9px;
    border-radius: 6px;
    border: 1px solid var(--border-subtle);
    background: rgba(24, 24, 28, 0.85);
    backdrop-filter: blur(8px);
    color: var(--muted);
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.15s ease, color 0.15s ease, border-color 0.15s ease, background 0.15s ease;
  }
  .ds-pre:hover .ds-copy-btn,
  .ds-copy-btn:focus-visible,
  .ds-copy-btn.copied {
    opacity: 1;
  }
  .ds-copy-btn:hover {
    color: var(--text);
    border-color: rgba(255, 255, 255, 0.2);
    background: var(--surface-2);
  }
  .ds-copy-btn.copied {
    color: var(--accent-3);
    border-color: rgba(16, 185, 129, 0.35);
  }

  .ds-code {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.86em;
    background: rgba(255, 255, 255, 0.07);
    border: 1px solid rgba(255, 255, 255, 0.06);
    padding: 1.5px 6px;
    border-radius: 5px;
    color: var(--text);
  }

  /* Callouts */
  .callout {
    border-radius: 10px;
    padding: 14px 18px;
    margin: 18px 0;
    border: 1px solid var(--border-subtle);
    border-left: 3px solid;
    font-size: 14px;
    line-height: 1.65;
    color: var(--text-secondary);
  }
  .callout-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10.5px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    margin-bottom: 6px;
    font-weight: 600;
  }
  .callout.info { background: rgba(59, 130, 246, 0.06); border-color: rgba(59, 130, 246, 0.18); border-left-color: var(--accent-2); }
  .callout.warn { background: rgba(245, 158, 11, 0.06); border-color: rgba(245, 158, 11, 0.18); border-left-color: var(--accent); }
  .callout.proof { background: rgba(16, 185, 129, 0.06); border-color: rgba(16, 185, 129, 0.18); border-left-color: var(--accent-3); }
  .callout.danger { background: rgba(239, 68, 68, 0.06); border-color: rgba(239, 68, 68, 0.18); border-left-color: var(--danger); }
  .callout.purple { background: rgba(168, 85, 247, 0.06); border-color: rgba(168, 85, 247, 0.18); border-left-color: var(--accent-4); }
  .callout.info .callout-label { color: var(--accent-2); }
  .callout.warn .callout-label { color: var(--accent); }
  .callout.proof .callout-label { color: var(--accent-3); }
  .callout.danger .callout-label { color: var(--danger); }
  .callout.purple .callout-label { color: var(--accent-4); }

  /* Formulas */
  .formula {
    background: var(--surface);
    border: 1px solid var(--border-subtle);
    border-radius: 10px;
    padding: 13px 16px;
    margin: 14px 0;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    color: var(--accent);
    text-align: center;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
  }
  .formula-label {
    font-size: 10px;
    color: var(--muted);
    margin-bottom: 5px;
    text-align: left;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  /* Tables */
  .ds-tbl {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    margin: 18px 0;
    font-size: 13.5px;
    border: 1px solid var(--border-subtle);
    border-radius: 10px;
    overflow: hidden;
    background: var(--surface);
  }
  .ds-tbl th {
    background: var(--surface-2);
    color: var(--text);
    font-family: 'JetBrains Mono', monospace;
    font-size: 10.5px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 11px 14px;
    text-align: left;
    border-bottom: 1px solid var(--border-subtle);
  }
  .ds-tbl td {
    padding: 10px 14px;
    border-bottom: 1px solid var(--border-subtle);
    color: var(--text-secondary);
    vertical-align: top;
  }
  .ds-tbl tr:last-child td { border-bottom: none; }
  .ds-tbl tbody tr { transition: background 0.12s ease; }
  .ds-tbl tbody tr:hover td { background: rgba(255, 255, 255, 0.025); }

  .tc { font-family: 'JetBrains Mono', monospace; font-weight: 600; font-size: 12.5px; }
  .tc-log { color: var(--accent-2); }
  .tc-n, .tc-1 { color: var(--accent-3); }
  .tc-nlogn { color: var(--accent); }
  .tc-bad { color: var(--danger); }

  /* Steps */
  .ds-steps { counter-reset: step; list-style: none; padding: 0; margin: 16px 0; }
  .ds-steps li { counter-increment: step; display: flex; gap: 14px; margin-bottom: 14px; align-items: flex-start; }
  .ds-steps li::before {
    content: counter(step);
    min-width: 24px;
    height: 24px;
    background: rgba(245, 158, 11, 0.14);
    color: var(--accent);
    border: 1px solid rgba(245, 158, 11, 0.3);
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 600;
    flex-shrink: 0;
    margin-top: 2px;
  }
  .ds-steps li div { flex: 1; color: var(--text-secondary); }

  /* Cards & Diagrams */
  .prop-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin: 18px 0; }
  .prop-card {
    background: var(--surface);
    border: 1px solid var(--border-subtle);
    border-radius: 10px;
    padding: 16px 18px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
    transition: border-color 0.15s ease;
  }
  .prop-card:hover { border-color: rgba(255, 255, 255, 0.15); }
  .prop-card .ds-h4 { margin-top: 0; }

  .diagram-wrap {
    background: var(--surface);
    border: 1px solid var(--border-subtle);
    border-radius: 10px;
    padding: 22px;
    margin: 18px 0;
    text-align: center;
    overflow-x: auto;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
  }
  .diagram-wrap figcaption {
    font-size: 11px;
    color: var(--muted);
    margin-top: 12px;
    font-family: 'JetBrains Mono', monospace;
    letter-spacing: 0.06em;
  }

  .trick-box {
    background: linear-gradient(180deg, rgba(245, 158, 11, 0.05), rgba(16, 185, 129, 0.03));
    border: 1px solid var(--border-subtle);
    border-radius: 10px;
    padding: 18px 20px;
    margin: 18px 0;
  }
  .trick-title {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 600;
    color: var(--accent);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    margin-bottom: 10px;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    padding: 2px 8px;
    border-radius: 5px;
    letter-spacing: 0.06em;
    font-weight: 600;
  }
  .badge-a { background: rgba(16, 185, 129, 0.14); color: var(--accent-3); border: 1px solid rgba(16, 185, 129, 0.25); }
  .badge-b { background: rgba(168, 85, 247, 0.14); color: var(--accent-4); border: 1px solid rgba(168, 85, 247, 0.25); }
  .divider { height: 1px; background: var(--border-subtle); margin: 44px 0; }
  .fade-in { animation: fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

  /* App Shell */
  .ds-app {
    display: flex;
    min-height: 100vh;
    background: var(--bg);
  }
  .ds-main {
    flex: 1;
    min-width: 0;
    transition: margin-left 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .ds-document {
    flex: 1;
    min-width: 0;
  }

  /* Topbar */
  .ds-topbar {
    position: sticky;
    top: 0;
    z-index: 60;
    height: 52px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 0 24px;
    background: rgba(9, 9, 11, 0.82);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border-subtle);
  }
  .ds-topbar-left {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }
  .ds-icon-btn {
    width: 32px;
    height: 32px;
    border-radius: 7px;
    border: 1px solid var(--border-subtle);
    background: var(--surface);
    color: var(--muted);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: color 0.15s ease, border-color 0.15s ease, background 0.15s ease;
  }
  .ds-icon-btn:hover {
    color: var(--text);
    border-color: rgba(255, 255, 255, 0.18);
    background: var(--surface-2);
  }
  .ds-breadcrumb {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .ds-breadcrumb-sep { color: rgba(255, 255, 255, 0.2); font-size: 12px; }
  .ds-breadcrumb-current { color: var(--text); font-weight: 500; }

  .ds-search-trigger {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    height: 32px;
    padding: 0 10px 0 12px;
    border-radius: 8px;
    border: 1px solid var(--border-subtle);
    background: var(--surface);
    color: var(--muted);
    font-size: 13px;
    cursor: pointer;
    transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
  }
  .ds-search-trigger:hover {
    border-color: rgba(255, 255, 255, 0.18);
    color: var(--text-secondary);
    background: var(--surface-2);
  }
  .ds-kbd {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10.5px;
    padding: 1px 6px;
    border-radius: 4px;
    border: 1px solid var(--border-subtle);
    background: var(--bg);
    color: var(--muted);
  }
  .ds-progress-track {
    position: fixed;
    top: 52px;
    left: 0;
    right: 0;
    height: 2px;
    z-index: 61;
    pointer-events: none;
  }
  .ds-progress-bar {
    height: 100%;
    transition: width 0.1s linear;
  }

  /* Sidebar */
  .ds-backdrop {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(3px);
    z-index: 90;
  }
  .ds-sidebar {
    width: 268px;
    height: 100vh;
    background: var(--surface);
    border-right: 1px solid var(--border-subtle);
    position: fixed;
    inset: 0 auto 0 0;
    overflow-y: auto;
    z-index: 100;
    display: flex;
    flex-direction: column;
    transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .ds-sidebar-header {
    padding: 16px 16px 14px;
    border-bottom: 1px solid var(--border-subtle);
    position: sticky;
    top: 0;
    background: var(--surface);
    z-index: 2;
  }
  .ds-brand-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .ds-brand-mark {
    width: 28px;
    height: 28px;
    border-radius: 7px;
    background: linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(245, 158, 11, 0.05));
    border: 1px solid rgba(245, 158, 11, 0.35);
    color: var(--accent);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 600;
    flex-shrink: 0;
  }
  .ds-brand {
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: #fff;
    line-height: 1.2;
  }
  .ds-overline {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    color: var(--muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .ds-sidebar-body {
    padding: 14px 10px 32px;
    flex: 1;
  }
  .ds-sidebar-group-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 4px 10px 8px;
    color: var(--muted);
  }
  .ds-node-row {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    padding: 8px 10px;
    border-radius: 8px;
    border: 1px solid transparent;
    background: transparent;
    cursor: pointer;
    font-size: 13.5px;
    font-weight: 500;
    text-align: left;
    user-select: none;
    transition: background 0.12s ease, color 0.12s ease;
  }
  .ds-node-row:hover {
    background: rgba(255, 255, 255, 0.04);
  }
  .ds-node-icon {
    width: 22px;
    height: 22px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-family: 'JetBrains Mono', monospace;
    font-weight: 600;
    flex-shrink: 0;
  }
  .ds-node-children {
    padding-left: 10px;
    border-left: 1px solid var(--border-subtle);
    margin: 4px 0 6px 20px;
  }
  .ds-tab-link {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 6px 10px;
    border-radius: 6px;
    font-size: 12.5px;
    color: var(--muted);
    cursor: pointer;
    font-weight: 500;
    background: none;
    border: 0;
    text-align: left;
    transition: background 0.12s ease, color 0.12s ease;
  }
  .ds-tab-link:hover {
    color: var(--text);
    background: rgba(255, 255, 255, 0.035);
  }
  .ds-section-link {
    display: block;
    padding: 4px 10px 4px 22px;
    font-size: 12px;
    color: var(--muted);
    text-decoration: none;
    border-radius: 5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: color 0.12s ease;
  }
  .ds-section-link:hover { color: var(--text); }
  .ds-section-link.is-active { color: var(--text); font-weight: 500; }

  /* Document Header */
  .ds-header {
    padding: 36px 40px 26px;
    border-bottom: 1px solid var(--border-subtle);
    background: radial-gradient(ellipse 60% 100% at 15% 0%, color-mix(in srgb, var(--active-color) 8%, transparent), transparent 70%);
  }
  .ds-kicker {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 500;
    color: var(--active-color);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 10px;
  }
  .ds-title {
    font-family: 'Inter', sans-serif;
    font-size: clamp(28px, 3.4vw, 38px);
    font-weight: 700;
    letter-spacing: -0.035em;
    color: #fff;
    line-height: 1.12;
    margin-bottom: 10px;
  }
  .ds-summary {
    color: var(--muted);
    font-size: 14.5px;
    max-width: 620px;
    line-height: 1.6;
  }
  .ds-stats {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 18px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    color: var(--muted);
  }
  .ds-stat-dot {
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: var(--border);
  }

  /* Tab Strip */
  .ds-tabs {
    display: flex;
    gap: 4px;
    padding: 0 40px;
    border-bottom: 1px solid var(--border-subtle);
    background: rgba(9, 9, 11, 0.85);
    position: sticky;
    top: 52px;
    z-index: 50;
    overflow-x: auto;
    backdrop-filter: blur(12px);
    scrollbar-width: none;
  }
  .ds-tabs::-webkit-scrollbar { display: none; }
  .ds-tab-button {
    position: relative;
    padding: 12px 14px;
    font-size: 13px;
    font-weight: 500;
    color: var(--muted);
    cursor: pointer;
    background: none;
    border: 0;
    border-bottom: 2px solid transparent;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
    transition: color 0.15s ease;
  }
  .ds-tab-button:hover { color: var(--text); }

  /* Body Grid + Right TOC */
  .ds-body-grid {
    display: flex;
    align-items: flex-start;
    gap: 40px;
    padding: 36px 40px 80px;
    max-width: 1240px;
  }
  .ds-content {
    flex: 1;
    min-width: 0;
    max-width: 840px;
  }
  .ds-toc {
    width: 210px;
    flex-shrink: 0;
    position: sticky;
    top: 118px;
    padding-left: 16px;
    border-left: 1px solid var(--border-subtle);
  }
  .ds-toc-title {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 10px;
  }
  .ds-toc-link {
    display: block;
    font-size: 12.5px;
    line-height: 1.45;
    padding: 5px 0;
    color: var(--muted);
    text-decoration: none;
    transition: color 0.12s ease;
  }
  .ds-toc-link:hover { color: var(--text); }
  .ds-toc-link.active { color: var(--text); font-weight: 500; }

  /* Prev / Next Footer */
  .ds-pager {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin-top: 56px;
    padding-top: 28px;
    border-top: 1px solid var(--border-subtle);
  }
  .ds-pager-btn {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 14px 16px;
    border-radius: 10px;
    border: 1px solid var(--border-subtle);
    background: var(--surface);
    cursor: pointer;
    text-align: left;
    transition: border-color 0.15s ease, background 0.15s ease;
  }
  .ds-pager-btn:hover {
    border-color: rgba(255, 255, 255, 0.18);
    background: var(--surface-2);
  }
  .ds-pager-btn.next { text-align: right; align-items: flex-end; }
  .ds-pager-dir {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10.5px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--muted);
  }
  .ds-pager-label {
    font-size: 14px;
    font-weight: 500;
    color: var(--text);
  }

  .ds-empty {
    border: 1px dashed var(--border);
    background: var(--surface);
    border-radius: 10px;
    padding: 28px;
    color: var(--muted);
    margin: 36px 40px;
  }

  /* Command Palette */
  .ds-cmd-overlay {
    position: fixed;
    inset: 0;
    z-index: 300;
    background: rgba(0, 0, 0, 0.65);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 12vh 16px 16px;
  }
  .ds-cmd-dialog {
    width: 100%;
    max-width: 560px;
    background: var(--surface);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 12px;
    box-shadow: 0 24px 80px rgba(0, 0, 0, 0.65);
    overflow: hidden;
  }
  .ds-cmd-input-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border-subtle);
  }
  .ds-cmd-input {
    flex: 1;
    background: transparent;
    border: 0;
    outline: none;
    color: var(--text);
    font-size: 14.5px;
  }
  .ds-cmd-input::placeholder { color: var(--muted); }
  .ds-cmd-list {
    max-height: 360px;
    overflow-y: auto;
    padding: 8px;
  }
  .ds-cmd-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    padding: 9px 12px;
    border-radius: 8px;
    border: 0;
    background: transparent;
    text-align: left;
    cursor: pointer;
    transition: background 0.1s ease;
  }
  .ds-cmd-item.selected,
  .ds-cmd-item:hover {
    background: rgba(255, 255, 255, 0.06);
  }
  .ds-cmd-item-title {
    font-size: 13.5px;
    font-weight: 500;
    color: var(--text);
  }
  .ds-cmd-item-sub {
    font-size: 12px;
    color: var(--muted);
    font-family: 'JetBrains Mono', monospace;
  }
  .ds-cmd-empty {
    padding: 32px 16px;
    text-align: center;
    color: var(--muted);
    font-size: 13.5px;
  }

  /* Tactile interaction polish */
  button:focus-visible,
  a:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--accent-2);
    outline-offset: 2px;
  }
  .ds-icon-btn:active,
  .ds-ctrl-btn:active,
  .ds-lab-pill:active,
  .ds-preset-btn:active,
  .ds-mode-btn:active {
    transform: scale(0.97);
  }

  /* Segmented Mode Switcher */
  .ds-mode-switch {
    display: inline-flex;
    align-items: center;
    padding: 3px;
    border-radius: 8px;
    background: var(--surface);
    border: 1px solid var(--border-subtle);
    gap: 2px;
  }
  .ds-mode-btn {
    padding: 4px 10px;
    border-radius: 6px;
    border: 0;
    background: transparent;
    color: var(--muted);
    font-size: 12.5px;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.15s ease, color 0.15s ease, transform 0.1s ease;
    white-space: nowrap;
  }
  .ds-mode-btn:hover { color: var(--text); }
  .ds-mode-btn.active {
    background: var(--surface-2);
    color: var(--text);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }

  /* Algorithm Lab */
  .ds-lab {
    padding: 32px 40px 72px;
    max-width: 1180px;
  }
  .ds-lab-header {
    display: flex;
    flex-direction: column;
    gap: 18px;
    padding-bottom: 24px;
    border-bottom: 1px solid var(--border-subtle);
  }
  .ds-lab-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .ds-lab-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    border-radius: 9px;
    border: 1px solid var(--border-subtle);
    background: var(--surface);
    color: var(--text-secondary);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease, transform 0.1s ease;
  }
  .ds-lab-pill:hover {
    border-color: rgba(255, 255, 255, 0.18);
    background: var(--surface-2);
  }
  .ds-lab-pill-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10.5px;
    color: var(--muted);
  }

  .ds-lab-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 20px;
    padding: 12px 14px;
    border-radius: 10px;
    background: var(--surface);
    border: 1px solid var(--border-subtle);
  }
  .ds-lab-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
  .ds-ctrl-btn {
    padding: 6px 12px;
    border-radius: 7px;
    border: 1px solid var(--border-subtle);
    background: var(--surface-2);
    color: var(--text);
    font-size: 12.5px;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.12s ease, border-color 0.12s ease, opacity 0.12s ease, transform 0.1s ease;
  }
  .ds-ctrl-btn:hover:not(:disabled) {
    border-color: rgba(255, 255, 255, 0.22);
  }
  .ds-ctrl-btn:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
  .ds-ctrl-btn.primary {
    border-color: transparent;
    font-weight: 600;
  }

  .ds-lab-params {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }
  .ds-param-group {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 12.5px;
    color: var(--muted);
  }
  .ds-param-input {
    width: 60px;
    padding: 4px 8px;
    border-radius: 6px;
    border: 1px solid var(--border-subtle);
    background: var(--bg);
    color: var(--text);
    font-family: 'JetBrains Mono', monospace;
    font-size: 12.5px;
  }
  .ds-preset-row,
  .ds-speed-group {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .ds-preset-btn {
    padding: 4px 8px;
    border-radius: 6px;
    border: 1px solid var(--border-subtle);
    background: var(--bg);
    color: var(--muted);
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    cursor: pointer;
    transition: color 0.12s ease, border-color 0.12s ease, background 0.12s ease, transform 0.1s ease;
  }
  .ds-preset-btn:hover { color: var(--text); }
  .ds-preset-btn.active {
    background: var(--surface-2);
    border-color: rgba(255, 255, 255, 0.24);
    color: var(--text);
  }

  .ds-lab-status {
    margin-top: 14px;
    padding: 12px 16px;
    border-radius: 10px;
    background: var(--surface);
    border: 1px solid var(--border-subtle);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .ds-lab-message {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    font-size: 13.5px;
    color: var(--text);
  }
  .ds-step-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 5px;
    border: 1px solid;
  }
  .ds-scrubber {
    width: 100%;
    cursor: pointer;
    height: 4px;
  }

  .ds-lab-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
    gap: 16px;
    margin-top: 16px;
  }
  .ds-lab-card {
    background: var(--surface);
    border: 1px solid var(--border-subtle);
    border-radius: 12px;
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
  }
  .ds-lab-card-title {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted);
  }
  .ds-svg-stage {
    background: var(--code-bg);
    border: 1px solid var(--border-subtle);
    border-radius: 10px;
    padding: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .ds-lab-states {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .ds-state-box {
    background: var(--code-bg);
    border: 1px solid var(--border-subtle);
    border-radius: 8px;
    padding: 10px 12px;
  }
  .ds-state-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10.5px;
    color: var(--muted);
    margin-bottom: 8px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .ds-state-cells {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    min-height: 28px;
  }
  .ds-state-empty {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    color: var(--muted);
    font-style: italic;
  }
  .ds-cell {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 3px 9px;
    border-radius: 6px;
    border: 1px solid var(--border-subtle);
    background: var(--surface-2);
    font-family: 'JetBrains Mono', monospace;
    font-size: 12.5px;
    font-weight: 600;
    color: var(--text);
  }
  .ds-cell.visited {
    border-color: rgba(16, 185, 129, 0.4);
    background: rgba(16, 185, 129, 0.14);
    color: #6ee7b7;
  }

  .ds-code-trace {
    background: var(--code-bg);
    border: 1px solid var(--border-subtle);
    border-radius: 10px;
    padding: 10px 0;
    overflow-x: auto;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12.5px;
    line-height: 1.75;
  }
  .ds-trace-line {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 1px 14px;
    border-left: 2px solid transparent;
    color: var(--text-secondary);
    white-space: pre;
    transition: background 0.15s ease, color 0.15s ease;
  }
  .ds-trace-line.active {
    color: #fff;
    font-weight: 500;
  }
  .ds-trace-num {
    width: 18px;
    text-align: right;
    color: var(--muted);
    font-size: 11px;
    user-select: none;
    flex-shrink: 0;
  }
  .ds-lab-hints {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 12px;
    color: var(--muted);
    margin-top: auto;
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }

  @media (max-width: 1180px) {
    .ds-toc { display: none; }
    .ds-lab-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 900px) {
    .ds-backdrop.open { display: block; }
    .ds-main { margin-left: 0 !important; }
    .ds-topbar { padding: 0 16px; }
    .ds-header { padding: 28px 20px 22px; }
    .ds-tabs { padding: 0 20px; }
    .ds-body-grid { padding: 24px 20px 64px; }
    .ds-lab { padding: 24px 20px 64px; }
    .ds-lab-states { grid-template-columns: 1fr; }
    .prop-grid { grid-template-columns: 1fr; }
    .ds-pager { grid-template-columns: 1fr; }
    .ds-pager-btn.next { text-align: left; align-items: flex-start; }
  }

  /* Pattern-Grouped Practice Sheet */
  .pp-wrap { margin-top: 28px; display: flex; flex-direction: column; gap: 18px; }
  .pp-header {
    display: flex; align-items: flex-start; justify-content: space-between;
    flex-wrap: wrap; gap: 12px; padding: 16px 18px; border-radius: 10px;
    background: var(--surface); border: 1px solid var(--border-subtle);
  }
  .pp-kicker {
    font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 600;
    letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 4px;
  }
  .pp-sub { font-size: 13.5px; color: var(--muted); }
  .pp-counter {
    font-family: 'JetBrains Mono', monospace; font-size: 12.5px; font-weight: 600;
    padding: 5px 10px; border-radius: 7px; background: var(--bg);
    border: 1px solid var(--border-subtle); color: var(--text);
  }
  .pp-group {
    border: 1px solid var(--border-subtle); border-radius: 10px;
    background: var(--surface); overflow: hidden;
  }
  .pp-group-head {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 16px; background: var(--surface-2); border-bottom: 1px solid var(--border-subtle);
  }
  .pp-group-title { font-size: 14px; font-weight: 600; color: #fff; }
  .pp-group-count { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--muted); }
  .pp-group-summary { padding: 10px 16px 4px; font-size: 13px; color: var(--muted); }
  .pp-list { display: flex; flex-direction: column; }
  .pp-item { border-top: 1px solid var(--border-subtle); }
  .pp-item:first-child { border-top: 0; }
  .pp-item.is-solved .pp-title { color: var(--muted); text-decoration: line-through; }
  .pp-row { display: flex; align-items: center; gap: 12px; padding: 11px 16px; flex-wrap: wrap; }
  .pp-check {
    width: 22px; height: 22px; border-radius: 6px; border: 1px solid var(--border);
    background: var(--bg); color: #09090b; display: inline-flex; align-items: center;
    justify-content: center; font-size: 12px; font-weight: 700; cursor: pointer; flex-shrink: 0;
  }
  .pp-check.checked { background: var(--accent-3); border-color: var(--accent-3); }
  .pp-main { flex: 1; min-width: 180px; }
  .pp-title-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .pp-title { font-size: 13.5px; font-weight: 500; color: var(--text); }
  .pp-ext {
    font-family: 'JetBrains Mono', monospace; font-size: 10.5px; padding: 1px 6px;
    border-radius: 4px; border: 1px solid var(--border-subtle); color: var(--accent-2); text-decoration: none;
  }
  .pp-ext:hover { border-color: var(--accent-2); }
  .pp-meta { margin-top: 2px; }
  .pp-tag { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--muted); }
  .pp-actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
  .pp-btn {
    padding: 5px 10px; border-radius: 6px; border: 1px solid var(--border-subtle);
    background: var(--bg); color: var(--text-secondary); font-size: 12px; font-weight: 500; cursor: pointer;
  }
  .pp-btn:hover, .pp-btn.active { border-color: rgba(255, 255, 255, 0.22); color: #fff; background: var(--surface-2); }
  .pp-btn.primary.active { border-color: var(--accent-2); color: var(--accent-2); }
  .pp-drawer {
    padding: 12px 16px 14px 50px; border-top: 1px dashed var(--border-subtle);
    background: rgba(0, 0, 0, 0.22); font-size: 13.5px; color: var(--text-secondary);
  }
  .pp-drawer-label {
    font-family: 'JetBrains Mono', monospace; font-size: 10.5px; font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.08em; color: var(--accent); margin-bottom: 6px;
  }
  .pp-drawer.sol .pp-drawer-label { color: var(--accent-2); }
`;
