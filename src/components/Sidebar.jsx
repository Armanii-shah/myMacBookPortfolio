/* ============================================================
   Sidebar.jsx  —  Left sidebar icon column  (desktop only)
   Hidden on mobile — replaced by bottom drawer / dock there.
   ============================================================ */

import { motion } from "framer-motion";
import { APPS } from "../constants/apps";

/* Single icon + label */
function SidebarIcon({ app, isActive, t, onClick }) {
  return (
    <motion.div
      whileHover={{ scale: 1.08, x: 4 }}
      whileTap={{ scale: 0.93 }}
      onClick={onClick}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 5,
        cursor: "pointer",
      }}
    >
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: 14,
          background: app.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: isActive
            ? `0 0 0 3px ${app.color}55, 0 6px 16px rgba(0,0,0,0.25)`
            : "0 4px 12px rgba(0,0,0,0.20)",
          transition: "box-shadow 0.25s",
        }}
      >
        <app.Icon size={22} color="white" />
      </div>

      <span
        style={{
          fontSize: 11,
          fontWeight: 500,
          textAlign: "center",
          color: t.sideLabel,
          fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
          textShadow: t.sideShadow,
          transition: "color 0.3s, text-shadow 0.3s",
          lineHeight: 1.2,
        }}
      >
        {app.label}
      </span>
    </motion.div>
  );
}

export default function Sidebar({ t, activeId, onOpen }) {
  return (
    /*
      Hidden on screens < 768px via inline className
      The CSS for `.sidebar` is in index.css
    */
    <div
      className="sidebar"
      style={{
        position: "fixed",
        left: 18,
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        zIndex: 100,
      }}
    >
      {APPS.map(app => (
        <SidebarIcon
          key={app.id}
          app={app}
          t={t}
          isActive={activeId === app.id}
          onClick={() => onOpen(app.id)}
        />
      ))}
    </div>
  );
}