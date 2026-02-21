/* ============================================================
   TrafficLight.jsx  —  macOS window control buttons
   Red = close  |  Yellow = minimise  |  Green = maximise
   ============================================================ */

import { useState } from "react";
import { motion } from "framer-motion";

export default function TrafficLight({ bg, hoverChar, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.88 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={e => { e.stopPropagation(); onClick?.(); }}
      style={{
        width: 13,
        height: 13,
        borderRadius: "50%",
        background: bg,
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 8,
        fontWeight: 900,
        color: "rgba(0,0,0,0.55)",
        lineHeight: 1,
        flexShrink: 0,
      }}
    >
      {hovered ? hoverChar : ""}
    </motion.button>
  );
}