"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Thin gold bar at the top of the viewport tracking how far the page has been read. */
export default function ScrollProgress() {
  const bar = useRef(null);

  useGSAP(() => {
    const setScale = gsap.quickSetter(bar.current, "scaleX");
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => setScale(self.progress),
    });
    return () => st.kill();
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-gradient-to-r from-gold-deep via-gold to-beige" />
    </div>
  );
}
