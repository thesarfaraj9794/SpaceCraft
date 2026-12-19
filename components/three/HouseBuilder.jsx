"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { processSteps } from "@/data/content";
import { cn, EASE } from "@/lib/utils";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useSceneVisibility } from "./useSceneVisibility";

const HouseScene = dynamic(() => import("./HouseScene"), { ssr: false });

const captions = ["The plot", "Massing concept", "Plans & structure", "On site", "Welcome home"];

/** Desktop process visual: a 3D villa assembled step by step, with the step's photograph inset. */
export default function HouseBuilder({ index, target }) {
  const root = useRef(null);
  const { mounted, active } = useSceneVisibility(root);
  const still = useMediaQuery("(prefers-reduced-motion: reduce)");
  const dusk = index === 4;

  return (
    <div ref={root} className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#fbf8f2,#dccfba)]">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,#6d5544,#23252c_70%)] transition-opacity duration-1000",
          dusk ? "opacity-100" : "opacity-0"
        )}
      />
      {mounted && (
        <div role="img" aria-label={`3D model of a villa, stage ${index + 1} of 5: ${captions[index]}`} className="absolute inset-0">
          <HouseScene target={target} active={active} still={still} />
        </div>
      )}

      {/* Fills the frame when WebGL is unavailable, otherwise sits as a reference photo */}
      <div
        className={cn(
          "absolute overflow-hidden",
          mounted ? "bottom-4 right-4 aspect-[4/3] w-[18%] border-4 border-white shadow-xl" : "inset-0"
        )}
      >
        {/* All five stay mounted so the next photo is ready before its step arrives */}
        {processSteps.map((s, i) => (
          <motion.div
            key={s.number}
            className="absolute inset-0"
            initial={false}
            animate={{ clipPath: i <= index ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", scale: i <= index ? 1 : 1.2 }}
            transition={{ duration: 0.9, ease: EASE }}
            aria-hidden={i !== index}
          >
            <Image src={s.image} alt={s.imageAlt} fill sizes={mounted ? "14vw" : "58vw"} className="object-cover" />
          </motion.div>
        ))}
      </div>

      {mounted && (
        <p
          className={cn(
            "absolute left-5 top-5 text-[0.6rem] font-medium uppercase tracking-[0.24em] transition-colors duration-1000",
            dusk ? "text-white/80" : "text-charcoal/70"
          )}
        >
          <span className={dusk ? "text-beige" : "text-gold-deep"}>{processSteps[index].number}</span> · {captions[index]}
        </p>
      )}
    </div>
  );
}
