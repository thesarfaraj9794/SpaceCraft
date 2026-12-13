"use client";

import { MotionConfig } from "framer-motion";

/** Applies the visitor's prefers-reduced-motion setting to every Framer Motion animation. */
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
