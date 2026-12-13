"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register once, on the client. Every animated component imports gsap from here.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.2 });
}

/** Media query that gates every non-essential animation. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
/** Precise pointer (mouse / trackpad): hover-driven effects only run here. */
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

export { gsap, ScrollTrigger, useGSAP };
