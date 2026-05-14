import emailjs from "@emailjs/browser";
import { useState, useEffect, useRef, useCallback } from "react";
import { Mail, ExternalLink, ChevronDown, Code2, Award, Users, MapPin, Download, ArrowRight, Layers, Menu, X } from "lucide-react";

/* ─── INLINE ICON REPLACEMENTS (not in lucide-react v1.14) ───── */
function Github({ size = 24, ...props }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}
function Linkedin({ size = 24, ...props }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

/* ─── GLOBAL STYLES ──────────────────────────────────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #030912; color: #e2e8f0; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: #030912; }
  ::-webkit-scrollbar-thumb { background: linear-gradient(180deg,#00d4ff,#7c3aed); border-radius: 2px; }

  @keyframes blink { 0%,50%{opacity:1}51%,100%{opacity:0} }
  @keyframes floatY { 0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)} }
  @keyframes pulseRing { 0%{transform:scale(1);opacity:0.7}100%{transform:scale(2.2);opacity:0} }
  @keyframes rotateSlow { from{transform:rotate(0deg)}to{transform:rotate(360deg)} }
  @keyframes bounce { 0%,100%{transform:translateY(0)}50%{transform:translateY(6px)} }
  @keyframes revealUp { from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:translateY(0)} }
  @keyframes scanline { 0%{transform:translateY(-100%)}100%{transform:translateY(100vh)} }
  @keyframes shimmerGrad { 0%{background-position:-200% center}100%{background-position:200% center} }
  @keyframes gradShift { 0%,100%{filter:hue-rotate(0deg)}50%{filter:hue-rotate(30deg)} }

  .cursor-blink { animation: blink 1.1s step-end infinite; }
  .bounce-anim { animation: bounce 2s ease-in-out infinite; }

  .glass {
    background: rgba(13,22,41,0.65);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(0,212,255,0.12);
    transition: border-color 0.3s, box-shadow 0.3s, transform 0.3s;
  }
  .glass:hover {
    border-color: rgba(0,212,255,0.42);
    box-shadow: 0 0 32px rgba(0,212,255,0.08), 0 16px 48px rgba(0,0,0,0.4);
    transform: translateY(-4px);
  }
  .glass-static {
    background: rgba(13,22,41,0.65);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(0,212,255,0.12);
  }

  .grad-text {
    background: linear-gradient(135deg,#00d4ff 0%,#7c3aed 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .grad-text-warm {
    background: linear-gradient(135deg,#f59e0b 0%,#ef4444 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .btn-primary {
    background: linear-gradient(135deg,#00d4ff,#0ea5e9);
    color: #030912;
    font-weight: 700;
    border: none;
    cursor: pointer;
    font-family: 'Space Mono', monospace;
    transition: box-shadow 0.3s, transform 0.25s;
  }
  .btn-primary:hover { box-shadow: 0 0 28px rgba(0,212,255,0.55), 0 8px 24px rgba(0,0,0,0.3); transform: translateY(-2px); }

  .btn-outline {
    background: transparent;
    color: #00d4ff;
    border: 1px solid rgba(0,212,255,0.38);
    cursor: pointer;
    font-family: 'Space Mono', monospace;
    transition: background 0.25s, border-color 0.25s, box-shadow 0.3s, transform 0.25s;
  }
  .btn-outline:hover { background: rgba(0,212,255,0.08); border-color: #00d4ff; box-shadow: 0 0 18px rgba(0,212,255,0.2); transform: translateY(-2px); }

  .btn-ghost {
    background: transparent;
    color: #7c3aed;
    border: 1px solid rgba(124,58,237,0.38);
    cursor: pointer;
    font-family: 'Space Mono', monospace;
    transition: background 0.25s, border-color 0.25s, transform 0.25s;
  }
  .btn-ghost:hover { background: rgba(124,58,237,0.08); border-color: #7c3aed; transform: translateY(-2px); }

  .skill-chip {
    background: rgba(13,22,41,0.8);
    border: 1px solid rgba(0,212,255,0.14);
    border-radius: 12px;
    transition: all 0.3s ease;
    cursor: default;
  }
  .skill-chip:hover {
    border-color: rgba(0,212,255,0.6);
    background: rgba(0,212,255,0.06);
    box-shadow: 0 0 20px rgba(0,212,255,0.14);
    transform: translateY(-5px) scale(1.03);
  }

  .nav-link {
    background: none;
    border: none;
    cursor: pointer;
    font-family: 'Space Mono', monospace;
    font-size: 12px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #94a3b8;
    transition: color 0.2s;
    padding: 4px 0;
  }
  .nav-link:hover { color: #00d4ff; }

  .reveal { opacity: 0; transform: translateY(36px); transition: opacity 0.75s ease, transform 0.75s ease; }
  .reveal.in-view { opacity: 1; transform: translateY(0); }

  .section-divider {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(0,212,255,0.2), transparent);
    margin: 0 auto;
    max-width: 1100px;
  }

  .tag {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    border-radius: 5px;
    padding: 3px 10px;
    letter-spacing: 0.3px;
  }

  @media (max-width:768px) {
    .desktop-nav { display: none !important; }
    .mobile-toggle { display: flex !important; }
    .two-col { grid-template-columns: 1fr !important; }
    .hero-btns { flex-direction: column; align-items: stretch; }
    .about-grid { grid-template-columns: 1fr !important; }
    .stats-grid { grid-template-columns: 1fr 1fr !important; }
    .contact-grid { grid-template-columns: 1fr !important; }
  }
  @media (max-width:480px) {
    .stats-grid { grid-template-columns: 1fr !important; }
    .projects-grid { grid-template-columns: 1fr !important; }
  }
`;

/* ─── HOOKS ──────────────────────────────────────────────────── */
function useTyping(words, speed = 78, delSpeed = 38, pause = 2000) {
  const [text, setText] = useState("");
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    if (waiting) return;
    const word = words[wi];
    const t = setTimeout(() => {
      if (!del) {
        if (ci < word.length) { setText(word.slice(0, ci + 1)); setCi(c => c + 1); }
        else { setWaiting(true); setTimeout(() => { setDel(true); setWaiting(false); }, pause); }
      } else {
        if (ci > 0) { setText(word.slice(0, ci - 1)); setCi(c => c - 1); }
        else { setDel(false); setWi(i => (i + 1) % words.length); }
      }
    }, del ? delSpeed : speed);
    return () => clearTimeout(t);
  }, [text, ci, del, wi, waiting, words, speed, delSpeed, pause]);

  return text;
}

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function useWindowWidth() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return w;
}

/* ─── CANVAS PARTICLES ───────────────────────────────────────── */
function ParticleCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    const pts = Array.from({ length: 70 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.3 + 0.3,
      a: Math.random() * 0.45 + 0.08,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 140) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,212,255,${0.09 * (1 - d / 140)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${p.a})`;
        ctx.fill();
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      }
      animId = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return (
    <canvas ref={ref} style={{
      position: "fixed", inset: 0, width: "100%", height: "100%",
      zIndex: 0, pointerEvents: "none", opacity: 0.6
    }} />
  );
}

/* ─── SCROLL PROGRESS ────────────────────────────────────────── */
function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const h = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      setPct(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, height: "2px", zIndex: 9999,
      width: `${pct}%`,
      background: "linear-gradient(90deg,#00d4ff,#7c3aed,#00d4ff)",
      backgroundSize: "200% 100%",
      animation: "shimmerGrad 3s linear infinite",
      transition: "width 0.12s",
    }} />
  );
}

/* ─── NAVBAR ─────────────────────────────────────────────────── */
function Navbar({ scrollTo }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = [["hero", "Home"], ["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["leadership", "Journey"], ["contact", "Contact"]];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(3,9,18,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(24px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(0,212,255,0.1)" : "none",
      transition: "all 0.35s ease",
      padding: "0 clamp(16px, 5vw, 60px)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <button onClick={() => scrollTo("hero")} style={{
          background: "none", border: "none", cursor: "pointer",
          fontFamily: "'Space Mono', monospace", fontSize: 18, fontWeight: 700, color: "#00d4ff",
          letterSpacing: "-0.5px", lineHeight: 1,
        }}>
          {"<3ALA2/>"}
        </button>

        <div className="desktop-nav" style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {links.map(([id, label]) => (
            <button key={id} className="nav-link" onClick={() => scrollTo(id)}>{label}</button>
          ))}
          <button onClick={() => scrollTo("contact")} className="btn-primary"
            style={{ fontSize: 12, padding: "8px 18px", borderRadius: 7, letterSpacing: "0.5px" }}>
            Hire Me
          </button>
        </div>

        <button className="mobile-toggle" onClick={() => setOpen(o => !o)}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#00d4ff", display: "none" }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div style={{ background: "rgba(3,9,18,0.98)", borderTop: "1px solid rgba(0,212,255,0.1)", padding: "12px 0 16px" }}>
          {links.map(([id, label]) => (
            <button key={id} onClick={() => { scrollTo(id); setOpen(false); }} style={{
              display: "block", width: "100%", textAlign: "left", background: "none", border: "none",
              cursor: "pointer", color: "#94a3b8", fontFamily: "'Space Mono',monospace",
              fontSize: 13, padding: "11px 20px", letterSpacing: "1px", textTransform: "uppercase",
            }}>{label}</button>
          ))}
        </div>
      )}
    </nav>
  );
}

/* ─── SECTION LABEL ──────────────────────────────────────────── */
function SectionLabel({ text }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
      <div style={{ height: 1, width: 28, background: "linear-gradient(90deg,transparent,#00d4ff)" }} />
      <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#00d4ff", letterSpacing: "3px", textTransform: "uppercase" }}>{text}</span>
      <div style={{ height: 1, width: 28, background: "linear-gradient(90deg,#00d4ff,transparent)" }} />
    </div>
  );
}

/* ─── HERO ───────────────────────────────────────────────────── */
const Hero_Roles = ["Big Data Engineer", "Cloud Computing Student", "Full Stack Developer", "Data Systems Builder", "Open Source Contributor"];
function Hero({ scrollTo }) {
  const typed = useTyping(Hero_Roles);

  return (
    <section id="hero" style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "90px 24px 60px", position: "relative", overflow: "hidden",
    }}>
      {/* Glow orbs */}
      <div style={{ position: "absolute", top: "18%", left: "8%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,212,255,0.07) 0%,transparent 68%)", filter: "blur(30px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "12%", right: "6%", width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(circle,rgba(124,58,237,0.09) 0%,transparent 68%)", filter: "blur(30px)", pointerEvents: "none" }} />

      {/* Terminal-style decorative lines */}
      <div style={{ position: "absolute", top: "15%", right: "12%", opacity: 0.06, fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#00d4ff", lineHeight: 1.9, pointerEvents: "none", display: "flex", flexDirection: "column", gap: 2 }}>
        {["import pandas as pd", "from sklearn import *", "spark = SparkSession.builder", "  .appName('Portfolio')", "  .getOrCreate()", "df = spark.read.json('/')", "df.show()"].map((l, i) => <span key={i}>{l}</span>)}
      </div>

      <div style={{ maxWidth: 900, width: "100%", textAlign: "center", position: "relative", zIndex: 1 }}>
        {/* Status pill */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 36,
          background: "rgba(0,212,255,0.05)", border: "1px solid rgba(0,212,255,0.22)",
          borderRadius: 100, padding: "7px 18px",
        }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#00d4ff", animation: "pulseRing 2s infinite", position: "relative" }} />
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#00d4ff", letterSpacing: "2px", textTransform: "uppercase" }}>
            Available for opportunities
          </span>
        </div>

        {/* Name */}
        <h1 style={{
          fontFamily: "'Syne',sans-serif",
          fontSize: "clamp(42px,8vw,86px)",
          fontWeight: 800, lineHeight: 1.04, marginBottom: 24,
          letterSpacing: "-2.5px", color: "#f1f5f9",
        }}>
          Ala Eddine
          <br />
          <span className="grad-text">AIT EL HADJ</span>
        </h1>

        {/* Typed role */}
        <div style={{
          fontFamily: "'Space Mono',monospace",
          fontSize: "clamp(15px,2.4vw,22px)",
          color: "#00d4ff", marginBottom: 28, minHeight: 34, letterSpacing: "0.4px",
        }}>
          <span>{typed}</span>
          <span className="cursor-blink" style={{ color: "#7c3aed", marginLeft: 2 }}>|</span>
        </div>

        {/* Bio */}
        <p style={{
          fontSize: "clamp(14px,1.8vw,17px)", color: "#94a3b8",
          maxWidth: 580, margin: "0 auto 52px", lineHeight: 1.85,
          fontFamily: "'Outfit',sans-serif", fontWeight: 300,
        }}>
          Engineering student at{" "}
          <span style={{ color: "#e2e8f0", fontWeight: 500 }}>ENSET Mohammedia</span>,
          specialized in Big Data & Cloud Computing. Crafting scalable data pipelines,
          modern web apps, and cloud architectures.
        </p>

        {/* CTA buttons */}
        <div className="hero-btns" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => scrollTo("projects")} className="btn-primary"
            style={{ fontSize: 13, padding: "14px 30px", borderRadius: 9, display: "inline-flex", alignItems: "center", gap: 8, letterSpacing: "0.4px" }}>
            View Projects <ArrowRight size={16} />
          </button>
          <button onClick={() => scrollTo("contact")} className="btn-outline"
            style={{ fontSize: 13, padding: "14px 28px", borderRadius: 9, letterSpacing: "0.4px" }}>
            Contact Me
          </button>
          <a href="/AIT_ELHADJ_Ala_Eddine.pdf" download className="btn-ghost"
            style={{ fontSize: 13, padding: "14px 24px", borderRadius: 9, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 7, letterSpacing: "0.4px" }}>
            <Download size={15} /> Download CV
          </a>
        </div>

        {/* Socials */}
        <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 50 }}>
          {[
            { icon: <Github size={18} />, href: "https://github.com/alaeddineaitelhadj", label: "GitHub" },
            { icon: <Linkedin size={18} />, href: "https://www.linkedin.com/in/ala-eddine-ait-elhadj-894a72215/", label: "LinkedIn" },
            { icon: <Mail size={18} />, href: "mailto:alaeddine.aitelhadj@gmail.com", label: "Email" },
          ].map(({ icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" title={label}
              style={{
                width: 44, height: 44, borderRadius: "50%",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#64748b", textDecoration: "none",
                transition: "all 0.28s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,212,255,0.55)"; e.currentTarget.style.color = "#00d4ff"; e.currentTarget.style.background = "rgba(0,212,255,0.07)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#64748b"; e.currentTarget.style.background = "transparent"; }}>
              {icon}
            </a>
          ))}
        </div>

        {/* Scroll cue */}
        <div onClick={() => scrollTo("about")} className="bounce-anim"
          style={{ marginTop: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer", opacity: 0.5 }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#64748b", letterSpacing: "2px", textTransform: "uppercase" }}>scroll</span>
          <ChevronDown size={18} style={{ color: "#64748b" }} />
        </div>
      </div>
    </section>
  );
}

/* ─── ABOUT ──────────────────────────────────────────────────── */
function About() {
  const [ref, visible] = useReveal();
  const w = useWindowWidth();
  const isMobile = w < 768;

  const stats = [
    { num: "3+", label: "Projects Built", icon: <Code2 size={20} /> },
    { num: "12+", label: "Tech Skills", icon: <Layers size={20} /> },
    { num: "3", label: "Leadership Roles", icon: <Users size={20} /> },
    { num: "3", label: "Certifications", icon: <Award size={20} /> },
  ];

  return (
    <section id="about" style={{ padding: "100px 24px", position: "relative" }}>
      <div ref={ref} className={`reveal${visible ? " in-view" : ""}`} style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel text="About Me" />
        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 40 : 64, alignItems: "center", marginTop: 40 }}>
          {/* Left */}
          <div>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,4vw,46px)", fontWeight: 800, lineHeight: 1.12, marginBottom: 22, letterSpacing: "-1.2px", color: "#f1f5f9" }}>
              Crafting data-driven<br />
              <span className="grad-text">solutions at scale</span>
            </h2>
            <p style={{ color: "#94a3b8", lineHeight: 1.9, fontSize: 15, marginBottom: 18, fontFamily: "'Outfit',sans-serif" }}>
              I'm an engineering student at{" "}
              <strong style={{ color: "#e2e8f0", fontWeight: 600 }}>ENSET Mohammedia</strong>,
              specializing in Big Data & Cloud Computing. My passion lives at the intersection
              of large-scale data systems, cloud architecture, and modern web development.
            </p>
            <p style={{ color: "#94a3b8", lineHeight: 1.9, fontSize: 15, marginBottom: 30, fontFamily: "'Outfit',sans-serif" }}>
              Beyond the terminal, I've held leadership positions at local, city, and national
              levels — building the organizational and communication muscles that complement
              my technical depth. I'm actively seeking{" "}
              <span style={{ color: "#00d4ff" }}>internships</span> and{" "}
              <span style={{ color: "#7c3aed" }}>freelance collaborations</span>.
            </p>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {[["📍", "Morocco"], ["🎓", "ENSET Mohammedia"], ["💼", "Open to Internships"], ["🚀", "Freelance Ready"]].map(([ico, label]) => (
                <div key={label} style={{
                  background: "rgba(0,212,255,0.05)", border: "1px solid rgba(0,212,255,0.14)",
                  borderRadius: 6, padding: "5px 12px", fontSize: 12, color: "#94a3b8",
                  fontFamily: "'Space Mono',monospace", display: "flex", alignItems: "center", gap: 6,
                }}>
                  <span>{ico}</span>{label}
                </div>
              ))}
            </div>
          </div>

          {/* Right stats */}
          <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {stats.map(({ num, label, icon }) => (
              <div key={label} className="glass"
                style={{ borderRadius: 14, padding: "26px 20px", textAlign: "center" }}>
                <div style={{ color: "#00d4ff", marginBottom: 14, display: "flex", justifyContent: "center" }}>{icon}</div>
                <div className="grad-text" style={{ fontFamily: "'Syne',sans-serif", fontSize: 36, fontWeight: 800, lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: 11, color: "#64748b", fontFamily: "'Space Mono',monospace", marginTop: 8, letterSpacing: "0.5px" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="section-divider" style={{ marginTop: 80 }} />
    </section>
  );
}

/* ─── SKILLS ─────────────────────────────────────────────────── */
const SKILLS = [
  { name: "Python", icon: "🐍", level: 60, cat: "Language" },
  { name: "JavaScript", icon: "⚡", level: 30, cat: "Language" },
  { name: "React.js", icon: "⚛️", level: 30, cat: "Frontend" },
  { name: "Tailwind CSS", icon: "🎨", level: 30, cat: "Frontend" },
  { name: "SQL", icon: "🗄️", level: 40, cat: "Data" },
  { name: "Docker", icon: "🐳", level: 25, cat: "DevOps" },
  { name: "Git & GitHub", icon: "🔀", level: 50, cat: "DevOps" },
  { name: "Linux", icon: "🐧", level: 50, cat: "System" },
  { name: "Data Analysis", icon: "📊", level: 45, cat: "Data" },
  { name: "Streamlit", icon: "📈", level: 50, cat: "Data" },
  { name: "UML / MERISE", icon: "📐", level: 70, cat: "Design" },
  { name: "Cloud", icon: "☁️", level: 25, cat: "Cloud" },
];

const CATS = ["All", "Language", "Frontend", "Data", "DevOps", "System", "Cloud", "Design"];

function Skills() {
  const [ref, visible] = useReveal();
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? SKILLS : SKILLS.filter(s => s.cat === filter);

  return (
    <section id="skills" style={{ padding: "100px 24px", position: "relative" }}>
      <div ref={ref} className={`reveal${visible ? " in-view" : ""}`} style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel text="Skills & Technologies" />
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,4vw,46px)", fontWeight: 800, color: "#f1f5f9", marginTop: 12, marginBottom: 36, letterSpacing: "-1.2px" }}>
          My Technical <span className="grad-text">Arsenal</span>
        </h2>

        {/* Filter */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40 }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{
              background: filter === c ? "linear-gradient(135deg,#00d4ff,#0ea5e9)" : "rgba(13,22,41,0.8)",
              color: filter === c ? "#030912" : "#94a3b8",
              border: filter === c ? "none" : "1px solid rgba(0,212,255,0.14)",
              borderRadius: 100, padding: "6px 16px", cursor: "pointer",
              fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: filter === c ? 700 : 400,
              letterSpacing: "0.5px", transition: "all 0.22s",
            }}>{c}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(165px,1fr))", gap: 14 }}>
          {filtered.map((skill) => (
            <div key={skill.name} className="skill-chip" style={{ padding: "20px 16px", textAlign: "center" }}>
              <div style={{ fontSize: 26, marginBottom: 10 }}>{skill.icon}</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 14, fontWeight: 700, color: "#e2e8f0", marginBottom: 6 }}>{skill.name}</div>
              <div style={{ fontSize: 10, color: "#475569", fontFamily: "'Space Mono',monospace", marginBottom: 12, letterSpacing: "1px", textTransform: "uppercase" }}>{skill.cat}</div>
              <div style={{ height: 3, background: "rgba(255,255,255,0.05)", borderRadius: 2, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${skill.level}%`, background: "linear-gradient(90deg,#00d4ff,#7c3aed)", borderRadius: 2, transition: "width 1.2s ease" }} />
              </div>
              <div style={{ fontSize: 10, color: "#475569", fontFamily: "'Space Mono',monospace", marginTop: 5 }}>{skill.level}%</div>
            </div>
          ))}
        </div>
      </div>
      <div className="section-divider" style={{ marginTop: 80 }} />
    </section>
  );
}

/* ─── PROJECTS ───────────────────────────────────────────────── */
const PROJECTS = [
  {
    name: "STInventory",
    emoji: "📦",
    badge: "Data Engineering",
    desc: "Smart Inventory Management System featuring real-time inventory tracking, ML-powered forecasting, automated notifications, and comprehensive data analysis dashboards.",
    tech: ["Python", "Streamlit", "SQL", "ML Forecasting", "Data Analysis"],
    features: ["Inventory Tracking", "Forecasting Module", "Notification System", "Analytics Dashboard"],
    github: "https://github.com/alaeddineaitelhadj/STInventory/tree/main/stinventory",
    demo: "#",
    accent: "#00d4ff",
    accentB: "#0ea5e9",
  },
  {
    name: "GesAvo",
    emoji: "⚖️",
    badge: "Front-End Developer",
    desc: "Intelligent Legal Case Management Platform with modern dashboard UI, and React + Tailwind frontend for law firms.",
    tech: ["React.js", "Tailwind CSS", "JavaScript"],
    features: ["Legal Case Management", "Dashboard UI", "Authentication", "API Architecture"],
    github: "https://github.com/alaeddineaitelhadj/GesAvo",
    accent: "#7c3aed",
    accentB: "#a855f7",
  },
  {
    name: "mindctl",
    emoji: "🧠",
    badge: "DevOps & AI Automation",
    desc: "Intelligent Linux DevOps orchestration tool combining Bash, C, and AI-powered automation to detect configuration conflicts, validate environments, analyze production data, and troubleshoot deployments using Mistral AI integration.",
    tech: ["Bash", "C", "Linux", "Mistral AI API", "Docker", "DevOps Automation"],
    features: ["Automated Config Conflict Detection", "AI-Powered Environment Validation", "Production Data Analysis", "Docker & System Diagnostics", "Intelligent Error Resolution", "Multi-Agent Data Processing"],
    github: "https://github.com/alaeddineaitelhadj/mindctl",
    accent: "#10b981", 
    accentB: "#059669",
  },
];

function ProjectCard({ p }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: "rgba(13,22,41,0.7)", backdropFilter: "blur(20px)",
        border: `1px solid ${hov ? p.accent + "70" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 18, padding: "32px 28px",
        transition: "all 0.32s ease",
        boxShadow: hov ? `0 24px 60px ${p.accent}14, 0 4px 16px rgba(0,0,0,0.5)` : "none",
        transform: hov ? "translateY(-6px)" : "none",
        position: "relative", overflow: "hidden",
      }}>
      {/* top gradient bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${p.accent},${p.accentB})`, opacity: hov ? 1 : 0, transition: "opacity 0.3s" }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 50, height: 50, borderRadius: 13, background: `${p.accent}14`, border: `1px solid ${p.accent}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 23 }}>
            {p.emoji}
          </div>
          <div>
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 800, color: "#f1f5f9", margin: 0, letterSpacing: "-0.5px" }}>{p.name}</h3>
            <span style={{ fontSize: 10, color: p.accent, fontFamily: "'Space Mono',monospace", letterSpacing: "1.5px", textTransform: "uppercase" }}>{p.badge}</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {[{ icon: <Github size={14} />, href: p.github }, { icon: <ExternalLink size={14} />, href: p.demo }].map(({ icon, href }, i) => (
            <a key={i} href={href} target="_blank" rel="noreferrer"
              style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b", textDecoration: "none", transition: "all 0.22s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = p.accent; e.currentTarget.style.color = p.accent; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#64748b"; }}>
              {icon}
            </a>
          ))}
        </div>
      </div>

      <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.8, marginBottom: 22, fontFamily: "'Outfit',sans-serif" }}>{p.desc}</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
        {p.features.map(f => (
          <div key={f} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "#64748b", fontFamily: "'Space Mono',monospace" }}>
            <div style={{ width: 4, height: 4, borderRadius: "50%", background: p.accent }} /> {f}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {p.tech.map(t => (
          <span key={t} className="tag" style={{ background: `${p.accent}0f`, border: `1px solid ${p.accent}25`, color: p.accent }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  const [ref, visible] = useReveal();
  return (
    <section id="projects" style={{ padding: "100px 24px", position: "relative" }}>
      <div ref={ref} className={`reveal${visible ? " in-view" : ""}`} style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel text="Featured Projects" />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginTop: 12, marginBottom: 44 }}>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,4vw,46px)", fontWeight: 800, color: "#f1f5f9", letterSpacing: "-1.2px", margin: 0 }}>
            What I've <span className="grad-text">Built</span>
          </h2>
          <a href="https://github.com/alaeddineaitelhadj" target="_blank" rel="noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 7, color: "#00d4ff", textDecoration: "none", fontFamily: "'Space Mono',monospace", fontSize: 12, border: "1px solid rgba(0,212,255,0.28)", borderRadius: 7, padding: "8px 14px", transition: "all 0.25s" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(0,212,255,0.07)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <Github size={14} /> View All on GitHub
          </a>
        </div>
        <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 22 }}>
          {PROJECTS.map(p => <ProjectCard key={p.name} p={p} />)}
        </div>
      </div>
      <div className="section-divider" style={{ marginTop: 80 }} />
    </section>
  );
}

/* ─── LEADERSHIP ─────────────────────────────────────────────── */
const LEADERSHIP = [
  { role: "Vice-President", org: "Business & E-Commerce Club", level: "Club", icon: "💼", desc: "Led business development workshops and e-commerce initiatives, organizing impactful events and nurturing entrepreneurial mindsets among engineering students.", accent: "#00d4ff" },
  { role: "President", org: "BDE CPGE Beni Mellal", level: "City", icon: "🎓", desc: "Headed the student body for CPGE Beni Mellal, coordinating academic support, cultural events, and extracurricular programs for hundreds of students.", accent: "#7c3aed" },
  { role: "Vice-President General", org: "BDE CPGE Morocco", level: "National ", icon: "🌍", desc: "Represented CPGE students nationally, bridging regional chapters, coordinating inter-city initiatives, and advocating for student welfare at a country-wide scale.", accent: "#f59e0b" },
];

function Leadership() {
  const [ref, visible] = useReveal();
  return (
    <section id="leadership" style={{ padding: "100px 24px" }}>
      <div ref={ref} className={`reveal${visible ? " in-view" : ""}`} style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel text="Leadership & Experience" />
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,4vw,46px)", fontWeight: 800, color: "#f1f5f9", marginTop: 12, marginBottom: 44, letterSpacing: "-1.2px" }}>
          Beyond the <span className="grad-text">Code</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(310px,1fr))", gap: 20 }}>
          {LEADERSHIP.map(l => (
            <div key={l.org} className="glass" style={{ borderRadius: 16, padding: "28px 24px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, right: 0, width: 90, height: 90, background: `radial-gradient(circle at top right,${l.accent}12,transparent)`, pointerEvents: "none" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 13, marginBottom: 16 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: `${l.accent}14`, border: `1px solid ${l.accent}28`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 21 }}>{l.icon}</div>
                <div>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 16, fontWeight: 700, color: "#f1f5f9" }}>{l.role}</div>
                  <div style={{ fontSize: 10, color: l.accent, fontFamily: "'Space Mono',monospace", letterSpacing: "1.5px", textTransform: "uppercase" }}>{l.level}</div>
                </div>
              </div>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 13, color: l.accent, marginBottom: 12, fontWeight: 700 }}>{l.org}</div>
              <p style={{ color: "#94a3b8", fontSize: 13, lineHeight: 1.8, margin: 0, fontFamily: "'Outfit',sans-serif" }}>{l.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="section-divider" style={{ marginTop: 80 }} />
    </section>
  );
}

/* ─── CERTIFICATIONS ─────────────────────────────────────────── */
const CERTS = [
  { name: "CCNA: Introduction to Networks", issuer: "Cisco Networking Academy", icon: "🌐", accent: "#00d4ff", year: "2026" },
  { name: "Python Essentials 1", issuer: "Cisco / Python Institute", icon: "🐍", accent: "#7c3aed", year: "2026" },
  { name: "Linux Unhatched", issuer: "Cisco NetAcad", icon: "🐧", accent: "#10b981", year: "2026" },
];

function Certifications() {
  const [ref, visible] = useReveal();
  return (
    <section id="certs" style={{ padding: "100px 24px" }}>
      <div ref={ref} className={`reveal${visible ? " in-view" : ""}`} style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel text="Certifications" />
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,4vw,46px)", fontWeight: 800, color: "#f1f5f9", marginTop: 12, marginBottom: 44, letterSpacing: "-1.2px" }}>
          Credentials & <span className="grad-text">Recognition</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 18 }}>
          {CERTS.map(c => (
            <div key={c.name} className="glass"
              style={{ borderRadius: 14, padding: "24px 20px", display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div style={{ width: 50, height: 50, borderRadius: 13, background: `${c.accent}14`, border: `1px solid ${c.accent}28`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 23, flexShrink: 0 }}>{c.icon}</div>
              <div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 15, fontWeight: 700, color: "#f1f5f9", marginBottom: 5, lineHeight: 1.35 }}>{c.name}</div>
                <div style={{ fontSize: 12, color: c.accent, fontFamily: "'Space Mono',monospace", marginBottom: 6 }}>{c.issuer}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <Award size={11} style={{ color: "#475569" }} />
                  <span style={{ fontSize: 11, color: "#475569", fontFamily: "'Space Mono',monospace" }}>{c.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="section-divider" style={{ marginTop: 80 }} />
    </section>
  );
}

/* ─── CONTACT ────────────────────────────────────────────────── */
// ── Put these constants at the top of your file (outside any component) ──
const EMAILJS_SERVICE_ID = "service_a7id83j";   // ← your Service ID
const EMAILJS_TEMPLATE_ID = "template_agio3hs";  // ← your Template ID
const EMAILJS_PUBLIC_KEY = "ca1ZVzbCJikmq_gsb"; // ← your Public Key

function Contact() {
  const [ref, visible] = useReveal();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null); // null | "sending" | "sent" | "error"
  const w = useWindowWidth();
  const isMobile = w < 768;

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = () => {
    // Validate
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!form.name || !emailValid || !form.message) {
      setStatus("error");
      setTimeout(() => setStatus(null), 3000);
      return;
    }

    setStatus("sending");

    emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        from_name:  form.name,
        from_email: form.email,
        subject:    form.subject || "(No subject)",
        message:    form.message,
      },
      EMAILJS_PUBLIC_KEY
    )
    .then(() => {
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus(null), 4000);
    })
    .catch(() => {
      setStatus("error");
      setTimeout(() => setStatus(null), 4000);
    });
  };

  const inp = {
    width: "100%", background: "rgba(13,22,41,0.8)",
    border: "1px solid rgba(0,212,255,0.16)", borderRadius: 8,
    padding: "12px 14px", color: "#e2e8f0",
    fontFamily: "'Outfit',sans-serif", fontSize: 14,
    outline: "none", transition: "border-color 0.2s",
  };

  // Button label + color based on status
  const btnLabel = {
    null:     "Send Message →",
    sending:  "Sending...",
    sent:     "✓ Message Sent!",
    error:    "✗ Please check your details",
  }[status] ?? "Send Message →";

  const btnBg = {
    null:    "linear-gradient(135deg,#00d4ff,#0ea5e9)",
    sending: "linear-gradient(135deg,#475569,#334155)",
    sent:    "linear-gradient(135deg,#10b981,#059669)",
    error:   "linear-gradient(135deg,#ef4444,#dc2626)",
  }[status] ?? "linear-gradient(135deg,#00d4ff,#0ea5e9)";

  const contacts = [
    { icon: <Mail size={18} />, label: "Email", value: "alaeddine.aitelhadj@gmail.com", href: "mailto:alaeddine.aitelhadj@gmail.com", accent: "#00d4ff" },
    { icon: <Github size={18} />, label: "GitHub", value: "github.com/alaeddineaitelhadj", href: "https://github.com/alaeddineaitelhadj", accent: "#7c3aed" },
    { icon: <Linkedin size={18} />, label: "LinkedIn", value: "Connect on LinkedIn", href: "https://www.linkedin.com/in/ala-eddine-ait-elhadj-894a72215/", accent: "#0ea5e9" },
    { icon: <MapPin size={18} />, label: "Location", value: "Mohammedia, Morocco 🇲🇦", href: null, accent: "#f59e0b" },
  ];

  return (
    <section id="contact" style={{ padding: "100px 24px" }}>
      <div ref={ref} className={`reveal${visible ? " in-view" : ""}`} style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel text="Get In Touch" />
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(28px,4vw,46px)", fontWeight: 800, color: "#f1f5f9", marginTop: 12, marginBottom: 14, letterSpacing: "-1.2px" }}>
          Let's <span className="grad-text">Connect</span>
        </h2>
        <p style={{ color: "#94a3b8", fontSize: 15, marginBottom: 48, maxWidth: 480, lineHeight: 1.75, fontFamily: "'Outfit',sans-serif" }}>
          Open to internships, freelance projects, and exciting collaborations. Drop a message and let's build something remarkable.
        </p>

        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1.2fr", gap: 44, alignItems: "start" }}>
          {/* Contact info */}
          <div>
            {contacts.map(({ icon, label, value, href, accent }) => (
              <div key={label} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 26 }}>
                <div style={{ width: 44, height: 44, borderRadius: 11, background: `${accent}10`, border: `1px solid ${accent}24`, display: "flex", alignItems: "center", justifyContent: "center", color: accent, flexShrink: 0 }}>{icon}</div>
                <div>
                  <div style={{ fontSize: 10, color: "#475569", fontFamily: "'Space Mono',monospace", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 5 }}>{label}</div>
                  {href
                    ? <a href={href} target="_blank" rel="noreferrer" style={{ color: "#e2e8f0", textDecoration: "none", fontSize: 14, transition: "color 0.2s" }}
                        onMouseEnter={e => e.target.style.color = accent}
                        onMouseLeave={e => e.target.style.color = "#e2e8f0"}>{value}</a>
                    : <span style={{ color: "#e2e8f0", fontSize: 14 }}>{value}</span>
                  }
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="glass-static" style={{ borderRadius: 18, padding: "30px 26px" }}>
            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12, marginBottom: 12 }}>
              {[["name", "Your Name"], ["email", "Your Email"]].map(([n, ph]) => (
                <input key={n} name={n} value={form[n]} onChange={handle} placeholder={ph} style={inp}
                  onFocus={e => e.target.style.borderColor = "rgba(0,212,255,0.55)"}
                  onBlur={e => e.target.style.borderColor = "rgba(0,212,255,0.16)"} />
              ))}
            </div>
            <input name="subject" value={form.subject} onChange={handle} placeholder="Subject" style={{ ...inp, marginBottom: 12 }}
              onFocus={e => e.target.style.borderColor = "rgba(0,212,255,0.55)"}
              onBlur={e => e.target.style.borderColor = "rgba(0,212,255,0.16)"} />
            <textarea name="message" value={form.message} onChange={handle}
              placeholder="Tell me about your project or opportunity..." rows={5}
              style={{ ...inp, resize: "vertical", marginBottom: 16 }}
              onFocus={e => e.target.style.borderColor = "rgba(0,212,255,0.55)"}
              onBlur={e => e.target.style.borderColor = "rgba(0,212,255,0.16)"} />

            <button
              onClick={submit}
              disabled={status === "sending"}
              className="btn-primary"
              style={{
                width: "100%", padding: 14, borderRadius: 9, fontSize: 13,
                letterSpacing: "0.5px", background: btnBg,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                opacity: status === "sending" ? 0.7 : 1,
                cursor: status === "sending" ? "not-allowed" : "pointer",
              }}>
              {btnLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ─────────────────────────────────────────────────── */
function Footer({ scrollTo }) {
  return (
    <footer style={{ borderTop: "1px solid rgba(0,212,255,0.07)", padding: "44px 24px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
        <div>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 18, fontWeight: 700, color: "#00d4ff", marginBottom: 6 }}>{"<3ALA2/>"}</div>
          <p style={{ color: "#374151", fontSize: 12, fontFamily: "'Space Mono',monospace" }}>
            © {new Date().getFullYear()} Ala Eddine AIT EL HADJ </p>
        </div>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {[["hero", "Home"], ["about", "About"], ["projects", "Projects"], ["contact", "Contact"]].map(([id, l]) => (
            <button key={id} className="nav-link" onClick={() => scrollTo(id)} style={{ fontSize: 11 }}>{l}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {[{ icon: <Github size={16} />, href: "https://github.com/alaeddineaitelhadj" }, { icon: <Linkedin size={16} />, href: "https://www.linkedin.com/in/ala-eddine-ait-elhadj-894a72215/" }, { icon: <Mail size={16} />, href: "mailto:alaeddine.aitelhadj@gmail.com" }].map(({ icon, href }, i) => (
            <a key={i} href={href} target="_blank" rel="noreferrer"
              style={{ width: 36, height: 36, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "#475569", textDecoration: "none", transition: "all 0.25s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#00d4ff44"; e.currentTarget.style.color = "#00d4ff"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#475569"; }}>
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ─── ROOT ───────────────────────────────────────────────────── */
export default function Portfolio() {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = GLOBAL_CSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div style={{ background: "#030912", minHeight: "100vh", fontFamily: "'Outfit',sans-serif", color: "#e2e8f0", position: "relative" }}>
      <ScrollProgress />
      <ParticleCanvas />

      {/* Grid overlay */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(0,212,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.025) 1px,transparent 1px)",
        backgroundSize: "64px 64px",
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar scrollTo={scrollTo} />
        <Hero scrollTo={scrollTo} />
        <About />
        <Skills />
        <Projects />

        <Leadership />
        <Certifications />
        <Contact />
        <Footer scrollTo={scrollTo} />
      </div>
    </div>
  );
}
