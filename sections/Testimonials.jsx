"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/content";
import { images } from "@/data/images";
import { showTestimonialPlaceholderNotice } from "@/config/site";
import { cn, EASE } from "@/lib/utils";
import { Reveal, RevealImage } from "@/components/ui/motion";
import QuoteReveal from "@/components/ui/QuoteReveal";
import TiltCard from "@/components/ui/TiltCard";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const AUTOPLAY_MS = 7000;

export default function Testimonials() {
  const [[index, direction], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const total = testimonials.length;

  const go = useCallback(
    (step) => setState(([i]) => [(i + step + total) % total, step]),
    [total]
  );

  useEffect(() => {
    if (paused || reduce || total < 2) return;
    const id = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, reduce, go, total, index]);

  const t = testimonials[index];
  const root = useRef(null);

  // The gold quote tile turns in 3D as the section scrolls past.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-quote-tile]",
          { rotateY: -90, rotateZ: -12, transformPerspective: 600 },
          {
            rotateY: 0,
            rotateZ: 0,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "center center", scrub: 1 },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      id="testimonials"
      ref={root}
      aria-labelledby="testimonials-title"
      className="relative overflow-hidden bg-white py-24 sm:py-32 lg:py-40"
    >
      <div className="container-luxe grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <TiltCard max={5}>
            <RevealImage
              src={images.testimonials}
              alt="Warm, layered living room with low sofa, timber coffee table and soft daylight"
              className="aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[4/5]"
              sizes="(min-width: 1024px) 40vw, 100vw"
              parallax={6}
            />
          </TiltCard>
          <div data-quote-tile className="absolute -bottom-6 -right-2 z-10 flex h-24 w-24 items-center justify-center bg-gold text-white sm:-right-6 lg:h-28 lg:w-28">
            <Quote className="h-9 w-9" strokeWidth={1} />
          </div>
        </div>

        <div
          className="lg:col-span-7 lg:pl-8"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <Reveal>
            <p className="eyebrow">Client Words</p>
            <h2 id="testimonials-title" className="sr-only">
              Client testimonials
            </h2>
          </Reveal>

          <div
            className="relative mt-10 min-h-[340px] sm:min-h-[300px]"
            role="region"
            aria-roledescription="carousel"
            aria-label="Testimonials"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={index}
                custom={direction}
                style={{ transformPerspective: 1200 }}
                initial={{ opacity: 0, x: direction * 60, rotateY: direction * -18, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, rotateY: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: direction * -60, rotateY: direction * 18, filter: "blur(8px)" }}
                transition={{ duration: 0.7, ease: EASE }}
                aria-live="polite"
              >
                <QuoteReveal text={t.quote} className="font-serif text-[1.75rem] leading-[1.3] text-charcoal sm:text-[2.2rem] lg:text-[2.5rem]" />
                <figcaption className="mt-10 flex items-center gap-5">
                  <span className="h-px w-12 bg-gold" />
                  <span>
                    <span className="block font-serif text-xl text-charcoal">{t.author}</span>
                    <span className="mt-1 block text-[0.65rem] font-medium uppercase tracking-[0.22em] text-stone">
                      {t.role}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center justify-between gap-6 border-t border-charcoal/10 pt-8">
            <div className="flex items-center gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setState([i, i > index ? 1 : -1])}
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  className="py-3"
                >
                  <span
                    className={cn(
                      "relative block h-px overflow-hidden bg-charcoal/20 transition-all duration-500",
                      i === index ? "w-16" : "w-6"
                    )}
                  >
                    {i === index && (
                      <motion.span
                        key={`${index}-${paused}`}
                        className="absolute inset-y-0 left-0 bg-gold"
                        initial={{ width: reduce || paused ? "100%" : "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: reduce || paused ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:border-gold hover:bg-gold hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.25} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:border-gold hover:bg-gold hover:text-white"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>
          </div>

          {showTestimonialPlaceholderNotice && (
            <p className="mt-6 text-xs italic text-stone/80">
              Sample testimonials shown for presentation. Replace with verified client feedback before launch.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
