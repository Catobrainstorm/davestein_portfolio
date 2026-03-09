"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";

gsap.registerPlugin(ScrollTrigger);

// ← Paste your EmailJS credentials here
const EMAILJS_SERVICE_ID  = "service_s1qwbus";
const EMAILJS_TEMPLATE_ID = "template_6ys7nbo";
const EMAILJS_PUBLIC_KEY  = "eCrjhgqjrC-a-f39R";

const LINKS = [
  { label: "Email",    value: "aladejobidavid25@gmail.com",  href: "modal",                                                  icon: "✉",  hint: "Send a message" },
  { label: "GitHub",   value: "Catobrainstorm",               href: "https://github.com/Catobrainstorm",                      icon: "⌥",  hint: "See the code" },
  { label: "LinkedIn", value: "david-aladejobi",              href: "https://www.linkedin.com/in/david-aladejobi-77460422b/", icon: "◈",  hint: "Connect professionally" },
  { label: "WhatsApp", value: "+234 904 393 4697",            href: "https://wa.me/2349043934697",                            icon: "◎",  hint: "Chat on WhatsApp" },
];

type FormState = { name: string; email: string; message: string };
type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef    = useRef<HTMLFormElement>(null);
  const year = new Date().getFullYear();

  const [form, setForm]       = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus]   = useState<Status>("idle");
  const [modal, setModal]     = useState(false);

  // Open modal
  const openModal  = () => { setModal(true);  setStatus("idle"); setForm({ name: "", email: "", message: "" }); };
  const closeModal = () => { setModal(false); setStatus("idle"); };

  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [modal]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeModal(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, message: form.message, to_name: "David" },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  // Scroll animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".ct-label",  { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".ct-label",  start: "top 88%" } });
      gsap.fromTo(".ct-word",   { y: 80, opacity: 0, skewY: 3 }, { y: 0, opacity: 1, skewY: 0, duration: 1.1, stagger: 0.14, ease: "power4.out", scrollTrigger: { trigger: ".ct-heading", start: "top 84%" } });
      gsap.fromTo(".ct-sub",    { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".ct-sub",    start: "top 88%" } });
      gsap.fromTo(".ct-cta",    { y: 28, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: "back.out(1.4)", scrollTrigger: { trigger: ".ct-cta",    start: "top 90%" } });
      gsap.fromTo(".ct-link",   { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".ct-links",  start: "top 88%" } });
      gsap.fromTo(".ct-footer", { opacity: 0 },        { opacity: 1, duration: 1, ease: "power2.out",   scrollTrigger: { trigger: ".ct-footer", start: "top 95%" } });
      gsap.to(".ct-bgtext", { y: -60, ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 2 } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const inputStyle: React.CSSProperties = {
    width: "100%", background: "#141414", border: "1px solid rgba(255,218,185,0.12)",
    borderRadius: "12px", padding: "14px 18px", fontFamily: "var(--font-body)",
    fontSize: "14px", color: "#F0F0F0", outline: "none", transition: "border-color 0.3s ease",
    boxSizing: "border-box",
  };

  return (
    <section ref={sectionRef} id="contact" style={{ background: "#141414", position: "relative", overflow: "hidden", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>

      {/* Bg word */}
      <div className="ct-bgtext" style={{ position: "absolute", bottom: "-8%", left: "50%", transform: "translateX(-50%)", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(100px,22vw,260px)", color: "rgba(255,218,185,0.022)", lineHeight: 1, pointerEvents: "none", userSelect: "none", whiteSpace: "nowrap", zIndex: 0 }}>LET'S BUILD</div>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg,transparent,rgba(255,218,185,0.15),transparent)", zIndex: 2 }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle,rgba(255,218,185,0.04) 0%,transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "clamp(80px,10vw,140px) clamp(20px,5vw,72px)", position: "relative", zIndex: 1, width: "100%" }}>

        {/* Label */}
        <div className="ct-label" style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "clamp(32px,5vw,64px)" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#FFDAB9" }}>/ 04</span>
          <div style={{ height: "1px", width: "40px", background: "rgba(255,218,185,0.25)" }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "#616161" }}>Contact</span>
        </div>

        {/* Heading */}
        <div className="ct-heading" style={{ marginBottom: "clamp(20px,3vw,36px)" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(3rem,8.5vw,9rem)", lineHeight: 0.88, letterSpacing: "-0.03em", margin: 0 }}>
            <span className="ct-word" style={{ display: "block", color: "#F0F0F0" }}>Got an idea?</span>
            <span className="ct-word" style={{ display: "block", color: "#FFDAB9" }}>Let's build it.</span>
          </h2>
        </div>

        {/* Sub */}
        <p className="ct-sub" style={{ fontFamily: "var(--font-body)", fontSize: "clamp(14px,1.5vw,17px)", lineHeight: 1.85, color: "rgba(240,240,240,0.38)", maxWidth: "480px", margin: "0 0 clamp(36px,5vw,64px)" }}>
          Whether it's a startup product, a creative project, or something that doesn't have a name yet — I'm open. Let's make something that matters.
        </p>

        {/* CTA — opens modal form */}
        <div style={{ marginBottom: "clamp(56px,8vw,96px)" }}>
          <button className="ct-cta" onClick={openModal}
            style={{ display: "inline-flex", alignItems: "center", gap: "14px", fontFamily: "var(--font-mono)", fontSize: "clamp(11px,1.2vw,13px)", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, background: "#FFDAB9", color: "#141414", padding: "clamp(14px,2vw,20px) clamp(28px,4vw,48px)", borderRadius: "999px", border: "none", cursor: "pointer", transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)" }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-4px) scale(1.02)"; el.style.boxShadow = "0 20px 60px rgba(255,218,185,0.25)"; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "none"; el.style.boxShadow = "none"; }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#141414", display: "block", animation: "pulse-glow 2s ease-in-out infinite" }} />
            Start a conversation
            <span style={{ fontSize: "16px" }}>→</span>
          </button>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "linear-gradient(90deg,rgba(255,218,185,0.1),rgba(255,218,185,0.04),transparent)", marginBottom: "clamp(40px,5vw,64px)" }} />

        {/* Social links */}
        <div className="ct-links" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "clamp(12px,2vw,20px)" }}>
            {LINKS.map((link) => (
            <div key={link.label}
                onClick={() => link.href === "modal" ? openModal() : window.open(link.href, "_blank")}
                className="ct-link"
                style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "clamp(18px,2vw,28px)", borderRadius: "18px", background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.05)", textDecoration: "none", transition: "all 0.4s ease", position: "relative", overflow: "hidden", cursor: "pointer" }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(255,218,185,0.25)"; el.style.transform = "translateY(-6px)"; el.style.background = "#1e1e1e"; el.style.boxShadow = "0 20px 48px rgba(0,0,0,0.4)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(255,255,255,0.05)"; el.style.transform = "none"; el.style.background = "#1a1a1a"; el.style.boxShadow = "none"; }}>

                <div style={{ position: "absolute", top: "-20px", right: "-20px", width: "80px", height: "80px", borderRadius: "50%", background: "radial-gradient(circle,rgba(255,218,185,0.06) 0%,transparent 70%)", pointerEvents: "none" }} />

                {/* Top row: icon + arrow hint */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "rgba(255,218,185,0.07)", border: "1px solid rgba(255,218,185,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", color: "#FFDAB9", flexShrink: 0 }}>
                    {link.icon}
                </div>
                {/* Arrow — always visible, shows intent */}
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "14px", color: "rgba(255,218,185,0.3)", transition: "all 0.3s ease" }}>↗</span>
                </div>

                <div>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.22em", textTransform: "uppercase", color: "#616161", margin: "0 0 5px" }}>{link.label}</p>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "clamp(11px,1vw,13px)", color: "rgba(240,240,240,0.7)", margin: "0 0 8px", wordBreak: "break-all", lineHeight: 1.4 }}>{link.value}</p>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "rgba(255,218,185,0.5)", margin: 0, letterSpacing: "0.1em" }}>{link.hint} →</p>
                </div>
            </div>
            ))}
        </div>
      </div>

      {/* Footer */}
      <div className="ct-footer" style={{ position: "relative", zIndex: 1, borderTop: "1px solid rgba(255,255,255,0.04)", padding: "clamp(20px,3vw,32px) clamp(20px,5vw,72px)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.2em", color: "#616161", margin: 0 }}>© {year} David Aladejobi — Built with Next.js & GSAP</p>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#FFDAB9", animation: "pulse-glow 2s ease-in-out infinite" }} />
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#FFDAB9", margin: 0 }}>Available for work</p>
        </div>
      </div>

      {/* ── MODAL FORM ── */}
      {modal && (
        <div onClick={closeModal} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div onClick={e => e.stopPropagation()}
            style={{ width: "100%", maxWidth: "540px", background: "#1a1a1a", border: "1px solid rgba(255,218,185,0.12)", borderRadius: "24px", padding: "clamp(28px,4vw,48px)", position: "relative", boxShadow: "0 40px 80px rgba(0,0,0,0.6)" }}>

            {/* Close */}
            <button onClick={closeModal}
              style={{ position: "absolute", top: "20px", right: "20px", width: "32px", height: "32px", borderRadius: "50%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", color: "#616161", fontSize: "16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,218,185,0.1)"; (e.currentTarget as HTMLElement).style.color = "#FFDAB9"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLElement).style.color = "#616161"; }}>
              ✕
            </button>

            {status === "success" ? (
              /* Success state */
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(255,218,185,0.1)", border: "1px solid rgba(255,218,185,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: "28px" }}>✓</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.8rem", color: "#F0F0F0", letterSpacing: "-0.02em", margin: "0 0 12px" }}>Message sent!</h3>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "rgba(240,240,240,0.45)", margin: "0 0 32px", lineHeight: 1.7 }}>David will get back to you shortly. Talk soon.</p>
                <button onClick={closeModal}
                  style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 700, background: "#FFDAB9", color: "#141414", padding: "12px 28px", borderRadius: "999px", border: "none", cursor: "pointer" }}>
                  Close
                </button>
              </div>
            ) : (
              /* Form */
              <>
                <div style={{ marginBottom: "28px" }}>
                  <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(1.6rem,3vw,2.2rem)", color: "#F0F0F0", letterSpacing: "-0.02em", margin: "0 0 8px" }}>Send a message</h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "rgba(240,240,240,0.38)", margin: 0 }}>I'll reply to your email directly.</p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "20px" }}>
                  {/* Name */}
                  <div>
                    <label style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.22em", textTransform: "uppercase", color: "#616161", display: "block", marginBottom: "7px" }}>Your Name</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" style={inputStyle}
                      onFocus={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,218,185,0.4)"; }}
                      onBlur={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,218,185,0.12)"; }} />
                  </div>

                  {/* Email */}
                  <div>
                    <label style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.22em", textTransform: "uppercase", color: "#616161", display: "block", marginBottom: "7px" }}>Your Email</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" style={inputStyle}
                      onFocus={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,218,185,0.4)"; }}
                      onBlur={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,218,185,0.12)"; }} />
                  </div>

                  {/* Message */}
                  <div>
                    <label style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.22em", textTransform: "uppercase", color: "#616161", display: "block", marginBottom: "7px" }}>Message</label>
                    <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project..." rows={5}
                      style={{ ...inputStyle, resize: "none", lineHeight: 1.7 }}
                      onFocus={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,218,185,0.4)"; }}
                      onBlur={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,218,185,0.12)"; }} />
                  </div>
                </div>

                {status === "error" && (
                  <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "#e08080", marginBottom: "14px", letterSpacing: "0.1em" }}>Something went wrong. Try again or email directly.</p>
                )}

                <button onClick={handleSubmit} disabled={status === "sending" || !form.name || !form.email || !form.message}
                  style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, background: (!form.name || !form.email || !form.message) ? "rgba(255,218,185,0.3)" : "#FFDAB9", color: "#141414", padding: "15px 28px", borderRadius: "12px", border: "none", cursor: (!form.name || !form.email || !form.message) ? "not-allowed" : "pointer", transition: "all 0.3s ease" }}>
                  {status === "sending" ? (
                    <>
                      <span style={{ width: "14px", height: "14px", border: "2px solid #141414", borderTopColor: "transparent", borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" }} />
                      Sending...
                    </>
                  ) : "Send message →"}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) { #contact .ct-links { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 480px) { #contact .ct-links { grid-template-columns: 1fr !important; } }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}