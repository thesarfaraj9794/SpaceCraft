"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Hand, Moon, MousePointer2, Sun } from "lucide-react";
import { roomModes, roomPalettes } from "@/data/room";
import { images } from "@/data/images";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/lib/useMediaQuery";

const RoomScene = dynamic(() => import("./RoomScene"), { ssr: false });

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * The "live 3D studio": an interactive room visitors can orbit, re-upholster and
 * relight. WebGL loads only when the section approaches the viewport and pauses
 * whenever it scrolls out of view. A photographic render is shown until it is ready.
 */
export default function RoomStudio() {
  const root = useRef(null);
  const frame = useRef(null);
  const [palette, setPalette] = useState(roomPalettes[0]);
  const [mode, setMode] = useState("day");
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const touch = useMediaQuery("(pointer: coarse)");

  useEffect(() => {
    const el = root.current;
    const canRender = supportsWebGL();
    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting);
        if (entry.isIntersecting && canRender) setMounted(true);
      },
      { rootMargin: "250px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Give the WebGL scene a beat to compile before fading out the poster.
  useEffect(() => {
    if (!mounted) return;
    const id = setTimeout(() => setReady(true), 900);
    return () => clearTimeout(id);
  }, [mounted]);

  // The frame swings up into place in 3D as it scrolls into view.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          frame.current,
          { rotateX: 24, rotateY: -10, scale: 0.86, y: 60, transformPerspective: 1400, transformOrigin: "50% 100%" },
          {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 25%", scrub: 0.8 },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const evening = mode === "evening";

  return (
    <div ref={root} className="relative">
      <div
        ref={frame}
        className={cn(
          "relative aspect-square w-full overflow-hidden shadow-[0_50px_100px_-40px_rgba(0,0,0,0.7)] transition-colors duration-1000 sm:aspect-[4/3]",
          evening ? "bg-[radial-gradient(circle_at_50%_40%,#2a2b2f,#121315)]" : "bg-[radial-gradient(circle_at_50%_40%,#f3eee6,#d9cfbf)]"
        )}
        data-cursor={touch ? undefined : "Drag"}
      >
        {/* Poster while WebGL loads (or when it is unavailable) */}
        <Image
          src={images.visualization.main}
          alt="Photorealistic 3D render of a living room with an orange sofa and gallery wall"
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className={cn("object-cover transition-opacity duration-1000", ready ? "opacity-0" : "opacity-100")}
        />

        {mounted && (
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-1000",
              ready ? "opacity-100" : "opacity-0",
              // On touch screens one finger must still scroll the page past the canvas.
              touch && "[&_canvas]:![touch-action:pan-y]"
            )}
          >
            <RoomScene palette={palette} mode={mode} active={active} touch={touch} />
          </div>
        )}

        {/* Overlay UI */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <span
              className={cn(
                "inline-flex items-center gap-2.5 px-3.5 py-2 text-[0.58rem] font-medium uppercase tracking-[0.22em] backdrop-blur-md transition-colors duration-700",
                evening ? "bg-white/10 text-white" : "bg-ink/80 text-white"
              )}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-wa-pulse absolute inline-flex h-full w-full rounded-full bg-gold" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              Live 3D Studio
            </span>

            <div
              role="radiogroup"
              aria-label="Lighting mood"
              className="pointer-events-auto flex bg-ink/80 p-1 backdrop-blur-md"
            >
              {roomModes.map((m) => {
                const Icon = m.id === "day" ? Sun : Moon;
                const on = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setMode(m.id)}
                    className={cn(
                      "inline-flex items-center gap-2 px-3 py-2 text-[0.58rem] font-medium uppercase tracking-[0.2em] transition-colors duration-500",
                      on ? "bg-gold text-white" : "text-white/60 hover:text-white"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.4} />
                    <span className="hidden sm:inline">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-end justify-between gap-4">
            <div className="pointer-events-auto bg-ink/80 p-3 backdrop-blur-md sm:p-4">
              <p className="text-[0.55rem] font-medium uppercase tracking-[0.24em] text-white/50">
                Palette · <span className="text-gold">{palette.name}</span>
              </p>
              <div role="radiogroup" aria-label="Room palette" className="mt-3 flex gap-2.5">
                {roomPalettes.map((p) => {
                  const on = p.id === palette.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      aria-label={`${p.name}: ${p.fabric}`}
                      onClick={() => setPalette(p)}
                      className={cn(
                        "relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-offset-2 ring-offset-ink transition-all duration-500 sm:h-9 sm:w-9",
                        on ? "scale-110 ring-gold" : "ring-white/20 hover:ring-white/60"
                      )}
                    >
                      <span className="absolute inset-0" style={{ background: p.wall }} />
                      <span className="absolute inset-0 [clip-path:polygon(0_100%,100%_0,100%_100%)]" style={{ background: p.sofa }} />
                      <span className="absolute bottom-1 right-1 h-2 w-2 rounded-full" style={{ background: p.accent }} />
                    </button>
                  );
                })}
              </div>
            </div>

            <span
              className={cn(
                "hidden items-center gap-2 text-[0.58rem] font-medium uppercase tracking-[0.22em] transition-colors duration-700 sm:inline-flex",
                evening ? "text-white/60" : "text-charcoal/60"
              )}
            >
              {touch ? <Hand className="h-3.5 w-3.5" strokeWidth={1.4} /> : <MousePointer2 className="h-3.5 w-3.5" strokeWidth={1.4} />}
              {touch ? "Auto tour" : "Drag to explore"}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-4 text-[0.62rem] uppercase tracking-[0.22em] text-white/40">
        Real-time preview · Select a palette and lighting mood
      </p>
    </div>
  );
}
