"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { images } from "@/data/images";
import { siteConfig } from "@/config/site";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { EASE } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { SplitText } from "@/components/ui/motion";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "35%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-white"
    >
      {/* Background image: mask reveal + slow settle + scroll parallax */}
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "inset(12% 12% 12% 12%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.6, ease: EASE }}
      >
        <motion.div className="absolute inset-0" style={{ y: imageY }}>
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.25 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 2.6, ease: EASE }}
          >
            <Image
              src={images.hero}
              alt="Luxury contemporary living room with floor-to-ceiling glazing, timber wall and sculptural furniture"
              fill
              preload
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-luxe relative z-10 pb-24 pt-36 sm:pb-28 lg:pb-32"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.9 }}
          className="eyebrow !text-beige"
        >
          Exceptional Interior Design. Thoughtful Architecture. Refined Living.
        </motion.p>

        <h1 className="mt-7 max-w-5xl font-serif text-[2.9rem] leading-[0.98] sm:text-7xl lg:text-[6.4rem]">
          <SplitText text="Transforming Spaces Into" animateOnMount delay={1} stagger={0.08} className="block" />
          <SplitText
            text="Timeless Experiences."
            animateOnMount
            delay={1.3}
            stagger={0.08}
            className="block italic text-beige"
          />
        </h1>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.7 }}
            className="max-w-md text-[0.98rem] leading-relaxed text-white/75"
          >
            We create bespoke interiors that reflect your personality, elevate your lifestyle, and redefine
            modern luxury.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.9 }}
            className="flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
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
          </motion.div>
        </div>
      </motion.div>

      {/* Location + scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
        className="container-luxe absolute inset-x-0 bottom-0 z-10 flex items-center justify-between pb-7"
      >
        <p className="flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.3em] text-white/60">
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
      </motion.div>
    </section>
  );
}
