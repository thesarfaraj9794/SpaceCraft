"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Clock, Phone } from "lucide-react";
import { bookingSteps } from "@/data/booking";
import { images } from "@/data/images";
import { siteConfig } from "@/config/site";
import { formatDate, getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { BOOKING_PROGRESS_EVENT, cn, EASE } from "@/lib/utils";
import { Reveal, SplitText } from "@/components/ui/motion";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/** What each step shows in the panel once answered. */
function stepSummary(index, v) {
  if (!v) return "";
  if (index === 0) return [v.service, v.propertyType].filter(Boolean).join(" · ");
  if (index === 1) return [v.location, v.budget].filter(Boolean).join(" · ");
  if (index === 2) return [v.meeting, v.date && formatDate(v.date).replace(/, \d{4}$/, ""), v.time].filter(Boolean).join(" · ");
  return v.fullName?.trim() ?? "";
}

const hints = [
  "Service and property type",
  "Location, budget and notes",
  "Consultation type, date and time",
  "Name, WhatsApp and email",
];

/**
 * Dark side panel of the booking card. Mirrors the form live: highlights the
 * current step and fills in each answer as the visitor makes it.
 */
export default function BookingAside() {
  const [state, setState] = useState({ step: 0, values: null, sent: false });

  useEffect(() => {
    const onProgress = (e) => setState(e.detail);
    window.addEventListener(BOOKING_PROGRESS_EVENT, onProgress);
    return () => window.removeEventListener(BOOKING_PROGRESS_EVENT, onProgress);
  }, []);

  const { step, values, sent } = state;

  return (
    <div className="grain relative h-full overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 animate-[kenburns_24s_ease-in-out_infinite_alternate] motion-reduce:animate-none">
        <Image src={images.booking} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover opacity-30" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/85 to-ink" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-gold/15 blur-[90px]" />

      <div className="relative flex h-full flex-col p-8 sm:p-12 lg:p-14">
        <Reveal>
          <p className="eyebrow">Book a Consultation</p>
        </Reveal>
        <SplitText
          as="h2"
          id="booking-title"
          text="Begin Your Design Journey."
          className="mt-6 block font-serif text-[2.6rem] leading-[1.05] sm:text-5xl"
        />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-white/65">
            Reserve a complimentary consultation with our designers, at your property, in our studio or online.
          </p>
        </Reveal>

        {/* Live stepper */}
        <ol className="relative mt-12 space-y-1" aria-label="Booking progress">
          <span aria-hidden="true" className="absolute bottom-5 left-[17px] top-5 w-px bg-white/10" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-5 left-[17px] top-5 w-px origin-top bg-gold"
            initial={false}
            animate={{ scaleY: sent ? 1 : step / (bookingSteps.length - 1) }}
            transition={{ duration: 0.9, ease: EASE }}
          />
          {bookingSteps.map((s, i) => {
            const done = sent || i < step;
            const current = !sent && i === step;
            const answer = stepSummary(i, values);
            return (
              <li key={s.id} className="relative flex gap-5 py-3" aria-current={current ? "step" : undefined}>
                <span
                  className={cn(
                    "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-[0.65rem] tracking-[0.1em] transition-all duration-700",
                    done && "border-gold bg-gold text-ink",
                    current && "border-gold bg-ink text-gold shadow-[0_0_0_6px_rgba(184,155,114,0.12)]",
                    !done && !current && "border-white/15 bg-ink text-white/40"
                  )}
                >
                  {done ? <Check className="h-4 w-4" strokeWidth={1.5} /> : `0${i + 1}`}
                  {current && <span className="animate-wa-pulse absolute inset-0 rounded-full border border-gold/60" />}
                </span>
                <span className="min-w-0 pt-1">
                  <span
                    className={cn(
                      "block font-serif text-xl leading-tight transition-colors duration-500",
                      current || done ? "text-white" : "text-white/40"
                    )}
                  >
                    {s.title}
                  </span>
                  <motion.span
                    key={answer || hints[i]}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className={cn("mt-1 block truncate text-sm", answer ? "text-gold" : "text-white/40")}
                  >
                    {answer || hints[i]}
                  </motion.span>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 border-t border-white/10 pt-8 lg:mt-auto">
          <div className="flex flex-wrap gap-2">
            {siteConfig.workingHours.map((w) => (
              <span
                key={w.days}
                className="inline-flex items-center gap-2 border border-white/10 px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-white/55"
              >
                <Clock className="h-3 w-3 text-gold" strokeWidth={1.25} />
                {w.days.replace(" – ", "–")}: <span className="text-white/80">{w.hours}</span>
              </span>
            ))}
          </div>
          <p className="mt-8 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-white/50">Prefer to talk now?</p>
          <div className="mt-4 flex flex-col gap-3 text-sm sm:flex-row sm:gap-8">
            <a
              href={getWhatsAppUrl(whatsappMessages.consultation)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-white transition-colors hover:text-gold"
            >
              <WhatsAppIcon size={18} className="text-gold" /> Chat on WhatsApp
            </a>
            <a href={`tel:${siteConfig.phone}`} className="inline-flex items-center gap-3 text-white transition-colors hover:text-gold">
              <Phone className="h-[18px] w-[18px] text-gold" strokeWidth={1.25} /> {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
