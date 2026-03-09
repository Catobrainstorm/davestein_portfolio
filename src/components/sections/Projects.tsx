"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "@/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px)", () => {
      const track   = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getAmt = () => -(track.scrollWidth - window.innerWidth);

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${Math.abs(getAmt()) + 500}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        scrub: 1.4,
        animation: gsap.to(track, { x: getAmt, ease: "none" }),
        onUpdate: (self) => {
          const idx = Math.min(Math.floor(self.progress * PROJECTS.length), PROJECTS.length - 1);
          setActive(idx);
        },
      });

      setTimeout(() => ScrollTrigger.refresh(), 400);
      return () => st.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" style={{ background: "#141414", position: "relative" }}>

      {/* ═══ DESKTOP ═══ */}
      <div className="proj-desktop" style={{ height: "100vh", overflow: "hidden", position: "relative", display: "flex", flexDirection: "column" }}>

        {/* ── HEADER ROW (fixed, above cards) ── */}
        <div style={{ flexShrink: 0, padding: "36px 64px 0", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          {/* Left: label + title */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "12px" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#FFDAB9" }}>/ 02</span>
              <div style={{ height: "1px", width: "36px", background: "rgba(255,218,185,0.25)" }} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#616161" }}>Selected Work</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "4.2rem", letterSpacing: "-0.03em", lineHeight: 0.88, margin: 0, color: "#F0F0F0" }}>
              Selected <span style={{ color: "#FFDAB9" }}>Work.</span>
            </h2>
          </div>

          {/* Right: counter + hint */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px", paddingBottom: "4px" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "5px" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "24px", color: "#FFDAB9" }}>{String(active + 1).padStart(2, "0")}</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "#616161" }}>/ {String(PROJECTS.length).padStart(2, "0")}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(255,255,255,0.15)" }}>scroll to explore</span>
              <span style={{ color: "#FFDAB9", opacity: 0.5, fontSize: "12px" }}>→</span>
            </div>
          </div>
        </div>

        {/* ── CARDS TRACK ── */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", overflow: "hidden", marginTop: "24px" }}>
          <div ref={trackRef} style={{ display: "flex", alignItems: "center", gap: "20px", paddingLeft: "64px", paddingRight: "64px", willChange: "transform" }}>

            {PROJECTS.map((p) => (
              <div key={p.id}
                style={{ width: "480px", height: "64vh", flexShrink: 0, borderRadius: "20px", overflow: "hidden", position: "relative", background: p.color, border: "1px solid rgba(255,255,255,0.06)", boxShadow: "0 32px 64px rgba(0,0,0,0.5)", transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1), border-color 0.4s ease", cursor: "default" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-8px)"; (e.currentTarget as HTMLElement).style.borderColor = `${p.accent}45`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)"; }}>

                {/* Image */}
                <img src={p.image} alt={p.title} loading="lazy"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.15, transition: "opacity 0.6s ease" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.opacity = "0.28"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.opacity = "0.15"; }} />

                {/* Gradients */}
                <div style={{ position: "absolute", inset: 0, background: `linear-gradient(145deg, ${p.color}f0 0%, ${p.color}60 55%, transparent 100%)`, zIndex: 1 }} />
                <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${p.color} 0%, ${p.color}e0 40%, transparent 80%)`, zIndex: 1 }} />

                {/* Big bg number */}
                <div style={{ position: "absolute", top: "8px", right: "16px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "120px", color: "rgba(255,255,255,0.035)", lineHeight: 1, userSelect: "none", zIndex: 2 }}>{p.id}</div>

                {/* Top meta pills */}
                <div style={{ position: "absolute", top: "20px", left: "20px", zIndex: 4, display: "flex", gap: "7px" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", padding: "4px 10px", borderRadius: "999px" }}>{p.year}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", padding: "4px 10px", borderRadius: "999px" }}>{p.role}</span>
                </div>

                {/* Accent glow */}
                <div style={{ position: "absolute", bottom: "-20px", left: "10%", width: "200px", height: "200px", borderRadius: "50%", background: `radial-gradient(circle, ${p.accent}22 0%, transparent 70%)`, filter: "blur(48px)", zIndex: 2, pointerEvents: "none" }} />

                {/* Bottom content */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 5, padding: "22px 24px 26px" }}>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "10px" }}>
                    {p.tags.map(t => (
                      <span key={t} style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.1em", padding: "3px 10px", borderRadius: "999px", border: `1px solid ${p.accent}40`, color: p.accent, background: `${p.accent}0e` }}>{t}</span>
                    ))}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.75rem", color: "#F0F0F0", letterSpacing: "-0.02em", lineHeight: 1.05, margin: "0 0 7px" }}>{p.title}</h3>
                  <div style={{ width: "28px", height: "1px", background: `${p.accent}55`, marginBottom: "9px" }} />
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", lineHeight: 1.8, color: "rgba(240,240,240,0.38)", margin: "0 0 18px" }}>{p.desc}</p>
                  {p.live !== "#" ? (
                    <a href={p.live} target="_blank" rel="noopener noreferrer"
                      style={{ display: "inline-flex", alignItems: "center", gap: "7px", fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700, background: p.accent, color: "#141414", padding: "9px 20px", borderRadius: "999px", textDecoration: "none", transition: "all 0.3s ease" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${p.accent}50`; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}>
                      View Live →
                    </a>
                  ) : (
                    <span style={{ display: "inline-flex", fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.13em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.08)", padding: "9px 20px", borderRadius: "999px" }}>In Development</span>
                  )}
                </div>
              </div>
            ))}

            <div style={{ width: "64px", flexShrink: 0 }} />
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ flexShrink: 0, height: "2px", background: "rgba(255,255,255,0.04)", margin: "0" }}>
          <div style={{ height: "100%", background: "#FFDAB9", opacity: 0.45, transition: "width 0.5s ease", width: `${((active + 1) / PROJECTS.length) * 100}%` }} />
        </div>

      </div>

      {/* ═══ MOBILE ═══ */}
      <div className="proj-mobile" style={{ display: "none", padding: "72px 20px 60px", flexDirection: "column" }}>
        <div style={{ marginBottom: "32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#FFDAB9" }}>/ 02</span>
            <div style={{ height: "1px", width: "28px", background: "rgba(255,218,185,0.25)" }} />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#616161" }}>Selected Work</span>
          </div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(2.6rem,10vw,3.6rem)", lineHeight: 0.9, letterSpacing: "-0.03em", margin: "0 0 12px" }}>
            Selected <span style={{ color: "#FFDAB9" }}>Work.</span>
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", lineHeight: 1.8, color: "rgba(240,240,240,0.34)", margin: 0 }}>Real projects. Shipped. Still running.</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {PROJECTS.map((p) => (
            <div key={p.id} style={{ borderRadius: "18px", overflow: "hidden", position: "relative", background: p.color, border: "1px solid rgba(255,255,255,0.06)", boxShadow: "0 20px 50px rgba(0,0,0,0.5)", minHeight: "380px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              <img src={p.image} alt={p.title} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.15 }} />
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${p.color} 0%, ${p.color}d0 50%, transparent 100%)`, zIndex: 1 }} />
              <div style={{ position: "absolute", top: "14px", right: "14px", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "75px", color: "rgba(255,255,255,0.04)", lineHeight: 1, userSelect: "none", zIndex: 2 }}>{p.id}</div>
              <div style={{ position: "absolute", top: "14px", left: "14px", zIndex: 4, display: "flex", gap: "6px", flexWrap: "wrap" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "8px", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", padding: "3px 8px", borderRadius: "999px" }}>{p.year}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "8px", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", padding: "3px 8px", borderRadius: "999px" }}>{p.role}</span>
              </div>
              <div style={{ position: "relative", zIndex: 3, padding: "18px" }}>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "9px" }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.1em", padding: "3px 9px", borderRadius: "999px", border: `1px solid ${p.accent}40`, color: p.accent, background: `${p.accent}0e` }}>{t}</span>
                  ))}
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(1.4rem,5vw,1.9rem)", color: "#F0F0F0", letterSpacing: "-0.02em", lineHeight: 1.05, margin: "0 0 6px" }}>{p.title}</h3>
                <div style={{ width: "24px", height: "1px", background: `${p.accent}55`, marginBottom: "8px" }} />
                <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", lineHeight: 1.78, color: "rgba(240,240,240,0.4)", margin: "0 0 14px" }}>{p.desc}</p>
                {p.live !== "#" ? (
                  <a href={p.live} target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, background: p.accent, color: "#141414", padding: "9px 18px", borderRadius: "999px", textDecoration: "none" }}>
                    View Live →
                  </a>
                ) : (
                  <span style={{ display: "inline-flex", fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.22)", border: "1px solid rgba(255,255,255,0.08)", padding: "9px 18px", borderRadius: "999px" }}>In Development</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 899px) {
          .proj-desktop { display: none !important; }
          .proj-mobile   { display: flex !important; }
        }
      `}</style>
    </section>
  );
}