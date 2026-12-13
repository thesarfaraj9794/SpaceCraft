"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Endless editorial ticker. Drifts on its own, speeds up with scroll velocity and
 * reverses direction when the visitor scrolls back up.
 */
export default function Marquee({ items, tone = "dark", speed = 40, reverse = false, className }) {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // The track holds two identical halves, so moving by -50% loops seamlessly.
        const loop = gsap.fromTo(
          track.current,
          { xPercent: reverse ? -50 : 0 },
          { xPercent: reverse ? 0 : -50, duration: speed, ease: "none", repeat: -1 }
        );
        let direction = 1;
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            direction = self.direction;
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5);
            gsap.to(loop, { timeScale: boost * direction, duration: 0.2, overwrite: true });
            gsap.to(loop, { timeScale: direction, duration: 1.2, delay: 0.25, ease: "power2.out" });
          },
          onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
        });
        return () => {
          st.kill();
          loop.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const half = (
    <>
      {items.map((item, i) => (
        <span key={i} className="flex shrink-0 items-center gap-10 pr-10 sm:gap-16 sm:pr-16">
          <span className="whitespace-nowrap">{item}</span>
          <span aria-hidden="true" className="inline-block h-3 w-3 rotate-45 border border-gold sm:h-4 sm:w-4" />
        </span>
      ))}
    </>
  );

  return (
    <div
      ref={root}
      className={cn(
        "relative overflow-hidden py-8 sm:py-10",
        tone === "dark" ? "bg-ink text-white" : "bg-ivory text-charcoal",
        className
      )}
    >
      <p className="sr-only">{items.join(", ")}</p>
      <div
        ref={track}
        aria-hidden="true"
        className="flex w-max font-serif text-5xl italic leading-none will-change-transform sm:text-7xl lg:text-8xl"
      >
        <div className="flex">{half}</div>
        <div className="flex">{half}</div>
      </div>
    </div>
  );
}
