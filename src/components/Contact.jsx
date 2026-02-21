import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { useScrollAnimation, fadeUp, fadeLeft, fadeRight } from "../hooks/useScrollAnimation";
import { FiMail, FiMapPin, FiPhone, FiGithub, FiLinkedin, FiTwitter, FiSend, FiUser, FiMessageSquare, FiCheckCircle } from "react-icons/fi";

const CONTACT_INFO = [
  { icon:FiMail,   label:"Email",    value:"shahsawar.codes@gmail.com", href:"mailto:shahsawar.codes@gmail.com", color:"#6366f1" },
  { icon:FiMapPin, label:"Location", value:"Karachi, Pakistan",          href:null,                               color:"#22d3ee" },
  { icon:FiPhone,  label:"Phone",    value:"+92 3265521790",            href:"tel:+923265521790",                 color:"#34d399" },
];

const SOCIAL_LINKS = [
  { icon:FiGithub,   label:"GitHub",   href:"https://github.com/Shahsawar-shah",            username:"@Shahsawar-shah", color:"#6366f1"  },
  { icon:FiLinkedin, label:"LinkedIn", href:"https://www.linkedin.com/in/shahsawarshah/",    username:"Shah Sawar",      color:"#0a66c2"  },
  { icon:FiTwitter,  label:"Twitter",  href:"#",                                              username:"@shahsawar",      color:"#1da1f2"  },
];

const Contact = ({ isDark = true }) => {
  const { ref, isInView } = useScrollAnimation(0.05);
  const [form, setForm]   = useState({ name:"", email:"", subject:"", message:"" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent]       = useState(false);

  // ── Theme colors ──
  const bg          = isDark ? "transparent"                  : "#ffffff";
  const textPrimary = isDark ? "rgba(255,255,255,0.90)"       : "#0f172a";
  const textSub     = isDark ? "rgba(255,255,255,0.38)"       : "#64748b";
  const labelColor  = isDark ? "rgba(255,255,255,0.40)"       : "#94a3b8";
  const inputBg     = isDark ? "rgba(255,255,255,0.05)"       : "#f8fafc";
  const inputBorder = isDark ? "rgba(255,255,255,0.10)"       : "rgba(0,0,0,0.12)";
  const inputColor  = isDark ? "rgba(255,255,255,0.90)"       : "#0f172a";
  const inputPh     = isDark ? "rgba(255,255,255,0.25)"       : "#94a3b8";
  const cardBg      = isDark ? "rgba(255,255,255,0.03)"       : "#f8fafc";
  const cardBorder  = isDark ? "rgba(255,255,255,0.07)"       : "rgba(0,0,0,0.08)";
  const cardLabel   = isDark ? "rgba(255,255,255,0.30)"       : "#94a3b8";
  const cardText    = isDark ? "rgba(255,255,255,0.70)"       : "#374151";
  const cardTextSm  = isDark ? "rgba(255,255,255,0.30)"       : "#94a3b8";
  const socialBg    = isDark ? "rgba(255,255,255,0.03)"       : "#f1f5f9";
  const socialBorder= isDark ? "rgba(255,255,255,0.07)"       : "rgba(0,0,0,0.08)";
  const socialTitle = isDark ? "rgba(255,255,255,0.75)"       : "#374151";
  const respBg      = isDark ? "rgba(52,211,153,0.05)"        : "rgba(52,211,153,0.05)";
  const respBorder  = isDark ? "rgba(52,211,153,0.15)"        : "rgba(52,211,153,0.18)";
  const respText    = isDark ? "rgba(255,255,255,0.40)"       : "#64748b";

  const inputStyle = {
    width:"100%", padding:"10px 14px", borderRadius:9,
    background:inputBg, border:`1px solid ${inputBorder}`,
    color:inputColor, fontSize:13,
    fontFamily:"Inter, -apple-system, sans-serif",
    outline:"none", transition:"border-color 0.2s, box-shadow 0.2s",
  };
  const labelStyle = {
    display:"block", fontSize:12, fontWeight:500,
    color:labelColor, marginBottom:6, letterSpacing:0.3,
  };

  const onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { toast.error("Please fill required fields"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify(form) });
      if (res.ok) { toast.success("Message sent! I'll get back to you soon."); setSent(true); setForm({ name:"", email:"", subject:"", message:"" }); }
      else throw new Error();
    } catch { toast.error("Failed to send. Please email me directly."); }
    finally { setLoading(false); }
  };

  const focusInput  = e => { e.target.style.borderColor="rgba(99,102,241,0.5)"; e.target.style.boxShadow="0 0 0 3px rgba(99,102,241,0.12)"; };
  const blurInput   = e => { e.target.style.borderColor=inputBorder; e.target.style.boxShadow="none"; };

  return (
    <div ref={ref} style={{ padding:"24px 24px 28px", fontFamily:"Inter, -apple-system, sans-serif", background:bg }}>

      {/* Header */}
      <motion.div variants={fadeUp} initial="hidden" animate={isInView?"visible":"hidden"} style={{ marginBottom:22 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
          <FiMail size={16} color="#6366f1"/>
          <h1 style={{ fontSize:20, fontWeight:700, color:textPrimary, letterSpacing:-0.3 }}>Get In Touch</h1>
        </div>
        <p style={{ fontSize:13, color:textSub }}>Available for freelance projects and full-time opportunities</p>
      </motion.div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 220px", gap:18 }}>

        {/* ── Form ── */}
        <motion.div variants={fadeLeft} initial="hidden" animate={isInView?"visible":"hidden"}>
          {sent ? (
            <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}
              style={{ padding:"40px 24px", borderRadius:14, textAlign:"center", background:"rgba(52,211,153,0.06)", border:"1px solid rgba(52,211,153,0.2)" }}>
              <FiCheckCircle size={40} color="#34d399" style={{ marginBottom:14 }}/>
              <div style={{ fontSize:16, fontWeight:600, color:textPrimary, marginBottom:6 }}>Message Sent!</div>
              <div style={{ fontSize:13, color:textSub }}>I'll reply within 24 hours.</div>
              <button onClick={() => setSent(false)}
                style={{ marginTop:18, padding:"8px 20px", borderRadius:8, background:"rgba(52,211,153,0.15)", border:"1px solid rgba(52,211,153,0.3)", color:"#34d399", fontSize:13, cursor:"pointer" }}>
                Send another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                <div>
                  <label style={labelStyle}><FiUser size={11} style={{ marginRight:4 }}/>Name *</label>
                  <input name="name" value={form.name} onChange={onChange} placeholder="Your name" required style={inputStyle} onFocus={focusInput} onBlur={blurInput}/>
                </div>
                <div>
                  <label style={labelStyle}><FiMail size={11} style={{ marginRight:4 }}/>Email *</label>
                  <input type="email" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" required style={inputStyle} onFocus={focusInput} onBlur={blurInput}/>
                </div>
              </div>
              <div>
                <label style={labelStyle}>Subject</label>
                <input name="subject" value={form.subject} onChange={onChange} placeholder="What's this about?" style={inputStyle} onFocus={focusInput} onBlur={blurInput}/>
              </div>
              <div>
                <label style={labelStyle}><FiMessageSquare size={11} style={{ marginRight:4 }}/>Message *</label>
                <textarea name="message" value={form.message} onChange={onChange} rows={5} placeholder="Tell me about your project..." required style={{ ...inputStyle, resize:"vertical", minHeight:110 }} onFocus={focusInput} onBlur={blurInput}/>
              </div>
              <motion.button type="submit" disabled={loading} whileHover={{ scale:loading?1:1.02 }} whileTap={{ scale:loading?1:0.98 }}
                style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8, padding:"11px", borderRadius:10, border:"none", cursor:loading?"not-allowed":"pointer", background:loading?"rgba(99,102,241,0.4)":"linear-gradient(135deg,#6366f1,#a855f7)", color:"#fff", fontSize:13, fontWeight:600, boxShadow:loading?"none":"0 4px 16px rgba(99,102,241,0.35)", transition:"all 0.2s" }}>
                {loading ? (
                  <><div style={{ width:14, height:14, border:"2px solid rgba(255,255,255,0.3)", borderTopColor:"#fff", borderRadius:"50%", animation:"spin 0.8s linear infinite" }}/>Sending...</>
                ) : (
                  <><FiSend size={14}/> Send Message</>
                )}
              </motion.button>
            </form>
          )}
        </motion.div>

        {/* ── Sidebar ── */}
        <motion.div variants={fadeRight} initial="hidden" animate={isInView?"visible":"hidden"}
          style={{ display:"flex", flexDirection:"column", gap:12 }}>

          {/* Contact info */}
          <div style={{ padding:"14px 16px", borderRadius:12, background:cardBg, border:`1px solid ${cardBorder}` }}>
            <div style={{ fontSize:11, fontWeight:600, color:cardLabel, letterSpacing:1, marginBottom:12 }}>CONTACT</div>
            {CONTACT_INFO.map(info => (
              <div key={info.label} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:12 }}>
                <div style={{ width:28, height:28, borderRadius:7, flexShrink:0, background:`${info.color}15`, border:`1px solid ${info.color}25`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <info.icon size={12} color={info.color}/>
                </div>
                <div>
                  <div style={{ fontSize:10, color:cardTextSm, marginBottom:1 }}>{info.label}</div>
                  {info.href ? (
                    <a href={info.href} style={{ fontSize:12, color:cardText, textDecoration:"none" }}>{info.value}</a>
                  ) : (
                    <div style={{ fontSize:12, color:cardText }}>{info.value}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Social */}
          <div style={{ padding:"14px 16px", borderRadius:12, background:cardBg, border:`1px solid ${cardBorder}` }}>
            <div style={{ fontSize:11, fontWeight:600, color:cardLabel, letterSpacing:1, marginBottom:10 }}>SOCIAL</div>
            {SOCIAL_LINKS.map(s => (
              <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" whileHover={{ x:3 }}
                style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 10px", borderRadius:8, marginBottom:6, background:socialBg, border:`1px solid ${socialBorder}`, textDecoration:"none" }}>
                <s.icon size={14} color={s.color}/>
                <div>
                  <div style={{ fontSize:12, fontWeight:500, color:socialTitle }}>{s.label}</div>
                  <div style={{ fontSize:10, color:cardTextSm }}>{s.username}</div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Response time */}
          <div style={{ padding:"12px 14px", borderRadius:12, background:respBg, border:`1px solid ${respBorder}` }}>
            <div style={{ fontSize:11, fontWeight:600, color:"#34d399", marginBottom:5 }}>⏱ Response Time</div>
            <div style={{ fontSize:11.5, color:respText, lineHeight:1.6 }}>I typically reply within 24 hours.</div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes spin { to { transform:rotate(360deg); } }
        input::placeholder, textarea::placeholder { color: ${inputPh}; }
      `}</style>
    </div>
  );
};

export default Contact;