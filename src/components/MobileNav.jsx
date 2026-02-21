/* ============================================================
   MobileNav.jsx  —  Mobile navigation bottom drawer
   Shown only on screens < 768px.
   Tap an icon to open its window (full-screen on mobile).
   ============================================================ */

import { motion, AnimatePresence } from "framer-motion";
import { APPS } from "../constants/apps";

export default function MobileNav({ t, openWindows, minimized, onToggle }) {
  return (
    <div
      className="mobile-nav"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 8000,
        padding: "10px 0 max(10px, env(safe-area-inset-bottom))",
        background: t.dockBg,
        backdropFilter: "blur(24px) saturate(180%)",
        WebkitBackdropFilter: "blur(24px) saturate(180%)",
        borderTop: `1px solid ${t.dockBorder}`,
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        transition: "background 0.4s, border-color 0.4s",
      }}
    >
      {APPS.map(app => {
        const isOpen = openWindows[app.id] && !minimized[app.id];
        return (
          <div
            key={app.id}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              position: "relative",
            }}
          >
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => onToggle(app.id)}
              style={{
                width: 50,
                height: 50,
                borderRadius: 14,
                background: app.color,
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: isOpen
                  ? `0 0 0 2.5px ${app.color}66, 0 4px 14px rgba(0,0,0,0.25)`
                  : "0 4px 12px rgba(0,0,0,0.2)",
                transition: "box-shadow 0.2s",
              }}
            >
              <app.Icon size={22} color="white" />
            </motion.button>

            <span style={{
              fontSize: 10,
              fontWeight: 500,
              color: t.sideLabel,
              fontFamily: "-apple-system, sans-serif",
              transition: "color 0.3s",
            }}>
              {app.label}
            </span>

            {/* Open dot */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{   scale: 0 }}
                  style={{
                    position: "absolute",
                    bottom: -2,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "rgba(99,102,241,0.85)",
                  }}
                />
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}