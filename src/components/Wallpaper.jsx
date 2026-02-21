/* ============================================================
   Wallpaper.jsx  —  Animated desktop background
   • Theme-aware gradient (light / dark)
   • Floating tech logos
   • Subtle grid overlay
   ============================================================ */

import { motion } from "framer-motion";
import { TECH_LOGOS } from "../constants/techLogos";

export default function Wallpaper({ t }) {
  return (
    <motion.div
      style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden" }}
    >
      {/* ── Base gradient — transitions smoothly on theme change ── */}
      <motion.div
        animate={{ background: t.wallBg }}
        transition={{ duration: 0.6 }}
        style={{ position: "absolute", inset: 0 }}
      />

      {/* ── Colour blobs for depth ── */}
      <motion.div
        animate={{ background: t.wallBlob1 }}
        transition={{ duration: 0.6 }}
        style={{ position: "absolute", inset: 0 }}
      />
      <motion.div
        animate={{ background: t.wallBlob2 }}
        transition={{ duration: 0.6 }}
        style={{ position: "absolute", inset: 0 }}
      />

      {/* ── Subtle grid lines ── */}
      <svg
        style={{
          position: "absolute", inset: 0,
          width: "100%", height: "100%",
          opacity: t.gridOpacity,
          pointerEvents: "none",
        }}
      >
        <defs>
          <pattern id="bg-grid" width="55" height="55" patternUnits="userSpaceOnUse">
            <path
              d="M 55 0 L 0 0 0 55"
              fill="none"
              stroke={t.gridColor}
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bg-grid)" />
      </svg>

      {/* ── Floating tech logos ── */}
      {TECH_LOGOS.map((logo, i) => (
        <motion.div
          key={logo.id}
          animate={{
            y:      [0, -14, 0],
            rotate: [logo.rot, logo.rot + 4, logo.rot],
          }}
          transition={{
            duration: 5 + i * 0.6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
          style={{
            position: "absolute",
            left: logo.x,
            top: logo.y,
            width: logo.size,
            height: logo.size,
            opacity: t.logoOpacity,
            pointerEvents: "none",
            filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.15))",
            /* Hide logos that would sit behind the sidebar on mobile */
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill={logo.color}
            style={{ width: "100%", height: "100%" }}
          >
            <path d={logo.path} />
          </svg>
        </motion.div>
      ))}
    </motion.div>
  );
}