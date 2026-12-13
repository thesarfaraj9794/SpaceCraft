"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { markIntroDone } from "@/lib/intro";
import { lockScroll } from "@/lib/scroll";
import { siteConfig } from "@/config/site";

/**
 * Opening curtain shown on the first full page load: a counter runs to 100,
 * the wordmark rises letter by letter, then two panels lift away to reveal the site.
 */
export default function Preloader() {
  const root = useRef(null);
  const [visible, setVisible] = useState(true);
  const letters = siteConfig.name.split("");

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const finish = () => {
        markIntroDone();
        setVisible(false);
      };
      if (reduce) {
        finish();
        return;
      }

      const unlock = lockScroll();
      const counter = { v: 0 };
      const count = root.current.querySelector("[data-count]");

      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => {
          unlock();
          finish();
        },
      });

      tl.from("[data-letter]", { yPercent: 120, rotateX: -80, opacity: 0, duration: 1.1, stagger: 0.045 }, 0.1)
        .from("[data-sub]", { opacity: 0, y: 12, duration: 0.8 }, 0.5)
        .to(
          counter,
          {
            v: 100,
            duration: 1.5,
            ease: "power2.inOut",
            onUpdate: () => {
              count.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0
        )
        .to("[data-bar]", { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0)
        .to("[data-letter]", { yPercent: -120, opacity: 0, duration: 0.6, stagger: 0.02, ease: "power3.in" }, 1.65)
        .to("[data-meta]", { opacity: 0, duration: 0.4 }, 1.65)
        // Signal the hero slightly before the curtain is gone so both motions overlap.
        .call(markIntroDone, null, 2.15)
        .to("[data-panel]", { yPercent: -100, duration: 1.1, stagger: 0.08, ease: "expo.inOut" }, 1.95);

      return () => unlock();
    },
    { scope: root }
  );

  if (!visible) return null;

  return (
    <div
      id="preloader"
      ref={root}
      aria-hidden="true"
      className="pointer-events-auto fixed inset-0 z-[200] overflow-hidden text-white"
    >
      <div data-panel className="absolute inset-0 bg-gold-deep" />
      <div data-panel className="grain absolute inset-0 flex flex-col bg-ink">
        <div className="flex flex-1 items-center justify-center [perspective:800px]">
          <p className="flex overflow-hidden font-serif text-[13vw] leading-none tracking-tight sm:text-[9vw]">
            {letters.map((l, i) => (
              <span key={i} data-letter className="inline-block will-change-transform">
                {l === " " ? " " : l}
              </span>
            ))}
          </p>
        </div>
        <div data-meta className="container-luxe flex items-end justify-between pb-8">
          <p data-sub className="text-[0.62rem] font-medium uppercase tracking-[0.3em] text-white/50">
            {siteConfig.tagline}
          </p>
          <p className="font-serif text-6xl italic leading-none text-gold sm:text-8xl">
            <span data-count>000</span>
          </p>
        </div>
        <span data-bar className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gold" />
      </div>
    </div>
  );
}
