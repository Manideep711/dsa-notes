import React, { useEffect, useMemo, useRef, useState } from "react";
import { PALETTE, tokens } from "./tokens";

export const SIDEBAR_WIDTH = 268;

function countSections(ds) {
  return ds.tabs.reduce((sum, tab) => sum + tab.sections.length, 0);
}

function SidebarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18" />
    </svg>
  );
}

function SearchIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function ChevronRight({ rotated }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        color: tokens.muted,
        transform: rotated ? "rotate(90deg)" : "rotate(0deg)",
        transition: "transform 0.15s ease",
        flexShrink: 0,
      }}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function SidebarDSNode({ ds, color, active, activeTabId, activeSectionId, onSelectDs, onSelectTab }) {
  const [open, setOpen] = useState(active);

  useEffect(() => {
    if (active) setOpen(true);
  }, [active]);

  return (
    <div style={{ marginBottom: 4 }}>
      <button
        className="ds-node-row"
        onClick={() => {
          setOpen((value) => !value);
          onSelectDs(ds.id);
        }}
        style={{
          color: active ? tokens.text : tokens.textSecondary,
          background: active ? "rgba(255, 255, 255, 0.05)" : "transparent",
          borderColor: active ? "rgba(255, 255, 255, 0.08)" : "transparent",
        }}
      >
        <span className="ds-node-icon" style={{ background: `${color}1f`, color, border: `1px solid ${color}33` }}>
          {ds.abbr}
        </span>
        <span style={{ flex: 1 }}>{ds.label}</span>
        <ChevronRight rotated={open} />
      </button>

      {open && (
        <div className="ds-node-children">
          {ds.tabs.map((tab) => {
            const tabActive = active && activeTabId === tab.id;
            return (
              <div key={tab.id}>
                <button
                  className="ds-tab-link"
                  onClick={() => {
                    onSelectDs(ds.id);
                    onSelectTab(tab.id);
                  }}
                  style={{
                    color: tabActive ? tokens.text : tokens.muted,
                    background: tabActive ? "rgba(255, 255, 255, 0.04)" : "transparent",
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: tab.colorVar,
                      opacity: tabActive ? 1 : 0.45,
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {tab.label}
                  </span>
                </button>

                {tabActive &&
                  tab.sections.map((section) => {
                    const isSectionActive = activeSectionId === section.id;
                    return (
                      <a
                        className={`ds-section-link${isSectionActive ? " is-active" : ""}`}
                        key={section.id}
                        href={`#${section.id}`}
                        style={isSectionActive ? { color: tab.colorVar } : undefined}
                      >
                        {section.navLabel}
                      </a>
                    );
                  })}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function Sidebar({
  data,
  track = "course",
  onTrackChange,
  activeDsId,
  activeTabId,
  activeSectionId,
  collapsed,
  onCloseMobile,
  onSelectDs,
  onSelectTab,
}) {
  return (
    <>
      <div className={`ds-backdrop${!collapsed ? " open" : ""}`} onClick={onCloseMobile} />

      <nav
        className="ds-sidebar"
        style={{ transform: collapsed ? `translateX(-${SIDEBAR_WIDTH}px)` : "translateX(0)" }}
        aria-label="Primary navigation"
      >
        <div className="ds-sidebar-header">
          <div className="ds-brand-row">
            <div className="ds-brand-mark">DS</div>
            <div>
              <div className="ds-brand">DS &amp; Algo Hub</div>
              <div className="ds-overline">Reference Notes</div>
            </div>
          </div>

          {onTrackChange && (
            <div
              className="ds-mode-switch"
              role="tablist"
              aria-label="Curriculum track"
              style={{ marginTop: 12, width: "100%", display: "flex" }}
            >
              <button
                className={`ds-mode-btn${track === "course" ? " active" : ""}`}
                style={{ flex: 1, textAlign: "center" }}
                onClick={() => onTrackChange("course")}
                role="tab"
                aria-selected={track === "course"}
              >
                Course (19)
              </button>
              <button
                className={`ds-mode-btn${track === "patterns" ? " active" : ""}`}
                style={{ flex: 1, textAlign: "center" }}
                onClick={() => onTrackChange("patterns")}
                role="tab"
                aria-selected={track === "patterns"}
              >
                25 Patterns
              </button>
            </div>
          )}
        </div>

        <div className="ds-sidebar-body">
          <div className="ds-sidebar-group-label">
            {track === "patterns" ? "Pattern Revision (25)" : "Data Structures"}
          </div>
          {data.map((ds, index) => (
            <SidebarDSNode
              key={ds.id}
              ds={ds}
              color={PALETTE[index % PALETTE.length]}
              active={ds.id === activeDsId}
              activeTabId={activeTabId}
              activeSectionId={activeSectionId}
              onSelectDs={onSelectDs}
              onSelectTab={onSelectTab}
            />
          ))}
        </div>
      </nav>
    </>
  );
}

export function Topbar({
  ds,
  activeTab,
  color,
  collapsed,
  mode,
  track = "course",
  onModeChange,
  onToggleSidebar,
  onOpenSearch,
  progress,
}) {
  return (
    <>
      <div className="ds-topbar">
        <div className="ds-topbar-left">
          <button
            className="ds-icon-btn"
            aria-label={collapsed ? "Open sidebar" : "Close sidebar"}
            title={collapsed ? "Open sidebar" : "Close sidebar"}
            onClick={onToggleSidebar}
          >
            <SidebarIcon />
          </button>

          <div className="ds-breadcrumb">
            {mode === "lab" ? (
              <span className="ds-breadcrumb-current">Algorithm Lab</span>
            ) : (
              <>
                <span>{track === "patterns" ? "25 Patterns" : "Notes"}</span>
                <span className="ds-breadcrumb-sep">/</span>
                <span style={{ color, fontWeight: 500 }}>{ds.label}</span>
                {activeTab && (
                  <>
                    <span className="ds-breadcrumb-sep">/</span>
                    <span className="ds-breadcrumb-current">{activeTab.label}</span>
                  </>
                )}
              </>
            )}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="ds-mode-switch" role="tablist" aria-label="View mode">
            <button
              className={`ds-mode-btn${mode === "notes" ? " active" : ""}`}
              onClick={() => onModeChange("notes")}
              role="tab"
              aria-selected={mode === "notes"}
            >
              Notes
            </button>
            <button
              className={`ds-mode-btn${mode === "lab" ? " active" : ""}`}
              onClick={() => onModeChange("lab")}
              role="tab"
              aria-selected={mode === "lab"}
            >
              Algorithm Lab
            </button>
          </div>

          <button className="ds-search-trigger" onClick={onOpenSearch} aria-label="Search notes">
            <SearchIcon size={13} />
            <span>Search...</span>
            <kbd className="ds-kbd">Ctrl K</kbd>
          </button>
        </div>
      </div>

      {mode === "notes" && (
        <div className="ds-progress-track">
          <div
            className="ds-progress-bar"
            style={{ width: `${progress}%`, background: activeTab?.colorVar || color }}
          />
        </div>
      )}
    </>
  );
}

function TabStrip({ tabs, activeTabId, onSelect }) {
  return (
    <div className="ds-tabs" role="tablist">
      {tabs.map((tab) => {
        const active = tab.id === activeTabId;
        return (
          <button
            className="ds-tab-button"
            role="tab"
            aria-selected={active}
            key={tab.id}
            onClick={() => onSelect(tab.id)}
            style={{
              color: active ? tokens.text : undefined,
              borderBottomColor: active ? tab.colorVar : "transparent",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: tab.colorVar,
                opacity: active ? 1 : 0.35,
              }}
            />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

function Section({ section }) {
  return (
    <section id={section.id} data-section-id={section.id} style={{ marginBottom: 52, scrollMarginTop: 118 }}>
      <div className="section-label" style={{ color: section.labelColor }}>
        {section.labelText}
      </div>
      <h2 className="ds-h2">{section.title}</h2>
      {section.render()}
    </section>
  );
}

function DSHeader({ ds, color }) {
  const sectionCount = useMemo(() => countSections(ds), [ds]);

  return (
    <header className="ds-header" style={{ "--active-color": color }}>
      <div className="ds-kicker">
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: color }} />
        Data Structures &amp; Algorithms
      </div>
      <h1 className="ds-title">{ds.label}</h1>
      <p className="ds-summary">{ds.description}</p>
      <div className="ds-stats">
        <span>{ds.tabs.length} topics</span>
        <span className="ds-stat-dot" />
        <span>{sectionCount} sections</span>
      </div>
    </header>
  );
}

function TableOfContents({ sections, activeSectionId, accentColor }) {
  if (!sections.length) return null;

  return (
    <aside className="ds-toc" aria-label="On this page">
      <div className="ds-toc-title">On this page</div>
      {sections.map((section) => {
        const isActive = activeSectionId === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`ds-toc-link${isActive ? " active" : ""}`}
            style={isActive ? { color: accentColor } : undefined}
          >
            {section.navLabel}
          </a>
        );
      })}
    </aside>
  );
}

function TabPager({ tabs, activeTabId, onSelect }) {
  const idx = tabs.findIndex((t) => t.id === activeTabId);
  if (idx === -1) return null;

  const prev = idx > 0 ? tabs[idx - 1] : null;
  const next = idx < tabs.length - 1 ? tabs[idx + 1] : null;
  if (!prev && !next) return null;

  return (
    <div className="ds-pager">
      {prev ? (
        <button className="ds-pager-btn" onClick={() => onSelect(prev.id)}>
          <span className="ds-pager-dir">← Previous</span>
          <span className="ds-pager-label">{prev.label}</span>
        </button>
      ) : (
        <div />
      )}
      {next && (
        <button className="ds-pager-btn next" onClick={() => onSelect(next.id)}>
          <span className="ds-pager-dir">Next →</span>
          <span className="ds-pager-label">{next.label}</span>
        </button>
      )}
    </div>
  );
}

function useCodeCopyButtons(containerRef, depKey) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const pres = root.querySelectorAll("pre.ds-pre");
    const cleanups = [];

    pres.forEach((pre) => {
      if (pre.querySelector(".ds-copy-btn")) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ds-copy-btn";
      btn.textContent = "Copy";

      const handleClick = async () => {
        // Clone without the copy button so we only copy code text
        const clone = pre.cloneNode(true);
        clone.querySelectorAll(".ds-copy-btn").forEach((el) => el.remove());
        const text = clone.innerText || clone.textContent || "";

        try {
          await navigator.clipboard.writeText(text.trimEnd());
          btn.textContent = "Copied";
          btn.classList.add("copied");
          setTimeout(() => {
            btn.textContent = "Copy";
            btn.classList.remove("copied");
          }, 1500);
        } catch {
          btn.textContent = "Failed";
          setTimeout(() => {
            btn.textContent = "Copy";
          }, 1500);
        }
      };

      btn.addEventListener("click", handleClick);
      pre.appendChild(btn);
      cleanups.push(() => {
        btn.removeEventListener("click", handleClick);
        btn.remove();
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [containerRef, depKey]);
}

export function MainContent({ ds, color, activeTabId, activeSectionId, onTabSelect }) {
  const activeTab = ds.tabs.find((tab) => tab.id === activeTabId) || ds.tabs[0];
  const contentRef = useRef(null);

  useCodeCopyButtons(contentRef, `${ds.id}-${activeTab?.id}`);

  if (!activeTab) {
    return (
      <div className="ds-document">
        <DSHeader ds={ds} color={color} />
        <div className="ds-empty">No tabs have been added for this note yet.</div>
      </div>
    );
  }

  return (
    <div className="ds-document">
      <DSHeader ds={ds} color={color} />
      <TabStrip tabs={ds.tabs} activeTabId={activeTab.id} onSelect={onTabSelect} />

      <div key={activeTab.id} className="ds-body-grid fade-in" ref={contentRef}>
        <div className="ds-content">
          {activeTab.sections.map((section, index) => (
            <div key={section.id}>
              <Section section={section} />
              {index < activeTab.sections.length - 1 && <div className="divider" />}
            </div>
          ))}

          <TabPager tabs={ds.tabs} activeTabId={activeTab.id} onSelect={onTabSelect} />
        </div>

        <TableOfContents
          sections={activeTab.sections}
          activeSectionId={activeSectionId}
          accentColor={activeTab.colorVar || color}
        />
      </div>
    </div>
  );
}

export function CommandPalette({ open, data, onClose, onJump }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const list = [];
    data.forEach((ds, index) => {
      const dsColor = PALETTE[index % PALETTE.length];
      ds.tabs.forEach((tab) => {
        list.push({
          key: `${ds.id}-${tab.id}`,
          dsId: ds.id,
          tabId: tab.id,
          sectionId: null,
          title: tab.label,
          subtitle: ds.label,
          color: tab.colorVar || dsColor,
        });
        tab.sections.forEach((section) => {
          list.push({
            key: `${ds.id}-${tab.id}-${section.id}`,
            dsId: ds.id,
            tabId: tab.id,
            sectionId: section.id,
            title: section.title,
            subtitle: `${ds.label} / ${tab.label}`,
            color: tab.colorVar || dsColor,
            navLabel: section.navLabel,
          });
        });
      });
    });
    return list;
  }, [data]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 20);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          (item.navLabel && item.navLabel.toLowerCase().includes(q)),
      )
      .slice(0, 24);
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!open) return null;

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      onJump(filtered[selectedIndex]);
      onClose();
    }
  }

  return (
    <div className="ds-cmd-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search notes">
      <div className="ds-cmd-dialog" onClick={(e) => e.stopPropagation()} onKeyDown={handleKeyDown}>
        <div className="ds-cmd-input-wrap">
          <SearchIcon size={16} />
          <input
            ref={inputRef}
            className="ds-cmd-input"
            placeholder="Jump to any topic, pattern, or section..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd className="ds-kbd">ESC</kbd>
        </div>

        <div className="ds-cmd-list">
          {filtered.length === 0 ? (
            <div className="ds-cmd-empty">No matching notes found for "{query}".</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.key}
                className={`ds-cmd-item${idx === selectedIndex ? " selected" : ""}`}
                onClick={() => {
                  onJump(item);
                  onClose();
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: item.color,
                      flexShrink: 0,
                    }}
                  />
                  <span className="ds-cmd-item-title" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {item.title}
                  </span>
                </div>
                <span className="ds-cmd-item-sub" style={{ flexShrink: 0 }}>
                  {item.subtitle}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
