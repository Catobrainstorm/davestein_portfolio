"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SKILLS } from "@/constants";

gsap.registerPlugin(ScrollTrigger);

const catColor: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  Frontend: { bg: "rgba(255,218,185,0.07)", border: "rgba(255,218,185,0.3)",  text: "#FFDAB9", glow: "rgba(255,218,185,0.15)" },
  Backend:  { bg: "rgba(157,67,67,0.08)",   border: "rgba(157,67,67,0.35)",   text: "#e08080", glow: "rgba(157,67,67,0.15)"  },
  Creative: { bg: "rgba(255,218,185,0.07)", border: "rgba(255,218,185,0.3)",  text: "#FFDAB9", glow: "rgba(255,218,185,0.15)" },
  Database: { bg: "rgba(97,97,97,0.1)",     border: "rgba(97,97,97,0.4)",     text: "#a0a0a0", glow: "rgba(97,97,97,0.15)"   },
  AI:       { bg: "rgba(157,67,67,0.08)",   border: "rgba(157,67,67,0.35)",   text: "#e08080", glow: "rgba(157,67,67,0.15)"  },
  DevOps:   { bg: "rgba(41,41,61,0.4)",     border: "rgba(130,130,180,0.25)", text: "#9090c0", glow: "rgba(130,130,180,0.1)" },
};

const catLabel: Record<string, string> = {
  Frontend: "Interface",
  Backend:  "Server",
  Creative: "Creative",
  Database: "Data",
  AI:       "Intelligence",
  DevOps:   "Infrastructure",
};

// Group skills by category preserving order
const CATEGORIES = Array.from(new Set(SKILLS.map(s => s.category)));

// Marquee rows — split all skills into 3 rows for diagonal effect
const ROW1 = [...SKILLS, ...SKILLS].slice(0, 8);
const ROW2 = [...SKILLS.slice(4), ...SKILLS].slice(0, 8);
const ROW3 = [...SKILLS.slice(8), ...SKILLS].slice(0, 8);

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Label
      gsap.fromTo(".sk-label",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".sk-label", start: "top 88%" } });

      // Heading words
      gsap.fromTo(".sk-word",
        { y: 60, opacity: 0, skewY: 2 },
        { y: 0, opacity: 1, skewY: 0, duration: 1, stagger: 0.12, ease: "power4.out",
          scrollTrigger: { trigger: ".sk-heading", start: "top 85%" } });

      // Category cards stagger in
      gsap.fromTo(".sk-cat",
        { y: 50, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: ".sk-grid", start: "top 82%" } });

      // Skill pills inside each card
      gsap.fromTo(".sk-pill",
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.35, stagger: 0.04, ease: "back.out(1.7)",
          scrollTrigger: { trigger: ".sk-grid", start: "top 78%" } });

      // Stats
      gsap.fromTo(".sk-stat",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: ".sk-stats", start: "top 86%" } });

      // Diagonal marquee rows — scroll-linked speed
      const rows = [".sk-row1", ".sk-row2", ".sk-row3"];
      const dirs = [-1, 1, -1];
      rows.forEach((sel, i) => {
        gsap.to(sel, {
          x: dirs[i] * 120,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5 + i * 0.3,
          },
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" style={{ background: "#141414", position: "relative", overflow: "hidden", paddingBottom: "clamp(80px,10vw,140px)" }}>

      {/* Big bg number */}
      <div style={{ position: "absolute", left: "-2%", top: "8%", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(100px,18vw,200px)", color: "rgba(255,218,185,0.025)", lineHeight: 1, pointerEvents: "none", userSelect: "none", zIndex: 0 }}>03</div>

      {/* Subtle diagonal lines bg */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none", opacity: 0.025, backgroundImage: "repeating-linear-gradient(135deg, #FFDAB9 0px, #FFDAB9 1px, transparent 1px, transparent 60px)" }} />

      <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "clamp(80px,10vw,140px) clamp(20px,5vw,72px) 0", position: "relative", zIndex: 1 }}>

        {/* Label */}
        <div className="sk-label" style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "clamp(28px,4vw,48px)" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#FFDAB9" }}>/ 03</span>
          <div style={{ height: "1px", width: "40px", background: "rgba(255,218,185,0.25)" }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#616161" }}>Arsenal</span>
        </div>

        {/* Heading */}
        <div className="sk-heading" style={{ marginBottom: "clamp(48px,7vw,96px)" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(2.4rem,6vw,6rem)", lineHeight: 0.9, letterSpacing: "-0.03em", margin: 0 }}>
            <span className="sk-word" style={{ display: "block", color: "#F0F0F0" }}>Tools of</span>
            <span className="sk-word" style={{ display: "block", color: "#FFDAB9" }}>the trade.</span>
          </h2>
        </div>

        {/* ── DIAGONAL MARQUEE ROWS ── */}
        <div style={{ position: "relative", marginBottom: "clamp(48px,7vw,96px)", overflow: "hidden" }}>

          {/* Fade edges */}
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "120px", background: "linear-gradient(to right, #141414, transparent)", zIndex: 10, pointerEvents: "none" }} />
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "120px", background: "linear-gradient(to left, #141414, transparent)", zIndex: 10, pointerEvents: "none" }} />

          {/* Row 1 — shifted left */}
          <div className="sk-row1" style={{ display: "flex", gap: "12px", marginBottom: "12px", marginLeft: "-40px", transform: "skewX(-3deg)" }}>
            {[...SKILLS, ...SKILLS, ...SKILLS].map((s, i) => {
              const c = catColor[s.category];
              return (
                <div key={i} style={{ flexShrink: 0, padding: "10px 20px", borderRadius: "999px", background: c.bg, border: `1px solid ${c.border}`, display: "flex", alignItems: "center", gap: "8px", transition: "all 0.3s ease", cursor: "default" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "skewX(3deg) translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${c.glow}`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.1em", color: c.text, whiteSpace: "nowrap" }}>{s.name}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "8px", color: c.text, opacity: 0.45, letterSpacing: "0.08em" }}>{s.category}</span>
                </div>
              );
            })}
          </div>

          {/* Row 2 — shifted right */}
          <div className="sk-row2" style={{ display: "flex", gap: "12px", marginBottom: "12px", marginLeft: "80px", transform: "skewX(-3deg)" }}>
            {[...SKILLS.slice(3), ...SKILLS, ...SKILLS].map((s, i) => {
              const c = catColor[s.category];
              return (
                <div key={i} style={{ flexShrink: 0, padding: "10px 20px", borderRadius: "999px", background: c.bg, border: `1px solid ${c.border}`, display: "flex", alignItems: "center", gap: "8px", transition: "all 0.3s ease", cursor: "default" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "skewX(3deg) translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${c.glow}`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.1em", color: c.text, whiteSpace: "nowrap" }}>{s.name}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "8px", color: c.text, opacity: 0.45, letterSpacing: "0.08em" }}>{s.category}</span>
                </div>
              );
            })}
          </div>

          {/* Row 3 — shifted left again */}
          <div className="sk-row3" style={{ display: "flex", gap: "12px", marginLeft: "-20px", transform: "skewX(-3deg)" }}>
            {[...SKILLS.slice(6), ...SKILLS, ...SKILLS].map((s, i) => {
              const c = catColor[s.category];
              return (
                <div key={i} style={{ flexShrink: 0, padding: "10px 20px", borderRadius: "999px", background: c.bg, border: `1px solid ${c.border}`, display: "flex", alignItems: "center", gap: "8px", transition: "all 0.3s ease", cursor: "default" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "skewX(3deg) translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${c.glow}`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.1em", color: c.text, whiteSpace: "nowrap" }}>{s.name}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "8px", color: c.text, opacity: 0.45, letterSpacing: "0.08em" }}>{s.category}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "linear-gradient(90deg, rgba(255,218,185,0.12), transparent)", marginBottom: "clamp(48px,7vw,96px)" }} />

        {/* ── CATEGORY GRID ── */}
        <div className="sk-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "clamp(48px,7vw,96px)" }}>
          {CATEGORIES.map((cat) => {
            const c = catColor[cat];
            const catSkills = SKILLS.filter(s => s.category === cat);
            return (
              <div key={cat} className="sk-cat"
                style={{ background: "#1a1a1a", border: `1px solid rgba(255,255,255,0.05)`, borderRadius: "20px", padding: "24px", transition: "all 0.4s ease", cursor: "default", position: "relative", overflow: "hidden" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${c.border}`; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 48px ${c.glow}`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.05)"; (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}>

                {/* Glow corner */}
                <div style={{ position: "absolute", top: "-30px", right: "-30px", width: "100px", height: "100px", borderRadius: "50%", background: `radial-gradient(circle, ${c.glow} 0%, transparent 70%)`, pointerEvents: "none" }} />

                {/* Category label */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.22em", textTransform: "uppercase", color: c.text }}>{catLabel[cat]}</span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "28px", color: c.text, opacity: 0.12, lineHeight: 1 }}>{catSkills.length}</span>
                </div>

                {/* Pills */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {catSkills.map(s => (
                    <span key={s.name} className="sk-pill"
                      style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.08em", padding: "5px 12px", borderRadius: "999px", border: `1px solid ${c.border}`, color: c.text, background: c.bg }}>
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* ── STATS ROW ── */}
        <div className="sk-stats" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", background: "rgba(255,255,255,0.04)", borderRadius: "20px", overflow: "hidden" }}>
          {[
            { n: "15+", label: "Projects Shipped" },
            { n: "3+",  label: "Years Building" },
            { n: "6",   label: "Tech Categories" },
            { n: "∞",   label: "Problems to Solve" },
          ].map((s, i) => (
            <div key={i} className="sk-stat"
              style={{ background: "#1a1a1a", padding: "28px 24px", textAlign: "center", transition: "background 0.3s ease", cursor: "default" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#222"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "#1a1a1a"; }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(1.6rem,2.5vw,2.2rem)", color: "#FFDAB9", lineHeight: 1, marginBottom: "8px" }}>{s.n}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#616161" }}>{s.label}</div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          #skills .sk-grid { grid-template-columns: 1fr 1fr !important; }
          #skills .sk-stats { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          #skills .sk-grid { grid-template-columns: 1fr !important; }
          #skills .sk-stats { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}