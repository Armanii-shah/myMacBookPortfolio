import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation, fadeUp } from "../hooks/useScrollAnimation";

const COMMANDS = {
  help: () => [
    { t:"sys",      v:"╔══════════════════════════════════════╗" },
    { t:"sys",      v:"║         Available Commands           ║" },
    { t:"sys",      v:"╚══════════════════════════════════════╝" },
    { t:"out",      v:"" },
    { t:"cmd-hint", v:"  about       → Who am I?" },
    { t:"cmd-hint", v:"  skills      → My tech stack & levels" },
    { t:"cmd-hint", v:"  projects    → Projects I've built" },
    { t:"cmd-hint", v:"  contact     → How to reach me" },
    { t:"cmd-hint", v:"  social      → My social links" },
    { t:"cmd-hint", v:"  whoami      → Guest info" },
    { t:"cmd-hint", v:"  date        → Current date & time" },
    { t:"cmd-hint", v:"  echo [text] → Echo your text" },
    { t:"cmd-hint", v:"  clear       → Clear terminal" },
    { t:"out",      v:"" },
  ],
  about: () => [
    { t:"out",  v:"" },
    { t:"acc",  v:"  ██████  Shah Sawar — Full Stack Developer" },
    { t:"out",  v:"" },
    { t:"kv",   v:["  Role",     "Full Stack Developer"] },
    { t:"kv",   v:["  Stack",    "Laravel · React · Node · MySQL"] },
    { t:"kv",   v:["  Location", "Karachi, Pakistan"] },
    { t:"kv",   v:["  Exp",      "3+ Years"] },
    { t:"kv",   v:["  Focus",    "Building scalable web applications"] },
    { t:"out",  v:"" },
  ],
  skills: () => [
    { t:"out", v:"" },
    { t:"cat", v:"// Frontend" },
    { t:"bar", v:["React.js",     90, "#61dafb"] },
    { t:"bar", v:["JavaScript",   88, "#f7df1e"] },
    { t:"bar", v:["Tailwind CSS", 92, "#06b6d4"] },
    { t:"out", v:"" },
    { t:"cat", v:"// Backend" },
    { t:"bar", v:["Laravel",  88, "#ff2d20"] },
    { t:"bar", v:["PHP",      85, "#777bb4"] },
    { t:"bar", v:["Node.js",  80, "#339933"] },
    { t:"out", v:"" },
    { t:"cat", v:"// Database" },
    { t:"bar", v:["MySQL",   85, "#4479a1"] },
    { t:"bar", v:["MongoDB", 80, "#47a248"] },
    { t:"out", v:"" },
  ],
  projects: () => [
    { t:"out",  v:"" },
    { t:"acc",  v:"  Recent Projects" },
    { t:"out",  v:"" },
    { t:"proj", v:["E-Commerce Platform", "Laravel · React · MySQL"] },
    { t:"proj", v:["Real-Time Chat App",  "React · Node · Socket.io"] },
    { t:"proj", v:["Task Manager SaaS",   "Next.js · PostgreSQL"] },
    { t:"proj", v:["Portfolio Website",   "React · Framer Motion"] },
    { t:"proj", v:["Blog CMS",            "WordPress · PHP"] },
    { t:"proj", v:["REST API Backend",    "Laravel · Sanctum"] },
    { t:"out",  v:"" },
    { t:"hint", v:"  Open the Projects window for details & links →" },
    { t:"out",  v:"" },
  ],
  contact: () => [
    { t:"out", v:"" },
    { t:"kv",  v:["  📧 Email",    "shahsawar.codes@gmail.com"] },
    { t:"kv",  v:["  📍 Location", "Karachi, Pakistan"] },
    { t:"kv",  v:["  💼 LinkedIn", "linkedin.com/in/shahsawarshah"] },
    { t:"kv",  v:["  🐙 GitHub",   "github.com/Shahsawar-shah"] },
    { t:"out", v:"" },
    { t:"hint",v:"  Or use the Contact window to send a message →" },
    { t:"out", v:"" },
  ],
  social: () => [
    { t:"out",  v:"" },
    { t:"acc",  v:"  Social Links" },
    { t:"out",  v:"" },
    { t:"link", v:["GitHub",   "https://github.com/Shahsawar-shah"] },
    { t:"link", v:["LinkedIn", "https://www.linkedin.com/in/shahsawarshah/"] },
    { t:"out",  v:"" },
  ],
  whoami: () => [{ t:"acc", v:"  guest@portfolio — You are exploring Shah Sawar's portfolio!" }],
  date:   () => [{ t:"acc", v:`  ${new Date().toString()}` }],
};

const WELCOME = [
  { t:"sys", v:"╔════════════════════════════════════════════╗" },
  { t:"sys", v:"║   Shah Sawar · Portfolio Terminal v2.0    ║" },
  { t:"sys", v:"╠════════════════════════════════════════════╣" },
  { t:"sys", v:'║   Type "help" for available commands       ║' },
  { t:"sys", v:"╚════════════════════════════════════════════╝" },
  { t:"out", v:"" },
];

const Line = ({ entry }) => {
  const mono = { fontFamily:"'JetBrains Mono','Fira Code',monospace", fontSize:12.5, lineHeight:1.7 };
  if (entry.t==="input")    return <div style={{ display:"flex", alignItems:"center", gap:8, ...mono }}><span style={{ color:"#6366f1" }}>$</span><span style={{ color:"rgba(255,255,255,0.85)" }}>{entry.v}</span></div>;
  if (entry.t==="sys")      return <div style={{ color:"rgba(99,102,241,0.7)", ...mono }}>{entry.v}</div>;
  if (entry.t==="acc")      return <div style={{ color:"#818cf8", fontWeight:600, ...mono }}>{entry.v}</div>;
  if (entry.t==="cat")      return <div style={{ color:"#34d399", fontStyle:"italic", ...mono }}>{entry.v}</div>;
  if (entry.t==="hint")     return <div style={{ color:"rgba(255,255,255,0.3)", fontStyle:"italic", ...mono }}>{entry.v}</div>;
  if (entry.t==="err")      return <div style={{ color:"#f87171", ...mono }}>{entry.v}</div>;
  if (entry.t==="cmd-hint") return (
    <div style={mono}>
      <span style={{ color:"#22d3ee" }}>{entry.v.split("→")[0]}</span>
      {entry.v.includes("→") && <span style={{ color:"rgba(255,255,255,0.3)" }}>→{entry.v.split("→")[1]}</span>}
    </div>
  );
  if (entry.t==="link") return (
    <div style={{ display:"flex", gap:12, ...mono }}>
      <span style={{ color:"#f472b6", minWidth:70 }}>{entry.v[0]}</span>
      <span style={{ color:"#22d3ee" }}>{entry.v[1]}</span>
    </div>
  );
  if (entry.t==="kv") return (
    <div style={{ display:"flex", gap:8, ...mono }}>
      <span style={{ color:"rgba(255,255,255,0.4)", minWidth:130 }}>{entry.v[0]}</span>
      <span style={{ color:"rgba(255,255,255,0.75)" }}>{entry.v[1]}</span>
    </div>
  );
  if (entry.t==="proj") return (
    <div style={{ display:"flex", gap:10, ...mono }}>
      <span style={{ color:"#a855f7" }}>▸</span>
      <span style={{ color:"rgba(255,255,255,0.8)", minWidth:180 }}>{entry.v[0]}</span>
      <span style={{ color:"rgba(255,255,255,0.3)" }}>{entry.v[1]}</span>
    </div>
  );
  if (entry.t==="bar") {
    const [name, level, color] = entry.v;
    const filled = Math.round(level/5), empty = 20-filled;
    return (
      <div style={{ display:"flex", gap:10, alignItems:"center", ...mono }}>
        <span style={{ color:"rgba(255,255,255,0.55)", minWidth:120 }}>{name}</span>
        <span style={{ color }}>{"█".repeat(filled)}</span>
        <span style={{ color:"rgba(255,255,255,0.1)" }}>{"░".repeat(empty)}</span>
        <span style={{ color, minWidth:40 }}> {level}%</span>
      </div>
    );
  }
  return <div style={{ color:"rgba(255,255,255,0.5)", ...mono }}>{entry.v}</div>;
};

/* Terminal is ALWAYS dark — it's a terminal! */
const Terminal = () => {
  const { ref, isInView } = useScrollAnimation(0.05);
  const [history, setHistory] = useState([...WELCOME]);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const endRef   = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [history]);

  const run = (cmd) => {
    const t = cmd.trim();
    if (!t) return;
    const next = [...history, { t:"input", v:t }];
    setCmdHistory(p => [t,...p]);
    setHistoryIndex(-1);
    if (t==="clear") { setHistory([]); setInput(""); return; }
    if (t.startsWith("echo ")) { next.push({ t:"acc", v:"  "+t.slice(5) }); setHistory(next); setInput(""); return; }
    const handler = COMMANDS[t.toLowerCase()];
    if (handler) handler().forEach(l => next.push(l));
    else next.push({ t:"err", v:`  Command not found: "${t}" — type "help" for commands` });
    setHistory(next); setInput("");
  };

  const onKeyDown = (e) => {
    if (e.key==="Enter") { run(input); return; }
    if (e.key==="ArrowUp")   { e.preventDefault(); if (historyIndex<cmdHistory.length-1) { const i=historyIndex+1; setHistoryIndex(i); setInput(cmdHistory[i]); } }
    if (e.key==="ArrowDown") { e.preventDefault(); if (historyIndex>0) { const i=historyIndex-1; setHistoryIndex(i); setInput(cmdHistory[i]); } else { setHistoryIndex(-1); setInput(""); } }
  };

  return (
    /* Terminal is always dark regardless of app theme */
    <div ref={ref} style={{ height:"100%", display:"flex", flexDirection:"column", background:"#0d0d14" }}>
      <motion.div variants={fadeUp} initial="hidden" animate={isInView?"visible":"hidden"}
        onClick={() => inputRef.current?.focus()}
        style={{ flex:1, padding:"16px 18px", overflowY:"auto", cursor:"text", minHeight:0 }}>
        {history.map((e,i) => <Line key={i} entry={e}/>)}
        <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:4 }}>
          <span style={{ color:"#6366f1", fontFamily:"'JetBrains Mono',monospace", fontSize:12.5 }}>$</span>
          <input ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={onKeyDown}
            autoFocus spellCheck={false}
            style={{ flex:1, background:"transparent", border:"none", outline:"none", color:"rgba(255,255,255,0.9)", fontFamily:"'JetBrains Mono',monospace", fontSize:12.5, caretColor:"#6366f1" }}/>
          <span style={{ width:8, height:16, background:"#6366f1", opacity:0.8, animation:"blink 1s step-end infinite" }}/>
        </div>
        <div ref={endRef}/>
      </motion.div>

      <div style={{ padding:"8px 18px", borderTop:"1px solid rgba(255,255,255,0.06)", display:"flex", gap:8, flexWrap:"wrap" }}>
        {["help","about","skills","projects","contact","clear"].map(c => (
          <button key={c} onClick={() => { run(c); inputRef.current?.focus(); }}
            style={{ padding:"2px 10px", borderRadius:5, fontSize:11, background:"rgba(99,102,241,0.1)", border:"1px solid rgba(99,102,241,0.2)", color:"#818cf8", cursor:"pointer", fontFamily:"'JetBrains Mono',monospace" }}>
            {c}
          </button>
        ))}
      </div>
      <style>{`@keyframes blink { 0%,100%{opacity:0.8} 50%{opacity:0} }`}</style>
    </div>
  );
};

export default Terminal;