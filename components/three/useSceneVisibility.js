"use client";

import { useEffect, useState } from "react";

let webgl;
function supportsWebGL() {
  if (webgl !== undefined) return webgl;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    webgl = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webgl = false;
  }
  return webgl;
}

/**
 * Loads a WebGL scene only when its container nears the viewport and pauses it
 * when off screen. Elements hidden with CSS never intersect, so they never load.
 */
export function useSceneVisibility(ref) {
  const [state, setState] = useState({ mounted: false, active: false });
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) =>
        setState((s) => ({
          mounted: s.mounted || (entry.isIntersecting && supportsWebGL()),
          active: entry.isIntersecting,
        })),
      { rootMargin: "200px 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return state;
}
