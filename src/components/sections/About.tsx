"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const traits = [
  { label: "Philosophy", value: "Systems over features. Every project is a living machine with purpose." },
  { label: "Approach", value: "Math-brained, design-hearted. I bring rigorous thinking to creative problems." },
  { label: "Currently", value: "Exploring LLM integration, RAG pipelines & AI-powered user experiences." },
  { label: "Origin", value: "Self-taught from Lagos. No shortcuts — just years of obsession and output." },
];

const stack = [
  { name: "React / Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "TailwindCSS", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Laravel", category: "Backend" },
  { name: "Firebase", category: "Cloud" },
  { name: "Three.js", category: "Creative" },
  { name: "GSAP", category: "Creative" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Python", category: "AI" },
  { name: "Docker", category: "DevOps" },
];

const catColor: Record<string, { bg: string; border: string; text: string }> = {
  Frontend: { bg: "rgba(255,218,185,0.1)",  border: "rgba(255,218,185,0.35)", text: "#FFDAB9" },
  Backend:  { bg: "rgba(157,67,67,0.12)",   border: "rgba(157,67,67,0.45)",   text: "#e08080" },
  Cloud:    { bg: "rgba(41,41,61,0.5)",     border: "rgba(160,160,192,0.2)",  text: "#a0a0c0" },
  Creative: { bg: "rgba(255,218,185,0.1)",  border: "rgba(255,218,185,0.35)", text: "#FFDAB9" },
  Database: { bg: "rgba(97,97,97,0.2)",     border: "rgba(97,97,97,0.5)",     text: "#b0b0b0" },
  AI:       { bg: "rgba(157,67,67,0.12)",   border: "rgba(157,67,67,0.45)",   text: "#e08080" },
  DevOps:   { bg: "rgba(41,41,61,0.5)",     border: "rgba(160,160,192,0.2)",  text: "#a0a0c0" },
};

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.fromTo(".ab-label",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".ab-label", start: "top 88%" } });

      gsap.fromTo(".ab-word",
        { y: 70, opacity: 0, skewY: 3 },
        { y: 0, opacity: 1, skewY: 0, duration: 1, stagger: 0.15, ease: "power4.out",
          scrollTrigger: { trigger: ".ab-heading", start: "top 85%" } });

      gsap.fromTo(".ab-para",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.2, ease: "power3.out",
          scrollTrigger: { trigger: ".ab-paras", start: "top 82%" } });

      gsap.fromTo(".ab-trait",
        { x: -24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.55, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: ".ab-traits", start: "top 85%" } });

      gsap.fromTo(".ab-pill",
        { scale: 0.75, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, stagger: 0.04, ease: "back.out(1.7)",
          scrollTrigger: { trigger: ".ab-pills", start: "top 88%" } });

      gsap.fromTo(".ab-avail",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ".ab-avail", start: "top 90%" } });

      // Photo subtle scale
      gsap.fromTo(photoRef.current,
        { scale: 0.93 },
        { scale: 1, ease: "none",
          scrollTrigger: {
            trigger: photoRef.current,
            start: "top 80%",
            end: "bottom 20%",
            scrub: 2,
          }
        });

      setTimeout(() => ScrollTrigger.refresh(), 300);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" style={{ background: "#141414", position: "relative", overflow: "hidden" }}>

      {/* Bg number */}
      <div style={{ position: "absolute", right: "-2%", top: "6%", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(100px,18vw,200px)", color: "rgba(255,218,185,0.025)", lineHeight: 1, pointerEvents: "none", userSelect: "none", zIndex: 0 }}>01</div>

      <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "clamp(80px,10vw,140px) clamp(20px,5vw,72px) clamp(80px,10vw,140px)", position: "relative", zIndex: 1 }}>

        {/* Label */}
        <div className="ab-label" style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "clamp(28px,4vw,48px)" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#FFDAB9" }}>/ 01</span>
          <div style={{ height: "1px", width: "40px", background: "rgba(255,218,185,0.25)" }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#616161" }}>About Me</span>
        </div>

        {/* Heading */}
        <div className="ab-heading" style={{ marginBottom: "clamp(40px,6vw,80px)" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(2.2rem,6vw,6rem)", lineHeight: 0.92, letterSpacing: "-0.03em", margin: 0 }}>
            <span className="ab-word" style={{ display: "block", color: "#F0F0F0" }}>A builder</span>
            <span className="ab-word" style={{ display: "block", color: "#FFDAB9" }}>who thinks</span>
            <span className="ab-word" style={{ display: "block", color: "rgba(240,240,240,0.18)" }}>in systems.</span>
          </h2>
        </div>

        {/* TWO COLUMNS — pure CSS sticky */}
        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "clamp(32px,5vw,80px)", alignItems: "start" }}>

          {/* LEFT — CSS sticky centered */}
          <div style={{ position: "sticky", top: 0, height: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", gap: "20px" }}>

            {/* Photo */}
            <div ref={photoRef} style={{ width: "100%", aspectRatio: "3/4", borderRadius: "20px", overflow: "hidden", background: "linear-gradient(160deg,#29293D 0%,#1a1a1a 100%)", position: "relative", border: "1px solid rgba(255,218,185,0.08)", boxShadow: "0 32px 64px rgba(0,0,0,0.5)" }}>
              <div style={{ position: "absolute", top: "14px", left: "14px", width: "18px", height: "18px", borderTop: "1.5px solid rgba(255,218,185,0.4)", borderLeft: "1.5px solid rgba(255,218,185,0.4)", zIndex: 2 }} />
              <div style={{ position: "absolute", top: "14px", right: "14px", width: "18px", height: "18px", borderTop: "1.5px solid rgba(255,218,185,0.4)", borderRight: "1.5px solid rgba(255,218,185,0.4)", zIndex: 2 }} />
              <div style={{ position: "absolute", bottom: "14px", left: "14px", width: "18px", height: "18px", borderBottom: "1.5px solid rgba(255,218,185,0.4)", borderLeft: "1.5px solid rgba(255,218,185,0.4)", zIndex: 2 }} />
              <div style={{ position: "absolute", bottom: "14px", right: "14px", width: "18px", height: "18px", borderBottom: "1.5px solid rgba(255,218,185,0.4)", borderRight: "1.5px solid rgba(255,218,185,0.4)", zIndex: 2 }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "55%", background: "linear-gradient(to top,rgba(20,20,20,0.9),transparent)", zIndex: 1 }} />
              <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {/* The actual photo */}
                <Image
                  src="/images/image1.jpeg"
                  alt="David Aladejobi"
                  fill
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                  priority
                />
              </div>
              <div style={{ position: "absolute", bottom: "18px", left: "18px", zIndex: 2 }}>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "16px", color: "#F0F0F0", margin: "0 0 2px" }}>David Aladejobi</p>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "#FFDAB9", letterSpacing: "0.14em", textTransform: "uppercase", margin: 0 }}>System Scientist · Lagos</p>
              </div>
            </div>

            {/* Quote */}
            <div style={{ background: "#1e1e1e", border: "1px solid rgba(255,218,185,0.1)", borderRadius: "18px", padding: "22px 24px", position: "relative", overflow: "hidden", transition: "all 0.4s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,218,185,0.28)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,218,185,0.1)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
              <div style={{ position: "absolute", top: "-8px", right: "14px", fontFamily: "var(--font-display)", fontSize: "72px", color: "rgba(255,218,185,0.06)", lineHeight: 1, pointerEvents: "none" }}>"</div>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "16px", color: "#F0F0F0", lineHeight: 1.5, margin: "0 0 12px", position: "relative", zIndex: 1 }}>
                I can build whatever <span style={{ color: "#FFDAB9" }}>one imagines.</span>
              </p>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#616161", margin: 0 }}>— David Aladejobi</p>
            </div>

          </div>

          {/* RIGHT — scrolls normally */}
          <div style={{ display: "flex", flexDirection: "column", gap: "52px", paddingTop: "10vh", paddingBottom: "10vh" }}>

            <div className="ab-paras" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <p className="ab-para" style={{ fontFamily: "var(--font-body)", fontSize: "clamp(14px,1.4vw,16px)", lineHeight: 1.95, color: "rgba(240,240,240,0.5)", margin: 0 }}>
                I'm David — a <span style={{ color: "#F0F0F0", fontWeight: 500 }}>19-year-old self-taught Full-Stack Engineer</span> and System Scientist from Lagos, Nigeria. I don't just write code — I architect experiences, engineer logic, and push interfaces into territory most developers don't explore.
              </p>
              <p className="ab-para" style={{ fontFamily: "var(--font-body)", fontSize: "clamp(14px,1.4vw,16px)", lineHeight: 1.95, color: "rgba(240,240,240,0.5)", margin: 0 }}>
                From real-time Firebase platforms to 3D Three.js worlds, from Laravel backends to AI-powered workflows — I move across the full stack with one goal: build things that <span style={{ color: "#FFDAB9", fontWeight: 500 }}>actually matter</span>.
              </p>
              <p className="ab-para" style={{ fontFamily: "var(--font-body)", fontSize: "clamp(14px,1.4vw,16px)", lineHeight: 1.95, color: "rgba(240,240,240,0.5)", margin: 0 }}>
                My foundation in <span style={{ color: "#F0F0F0", fontWeight: 500 }}>mathematics and physics</span> gives me a systems-level view most developers lack — I don't just solve problems, I understand why they exist.
              </p>
            </div>

            <div style={{ height: "1px", background: "linear-gradient(90deg,rgba(255,218,185,0.15),transparent)" }} />

            <div className="ab-traits">
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#616161", marginBottom: "20px" }}>Core Traits</p>
              {traits.map(t => (
                <div key={t.label} className="ab-trait" style={{ display: "flex", gap: "24px", padding: "18px 0", borderBottom: "1px solid rgba(255,255,255,0.04)", transition: "all 0.3s ease", cursor: "default" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderBottomColor = "rgba(255,218,185,0.18)"; (e.currentTarget as HTMLElement).style.paddingLeft = "8px"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderBottomColor = "rgba(255,255,255,0.04)"; (e.currentTarget as HTMLElement).style.paddingLeft = "0"; }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.16em", textTransform: "uppercase", color: "#FFDAB9", minWidth: "80px", paddingTop: "2px", flexShrink: 0 }}>{t.label}</span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "rgba(240,240,240,0.5)", lineHeight: 1.75 }}>{t.value}</span>
                </div>
              ))}
            </div>

            <div style={{ height: "1px", background: "linear-gradient(90deg,rgba(255,218,185,0.15),transparent)" }} />

            <div className="ab-pills">
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#616161", marginBottom: "24px" }}>Tech Arsenal</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {stack.map(tech => {
                  const c = catColor[tech.category];
                  return (
                    <span key={tech.name} className="ab-pill"
                      style={{ fontFamily: "var(--font-mono)", fontSize: "11px", fontWeight: 500, letterSpacing: "0.08em", padding: "8px 18px", borderRadius: "999px", border: `1px solid ${c.border}`, color: c.text, background: c.bg, cursor: "default", transition: "all 0.25s ease", display: "inline-block" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 20px rgba(0,0,0,0.3)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}>
                      {tech.name}
                    </span>
                  );
                })}
              </div>
            </div>

            <div style={{ height: "1px", background: "linear-gradient(90deg,rgba(255,218,185,0.15),transparent)" }} />

            <div className="ab-avail" style={{ background: "#1e1e1e", border: "1px solid rgba(255,218,185,0.12)", borderRadius: "20px", padding: "28px 32px", display: "flex", alignItems: "center", gap: "20px", transition: "all 0.4s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,218,185,0.3)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 20px 50px rgba(0,0,0,0.4)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,218,185,0.12)"; (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}>
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FFDAB9", flexShrink: 0, animation: "pulse-glow 2s ease-in-out infinite", boxShadow: "0 0 12px rgba(255,218,185,0.5)" }} />
              <div>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.22em", textTransform: "uppercase", color: "#FFDAB9", margin: "0 0 6px" }}>Open to Opportunities</p>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "#616161", margin: 0 }}>Full-time · Freelance · Remote worldwide</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
          .about-grid > div:first-child {
            position: relative !important;
            height: auto !important;
            top: auto !important;
          }
        }
      `}</style>
    </section>
  );
}