"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { PERSONAL } from "@/constants";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(navRef.current, { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.8 });
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      gsap.fromTo(".mobile-nav-link", { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out" });
    }
  }, [menuOpen]);

  return (
    <>
      <nav ref={navRef} style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, transition: "all 0.5s cubic-bezier(0.4,0,0.2,1)", ...(scrolled ? { margin: "12px 20px 0", borderRadius: "20px", background: "rgba(20,20,20,0.85)", backdropFilter: "blur(30px)", WebkitBackdropFilter: "blur(30px)", border: "1px solid rgba(255,218,185,0.08)", boxShadow: "0 8px 40px rgba(0,0,0,0.4)" } : { background: "transparent" }) }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: scrolled ? "16px 28px" : "28px 48px", maxWidth: "1400px", margin: "0 auto", transition: "padding 0.5s ease" }}>

          <a href="#" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "20px", color: "#F0F0F0", textDecoration: "none", letterSpacing: "-0.02em", display: "flex", alignItems: "center" }}>
            D<span style={{ color: "#FFDAB9" }}>.</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "rgba(240,240,240,0.3)", marginLeft: "6px", letterSpacing: "0.15em" }}>ALADEJOBI</span>
          </a>

          <ul style={{ display: "flex", alignItems: "center", gap: "36px", listStyle: "none", margin: 0, padding: 0 }} className="desktop-nav">
            {navLinks.map((link, i) => (
              <li key={link.label}>
                <a href={link.href} style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(240,240,240,0.45)", textDecoration: "none", transition: "color 0.25s" }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#FFDAB9"; }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(240,240,240,0.45)"; }}>
                  <span style={{ color: "rgba(255,218,185,0.3)", marginRight: "3px", fontSize: "10px" }}>{String(i + 1).padStart(2, "0")}.</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <a href={`mailto:${PERSONAL.email}`} style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", background: "rgba(255,218,185,0.08)", border: "1px solid rgba(255,218,185,0.2)", color: "#FFDAB9", padding: "10px 22px", borderRadius: "999px", textDecoration: "none", transition: "all 0.3s ease" }} className="desktop-nav" onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,218,185,0.15)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,218,185,0.08)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#FFDAB9", display: "block", animation: "pulse-glow 2s ease-in-out infinite" }} />
              Hire Me
            </a>

            <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", flexDirection: "column", gap: "5px", cursor: "pointer", padding: "4px", background: "none", border: "none" }} className="hamburger-btn" aria-label="Toggle menu">
              <span style={{ width: "24px", height: "2px", background: "#F0F0F0", borderRadius: "2px", transition: "all 0.3s", display: "block", transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
              <span style={{ width: "24px", height: "2px", background: "#F0F0F0", borderRadius: "2px", transition: "all 0.3s", display: "block", opacity: menuOpen ? 0 : 1 }} />
              <span style={{ width: "24px", height: "2px", background: "#F0F0F0", borderRadius: "2px", transition: "all 0.3s", display: "block", transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 99, background: "rgba(20,20,20,0.97)", backdropFilter: "blur(40px)", WebkitBackdropFilter: "blur(40px)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "40px" }}>
          {navLinks.map((link, i) => (
            <a key={link.label} href={link.href} className="mobile-nav-link" onClick={() => setMenuOpen(false)} style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(2rem, 8vw, 3.5rem)", color: "#F0F0F0", textDecoration: "none", letterSpacing: "-0.02em", display: "flex", alignItems: "center", gap: "12px", transition: "color 0.3s" }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#FFDAB9"; }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#F0F0F0"; }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "#FFDAB9", fontWeight: 400 }}>{String(i + 1).padStart(2, "0")}.</span>
              {link.label}
            </a>
          ))}
          <a href={`mailto:${PERSONAL.email}`} style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#FFDAB9", border: "1px solid rgba(255,218,185,0.3)", padding: "14px 32px", borderRadius: "999px", textDecoration: "none", marginTop: "20px" }}>
            {PERSONAL.email}
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 767px) { .desktop-nav { display: none !important; } .hamburger-btn { display: flex !important; } }
        @media (min-width: 768px) { .hamburger-btn { display: none !important; } }
      `}</style>
    </>
  );
}