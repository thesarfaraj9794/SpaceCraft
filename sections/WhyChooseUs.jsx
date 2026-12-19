"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, Eye, Gem, Handshake, MessagesSquare, PenTool } from "lucide-react";
import { whyChooseUs } from "@/data/content";
import { images } from "@/data/images";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import TiltCard from "@/components/ui/TiltCard";
import { useSceneVisibility } from "@/components/three/useSceneVisibility";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { cn, EASE } from "@/lib/utils";

const CraftScene = dynamic(() => import("@/components/three/CraftScene"), { ssr: false });

const ROTATE_MS = 4500;

const icons = {
  pen: PenTool,
  gem: Gem,
  compass: Compass,
  eye: Eye,
  messages: MessagesSquare,
  handshake: Handshake,
};

export default function WhyChooseUs() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const stage = useRef(null);
  const { mounted, active } = useSceneVisibility(stage);
  const still = useMediaQuery("(prefers-reduced-motion: reduce)");
  const item = whyChooseUs[current];

  // Cycle through the objects until the visitor takes over.
  useEffect(() => {
    if (paused || still || !active) return;
    const id = setInterval(() => setCurrent((i) => (i + 1) % whyChooseUs.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, still, active, current]);

  return (
    <section
      id="why-us"
      aria-labelledby="why-title"
      className="grain relative bg-ink py-24 text-white sm:py-32 lg:py-40"
    >
      <div className="container-luxe relative grid gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="why-title"
              tone="light"
              eyebrow="Why Choose Us"
              title="Where Vision Meets Exceptional Craftsmanship."
              titleClassName="lg:text-[3.1rem]"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md text-[0.98rem] leading-relaxed text-white/60">
                Clients trust us with their most personal spaces because we combine a distinctive design voice
                with the discipline to deliver it flawlessly.
              </p>
            </Reveal>

            {/* 3D stage: one object per reason */}
            <div
              ref={stage}
              data-craft-stage
              className="relative mt-10 aspect-[4/3] w-full overflow-hidden border border-white/10 bg-[#1a1b19]"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <Image
                src={images.why}
                alt=""
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className={cn("object-cover transition-opacity duration-1000", mounted ? "opacity-10" : "opacity-60")}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(184,155,114,0.28),transparent_60%)]"
              />
              {mounted && (
                <div aria-hidden="true" className="absolute inset-0">
                  <CraftScene activeKey={item.icon} active={active} still={still} />
                </div>
              )}
              <div className="absolute inset-x-5 bottom-3 flex items-center justify-between gap-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="font-serif text-lg italic leading-tight text-beige"
                  >
                    {item.title}
                  </motion.p>
                </AnimatePresence>
                <div className="flex shrink-0">
                  {whyChooseUs.map((w, i) => (
                    <button
                      key={w.title}
                      type="button"
                      onClick={() => setCurrent(i)}
                      onFocus={() => setPaused(true)}
                      onBlur={() => setPaused(false)}
                      aria-label={`Show ${w.title}`}
                      aria-pressed={i === current}
                      className="px-1 py-3"
                    >
                      <span
                        className={cn(
                          "block h-0.5 transition-all duration-500",
                          i === current ? "w-7 bg-gold" : "w-3 bg-white/30 hover:bg-white/60"
                        )}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Stagger className="grid gap-px self-start bg-white/10 sm:grid-cols-2 lg:col-span-7" stagger={0.09} amount={0.05}>
          {whyChooseUs.map((reason, i) => {
            const Icon = icons[reason.icon];
            const on = i === current;
            return (
              <StaggerItem key={reason.title} className="relative bg-ink hover:z-10">
                <TiltCard
                  max={7}
                  glare={false}
                  spotlight
                  scale={1.03}
                  className="h-full"
                  innerClassName={cn(
                    "p-8 transition-colors duration-700 sm:p-10 lg:min-h-[320px]",
                    on ? "bg-[#292a26]" : "bg-ink"
                  )}
                  onMouseEnter={() => {
                    setCurrent(i);
                    setPaused(true);
                  }}
                  onMouseLeave={() => setPaused(false)}
                >
                  <span
                    className={cn(
                      "absolute left-0 top-0 h-px bg-gold transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      on ? "w-full" : "w-0"
                    )}
                  />
                  <div data-depth="40" className="relative flex items-center justify-between">
                    <span
                      className={cn(
                        "flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-700",
                        on ? "rotate-[360deg] border-gold bg-gold text-ink" : "border-gold/35 text-gold"
                      )}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.1} />
                    </span>
                    <span
                      className={cn(
                        "font-serif text-lg italic transition-colors duration-500",
                        on ? "text-gold" : "text-white/25"
                      )}
                    >
                      0{i + 1}
                    </span>
                  </div>
                  <h3 data-depth="28" className="relative mt-10 font-serif text-[1.65rem] leading-tight">
                    {reason.title}
                  </h3>
                  <p data-depth="16" className="relative mt-4 text-sm leading-relaxed text-white/60">
                    {reason.text}
                  </p>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
