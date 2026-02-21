import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation, fadeUp, staggerContainer } from "../hooks/useScrollAnimation";
import { FiGithub, FiExternalLink, FiStar, FiCode } from "react-icons/fi";

const PROJECTS = [
  { id:1, title:"E-Commerce Platform",  description:"Full-featured online store with multi-role auth, product management, cart, orders, and payment integration.", techStack:["Laravel","React.js","MySQL","Tailwind"],  category:"Full Stack", status:"Completed", featured:true,  accentColor:"#ff2d20", githubUrl:"https://github.com/Shahsawar-shah", liveUrl:"#" },
  { id:2, title:"Real-Time Chat App",   description:"WebSocket-powered chat with private rooms, typing indicators, read receipts and file sharing.",               techStack:["React.js","Node.js","Socket.io","MongoDB"], category:"Full Stack", status:"Completed", featured:true,  accentColor:"#61dafb", githubUrl:"https://github.com/Shahsawar-shah", liveUrl:"#" },
  { id:3, title:"Task Manager SaaS",    description:"Project management app with workspaces, kanban boards, team collaboration and analytics.",                    techStack:["Next.js","PostgreSQL","Tailwind","Prisma"],  category:"Full Stack", status:"Completed", featured:true,  accentColor:"#6366f1", githubUrl:"https://github.com/Shahsawar-shah", liveUrl:"#" },
  { id:4, title:"Portfolio Website",    description:"macOS-style interactive developer portfolio with draggable windows, terminal, and animations.",               techStack:["React.js","Framer Motion","Tailwind","Vite"], category:"Frontend",   status:"Completed", featured:false, accentColor:"#a855f7", githubUrl:"https://github.com/Shahsawar-shah", liveUrl:"#" },
  { id:5, title:"Blog CMS (WordPress)", description:"Custom WordPress theme and plugin development for a high-traffic news publication.",                          techStack:["WordPress","PHP","Elementor","MySQL"],       category:"CMS",        status:"Completed", featured:false, accentColor:"#21759b", githubUrl:"https://github.com/Shahsawar-shah", liveUrl:null },
  { id:6, title:"REST API Backend",     description:"Scalable RESTful API with JWT auth, role-based access control, and comprehensive documentation.",            techStack:["Laravel","PHP","MySQL","Sanctum"],           category:"Backend",    status:"Completed", featured:false, accentColor:"#34d399", githubUrl:"https://github.com/Shahsawar-shah", liveUrl:null },
];

const FILTERS = ["All", "Full Stack", "Frontend", "Backend", "CMS"];

const ProjectCard = ({ project, isDark }) => {
  const textPrimary   = isDark ? "rgba(255,255,255,0.90)" : "#0f172a";
  const textSecondary = isDark ? "rgba(255,255,255,0.45)" : "#64748b";
  const cardBg        = isDark ? "rgba(255,255,255,0.03)" : "#f8fafc";
  const cardBorder    = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)";
  const tagBg         = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)";
  const tagBorder     = isDark ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.10)";
  const tagText       = isDark ? "rgba(255,255,255,0.50)" : "#64748b";
  const btnBg         = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)";
  const btnBorder     = isDark ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.10)";
  const btnText       = isDark ? "rgba(255,255,255,0.65)" : "#374151";

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4, boxShadow: `0 16px 40px rgba(0,0,0,${isDark?0.5:0.12}), 0 0 0 1px ${project.accentColor}30` }}
      style={{ borderRadius:12, overflow:"hidden", background:cardBg, border:`1px solid ${cardBorder}`, transition:"box-shadow 0.3s, transform 0.3s" }}
    >
      <div style={{ height:3, background:`linear-gradient(90deg, ${project.accentColor}, transparent)` }} />

      {/* Image area */}
      <div style={{ height:120, background:`linear-gradient(135deg, ${project.accentColor}15 0%, ${isDark?"rgba(255,255,255,0.02)":"rgba(0,0,0,0.02)"} 100%)`, display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
        <div style={{ fontSize:32, opacity:0.15, fontFamily:"monospace", color:project.accentColor }}>
          {`<${project.category} />`}
        </div>
        <div style={{ position:"absolute", top:10, right:10, display:"flex", gap:6 }}>
          {project.featured && (
            <span style={{ display:"flex", alignItems:"center", gap:4, padding:"2px 8px", borderRadius:9999, fontSize:10, fontWeight:600, background:"rgba(250,204,21,0.15)", border:"1px solid rgba(250,204,21,0.3)", color:"#fbbf24" }}>
              <FiStar size={9}/> Featured
            </span>
          )}
          <span style={{ padding:"2px 8px", borderRadius:9999, fontSize:10, fontWeight:500, background:"rgba(52,211,153,0.12)", border:"1px solid rgba(52,211,153,0.25)", color:"#34d399" }}>
            {project.status}
          </span>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding:"16px 18px 18px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
          <h3 style={{ fontSize:15, fontWeight:600, color:textPrimary }}>{project.title}</h3>
          <span style={{ fontSize:10, padding:"2px 8px", borderRadius:5, background:`${project.accentColor}18`, border:`1px solid ${project.accentColor}30`, color:project.accentColor, whiteSpace:"nowrap", marginLeft:8 }}>
            {project.category}
          </span>
        </div>
        <p style={{ fontSize:12.5, color:textSecondary, lineHeight:1.65, marginBottom:12 }}>{project.description}</p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:14 }}>
          {project.techStack.map(t => (
            <span key={t} style={{ fontSize:11, padding:"2px 8px", borderRadius:5, background:tagBg, border:`1px solid ${tagBorder}`, color:tagText }}>{t}</span>
          ))}
        </div>
        <div style={{ display:"flex", gap:8 }}>
          <motion.a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
            whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }}
            style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", gap:6, padding:"7px", borderRadius:8, fontSize:12, fontWeight:500, background:btnBg, border:`1px solid ${btnBorder}`, color:btnText, textDecoration:"none" }}>
            <FiGithub size={13}/> Code
          </motion.a>
          {project.liveUrl && (
            <motion.a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }}
              style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", gap:6, padding:"7px", borderRadius:8, fontSize:12, fontWeight:500, background:`${project.accentColor}18`, border:`1px solid ${project.accentColor}35`, color:project.accentColor, textDecoration:"none" }}>
              <FiExternalLink size={13}/> Demo
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = ({ isDark = true }) => {
  const { ref, isInView } = useScrollAnimation(0.05);
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  const textPrimary   = isDark ? "rgba(255,255,255,0.90)" : "#0f172a";
  const textSecondary = isDark ? "rgba(255,255,255,0.38)" : "#64748b";
  const filterActive  = isDark ? "rgba(99,102,241,0.2)"  : "rgba(99,102,241,0.12)";
  const filterInactive= isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)";
  const filterTextAct = "#818cf8";
  const filterTextIn  = isDark ? "rgba(255,255,255,0.45)" : "#64748b";
  const filterBorderIn= isDark ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.10)";

  return (
    <div ref={ref} style={{ padding:"24px 24px 28px", fontFamily:"Inter, -apple-system, sans-serif", background: isDark ? "transparent" : "#ffffff" }}>

      <motion.div variants={fadeUp} initial="hidden" animate={isInView?"visible":"hidden"} style={{ marginBottom:20 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
          <FiCode size={16} color="#6366f1"/>
          <h1 style={{ fontSize:20, fontWeight:700, color:textPrimary, letterSpacing:-0.3 }}>My Projects</h1>
          <span style={{ fontSize:11, padding:"2px 8px", borderRadius:9999, background:"rgba(99,102,241,0.15)", border:"1px solid rgba(99,102,241,0.3)", color:"#818cf8" }}>{PROJECTS.length} total</span>
        </div>
        <p style={{ fontSize:13, color:textSecondary }}>Real-world applications built with modern technology</p>
      </motion.div>

      <motion.div variants={fadeUp} initial="hidden" animate={isInView?"visible":"hidden"}
        style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:20 }}>
        {FILTERS.map(f => (
          <motion.button key={f} whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }} onClick={() => setFilter(f)}
            style={{ padding:"5px 14px", borderRadius:9999, fontSize:12, fontWeight:500, cursor:"pointer", border:"1px solid", borderColor: filter===f ? "#6366f1" : filterBorderIn, background: filter===f ? filterActive : filterInactive, color: filter===f ? filterTextAct : filterTextIn, transition:"all 0.2s" }}>
            {f}
          </motion.button>
        ))}
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate={isInView?"visible":"hidden"}
        style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
        {filtered.map(p => <ProjectCard key={p.id} project={p} isDark={isDark}/>)}
      </motion.div>
    </div>
  );
};

export default Projects;