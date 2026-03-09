"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PERSONAL, STATS } from "@/constants";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

function useCounter(target: number, suffix: string, duration = 2) {
  const [count, setCount] = useState("0");
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const startTime = performance.now();
        const animate = (now: number) => {
          const elapsed = (now - startTime) / 1000;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * target) + suffix);
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix, duration]);

  return { ref, count };
}

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, count } = useCounter(value, suffix);
  return (
    <div ref={ref} style={{ paddingLeft: "16px", borderLeft: "1px solid rgba(255,218,185,0.2)" }}>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(1.4rem, 2.5vw, 2rem)", color: "#FFDAB9", lineHeight: 1, marginBottom: "5px" }}>{count}</div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#616161" }}>{label}</div>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef   = useRef<HTMLDivElement>(null);
  const textRef    = useRef<HTMLDivElement>(null);
  const nameRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo(photoRef.current, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: "power4.out" })
      .fromTo(".h-tag",   { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, "-=0.8")
      .fromTo(".h-n1",    { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1,   ease: "power4.out" }, "-=0.5")
      .fromTo(".h-n2",    { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1,   ease: "power4.out" }, "-=0.75")
      .fromTo(".h-role",  { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, "-=0.5")
      .fromTo(".h-desc",  { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }, "-=0.4")
      .fromTo(".h-stats", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.3")
      .fromTo(".h-btns",  { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.3");

    gsap.to(photoRef.current, { y: -80, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 1.5 } });
    gsap.to(textRef.current,  { y: -40, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 1 } });

    const onMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 8;
      gsap.to(photoRef.current, { x: x * 0.4, y: y * 0.4, duration: 1.4, ease: "power2.out" });
      gsap.to(nameRef.current,  { x: x * 0.12, y: y * 0.08, duration: 1.6, ease: "power2.out" });
    };
    window.addEventListener("mousemove", onMouse);
    return () => window.removeEventListener("mousemove", onMouse);
  }, []);

  const magneticHover = (e: React.MouseEvent, enter: boolean) => {
    gsap.to(e.currentTarget, { scale: enter ? 1.04 : 1, duration: 0.4, ease: "power2.out" });
  };

  return (
    <section ref={sectionRef} id="hero" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", background: "#141414", overflow: "hidden" }}>

      {/* Subtle dot texture */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", opacity: 0.025, backgroundImage: "radial-gradient(circle, #FFDAB9 1px, transparent 1px)", backgroundSize: "48px 48px" }} />

      {/* Top accent line */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,218,185,0.2), transparent)", zIndex: 2 }} />

      {/* Bottom fade */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "180px", background: "linear-gradient(to bottom, transparent, #141414)", zIndex: 2, pointerEvents: "none" }} />

      {/* Main grid */}
      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: "1300px", margin: "0 auto", padding: "clamp(100px, 11vw, 140px) clamp(20px, 5vw, 72px) 80px", display: "grid", gridTemplateColumns: "auto 1fr", alignItems: "center", gap: "clamp(32px, 6vw, 96px)" }}>

        {/* LEFT — photo card */}
        <div ref={photoRef} style={{ position: "sticky", top: "120px", alignSelf: "start" }}>
          <div style={{ width: "clamp(220px, 20vw, 300px)", borderRadius: "24px", overflow: "hidden", background: "#1e1e1e", border: "1px solid rgba(255,218,185,0.08)", boxShadow: "0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03)", animation: "float 7s ease-in-out infinite" }}
            onMouseEnter={e => magneticHover(e, true)}
            onMouseLeave={e => magneticHover(e, false)}>

            {/* ── PHOTO ── */}
            <div style={{ width: "100%", aspectRatio: "3/4", position: "relative", overflow: "hidden" }}>

              {/* Corner brackets */}
              <div style={{ position: "absolute", top: "14px", left: "14px",   width: "18px", height: "18px", borderTop:    "1.5px solid rgba(255,218,185,0.5)", borderLeft:   "1.5px solid rgba(255,218,185,0.5)", zIndex: 2 }} />
              <div style={{ position: "absolute", top: "14px", right: "14px",  width: "18px", height: "18px", borderTop:    "1.5px solid rgba(255,218,185,0.5)", borderRight:  "1.5px solid rgba(255,218,185,0.5)", zIndex: 2 }} />
              <div style={{ position: "absolute", bottom: "14px", left: "14px",  width: "18px", height: "18px", borderBottom: "1.5px solid rgba(255,218,185,0.5)", borderLeft:   "1.5px solid rgba(255,218,185,0.5)", zIndex: 2 }} />
              <div style={{ position: "absolute", bottom: "14px", right: "14px", width: "18px", height: "18px", borderBottom: "1.5px solid rgba(255,218,185,0.5)", borderRight:  "1.5px solid rgba(255,218,185,0.5)", zIndex: 2 }} />

              {/* Bottom gradient over photo */}
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "45%", background: "linear-gradient(to top, rgba(20,20,20,0.75), transparent)", zIndex: 1 }} />

              {/* The actual photo */}
              <Image
                src="/images/image1.jpeg"
                alt="David Aladejobi"
                fill
                style={{ objectFit: "cover", objectPosition: "center top" }}
                priority
              />
            </div>

            {/* Card info */}
            <div style={{ padding: "18px 20px 20px", borderTop: "1px solid rgba(255,218,185,0.06)" }}>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "15px", color: "#F0F0F0", margin: "0 0 3px", letterSpacing: "-0.01em" }}>David Aladejobi</p>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "#616161", letterSpacing: "0.14em", textTransform: "uppercase", margin: "0 0 14px" }}>System Scientist</p>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(255,218,185,0.07)", border: "1px solid rgba(255,218,185,0.18)", borderRadius: "999px", padding: "5px 12px" }}>
                <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#FFDAB9", display: "block", animation: "pulse-glow 2s ease-in-out infinite" }} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "8px", letterSpacing: "0.16em", textTransform: "uppercase", color: "#FFDAB9" }}>Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — scrolling text */}
        <div ref={textRef} style={{ minWidth: 0 }}>

          <div className="h-tag" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "clamp(16px, 2.5vw, 28px)" }}>
            <div style={{ height: "1px", width: "24px", background: "rgba(255,218,185,0.4)", flexShrink: 0 }} />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase", color: "#616161" }}>Lagos, Nigeria · {PERSONAL.year}</span>
          </div>

          <div ref={nameRef} style={{ marginBottom: "clamp(16px, 2.5vw, 24px)" }}>
            <div style={{ overflow: "hidden" }}>
              <h1 className="h-n1" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(2.2rem, 5.5vw, 5rem)", lineHeight: 0.92, letterSpacing: "-0.03em", color: "#F0F0F0", margin: "0 0 4px" }}>DAVID</h1>
            </div>
            <div style={{ overflow: "hidden" }}>
              <h1 className="h-n2" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(2.2rem, 5.5vw, 5rem)", lineHeight: 0.92, letterSpacing: "-0.03em", color: "rgba(240,240,240,0.35)", margin: 0 }}>ALADEJOBI</h1>
            </div>
          </div>

          <p className="h-role" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase", color: "#616161", margin: "0 0 clamp(12px, 1.8vw, 20px)" }}>
            Full-Stack Engineer · AI Enthusiast · System Scientist
          </p>

          <p className="h-desc" style={{ fontFamily: "var(--font-body)", fontSize: "clamp(14px, 1.4vw, 16px)", lineHeight: 1.9, color: "rgba(240,240,240,0.45)", maxWidth: "420px", margin: "0 0 clamp(28px, 4vw, 44px)" }}>
            I build what others only imagine — scalable systems, immersive interfaces, and AI-powered experiences that push the web forward.
          </p>

          <div className="h-stats" style={{ display: "flex", gap: "clamp(16px, 3vw, 40px)", marginBottom: "clamp(28px, 4vw, 44px)", flexWrap: "wrap" }}>
            {STATS.map(s => <StatItem key={s.label} value={s.value} suffix={s.suffix} label={s.label} />)}
          </div>

          <div className="h-btns" style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a href="#projects"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 700, background: "#FFDAB9", color: "#141414", padding: "13px 28px", borderRadius: "999px", textDecoration: "none", transition: "all 0.3s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(255,218,185,0.3)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}>
              View Work →
            </a>
            <a href="#contact"
              style={{ display: "inline-flex", alignItems: "center", fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", background: "transparent", border: "1px solid rgba(240,240,240,0.12)", color: "rgba(240,240,240,0.6)", padding: "13px 28px", borderRadius: "999px", textDecoration: "none", transition: "all 0.3s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,218,185,0.4)"; (e.currentTarget as HTMLElement).style.color = "#FFDAB9"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(240,240,240,0.12)"; (e.currentTarget as HTMLElement).style.color = "rgba(240,240,240,0.6)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
              Get in Touch
            </a>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: "28px", left: "50%", transform: "translateX(-50%)", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "8px", letterSpacing: "0.35em", textTransform: "uppercase", color: "#616161" }}>Scroll</span>
        <div style={{ width: "1px", height: "36px", background: "linear-gradient(to bottom, rgba(255,218,185,0.4), transparent)" }} />
      </div>

      <style>{`
        @media (max-width: 640px) {
          #hero > div > div:first-child { display: none !important; }
          #hero > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}