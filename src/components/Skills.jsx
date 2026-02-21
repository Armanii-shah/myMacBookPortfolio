import { motion } from "framer-motion";
import { useScrollAnimation, fadeUp, staggerContainer } from "../hooks/useScrollAnimation";
import { SiReact, SiNodedotjs, SiMongodb, SiJavascript, SiTailwindcss, SiNextdotjs, SiGit, SiPhp, SiLaravel, SiMysql, SiWordpress, SiPostman } from "react-icons/si";
import { FiCode, FiDatabase, FiTool, FiTrendingUp } from "react-icons/fi";

const CATEGORIES = [
  { label:"Frontend", icon:FiCode,     color:"#61dafb", skills:[
    { name:"React.js",     level:90, icon:SiReact,       color:"#61dafb" },
    { name:"JavaScript",   level:88, icon:SiJavascript,  color:"#f7df1e" },
    { name:"Tailwind CSS", level:92, icon:SiTailwindcss, color:"#06b6d4" },
    { name:"Next.js",      level:80, icon:SiNextdotjs,   color:"#6366f1" },
  ]},
  { label:"Backend", icon:FiDatabase, color:"#34d399", skills:[
    { name:"Laravel",   level:88, icon:SiLaravel,  color:"#ff2d20" },
    { name:"PHP",        level:85, icon:SiPhp,      color:"#777bb4" },
    { name:"Node.js",   level:80, icon:SiNodedotjs, color:"#339933" },
    { name:"REST APIs", level:90, icon:null,         color:"#34d399" },
  ]},
  { label:"Databases", icon:FiDatabase, color:"#4479a1", skills:[
    { name:"MySQL",   level:85, icon:SiMysql,   color:"#4479a1" },
    { name:"MongoDB", level:80, icon:SiMongodb, color:"#47a248" },
  ]},
  { label:"Tools", icon:FiTool, color:"#f05032", skills:[
    { name:"Git & GitHub", level:92, icon:SiGit,      color:"#f05032" },
    { name:"WordPress",    level:85, icon:SiWordpress, color:"#21759b" },
    { name:"Postman",      level:85, icon:SiPostman,   color:"#ff6c37" },
  ]},
];

const STATS = [
  { value:"3+",  label:"Years Exp."      },
  { value:"25+", label:"Projects"        },
  { value:"15+", label:"Technologies"    },
  { value:"∞",   label:"Hours Learning"  },
];

const SkillBar = ({ skill, delay, isInView, isDark }) => {
  const nameColor  = isDark ? "rgba(255,255,255,0.75)" : "#374151";
  const trackColor = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)";

  return (
    <div style={{ marginBottom:14 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
        <div style={{ display:"flex", alignItems:"center", gap:7 }}>
          {skill.icon && <skill.icon size={13} color={skill.color}/>}
          <span style={{ fontSize:13, fontWeight:500, color:nameColor }}>{skill.name}</span>
        </div>
        <span style={{ fontSize:11, color:skill.color, fontFamily:"monospace" }}>{skill.level}%</span>
      </div>
      <div style={{ height:5, background:trackColor, borderRadius:9999, overflow:"hidden" }}>
        <motion.div
          initial={{ width:0 }}
          animate={isInView ? { width:`${skill.level}%` } : { width:0 }}
          transition={{ duration:1.1, delay, ease:[0.22,1,0.36,1] }}
          style={{ height:"100%", borderRadius:9999, background:`linear-gradient(90deg, ${skill.color}aa, ${skill.color})`, boxShadow:`0 0 8px ${skill.color}55` }}
        />
      </div>
    </div>
  );
};

const Skills = ({ isDark = true }) => {
  const { ref, isInView } = useScrollAnimation(0.05);

  const textPrimary   = isDark ? "rgba(255,255,255,0.90)" : "#0f172a";
  const textSecondary = isDark ? "rgba(255,255,255,0.38)" : "#64748b";
  const cardBg        = isDark ? "rgba(255,255,255,0.03)" : "#f8fafc";
  const cardBorder    = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)";
  const catLabel      = isDark ? "rgba(255,255,255,0.70)" : "#374151";
  const catIconBg     = (color) => isDark ? `${color}15` : `${color}18`;
  const catIconBorder = (color) => isDark ? `${color}30` : `${color}40`;
  const statBg        = isDark ? "rgba(99,102,241,0.08)"  : "rgba(99,102,241,0.06)";
  const statBorder    = isDark ? "rgba(99,102,241,0.18)"  : "rgba(99,102,241,0.15)";
  const statSub       = isDark ? "rgba(255,255,255,0.30)" : "#94a3b8";
  const learnBg       = isDark ? "rgba(99,102,241,0.05)"  : "rgba(99,102,241,0.04)";
  const learnBorder   = isDark ? "rgba(99,102,241,0.15)"  : "rgba(99,102,241,0.18)";
  const badgeBg       = isDark ? "rgba(99,102,241,0.12)"  : "rgba(99,102,241,0.08)";
  const badgeBorder   = isDark ? "rgba(99,102,241,0.25)"  : "rgba(99,102,241,0.20)";

  return (
    <div ref={ref} style={{ padding:"24px 24px 28px", fontFamily:"Inter, -apple-system, sans-serif", background: isDark ? "transparent" : "#ffffff" }}>

      <motion.div variants={fadeUp} initial="hidden" animate={isInView?"visible":"hidden"} style={{ marginBottom:20 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
          <FiTrendingUp size={16} color="#6366f1"/>
          <h1 style={{ fontSize:20, fontWeight:700, color:textPrimary, letterSpacing:-0.3 }}>Technical Skills</h1>
        </div>
        <p style={{ fontSize:13, color:textSecondary }}>Skills sharpened through real-world projects and continuous learning</p>
      </motion.div>

      {/* Stats */}
      <motion.div variants={fadeUp} initial="hidden" animate={isInView?"visible":"hidden"}
        style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:22 }}>
        {STATS.map(s => (
          <div key={s.label} style={{ padding:"12px 8px", borderRadius:10, textAlign:"center", background:statBg, border:`1px solid ${statBorder}` }}>
            <div style={{ fontSize:20, fontWeight:700, letterSpacing:-0.5, background:"linear-gradient(135deg,#818cf8,#c084fc)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", marginBottom:2 }}>{s.value}</div>
            <div style={{ fontSize:11, color:statSub }}>{s.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Categories grid */}
      <motion.div variants={staggerContainer} initial="hidden" animate={isInView?"visible":"hidden"}
        style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
        {CATEGORIES.map((cat, ci) => (
          <motion.div key={cat.label} variants={fadeUp}
            style={{ padding:"16px 18px", borderRadius:12, background:cardBg, border:`1px solid ${cardBorder}` }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
              <div style={{ width:28, height:28, borderRadius:7, background:catIconBg(cat.color), border:`1px solid ${catIconBorder(cat.color)}`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <cat.icon size={14} color={cat.color}/>
              </div>
              <span style={{ fontSize:13, fontWeight:600, color:catLabel }}>{cat.label}</span>
            </div>
            {cat.skills.map((skill, si) => (
              <SkillBar key={skill.name} skill={skill} delay={ci*0.1+si*0.08} isInView={isInView} isDark={isDark}/>
            ))}
          </motion.div>
        ))}
      </motion.div>

      {/* Currently learning */}
      <motion.div variants={fadeUp} initial="hidden" animate={isInView?"visible":"hidden"}
        style={{ marginTop:16, padding:"14px 18px", borderRadius:12, background:learnBg, border:`1px solid ${learnBorder}` }}>
        <div style={{ fontSize:12, fontWeight:600, color:"#818cf8", marginBottom:10, letterSpacing:0.5 }}>🚀 Currently Learning</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
          {["TypeScript","AWS","Docker","Microservices","React Native"].map(t => (
            <span key={t} style={{ padding:"3px 11px", borderRadius:9999, fontSize:11, fontWeight:500, background:badgeBg, border:`1px solid ${badgeBorder}`, color:"#a5b4fc" }}>{t}</span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Skills;