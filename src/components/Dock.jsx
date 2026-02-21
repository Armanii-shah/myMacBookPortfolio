/* ============================================================
   Dock.jsx  —  Bottom macOS-style dock
   • Magnification on hover (neighbouring icons scale too)
   • Tooltip labels above icons
   • Open-window dot indicator
   • Theme-aware glass background
   ============================================================ */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { APPS } from "../constants/apps";

export default function Dock({ t, openWindows, minimized, onToggle }) {
  const [hovIndex, setHovIndex] = useState(null);

  return (
    <div style={{
      position: "fixed",
      bottom: 10,
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 8000,
    }}>
      <motion.div
        animate={{
          background:  t.dockBg,
          borderColor: t.dockBorder,
          boxShadow:   t.dockShadow,
        }}
        transition={{ duration: 0.4 }}
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 8,
          padding: "8px 14px 6px",
          borderRadius: 22,
          border: "1px solid",
          backdropFilter: "blur(30px) saturate(180%)",
          WebkitBackdropFilter: "blur(30px) saturate(180%)",
        }}
      >
        {APPS.map((app, i) => {
          const isOpen = openWindows[app.id] && !minimized[app.id];

          /* magnification: closer = bigger */
          const dist  = hovIndex !== null ? Math.abs(hovIndex - i) : 99;
          const scale = dist === 0 ? 1.50
                      : dist === 1 ? 1.22
                      : dist === 2 ? 1.08
                      : 1;

          return (
            <div
              key={app.id}
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              {/* Tooltip */}
              <AnimatePresence>
                {hovIndex === i && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{   opacity: 0, y: 6 }}
                    style={{
                      position: "absolute",
                      bottom: "calc(100% + 10px)",
                      background: t.tooltipBg,
                      backdropFilter: "blur(10px)",
                      color: t.tooltipText,
                      fontSize: 11,
                      fontWeight: 500,
                      padding: "3px 10px",
                      borderRadius: 7,
                      whiteSpace: "nowrap",
                      border: `1px solid ${t.tooltipBorder}`,
                      pointerEvents: "none",
                      fontFamily: "-apple-system, sans-serif",
                    }}
                  >
                    {app.label}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Icon */}
              <motion.button
                animate={{ scale, y: scale > 1 ? -(scale - 1) * 16 : 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 26 }}
                onHoverStart={() => setHovIndex(i)}
                onHoverEnd={() => setHovIndex(null)}
                onClick={() => onToggle(app.id)}
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: app.color,
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.22)",
                  transformOrigin: "bottom center",
                }}
              >
                <app.Icon size={24} color="white" />
              </motion.button>

              {/* Open-window dot */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{   scale: 0, opacity: 0 }}
                    style={{
                      position: "absolute",
                      bottom: -7,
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
      </motion.div>
    </div>
  );
}