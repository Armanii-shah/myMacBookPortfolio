/* ============================================================
   App.jsx  —  Root component  (Shah Sawar Portfolio)

   This file only handles:
     1. Theme state (light / dark)
     2. Window open / close / minimise state
     3. Layout assembly — imports everything else

   All logic, colors, data live in their own files.
   ============================================================ */

import { useState, useCallback } from "react";
import { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

// ── Theme ──────────────────────────────────────────────────
import { THEME } from "./theme/theme";

// ── Constants ─────────────────────────────────────────────
import { APPS } from "./constants/apps";

// ── Layout components ─────────────────────────────────────
import Preloader    from "./components/Preloader";
import Wallpaper    from "./components/Wallpaper";
import MenuBar      from "./components/MenuBar";
import Sidebar      from "./components/Sidebar";
import Dock         from "./components/Dock";
import MobileNav    from "./components/MobileNav";
import DesktopHero  from "./components/DesktopHero";
import MacOSWindow  from "./components/MacOSWindow";

// ── Window content components ─────────────────────────────
import About    from "./components/About-Exact.jsx";
import Projects from "./components/Projects";
import Skills   from "./components/Skills";
import Terminal from "./components/Terminal";
import Contact  from "./components/Contact";

// ── Map window id → content component ────────────────────
const CONTENT = {
  about:    <About    />,
  projects: <Projects />,
  skills:   <Skills   />,
  terminal: <Terminal />,
  contact:  <Contact  />,
};

// ─────────────────────────────────────────────────────────
export default function App() {
  /* Loading screen */
  const [loading, setLoading] = useState(true);

  /* Dark / light mode */
  const [isDark, setIsDark] = useState(false);

  /* Window state */
  const [openWins,   setOpenWins]   = useState({});
  const [minimized,  setMinimized]  = useState({});
  const [focused,    setFocused]    = useState(null);
  const [activeIcon, setActiveIcon] = useState(null);

  /* Resolved theme tokens */
  const t = isDark ? THEME.dark : THEME.light;

  // ── Window helpers ──────────────────────────────────────
  const openWindow = useCallback(id => {
    setOpenWins(p  => ({ ...p, [id]: true  }));
    setMinimized(p => ({ ...p, [id]: false }));
    setFocused(id);
    setActiveIcon(id);
  }, []);

  const closeWindow = useCallback(id => {
    setOpenWins(p  => ({ ...p, [id]: false }));
    setActiveIcon(prev => prev === id ? null : prev);
  }, []);

  const minimizeWindow = useCallback(id => {
    setMinimized(p => ({ ...p, [id]: true }));
  }, []);

  const toggleWindow = useCallback(id => {
    if (openWins[id] && !minimized[id]) minimizeWindow(id);
    else openWindow(id);
  }, [openWins, minimized, openWindow, minimizeWindow]);

  // ── Render ──────────────────────────────────────────────
  return (
    <>
      {/* Preloader */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Preloader onComplete={() => setLoading(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop */}
      {!loading && (
        <div style={{ position: "fixed", inset: 0, overflow: "hidden" }}>

          {/* Layer 1 — Wallpaper (z: 0) */}
          <Wallpaper t={t} />

          {/* Layer 2 — Menu bar (z: 9000) */}
          <MenuBar
            t={t}
            isDark={isDark}
            onToggleDark={() => setIsDark(v => !v)}
          />

          {/* Layer 3 — Desktop hero, centred (z: 10) */}
          <DesktopHero t={t} />

          {/* Layer 4 — Left sidebar, desktop only (z: 100) */}
          <Sidebar
            t={t}
            activeId={activeIcon}
            onOpen={openWindow}
          />

          {/* Layer 5 — Windows (z: 200+) */}
          {APPS.map(app => (
            <MacOSWindow
              key={app.id}
              id={app.id}
              title={app.label}
              t={t}
              isDark={isDark}
              isOpen={openWins[app.id] && !minimized[app.id]}
              isFocused={focused === app.id}
              onClose={() => closeWindow(app.id)}
              onMinimize={() => minimizeWindow(app.id)}
              onFocus={setFocused}
            >
              {CONTENT[app.id]}
            </MacOSWindow>
          ))}

          {/* Layer 6 — Bottom dock, desktop (z: 8000) */}
          <Dock
            t={t}
            openWindows={openWins}
            minimized={minimized}
            onToggle={toggleWindow}
          />

          {/* Layer 6b — Mobile nav bar (z: 8000, mobile only) */}
          <MobileNav
            t={t}
            openWindows={openWins}
            minimized={minimized}
            onToggle={toggleWindow}
          />

          {/* Toast notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background:   t.toastBg,
                color:        t.toastColor,
                border:       `1px solid ${t.toastBorder}`,
                borderRadius: 12,
                fontSize:     13,
                fontFamily:   "-apple-system, sans-serif",
                boxShadow:    "0 8px 24px rgba(0,0,0,0.15)",
              },
            }}
          />

        </div>
      )}
    </>
  );
}