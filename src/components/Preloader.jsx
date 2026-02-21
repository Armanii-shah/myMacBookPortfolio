import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Preloader = ({ onComplete }) => {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + Math.random() * 18;
      });
    }, 120);

    const timer = setTimeout(() => {
      setShow(false);
      onComplete?.();
    }, 2400);

    return () => { clearTimeout(timer); clearInterval(interval); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          style={{
            position: "fixed", inset: 0, zIndex: 9999,
            background: "radial-gradient(ellipse at 50% 40%, #0f0f1a 0%, #070710 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            flexDirection: "column", gap: 32,
          }}
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: "relative" }}
          >
            {/* Spinning ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              style={{
                position: "absolute", inset: -8,
                borderRadius: "50%",
                border: "2px solid transparent",
                borderTopColor: "#6366f1",
                borderRightColor: "rgba(99,102,241,0.3)",
              }}
            />
            <div style={{
              width: 72, height: 72, borderRadius: "50%",
              background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(168,85,247,0.1))",
              border: "1px solid rgba(99,102,241,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 18, fontWeight: 700,
                background: "linear-gradient(135deg, #818cf8, #c084fc)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>SS</span>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{ textAlign: "center" }}
          >
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13, color: "rgba(255,255,255,0.5)",
              letterSpacing: 3, textTransform: "uppercase", marginBottom: 16,
            }}>
              Loading Portfolio
            </div>

            {/* Progress bar */}
            <div style={{
              width: 200, height: 2,
              background: "rgba(255,255,255,0.07)",
              borderRadius: 2, overflow: "hidden",
            }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ ease: "easeOut" }}
                style={{
                  height: "100%",
                  background: "linear-gradient(90deg, #6366f1, #a855f7, #22d3ee)",
                  borderRadius: 2,
                }}
              />
            </div>

            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 8,
            }}>
              {Math.min(Math.round(progress), 100)}%
            </div>
          </motion.div>

          {/* Dots */}
          <div style={{ display: "flex", gap: 6 }}>
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                style={{
                  width: 5, height: 5, borderRadius: "50%",
                  background: i === 0 ? "#6366f1" : i === 1 ? "#a855f7" : "#22d3ee",
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;