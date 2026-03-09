"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.1, ease: "power2.out" });
      gsap.to(ring, { x: mouseX, y: mouseY, duration: 0.35, ease: "power2.out" });
    };

    const onEnter = () => gsap.to(ring, { scale: 2.2, opacity: 0.6, duration: 0.3 });
    const onLeave = () => gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3 });
    const onDown = () => gsap.to(dot, { scale: 0.6, duration: 0.15 });
    const onUp = () => gsap.to(dot, { scale: 1, duration: 0.15 });

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    document.querySelectorAll("a, button, [data-magnetic]").forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} style={{ position: "fixed", top: 0, left: 0, width: "6px", height: "6px", background: "#FFDAB9", borderRadius: "50%", pointerEvents: "none", zIndex: 9999, transform: "translate(-50%, -50%)" }} />
      <div ref={ringRef} style={{ position: "fixed", top: 0, left: 0, width: "32px", height: "32px", border: "1px solid rgba(255,218,185,0.5)", borderRadius: "50%", pointerEvents: "none", zIndex: 9998, transform: "translate(-50%, -50%)" }} />
    </>
  );
}