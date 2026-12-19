"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { heroSlides } from "@/data/hero";
import { siteConfig } from "@/config/site";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { onIntroDone } from "@/lib/intro";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useSceneVisibility } from "@/components/three/useSceneVisibility";
import HeroSlideControls from "@/components/layout/HeroSlideControls";
import Button from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

// WebGL is browser-only and decorative, so it is split out and never prerendered.
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

const SLIDE_MS = 6500;
const sources = heroSlides.map((s) => s.image);

const lines = [
  { text: "Transforming Spaces Into", className: "" },
  { text: "Timeless Experiences.", className: "italic text-beige" },
];

/** Splits a line into masked words for the 3D rise-in. */
function MaskedWords({ text }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom [perspective:600px]">
      <span data-hero-word className="inline-block origin-bottom will-change-transform">
        {word}
        {i < words.length - 1 ? " " : ""}
      </span>
    </span>
  ));
}

export default function Hero() {
  const root = useRef(null);
  const { mounted, active } = useSceneVisibility(root);
  const still = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [revealed, setRevealed] = useState(false);
  const [slide, setSlide] = useState(0);
  const [wantsPlay, setWantsPlay] = useState(null);
  const playing = wantsPlay ?? !still;
  const running = playing && revealed && active;

  // The opening animation plays on the photograph; WebGL takes over once it settles.
  useEffect(() => {
    let id;
    const unsubscribe = onIntroDone(() => {
      id = setTimeout(() => setRevealed(true), 2600);
    });
    return () => {
      unsubscribe();
      clearTimeout(id);
    };
  }, []);

  const next = () => setSlide((i) => (i + 1) % heroSlides.length);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        // ---- Intro (plays when the preloader curtain lifts) ----
        gsap.set("[data-hero-word]", { yPercent: 115, rotateX: -75, opacity: 0 });
        gsap.set("[data-hero-fade]", { y: 24, opacity: 0 });
        gsap.set("[data-hero-frame]", { clipPath: "inset(14% 14% 14% 14%)" });
        gsap.set("[data-hero-zoom]", { scale: 1.35 });
        gsap.set("[data-hero-line]", { scaleX: 0 });

        const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
        intro
          .to("[data-hero-frame]", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "expo.inOut" }, 0)
          .to("[data-hero-zoom]", { scale: 1.06, duration: 2.8 }, 0)
          .to("[data-hero-word]", { yPercent: 0, rotateX: 0, opacity: 1, duration: 1.4, stagger: 0.07 }, 0.75)
          .to("[data-hero-line]", { scaleX: 1, duration: 1.4 }, 1)
          .to("[data-hero-fade]", { y: 0, opacity: 1, duration: 1.1, stagger: 0.12 }, 1.15);

        const unsubscribe = onIntroDone(() => intro.play());

        // ---- Scroll: image sinks and zooms, the frame narrows, copy drifts away ----
        const scroll = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        scroll
          .to("[data-hero-parallax]", { yPercent: 18, ease: "none" }, 0)
          .fromTo(
            "[data-hero-shell]",
            { clipPath: "inset(0% 0% 0% 0%)" },
            { clipPath: "inset(0% 3% 8% 3%)", ease: "none" },
            0
          )
          .to("[data-hero-content]", { yPercent: 28, opacity: 0, ease: "none" }, 0)
          .to("[data-hero-badge]", { rotate: 220, ease: "none" }, 0);

        return () => unsubscribe();
      });

      // ---- Pointer depth: layers move by different amounts ----
      mm.add(`${FINE_POINTER} and ${MOTION_OK}`, () => {
        const layers = gsap.utils.toArray("[data-depth-layer]").map((el) => ({
          depth: Number(el.dataset.depthLayer),
          x: gsap.quickTo(el, "x", { duration: 1.4, ease: "power3" }),
          y: gsap.quickTo(el, "y", { duration: 1.4, ease: "power3" }),
        }));
        const onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => {
            l.x(nx * l.depth);
            l.y(ny * l.depth);
          });
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      id="home"
      ref={root}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-white"
    >
      {/* Background: framed reveal, scroll parallax and pointer depth */}
      <div data-hero-shell className="absolute inset-0 overflow-hidden">
        <div data-hero-frame className="absolute inset-0 overflow-hidden">
          <div data-hero-parallax className="absolute inset-0">
            <div data-depth-layer="-24" className="absolute -inset-8">
              <div data-hero-zoom className="absolute inset-0">
                <Image
                  src={heroSlides[0].image}
                  alt="Luxury contemporary living room with floor-to-ceiling glazing, timber wall and sculptural furniture"
                  fill
                  preload
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              {mounted && (
                <div
                  aria-hidden="true"
                  className={cn("absolute inset-0 transition-opacity duration-1000", revealed ? "opacity-100" : "opacity-0")}
                >
                  <HeroScene sources={sources} index={slide} active={active} still={still} />
                </div>
              )}
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/50 to-ink/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/65 via-ink/10 to-transparent" />
          {/* Warm light shaft */}
          <div className="pointer-events-none absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] bg-gradient-to-b from-[#f3dcb4]/18 via-[#f3dcb4]/5 to-transparent blur-3xl" />
        </div>
      </div>

      <div data-hero-content className="container-luxe relative z-10 pb-24 pt-36 sm:pb-28 lg:pb-32">
        <div data-depth-layer="12">
          <p data-hero-fade className="eyebrow !text-beige">
            Exceptional Interior Design. Thoughtful Architecture. Refined Living.
          </p>

          <h1 className="mt-7 max-w-5xl font-serif text-[2.9rem] leading-[0.98] sm:text-7xl lg:text-[6.4rem]">
            {lines.map((line) => (
              <span key={line.text} className={`block ${line.className}`}>
                <MaskedWords text={line.text} />
              </span>
            ))}
          </h1>
        </div>

        <span data-hero-line className="mt-10 block h-px w-full max-w-5xl origin-left bg-gradient-to-r from-gold via-white/25 to-transparent" />

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <p data-hero-fade className="max-w-md text-[0.98rem] leading-relaxed text-white/75">
            We create bespoke interiors that reflect your personality, elevate your lifestyle, and redefine modern
            luxury.
          </p>

          <div data-hero-fade className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/#projects" variant="outlineLight" size="lg">
              Explore Our Projects <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
            </Button>
            <Button href="/#booking" variant="gold" size="lg">
              Book a Free Consultation
            </Button>
            <Button
              href={getWhatsAppUrl(whatsappMessages.consultation)}
              variant="outlineLight"
              size="lg"
              aria-label="Book via WhatsApp"
              className="sm:w-14 sm:px-0"
            >
              <WhatsAppIcon size={18} />
              <span className="sm:sr-only">WhatsApp Us</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Rotating badge */}
      <div
        data-hero-fade
        aria-hidden="true"
        className="absolute right-6 top-28 z-10 hidden h-32 w-32 lg:right-14 lg:top-36 lg:block xl:h-36 xl:w-36"
      >
        <div data-hero-badge className="relative h-full w-full">
          <svg viewBox="0 0 200 200" className="h-full w-full animate-[spin_24s_linear_infinite] motion-reduce:animate-none">
            <defs>
              <path id="hero-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text className="fill-white/70 font-sans text-[13px] uppercase tracking-[0.42em]">
              <textPath href="#hero-circle">Bespoke Interiors · Design · Fit-Out · Dubai ·</textPath>
            </text>
          </svg>
          <span className="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 font-serif text-lg italic text-gold">
            {siteConfig.logo.monogram}
          </span>
        </div>
      </div>

      {/* Location + scroll indicator */}
      <div
        data-hero-fade
        className="container-luxe absolute inset-x-0 bottom-0 z-10 flex items-center justify-between pb-7"
      >
        <p className="hidden items-center gap-2 text-[0.62rem] sm:flex font-medium uppercase tracking-[0.3em] text-white/60">
          <MapPin className="h-3.5 w-3.5 text-gold" strokeWidth={1.25} />
          {siteConfig.address.city}, {siteConfig.address.country}
        </p>
        <a
          href="#about"
          aria-label="Scroll to the About section"
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-white/60 transition-colors hover:text-white sm:flex"
        >
          Scroll
          <span className="relative block h-12 w-px overflow-hidden bg-white/20">
            <span className="animate-scroll-line absolute inset-x-0 top-0 block h-1/2 bg-gold" />
          </span>
        </a>
        {mounted && (
          <HeroSlideControls
            slides={heroSlides}
            index={slide}
            playing={playing}
            running={running}
            duration={SLIDE_MS}
            onSelect={setSlide}
            onToggle={() => setWantsPlay(!playing)}
            onEnd={next}
          />
        )}
      </div>
    </section>
  );
}
