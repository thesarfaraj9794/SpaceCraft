"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { NAV_OFFSET, setLenis } from "@/lib/scroll";

/**
 * Inertia-based smooth scrolling (Lenis) driven by GSAP's ticker, so that
 * ScrollTrigger and Framer Motion scroll effects stay perfectly in sync.
 * Disabled for visitors who prefer reduced motion and on touch devices,
 * where native scrolling already feels right.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      anchors: { offset: NAV_OFFSET, duration: 1.6 },
      stopInertiaOnNavigate: true,
    });
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
