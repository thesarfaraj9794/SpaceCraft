"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { cn, EASE } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/** Full-screen project quick view with an image gallery and project details. */
export default function ProjectModal({ project, onClose }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const closeRef = useRef(null);
  const total = project.gallery.length;

  const go = useCallback(
    (step) => {
      setDirection(step);
      setIndex((i) => (i + step + total) % total);
    },
    [total]
  );

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const lastFocused = document.activeElement;
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      if (lastFocused instanceof HTMLElement) lastFocused.focus();
    };
  }, [go, onClose]);

  const current = project.gallery[index];

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-stretch justify-center bg-ink/80 backdrop-blur-sm lg:items-center lg:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative flex h-full w-full max-w-[1400px] flex-col overflow-y-auto bg-ivory lg:h-auto lg:max-h-[92vh] lg:flex-row lg:overflow-hidden"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project"
          className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/95 text-charcoal shadow-lg transition-colors hover:bg-gold hover:text-white"
        >
          <X className="h-5 w-5" strokeWidth={1.25} />
        </button>

        {/* Gallery */}
        <div className="relative flex shrink-0 flex-col bg-ink lg:w-[62%]">
          <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:h-[72vh]">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={current.src}
                className="absolute inset-0"
                custom={direction}
                initial={{ opacity: 0, x: direction * 40, scale: 1.04 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <Image src={current.src} alt={current.alt} fill loading="eager" sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
              <span className="bg-ink/70 px-3 py-1.5 text-[0.65rem] tracking-[0.2em] text-white backdrop-blur">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-charcoal transition-colors hover:bg-gold hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.25} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next image"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-charcoal transition-colors hover:bg-gold hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.25} />
                </button>
              </div>
            </div>
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto bg-ink p-2">
            {project.gallery.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "relative h-16 w-24 shrink-0 overflow-hidden transition-opacity duration-300 sm:h-20 sm:w-28",
                  i === index ? "opacity-100 ring-1 ring-gold" : "opacity-45 hover:opacity-80"
                )}
              >
                <Image src={img.src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-1 flex-col p-7 sm:p-10 lg:overflow-y-auto">
          <p className="eyebrow">{project.category}</p>
          <h2 id="project-modal-title" className="mt-5 font-serif text-4xl leading-[1.05] text-charcoal sm:text-5xl">
            {project.title}
          </h2>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-charcoal/10 py-6 text-sm">
            {[
              ["Location", project.location],
              ["Year", project.year],
              ["Type", project.type],
              ["Area", project.area],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-stone">{label}</dt>
                <dd className="mt-1.5 text-charcoal">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-stone">
            {project.description.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-auto flex flex-col gap-3 pt-10 sm:flex-row lg:flex-col xl:flex-row">
            <Button href={getWhatsAppUrl(whatsappMessages.project(project.title))} variant="gold">
              <WhatsAppIcon size={16} /> Discuss a Similar Project
            </Button>
            <Button href={`/projects/${project.slug}`} variant="outlineDark">
              Full Project <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
