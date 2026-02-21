/* ============================================================
   DesktopHero.jsx  —  Centred desktop hero content
   • Profile photo with spinning gradient ring
   • "Available" status badge
   • Resume / GitHub / LinkedIn buttons
   • Fully theme-aware
   ============================================================ */

import { motion } from "framer-motion";
import { FiDownload, FiGithub, FiLinkedin } from "react-icons/fi";
import { LINKS, PERSON } from "../constants/links";

export default function DesktopHero({ t }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 28,
        paddingBottom: 80,
        pointerEvents: "none",
        /* On mobile shift right to clear sidebar */
        paddingLeft: 0,
      }}
    >
      <div style={{ textAlign: "center", pointerEvents: "auto" }}>

        {/* ── Profile photo ── */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1,   opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 240, damping: 20 }}
          style={{ display: "inline-block", marginBottom: 18, position: "relative" }}
        >
          {/* Spinning gradient ring */}
          <div style={{
            position: "absolute",
            inset: -6,
            borderRadius: "50%",
            background: "conic-gradient(from 0deg, #6366f1, #a855f7, #22d3ee, #6366f1)",
            opacity: 0.65,
            filter: "blur(6px)",
            animation: "ring-spin 8s linear infinite",
          }} />

          {/* Avatar circle */}
          <div style={{
            width: 140,
            height: 140,
            borderRadius: "50%",
            overflow: "hidden",
            border: "4px solid rgba(255,255,255,0.85)",
            boxShadow: "0 8px 30px rgba(0,0,0,0.22)",
            position: "relative",
            zIndex: 1,
            background: "linear-gradient(135deg, #c8d8f0, #e0c8f0)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 56,
          }}>
            <img
              src={PERSON.avatar}
              alt={PERSON.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={e => { e.target.style.display = "none"; }}
            />
            {/* Fallback emoji if image fails */}
            <span style={{ position: "absolute" }}></span>
          </div>
        </motion.div>

        {/* ── Available badge ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          style={{ marginBottom: 10 }}
        >
          <span style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 16px",
            borderRadius: 9999,
            background: t.heroBadgeBg,
            border: `1px solid ${t.heroBadgeBorder}`,
            backdropFilter: "blur(10px)",
            fontSize: 14,
            fontWeight: 500,
            color: t.heroBadgeText,
            boxShadow: "0 2px 8px rgba(0,0,0,0.10)",
            fontFamily: "-apple-system, sans-serif",
            transition: "all 0.4s",
          }}>
            {/* Pulsing green dot */}
            <span style={{
              width: 7, height: 7,
              borderRadius: "50%",
              background: "#22c55e",
              boxShadow: "0 0 6px #22c55e",
              animation: "pulse-dot 2s ease-in-out infinite",
            }} />
            {PERSON.status}
          </span>
        </motion.div>

        {/* ── Tagline ── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          style={{
            fontSize: 15,
            color: t.heroSubText,
            marginBottom: 24,
            maxWidth: 440,
            fontFamily: "-apple-system, sans-serif",
            lineHeight: 1.65,
            textShadow: t.heroTextShadow,
            transition: "color 0.4s",
            padding: "0 16px",
          }}
        >
          {PERSON.tagline}
        </motion.p>

        {/* ── CTA buttons ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          style={{
            display: "flex",
            gap: 10,
            justifyContent: "center",
            flexWrap: "wrap",
            padding: "0 16px",
          }}
        >
          {/* Resume */}
          <motion.a
            href={LINKS.resume}
            download
            whileHover={{ scale: 1.05, boxShadow: "0 8px 28px rgba(168,85,247,0.50)" }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "10px 20px",
              borderRadius: 10,
              background: "linear-gradient(135deg, #a855f7, #ec4899)",
              color: "#fff",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
              boxShadow: "0 4px 20px rgba(168,85,247,0.35)",
              fontFamily: "-apple-system, sans-serif",
              whiteSpace: "nowrap",
            }}
          >
            My Resume <FiDownload size={15} />
          </motion.a>

          {/* GitHub */}
          <motion.a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "10px 18px",
              borderRadius: 10,
              background: t.heroBadgeBg,
              border: `1px solid ${t.heroBadgeBorder}`,
              color: t.heroBadgeText,
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
              fontFamily: "-apple-system, sans-serif",
              backdropFilter: "blur(8px)",
              transition: "all 0.4s",
              whiteSpace: "nowrap",
            }}
          >
            <FiGithub size={15} /> GitHub
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "10px 18px",
              borderRadius: 10,
              background: "rgba(10,102,194,0.12)",
              border: "1px solid rgba(10,102,194,0.32)",
              color: "#0a66c2",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
              fontFamily: "-apple-system, sans-serif",
              whiteSpace: "nowrap",
            }}
          >
            <FiLinkedin size={15} /> LinkedIn
          </motion.a>
        </motion.div>

      </div>

      {/* Keyframe styles for ring spin and pulse */}
      <style>{`
        @keyframes ring-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.6; transform: scale(0.8); }
        }
      `}</style>
    </div>
  );
}