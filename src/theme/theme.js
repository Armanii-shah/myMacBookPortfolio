/* ============================================================
   theme.js  —  ALL color tokens for light & dark mode
   Every component imports `useTheme` and reads from here.
   To change a color — edit it ONCE here, done everywhere.
   ============================================================ */

export const THEME = {

  light: {
    // ── Wallpaper ──────────────────────────────────────────
    wallBg:      "linear-gradient(145deg,#d8e6f3 0%,#c5d8ec 25%,#d5e0f0 55%,#e0d5f0 80%,#f0d5e8 100%)",
    wallBlob1:   "radial-gradient(ellipse 55% 45% at 25% 35%, rgba(170,195,240,0.55) 0%, transparent 70%)",
    wallBlob2:   "radial-gradient(ellipse 50% 40% at 78% 68%, rgba(195,170,245,0.40) 0%, transparent 70%)",
    logoOpacity: 0.22,
    gridColor:   "#4455a0",
    gridOpacity: 0.06,

    // ── Menu bar ───────────────────────────────────────────
    menuBg:     "rgba(210,222,237,0.82)",
    menuBorder: "rgba(255,255,255,0.60)",
    menuText:   "#1a1a2e",
    menuHover:  "rgba(0,0,0,0.08)",

    // ── Sidebar labels ─────────────────────────────────────
    sideLabel:  "#1a1a2e",
    sideShadow: "0 1px 3px rgba(255,255,255,0.9)",

    // ── Dock ───────────────────────────────────────────────
    dockBg:     "rgba(215,228,245,0.62)",
    dockBorder: "rgba(255,255,255,0.72)",
    dockShadow: "0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.85)",

    // ── Window ─────────────────────────────────────────────
    winTitleFocused:   "linear-gradient(180deg,#f2f2f2 0%,#e8e8e8 100%)",
    winTitleUnfocused: "linear-gradient(180deg,#ebebeb 0%,#e2e2e2 100%)",
    winTitleBorder:    "rgba(0,0,0,0.12)",
    winTitleText:      "#1a1a1a",
    winTitleTextDim:   "#999",
    winContentBg:      "#ffffff",
    winShadow:         "0 24px 60px rgba(0,0,0,0.22), 0 0 0 0.5px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.7)",

    // ── Hero ───────────────────────────────────────────────
    heroBadgeBg:     "rgba(255,255,255,0.55)",
    heroBadgeBorder: "rgba(255,255,255,0.75)",
    heroBadgeText:   "#333",
    heroSubText:     "#4a5568",
    heroTextShadow:  "0 1px 2px rgba(255,255,255,0.5)",

    // ── Tooltip ────────────────────────────────────────────
    tooltipBg:     "rgba(20,20,30,0.88)",
    tooltipBorder: "rgba(255,255,255,0.12)",
    tooltipText:   "rgba(255,255,255,0.92)",

    // ── Toast ──────────────────────────────────────────────
    toastBg:     "rgba(255,255,255,0.95)",
    toastColor:  "#1a1a2e",
    toastBorder: "rgba(0,0,0,0.10)",

    // ── Mobile drawer ──────────────────────────────────────
    drawerBg:     "rgba(240,245,255,0.97)",
    drawerBorder: "rgba(0,0,0,0.08)",
  },

  dark: {
    wallBg:      "linear-gradient(145deg,#080810 0%,#0c1020 35%,#110c1e 65%,#080810 100%)",
    wallBlob1:   "radial-gradient(ellipse 55% 45% at 25% 35%, rgba(99,102,241,0.12) 0%, transparent 70%)",
    wallBlob2:   "radial-gradient(ellipse 50% 40% at 78% 68%, rgba(168,85,247,0.10) 0%, transparent 70%)",
    logoOpacity: 0.13,
    gridColor:   "#6366f1",
    gridOpacity: 0.04,

    menuBg:     "rgba(10,10,18,0.92)",
    menuBorder: "rgba(255,255,255,0.07)",
    menuText:   "rgba(255,255,255,0.88)",
    menuHover:  "rgba(255,255,255,0.10)",

    sideLabel:  "rgba(255,255,255,0.75)",
    sideShadow: "0 1px 4px rgba(0,0,0,0.7)",

    dockBg:     "rgba(255,255,255,0.07)",
    dockBorder: "rgba(255,255,255,0.13)",
    dockShadow: "0 8px 32px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.07)",

    winTitleFocused:   "rgba(26,26,38,0.99)",
    winTitleUnfocused: "rgba(18,18,28,0.96)",
    winTitleBorder:    "rgba(255,255,255,0.07)",
    winTitleText:      "rgba(255,255,255,0.88)",
    winTitleTextDim:   "rgba(255,255,255,0.35)",
    winContentBg:      "rgb(12,12,20)",
    winShadow:         "0 32px 80px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.07), inset 0 1px 0 rgba(255,255,255,0.04)",

    heroBadgeBg:     "rgba(255,255,255,0.08)",
    heroBadgeBorder: "rgba(255,255,255,0.16)",
    heroBadgeText:   "rgba(255,255,255,0.85)",
    heroSubText:     "rgba(255,255,255,0.50)",
    heroTextShadow:  "none",

    tooltipBg:     "rgba(20,20,30,0.94)",
    tooltipBorder: "rgba(255,255,255,0.12)",
    tooltipText:   "rgba(255,255,255,0.92)",

    toastBg:     "rgba(20,20,32,0.96)",
    toastColor:  "rgba(255,255,255,0.90)",
    toastBorder: "rgba(255,255,255,0.09)",

    drawerBg:     "rgba(14,14,22,0.98)",
    drawerBorder: "rgba(255,255,255,0.08)",
  },
};