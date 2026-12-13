"use client";

import { FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * Pulls an element gently toward the pointer while hovered and springs it back
 * on leave. Inner content marked `data-magnetic-inner` moves a little further,
 * which gives the label a sense of depth.
 */
export function useMagnetic(ref, { strength = 0.35, innerStrength = 0.18 } = {}) {
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(`${FINE_POINTER} and ${MOTION_OK}`, () => {
        const inner = el.querySelector("[data-magnetic-inner]");
        const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
        const ixTo = inner && gsap.quickTo(inner, "x", { duration: 0.8, ease: "elastic.out(1, 0.4)" });
        const iyTo = inner && gsap.quickTo(inner, "y", { duration: 0.8, ease: "elastic.out(1, 0.4)" });

        const onMove = (e) => {
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          xTo(dx * strength);
          yTo(dy * strength);
          ixTo?.(dx * innerStrength);
          iyTo?.(dy * innerStrength);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
          ixTo?.(0);
          iyTo?.(0);
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
          gsap.set([el, inner].filter(Boolean), { x: 0, y: 0 });
        };
      });
      return () => mm.revert();
    },
    { dependencies: [strength, innerStrength] }
  );
}
