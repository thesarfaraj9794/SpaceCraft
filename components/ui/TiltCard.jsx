"use client";

import { useRef } from "react";
import { FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Wraps content in a 3D card that tilts toward the pointer, with an optional
 * soft light glare and a gold spotlight that follows the cursor. Mouse only.
 *
 * Children can opt into depth with `data-depth="40"` (pixels of Z translation).
 */
export default function TiltCard({
  children,
  className,
  innerClassName,
  max = 8,
  glare = true,
  spotlight = false,
  scale = 1.015,
  as: Component = "div",
  ...props
}) {
  const root = useRef(null);
  const inner = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${FINE_POINTER} and ${MOTION_OK}`, () => {
        const el = root.current;
        const card = inner.current;
        const depthEls = card.querySelectorAll("[data-depth]");
        gsap.set(card, { transformPerspective: 1100, transformStyle: "preserve-3d" });
        // Depth layers lift only while hovered, so text stays pixel-crisp at rest.
        const lift = (on) =>
          depthEls.forEach((d) =>
            gsap.to(d, { z: on ? Number(d.dataset.depth) || 0 : 0, duration: 0.8, ease: "expo.out" })
          );

        const rx = gsap.quickTo(card, "rotationX", { duration: 0.8, ease: "power3" });
        const ry = gsap.quickTo(card, "rotationY", { duration: 0.8, ease: "power3" });

        const onMove = (e) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          ry((px - 0.5) * max * 2);
          rx(-(py - 0.5) * max * 2);
          el.style.setProperty("--mx", `${px * 100}%`);
          el.style.setProperty("--my", `${py * 100}%`);
        };
        const onEnter = () => {
          gsap.to(card, { scale, duration: 0.8, ease: "expo.out" });
          lift(true);
          el.dataset.hover = "true";
        };
        const onLeave = () => {
          rx(0);
          ry(0);
          gsap.to(card, { scale: 1, duration: 0.9, ease: "expo.out" });
          lift(false);
          el.dataset.hover = "false";
        };

        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerenter", onEnter);
        el.addEventListener("pointerleave", onLeave);
        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerenter", onEnter);
          el.removeEventListener("pointerleave", onLeave);
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <Component ref={root} className={cn("group/tilt relative", className)} data-hover="false" {...props}>
      <div ref={inner} className={cn("relative h-full will-change-transform", innerClassName)}>
        {children}
        {glare && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-700 [background:radial-gradient(circle_at_var(--mx,50%)_var(--my,50%),rgba(255,255,255,0.22),transparent_55%)] group-data-[hover=true]/tilt:opacity-100"
          />
        )}
        {spotlight && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-700 [background:radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),rgba(184,155,114,0.16),transparent_60%)] group-data-[hover=true]/tilt:opacity-100"
          />
        )}
      </div>
    </Component>
  );
}
