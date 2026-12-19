"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Quote whose words swing up one after another each time it mounts. */
export default function QuoteReveal({ text, className }) {
  const root = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-q]", {
          yPercent: 60,
          rotateX: -80,
          opacity: 0,
          transformPerspective: 700,
          transformOrigin: "50% 100%",
          duration: 0.9,
          stagger: 0.025,
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );
  return (
    <blockquote ref={root} className={className}>
      <span className="sr-only">&ldquo;{text}&rdquo;</span>
      <span aria-hidden="true">
        {`\u201c${text}\u201d`.split(" ").map((w, i) => (
          <span key={i}>
            <span data-q className="inline-block">
              {w}
            </span>{" "}
          </span>
        ))}
      </span>
    </blockquote>
  );
}
