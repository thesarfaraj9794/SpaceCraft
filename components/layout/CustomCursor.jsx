"use client";

import { useRef, useState } from "react";
import { FINE_POINTER, gsap, useGSAP } from "@/lib/gsap";

/**
 * Two-part cursor for mouse users: a precise dot and a trailing ring that grows
 * over links and shows a short label over elements marked with `data-cursor="Label"`.
 * Never rendered on touch devices; the native cursor stays available for text fields.
 */
export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [label, setLabel] = useState("");

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(`${FINE_POINTER} and (prefers-reduced-motion: no-preference)`, () => {
      document.documentElement.classList.add("has-custom-cursor");
      gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, opacity: 0 });

      const dotX = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3" });
      const dotY = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3" });
      const ringX = gsap.quickTo(ring.current, "x", { duration: 0.55, ease: "power3" });
      const ringY = gsap.quickTo(ring.current, "y", { duration: 0.55, ease: "power3" });

      let state = "";
      let currentText = "";
      const setState = (next, text = "") => {
        if (next === state && text === currentText) return;
        state = next;
        currentText = text;
        setLabel(text);
        gsap.to(ring.current, {
          scale: next === "label" ? 2.6 : next === "link" ? 1.7 : next === "text" ? 0.4 : 1,
          backgroundColor: next === "label" ? "rgba(184,155,114,0.95)" : "rgba(184,155,114,0)",
          borderColor: next === "label" ? "rgba(184,155,114,0)" : "rgba(184,155,114,0.7)",
          duration: 0.5,
          ease: "expo.out",
        });
        gsap.to(dot.current, { scale: next === "label" || next === "text" ? 0 : 1, duration: 0.3 });
      };

      const onMove = (e) => {
        dotX(e.clientX);
        dotY(e.clientY);
        ringX(e.clientX);
        ringY(e.clientY);
        gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3, overwrite: "auto" });

        const target = e.target instanceof Element ? e.target : null;
        const labelled = target?.closest("[data-cursor]");
        if (labelled) return setState("label", labelled.getAttribute("data-cursor"));
        if (target?.closest("input, textarea, select, [contenteditable]")) return setState("text");
        if (target?.closest("a, button, [role='button'], label")) return setState("link");
        setState("");
      };
      const onLeave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 });
      const onDown = () => gsap.to(ring.current, { scale: "*=0.8", duration: 0.2 });
      const onUp = () => gsap.to(ring.current, { scale: state === "link" ? 1.7 : state === "label" ? 2.6 : 1, duration: 0.4 });

      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      window.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      return () => {
        document.documentElement.classList.remove("has-custom-cursor");
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[150] hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div
        ref={ring}
        className="fixed left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-gold/70 opacity-0 mix-blend-normal"
      >
        <span className="text-[0.32rem] font-medium uppercase tracking-[0.18em] text-white">{label}</span>
      </div>
      <div ref={dot} className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-gold opacity-0" />
    </div>
  );
}
