/* ============================================================
   MenuBar.jsx  —  macOS-style top menu bar
   • Live clock (updates every second)
   • GitHub / LinkedIn / Email links
   • Animated light ↔ dark mode toggle (top-right)
   ============================================================ */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiWifi, FiBattery, FiSearch,
  FiSun, FiMoon, FiGithub, FiLinkedin, FiMail,
} from "react-icons/fi";
import { BsApple } from "react-icons/bs";
import { LINKS } from "../constants/links";

/* small icon-link used for social icons in the bar */
const BarLink = ({ href, title, children, color }) => (
  <a
    href={href}
    target={href.startsWith("mailto") ? "_self" : "_blank"}
    rel="noopener noreferrer"
    title={title}
    style={{
      color,
      display: "flex",
      alignItems: "center",
      lineHeight: 1,
      opacity: 0.85,
      transition: "opacity 0.2s",
      textDecoration: "none",
    }}
    onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
    onMouseLeave={e => (e.currentTarget.style.opacity = "0.85")}
  >
    {children}
  </a>
);

export default function MenuBar({ t, isDark, onToggleDark }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const tick = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(tick);
  }, []);

  const timeStr = time.toLocaleTimeString("en-US", {
    hour: "numeric", minute: "2-digit",
  });
  const dayStr = time.toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric",
  });

  return (
    <motion.div
      animate={{ background: t.menuBg }}
      transition={{ duration: 0.4 }}
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        height: 28,
        zIndex: 9000,
        borderBottom: `1px solid ${t.menuBorder}`,
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 14px",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
        transition: "border-color 0.4s",
      }}
    >

      {/* ── Left: Apple logo + menus (hidden on mobile) ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
        <BsApple size={14} style={{ color: t.menuText, marginRight: 8 }} />

        {/* Menu items — hide on small screens via CSS class */}
        <div className="menu-items" style={{ display: "flex", gap: 2 }}>
          {["Finder", "File", "Edit", "View", "Go", "Window", "Help"].map(menu => (
            <span
              key={menu}
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: t.menuText,
                padding: "2px 8px",
                borderRadius: 4,
                cursor: "default",
                transition: "background 0.15s, color 0.3s",
              }}
              onMouseEnter={e => (e.target.style.background = t.menuHover)}
              onMouseLeave={e => (e.target.style.background = "transparent")}
            >
              {menu}
            </span>
          ))}
        </div>
      </div>

      {/* ── Right: social + status + toggle ── */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}>

        {/* Social links */}
        <BarLink href={LINKS.github}   title="GitHub"   color={t.menuText}><FiGithub   size={13} /></BarLink>
        <BarLink href={LINKS.linkedin} title="LinkedIn" color={t.menuText}><FiLinkedin size={13} /></BarLink>
        <BarLink href={LINKS.email}    title="Email"    color={t.menuText}><FiMail     size={13} /></BarLink>

        {/* Thin divider */}
        <div style={{
          width: 1, height: 14,
          background: t.menuText,
          opacity: 0.18,
        }} />

        {/* System status icons */}
        <FiWifi    size={13} style={{ color: t.menuText }} />
        <FiBattery size={13} style={{ color: t.menuText }} />
        <span style={{ fontSize: 12, color: t.menuText }}>79%</span>
        <FiSearch  size={13} style={{ color: t.menuText }} />

        {/* Date + time */}
        <span style={{
          fontSize: 13,
          fontWeight: 500,
          color: t.menuText,
          /* hide on very small screens */
          whiteSpace: "nowrap",
        }}
          className="menu-time"
        >
          {dayStr}&nbsp;&nbsp;{timeStr}
        </span>

        {/* ── Dark / Light toggle button ── */}
        <motion.button
          onClick={onToggleDark}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.88 }}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          style={{
            width: 26,
            height: 26,
            borderRadius: "50%",
            background: isDark
              ? "linear-gradient(135deg,#6366f1,#a855f7)"
              : "linear-gradient(135deg,#fbbf24,#f59e0b)",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: isDark
              ? "0 0 0 2px rgba(99,102,241,0.35), 0 2px 8px rgba(99,102,241,0.30)"
              : "0 0 0 2px rgba(251,191,36,0.40), 0 2px 8px rgba(251,191,36,0.30)",
            transition: "background 0.35s, box-shadow 0.35s",
            flexShrink: 0,
          }}
        >
          <AnimatePresence mode="wait">
            {isDark ? (
              <motion.span
                key="sun"
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
                style={{ display: "flex" }}
              >
                <FiSun size={13} color="#fff" />
              </motion.span>
            ) : (
              <motion.span
                key="moon"
                initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
                style={{ display: "flex" }}
              >
                <FiMoon size={12} color="#fff" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

      </div>
    </motion.div>
  );
}