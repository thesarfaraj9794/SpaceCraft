"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** Inner-page header photograph: settles in on load, then sinks and zooms with scroll. */
export default function PageHeroImage({ src, alt }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const img = root.current.firstElementChild;
        gsap.fromTo(img, { scale: 1.25 }, { scale: 1.05, duration: 2.4, ease: "expo.out" });
        gsap.to(root.current, {
          yPercent: 22,
          ease: "none",
          scrollTrigger: { trigger: root.current.parentElement, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} className="absolute inset-0">
      <div className="absolute inset-0">
        <Image src={src} alt={alt} fill preload sizes="100vw" className="object-cover" />
      </div>
    </div>
  );
}
