"use client";

import { useRef } from "react";
import { services } from "@/data/services";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ServiceCard from "@/components/services/ServiceCard";
import { Reveal } from "@/components/ui/motion";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/*
 * Two layouts from one set of markup. `lg:motion-safe:` classes form the
 * horizontal gallery; everything else is the grid used on phones, tablets and
 * for visitors who prefer reduced motion.
 */
const layout = [
  { col: "lg:col-span-7", ratio: "aspect-[4/5] sm:aspect-[4/3]", width: "lg:motion-safe:w-[46vw]" },
  { col: "lg:col-span-5", ratio: "aspect-[4/5] sm:aspect-[4/3]", width: "lg:motion-safe:w-[30vw]" },
  { col: "lg:col-span-4", ratio: "aspect-[4/5]", width: "lg:motion-safe:w-[34vw]" },
  { col: "lg:col-span-4", ratio: "aspect-[4/5]", width: "lg:motion-safe:w-[46vw]" },
  { col: "lg:col-span-4", ratio: "aspect-[4/5]", width: "lg:motion-safe:w-[30vw]" },
  { col: "sm:col-span-2 lg:col-span-12", ratio: "aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/8]", width: "lg:motion-safe:w-[46vw]" },
];

export default function Services() {
  const root = useRef(null);
  const viewport = useRef(null);
  const track = useRef(null);
  const trigger = useRef(null);

  // Desktop: the section pins and vertical scrolling moves the gallery sideways.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const distance = () => track.current.scrollWidth - window.innerWidth;
        const cards = gsap.utils.toArray("[data-service-card]");
        gsap.set(viewport.current, { overflow: "hidden" });

        const slide = gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: viewport.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            anticipatePin: 1,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set("[data-services-progress]", { scaleX: self.progress });
              const n = Math.min(cards.length, Math.floor(self.progress * cards.length) + 1);
              root.current.querySelector("[data-services-count]").textContent = String(n).padStart(2, "0");
            },
          },
        });
        trigger.current = slide.scrollTrigger;

        // Each card swings round to face the visitor as it crosses the screen.
        cards.forEach((card) => {
          const across = { trigger: card, containerAnimation: slide, start: "left right", end: "right left", scrub: true };
          gsap
            .timeline({ defaults: { ease: "none" }, scrollTrigger: across })
            .fromTo(card, { rotationY: -24, z: -140, transformPerspective: 1300 }, { rotationY: 0, z: 0, duration: 0.4 })
            .to(card, { rotationY: 16, z: -90, duration: 0.35 }, 0.65);
          gsap.fromTo(
            card.querySelector("[data-service-image]"),
            { xPercent: -7, scale: 1.18 },
            { xPercent: 7, scale: 1.18, ease: "none", scrollTrigger: across }
          );
        });

        return () => {
          trigger.current = null;
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  // Tabbing to a card that is off screen scrolls the gallery to it.
  const onFocus = (e) => {
    const st = trigger.current;
    const card = e.target.closest("[data-service-card]");
    if (!st || !card || !e.target.matches(":focus-visible")) return;
    viewport.current.scrollLeft = 0;
    const x = card.offsetLeft + card.offsetWidth / 2 - window.innerWidth / 2;
    scrollToTarget(st.start + gsap.utils.clamp(0, st.end - st.start, x), { duration: 0.8 });
  };

  return (
    <section
      id="services"
      ref={root}
      aria-labelledby="services-title"
      className="bg-white py-24 sm:py-32 lg:py-40 lg:motion-safe:py-0"
    >
      <div
        ref={viewport}
        onFocus={onFocus}
        className="relative lg:motion-safe:flex lg:motion-safe:h-svh lg:motion-safe:min-h-[620px] lg:motion-safe:flex-col lg:motion-safe:justify-center lg:motion-safe:overflow-x-auto lg:motion-safe:bg-white lg:motion-safe:pt-16"
      >
        <div
          ref={track}
          className="container-luxe relative grid gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6 lg:motion-safe:mx-0 lg:motion-safe:flex lg:motion-safe:w-max lg:motion-safe:max-w-none lg:motion-safe:items-center lg:motion-safe:gap-10 lg:motion-safe:pl-[max(3.5rem,calc((100vw-1440px)/2+3.5rem))] lg:motion-safe:pr-[8vw]"
        >
          <div className="mb-11 sm:col-span-2 lg:col-span-12 lg:motion-safe:mb-0 lg:motion-safe:w-[36vw] lg:motion-safe:max-w-[34rem] lg:motion-safe:shrink-0 lg:motion-safe:pr-6">
            <SectionHeading
              id="services-title"
              eyebrow="Our Expertise"
              title="Interiors Crafted for Every Way of Living."
              intro="From private penthouses to signature hospitality venues, our services cover the full journey from concept and design to turnkey fit-out."
              titleClassName="lg:text-[3.3rem]"
            />
            <Reveal delay={0.2} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/#booking" variant="dark">
                Book a Consultation
              </Button>
              <Button href={getWhatsAppUrl(whatsappMessages.general)} variant="outlineDark">
                <WhatsAppIcon size={16} /> Discuss on WhatsApp
              </Button>
            </Reveal>
          </div>

          {services.map((service, i) => {
            const l = layout[i % layout.length];
            return (
              <div key={service.slug} data-service-card className={cn(l.col, l.width, "lg:motion-safe:shrink-0")}>
                <Reveal y={50} amount={0.1}>
                  <ServiceCard
                    service={service}
                    imageClassName={cn(l.ratio, "lg:motion-safe:aspect-auto lg:motion-safe:h-[min(68svh,720px)]")}
                    sizes="(min-width: 1024px) 55vw, (min-width: 640px) 50vw, 100vw"
                  />
                </Reveal>
              </div>
            );
          })}
        </div>

        <div
          aria-hidden="true"
          className="mx-auto mt-9 hidden w-full max-w-[1440px] items-center gap-6 px-14 pr-32 lg:motion-safe:flex"
        >
          <span className="font-serif text-xl italic text-gold-deep">
            <span data-services-count>01</span>
            <span className="text-stone/60"> / {String(services.length).padStart(2, "0")}</span>
          </span>
          <span className="h-px flex-1 bg-charcoal/12">
            <span data-services-progress className="block h-px origin-left scale-x-0 bg-gold" />
          </span>
          <span className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-stone">Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
