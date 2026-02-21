/* ============================================================
   MacOSWindow.jsx  —  Draggable macOS-style window
   Passes isDark prop to children so they can theme themselves
   ============================================================ */

import { useState, useRef, cloneElement, Children } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TrafficLight from "./TrafficLight";
import { WIN_CFG, bumpZ } from "../constants/windowConfig";

export default function MacOSWindow({
  id, title, t, isDark,
  isOpen, isFocused,
  onClose, onMinimize, onFocus,
  children,
}) {
  const cfg      = WIN_CFG[id] || { w: 640, h: 560, x: 200, y: 52 };
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  const [pos, setPos]       = useState({ x: cfg.x + Math.random() * 30, y: cfg.y });
  const [z, setZ]           = useState(200);
  const [maximized, setMax] = useState(false);

  const dragging = useRef(false);
  const offset   = useRef({ x: 0, y: 0 });

  const onTitleMouseDown = e => {
    if (maximized || isMobile || e.target.dataset.ctrl) return;
    dragging.current = true;
    offset.current   = { x: e.clientX - pos.x, y: e.clientY - pos.y };
    setZ(bumpZ());
    onFocus(id);

    const onMove = ev => {
      if (!dragging.current) return;
      setPos({ x: ev.clientX - offset.current.x, y: Math.max(28, ev.clientY - offset.current.y) });
    };
    const onUp = () => {
      dragging.current = false;
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  };

  const isFullScreen = maximized || isMobile;

  // Inject isDark into every direct child component
  const themedChildren = Children.map(children, child => {
    if (!child) return child;
    try { return cloneElement(child, { isDark }); }
    catch { return child; }
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key={id}
          initial={{ opacity: 0, scale: 0.88, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.90, y: 16 }}
          transition={{ type: "spring", stiffness: 340, damping: 28 }}
          onMouseDown={() => { setZ(bumpZ()); onFocus(id); }}
          style={{
            position: "fixed",
            left:   isFullScreen ? 0 : pos.x,
            top:    isFullScreen ? 28 : pos.y,
            width:  isFullScreen ? "100vw" : cfg.w,
            height: isFullScreen ? "calc(100vh - 28px)" : cfg.h,
            zIndex: z,
            borderRadius: isFullScreen ? 0 : 12,
            overflow: "hidden",
            boxShadow: t.winShadow,
          }}
        >
          {/* ── Title bar ── */}
          <motion.div
            onMouseDown={onTitleMouseDown}
            animate={{ background: isFocused ? t.winTitleFocused : t.winTitleUnfocused }}
            transition={{ duration: 0.3 }}
            style={{
              height: 40,
              borderBottom: `1px solid ${t.winTitleBorder}`,
              display: "flex", alignItems: "center",
              padding: "0 14px",
              cursor: isMobile ? "default" : "grab",
              userSelect: "none", position: "relative",
            }}
          >
            <div data-ctrl="true" style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <TrafficLight bg="#ff5f57" hoverChar="✕" onClick={onClose} />
              <TrafficLight bg="#febc2e" hoverChar="−" onClick={onMinimize} />
              <TrafficLight bg="#28c840" hoverChar="⤢" onClick={() => !isMobile && setMax(v => !v)} />
            </div>
            <div style={{
              position: "absolute", left: "50%", transform: "translateX(-50%)",
              fontSize: 13, fontWeight: 500, pointerEvents: "none",
              color: isFocused ? t.winTitleText : t.winTitleTextDim,
              fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
              whiteSpace: "nowrap",
            }}>
              {title}
            </div>
          </motion.div>

          {/* ── Content ── */}
          <motion.div
            animate={{ background: t.winContentBg }}
            transition={{ duration: 0.4 }}
            style={{
              height: "calc(100% - 40px)",
              overflowY: "auto",
              overflowX: "hidden",
            }}
          >
            {themedChildren}
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}