"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Paragraph whose words brighten one by one as it scrolls through the viewport,
 * as if the visitor's attention were reading it aloud.
 */
export default function ScrubText({ text, as: Component = "p", className, dim = 0.14 }) {
  const root = useRef(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-word]",
          { opacity: dim, filter: "blur(2px)" },
          {
            opacity: 1,
            filter: "blur(0px)",
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "bottom 45%", scrub: 0.6 },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <Component ref={root} className={cn(className)}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span data-word className="inline-block">
            {w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Component>
  );
}
