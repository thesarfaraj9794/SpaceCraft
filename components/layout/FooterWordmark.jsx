"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Oversized studio name at the foot of every page; its letters rise in 3D as the footer arrives. */
export default function FooterWordmark({ text }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-wm-letter]",
          { yPercent: 70, rotateX: -90, opacity: 0 },
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            ease: "none",
            stagger: 0.06,
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: 0.8 },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <p
      ref={root}
      aria-hidden="true"
      className="pointer-events-none relative select-none overflow-hidden whitespace-nowrap text-center font-serif text-[19vw] leading-[0.8] [perspective:900px]"
    >
      {text.split("").map((ch, i) => (
        <span
          key={i}
          data-wm-letter
          className="inline-block origin-bottom bg-gradient-to-b from-white/[0.09] to-white/[0.015] bg-clip-text text-transparent"
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </p>
  );
}
