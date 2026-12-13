"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { processSteps } from "@/data/content";
import { cn, EASE } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { Reveal } from "@/components/ui/motion";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/scroll";

export default function Process() {
  const [active, setActive] = useState(0);
  const step = processSteps[active];
  const pinRef = useRef(null);
  const trigger = useRef(null);
  const total = processSteps.length;

  // Desktop: the step panel pins in place and scrolling walks through each step.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(`(min-width: 1024px) and (min-height: 700px) and ${MOTION_OK}`, () => {
      trigger.current = ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top+=80",
        end: () => `+=${window.innerHeight * 2.4}`,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const i = Math.min(total - 1, Math.floor(self.progress * total));
          setActive((prev) => (prev === i ? prev : i));
          gsap.set("[data-process-progress]", { scaleX: self.progress });
        },
        snap: {
          snapTo: (v) => (Math.min(total - 1, Math.floor(v * total)) + 0.5) / total,
          duration: { min: 0.3, max: 0.8 },
          delay: 0.15,
          ease: "power2.inOut",
        },
      });
      return () => {
        trigger.current = null;
      };
    });
    return () => mm.revert();
  }, [total]);

  const goTo = (i) => {
    const st = trigger.current;
    if (!st) return setActive(i);
    scrollToTarget(st.start + ((i + 0.5) / total) * (st.end - st.start), { offset: 0, duration: 1.2 });
  };

  return (
    <section id="process" aria-labelledby="process-title" className="bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="container-luxe">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="process-title"
            eyebrow="Our Design Process"
            title="Five Considered Steps to an Exceptional Space."
            intro="A clear, collaborative journey, so you always know what happens next and why."
          />
          <Reveal delay={0.2}>
            <Button href="/#booking" variant="dark">
              Start with a Consultation
            </Button>
          </Reveal>
        </div>

        <div className="mt-16 hidden lg:mt-20 lg:block">
        <div ref={pinRef} className="bg-ivory pt-4">
        {/* Horizontal progress rail (desktop) */}
        <div className="relative">
          <div className="absolute left-0 right-0 top-[22px] h-px bg-charcoal/15" />
          <motion.div
            className="absolute left-0 top-[22px] h-px bg-gold"
            animate={{ width: `${(active / (processSteps.length - 1)) * 100}%` }}
            transition={{ duration: 0.9, ease: EASE }}
          />
          <ol className="relative grid grid-cols-5">
            {processSteps.map((s, i) => (
              <li key={s.number}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={i === active ? "step" : undefined}
                  className="group flex w-full flex-col items-start text-left"
                >
                  <span
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-full border text-[0.7rem] tracking-[0.1em] transition-all duration-500",
                      i <= active
                        ? "border-gold bg-gold text-white"
                        : "border-charcoal/20 bg-ivory text-charcoal group-hover:border-gold"
                    )}
                  >
                    {s.number}
                  </span>
                  <span
                    className={cn(
                      "mt-6 pr-6 font-serif text-[1.45rem] leading-tight transition-colors duration-300",
                      i === active ? "text-charcoal" : "text-charcoal/45 group-hover:text-charcoal"
                    )}
                  >
                    {s.title}
                  </span>
                  <span className="mt-2 pr-8 text-sm leading-relaxed text-stone">{s.text}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* Desktop detail panel */}
        <div className="mt-12 hidden grid-cols-12 items-center gap-12 lg:grid">
          <div className="relative col-span-7 aspect-[16/10] max-h-[48vh] w-full overflow-hidden bg-beige/40">
            <AnimatePresence initial={false}>
              <motion.div
                key={step.image}
                className="absolute inset-0"
                initial={{ clipPath: "inset(0% 0% 0% 100%)", scale: 1.15 }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                exit={{ opacity: 0.6 }}
                transition={{ duration: 1.1, ease: EASE }}
              >
                <Image src={step.image} alt={step.imageAlt} fill sizes="58vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.number}
                style={{ transformPerspective: 900 }}
                initial={{ opacity: 0, y: 30, rotateX: -40 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -20, rotateX: 30 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <span className="block font-serif text-[5.5rem] italic leading-none text-gold/35">{step.number}</span>
                <h3 className="mt-4 font-serif text-4xl text-charcoal">{step.title}</h3>
                <p className="mt-6 text-[0.98rem] leading-relaxed text-stone">{step.detail}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-10 flex items-center gap-3">
              {processSteps.map((s, i) => (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show step ${s.number}: ${s.title}`}
                  className="py-3"
                >
                  <span
                    className={cn(
                      "block h-px transition-all duration-500",
                      i === active ? "w-14 bg-gold" : "w-6 bg-charcoal/25 hover:bg-charcoal/60"
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 h-px w-full bg-charcoal/10">
          <span data-process-progress className="block h-px w-full origin-left scale-x-0 bg-gold" />
        </div>
        </div>
        </div>

        {/* Mobile / tablet: vertical accordion timeline */}
        <ol className="relative mt-14 lg:hidden">
          <span className="absolute bottom-6 left-[21px] top-6 w-px bg-charcoal/15" aria-hidden="true" />
          {processSteps.map((s, i) => {
            const open = i === active;
            return (
              <li key={s.number} className="relative pb-8 pl-16 last:pb-0">
                <span
                  className={cn(
                    "absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border text-[0.7rem] transition-all duration-500",
                    i <= active ? "border-gold bg-gold text-white" : "border-charcoal/20 bg-ivory text-charcoal"
                  )}
                >
                  {s.number}
                </span>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-expanded={open}
                  className="flex w-full items-start justify-between gap-4 pt-2 text-left"
                >
                  <span>
                    <span className="block font-serif text-2xl leading-tight text-charcoal">{s.title}</span>
                    <span className="mt-1 block text-sm text-stone">{s.text}</span>
                  </span>
                  <Plus
                    className={cn("mt-2 h-4 w-4 shrink-0 text-gold transition-transform duration-500", open && "rotate-45")}
                    strokeWidth={1.25}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="relative mt-5 aspect-[4/3] w-full overflow-hidden">
                        <Image src={s.image} alt={s.imageAlt} fill sizes="90vw" className="object-cover" />
                      </div>
                      <p className="mt-4 text-[0.95rem] leading-relaxed text-stone">{s.detail}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
