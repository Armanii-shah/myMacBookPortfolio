import { motion } from "framer-motion";
import { useScrollAnimation, fadeUp, staggerContainer } from "../hooks/useScrollAnimation";
import { FiGithub, FiDownload, FiMapPin, FiCalendar } from "react-icons/fi";
import { SiLinkedin } from "react-icons/si";

const TECH_BADGES = [
  { name: "HTML5",           color: "#e34f26" },
  { name: "CSS3",            color: "#1572b6" },
  { name: "Tailwind",        color: "#06b6d4" },
  { name: "JavaScript",      color: "#f7df1e" },
  { name: "Bootstrap",       color: "#7952b3" },
  { name: "React.js",        color: "#61dafb" },
  { name: "WordPress",       color: "#21759b" },
  { name: "Elementor",       color: "#92003b" },
  { name: "PHP",             color: "#777bb4" },
  { name: "Laravel",         color: "#ff2d20" },
  { name: "REST APIs",       color: "#34d399" },
  { name: "Multi-Role Auth", color: "#f472b6" },
  { name: "MySQL",           color: "#4479a1" },
  { name: "Git",             color: "#f05032" },
  { name: "GitHub",          color: "#6366f1" }, // was #ffffff — invisible in light
  { name: "Livewire",        color: "#fb70a9" },
];

const STATS = [
  { icon: FiCalendar, label: "Experience", value: "3+ Years" },
  { icon: FiMapPin,   label: "Location",   value: "Karachi, PK" },
];

const About = ({ isDark = true }) => {
  const { ref, isInView } = useScrollAnimation(0.1);

  // ── All colors derived from isDark ──────────────────────
  const c = {
    name:        isDark ? "#ffffff"               : "#0f172a",
    subtitle:    isDark ? "rgba(255,255,255,0.50)" : "#64748b",
    label:       isDark ? "rgba(255,255,255,0.25)" : "#94a3b8",
    body:        isDark ? "rgba(255,255,255,0.60)" : "#374151",
    divider:     isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)",
    statBg:      isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
    statBorder:  isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
    statLabel:   isDark ? "rgba(255,255,255,0.35)" : "#94a3b8",
    statValue:   isDark ? "rgba(255,255,255,0.75)" : "#1e293b",
    statIcon:    isDark ? "rgba(255,255,255,0.40)" : "#94a3b8",
    badgeName:   isDark ? "#818cf8"               : "#6366f1",
    badgeBg:     isDark ? "rgba(99,102,241,0.15)"  : "rgba(99,102,241,0.08)",
    badgeBorder: isDark ? "rgba(99,102,241,0.35)"  : "rgba(99,102,241,0.25)",
    ghBg:        isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
    ghBorder:    isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)",
    ghText:      isDark ? "rgba(255,255,255,0.80)" : "#374151",
    highlight1:  "#818cf8",
    highlight2:  "#61dafb",
    highlight3:  isDark ? "#f7df1e" : "#ca8a04",
  };

  return (
    <div
      ref={ref}
      style={{
        padding: "28px 28px 32px",
        minHeight: "100%",
        fontFamily: "Inter, -apple-system, sans-serif",
        background: isDark ? "transparent" : "#ffffff",
      }}
    >
      <motion.div variants={staggerContainer} initial="hidden" animate={isInView ? "visible" : "hidden"}>

        {/* ── Top Row: Avatar + Name + Stats ── */}
        <motion.div
          variants={fadeUp}
          style={{ display: "flex", gap: 22, alignItems: "flex-start", marginBottom: 24 }}
        >
          {/* Avatar */}
          <div style={{ position: "relative", flexShrink: 0 }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              style={{
                position: "absolute", inset: -3, borderRadius: "50%",
                background: "conic-gradient(from 0deg, #6366f1, #a855f7, #22d3ee, #6366f1)",
                opacity: 0.7,
              }}
            />
            <div style={{
              width: 88, height: 88, borderRadius: "50%",
              background: isDark
                ? "linear-gradient(135deg, #1e1e2e, #2d2d40)"
                : "linear-gradient(135deg, #e0e7ff, #f0abfc)",
              border: isDark
                ? "2px solid rgba(255,255,255,0.08)"
                : "2px solid rgba(99,102,241,0.20)",
              overflow: "hidden", position: "relative", zIndex: 1,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <img
                src="/profile.jpg"
                alt="Shah Sawar"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentNode.innerHTML = '<span style="font-size:40px">👨‍💻</span>';
                }}
              />
            </div>
          </div>

          {/* Name + title + stats */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              display: "flex", alignItems: "baseline", gap: 10,
              flexWrap: "wrap", marginBottom: 4,
            }}>
              <h1 style={{
                fontSize: 26, fontWeight: 700, letterSpacing: -0.5,
                color: c.name,
                // only use gradient text in dark mode (looks bad in light)
                ...(isDark ? {
                  background: "linear-gradient(135deg, #fff 30%, rgba(255,255,255,0.6))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                } : {}),
              }}>
                Shah Sawar
              </h1>
              <span style={{
                fontSize: 11, fontWeight: 500, padding: "2px 10px", borderRadius: 9999,
                background: c.badgeBg,
                border: `1px solid ${c.badgeBorder}`,
                color: c.badgeName,
                letterSpacing: 0.5,
              }}>
                Available for hire
              </span>
            </div>

            <p style={{ fontSize: 14, color: c.subtitle, marginBottom: 14 }}>
              Full Stack Developer
            </p>

            {/* Mini stat pills */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {STATS.map(({ icon: Icon, label, value }) => (
                <div key={label} style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "5px 12px", borderRadius: 8,
                  background: c.statBg,
                  border: `1px solid ${c.statBorder}`,
                }}>
                  <Icon size={12} color={c.statIcon} />
                  <span style={{ fontSize: 12, color: c.statLabel }}>{label}:</span>
                  <span style={{ fontSize: 12, color: c.statValue, fontWeight: 500 }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Divider ── */}
        <motion.div
          variants={fadeUp}
          style={{ height: 1, background: c.divider, marginBottom: 20 }}
        />

        {/* ── Bio ── */}
        <motion.div variants={fadeUp} style={{ marginBottom: 22 }}>
          <div style={{
            fontSize: 11, fontWeight: 600, letterSpacing: 1.2,
            color: c.label, textTransform: "uppercase", marginBottom: 10,
          }}>About</div>
          <p style={{ fontSize: 13.5, lineHeight: 1.75, color: c.body }}>
            Full-Stack Web Developer skilled in{" "}
            <span style={{ color: c.highlight1 }}>JavaScript</span>,{" "}
            <span style={{ color: c.highlight2 }}>React.js</span>,{" "}
            <span style={{ color: c.highlight3 }}>Laravel,</span>
            <span style={{ color: c.highlight1 }}> ASP .Net</span>
            , PHP, MySQL, and WordPress. I build complete web applications, solve complex
            problems, and write clean maintainable code. Detail-oriented, motivated, and
            effective in both independent and team environments.
          </p>
        </motion.div>

        {/* ── Tech Stack ── */}
        <motion.div variants={fadeUp} style={{ marginBottom: 24 }}>
          <div style={{
            fontSize: 11, fontWeight: 600, letterSpacing: 1.2,
            color: c.label, textTransform: "uppercase", marginBottom: 12,
          }}>Tech Stack</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {TECH_BADGES.map((badge, i) => (
              <motion.span
                key={badge.name}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.05 * i, duration: 0.3 }}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  padding: "4px 11px", borderRadius: 7,
                  fontSize: 12, fontWeight: 500,
                  background: `${badge.color}15`,
                  border: `1px solid ${badge.color}35`,
                  color: badge.color,
                  cursor: "default",
                }}
              >
                <span style={{
                  width: 6, height: 6, borderRadius: "50%",
                  background: badge.color, flexShrink: 0,
                }} />
                {badge.name}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* ── Divider ── */}
        <motion.div
          variants={fadeUp}
          style={{ height: 1, background: c.divider, marginBottom: 20 }}
        />

        {/* ── Actions ── */}
        <motion.div variants={fadeUp} style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {/* Resume */}
          <motion.a
            href="/resume.pdf"
            download
            whileHover={{ scale: 1.03, boxShadow: "0 4px 20px rgba(99,102,241,0.4)" }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "9px 20px", borderRadius: 9,
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              color: "#fff", fontSize: 13, fontWeight: 600,
              textDecoration: "none", cursor: "pointer",
            }}
          >
            <FiDownload size={14} /> Resume
          </motion.a>

          {/* GitHub */}
          <motion.a
            href="https://github.com/Shahsawar-shah"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "9px 18px", borderRadius: 9,
              background: c.ghBg,
              border: `1px solid ${c.ghBorder}`,
              color: c.ghText, fontSize: 13, fontWeight: 500,
              textDecoration: "none", cursor: "pointer",
            }}
          >
            <FiGithub size={14} /> GitHub
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href="https://www.linkedin.com/in/shahsawarshah/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "9px 18px", borderRadius: 9,
              background: "rgba(10,102,194,0.12)",
              border: "1px solid rgba(10,102,194,0.30)",
              color: isDark ? "#60a5fa" : "#0a66c2",
              fontSize: 13, fontWeight: 500,
              textDecoration: "none", cursor: "pointer",
            }}
          >
            <SiLinkedin size={14} /> LinkedIn
          </motion.a>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default About;