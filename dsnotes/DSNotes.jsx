import React, { useEffect, useState } from "react";
import { AlgorithmLab } from "./AlgorithmLab";
import { CommandPalette, MainContent, SIDEBAR_WIDTH, Sidebar, Topbar } from "./components";
import { DATA } from "./notes";
import { PATTERNS_DATA } from "./notes/patterns";
import { GLOBAL_CSS } from "./styles";
import { PALETTE } from "./tokens";

function useGlobalStyles() {
  useEffect(() => {
    const id = "ds-notes-global";
    let style = document.getElementById(id);
    if (!style) {
      style = document.createElement("style");
      style.id = id;
      document.head.appendChild(style);
    }
    style.textContent = GLOBAL_CSS;
  }, []);
}

export default function DSNotes() {
  const [mode, setMode] = useState("notes");
  const [track, setTrack] = useState(() => {
    try {
      return localStorage.getItem("dsnotes:track") || "course";
    } catch {
      return "course";
    }
  });
  const [activeDsId, setActiveDsId] = useState(() => {
    try {
      return localStorage.getItem("dsnotes:ds") || DATA[0].id;
    } catch {
      return DATA[0].id;
    }
  });
  const [activeTabId, setActiveTabId] = useState(() => {
    try {
      return localStorage.getItem("dsnotes:tab") || DATA[0].tabs[0]?.id || "";
    } catch {
      return DATA[0].tabs[0]?.id || "";
    }
  });
  const [activeSectionId, setActiveSectionId] = useState(DATA[0].tabs[0]?.sections[0]?.id || "");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 900 : false,
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useGlobalStyles();

  const activeData = track === "patterns" ? PATTERNS_DATA : DATA;
  const activeDs = activeData.find((ds) => ds.id === activeDsId) || activeData[0];
  const activeDsIndex = Math.max(0, activeData.findIndex((ds) => ds.id === activeDs.id));
  const color = PALETTE[activeDsIndex % PALETTE.length];
  const activeTab = activeDs.tabs.find((tab) => tab.id === activeTabId) || activeDs.tabs[0];

  useEffect(() => {
    try {
      localStorage.setItem("dsnotes:track", track);
      localStorage.setItem("dsnotes:ds", activeDs.id);
      if (activeTab?.id) localStorage.setItem("dsnotes:tab", activeTab.id);
    } catch {
      // ignore storage errors
    }
  }, [track, activeDs.id, activeTab?.id]);

  // Global keyboard shortcut for Command Palette (Ctrl+K / Cmd+K or /)
  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (
        e.key === "/" &&
        !searchOpen &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen]);

  // Reading progress bar
  useEffect(() => {
    if (mode !== "notes") {
      setScrollProgress(0);
      return;
    }
    function updateProgress() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(pct);
    }
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [activeDsId, activeTabId, mode]);

  // IntersectionObserver scroll-spy for active section
  useEffect(() => {
    if (mode !== "notes") return;
    const firstId = activeTab?.sections[0]?.id || "";
    setActiveSectionId(firstId);

    const sectionEls = document.querySelectorAll("section[data-section-id]");
    if (!sectionEls.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.getAttribute("data-section-id"));
        }
      },
      { rootMargin: "-120px 0px -60% 0px", threshold: 0 },
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeDsId, activeTabId, activeTab, mode]);

  function handleTrackChange(nextTrack) {
    if (nextTrack === track) return;
    const nextList = nextTrack === "patterns" ? PATTERNS_DATA : DATA;
    setTrack(nextTrack);
    setMode("notes");
    setActiveDsId(nextList[0]?.id || "");
    setActiveTabId(nextList[0]?.tabs[0]?.id || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSelectDs(dsId) {
    const nextDs = activeData.find((ds) => ds.id === dsId);
    if (!nextDs) return;

    setMode("notes");
    if (dsId !== activeDsId) {
      setActiveDsId(dsId);
      setActiveTabId(nextDs.tabs[0]?.id || "");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleSelectTab(tabId) {
    setMode("notes");
    setActiveTabId(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.innerWidth <= 900) {
      setSidebarCollapsed(true);
    }
  }

  function handleJump(item) {
    setMode("notes");
    setActiveDsId(item.dsId);
    setActiveTabId(item.tabId);
    if (window.innerWidth <= 900) {
      setSidebarCollapsed(true);
    }

    if (item.sectionId) {
      setTimeout(() => {
        const target = document.getElementById(item.sectionId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          setActiveSectionId(item.sectionId);
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="ds-app">
      <Sidebar
        data={activeData}
        track={track}
        onTrackChange={handleTrackChange}
        activeDsId={activeDsId}
        activeTabId={activeTabId}
        activeSectionId={activeSectionId}
        collapsed={sidebarCollapsed}
        onCloseMobile={() => setSidebarCollapsed(true)}
        onSelectDs={handleSelectDs}
        onSelectTab={handleSelectTab}
      />

      <main className="ds-main" style={{ marginLeft: sidebarCollapsed ? 0 : SIDEBAR_WIDTH }}>
        <Topbar
          ds={activeDs}
          activeTab={activeTab}
          color={color}
          collapsed={sidebarCollapsed}
          mode={mode}
          track={track}
          onModeChange={(nextMode) => {
            setMode(nextMode);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
          onOpenSearch={() => setSearchOpen(true)}
          progress={scrollProgress}
        />

        {mode === "lab" ? (
          <AlgorithmLab />
        ) : (
          <MainContent
            ds={activeDs}
            color={color}
            activeTabId={activeTabId}
            activeSectionId={activeSectionId}
            onTabSelect={handleSelectTab}
          />
        )}
      </main>

      <CommandPalette
        open={searchOpen}
        data={activeData}
        onClose={() => setSearchOpen(false)}
        onJump={handleJump}
      />
    </div>
  );
}
