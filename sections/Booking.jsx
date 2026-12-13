import Image from "next/image";
import { Phone } from "lucide-react";
import { images } from "@/data/images";
import { siteConfig } from "@/config/site";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import BookingForm from "@/components/forms/BookingForm";
import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/ui/motion";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

const steps = [
  { n: "01", title: "Share your details", text: "Tell us about your space and choose a time that suits you." },
  { n: "02", title: "WhatsApp opens", text: "Your request is written into a WhatsApp message for you." },
  { n: "03", title: "Press Send", text: "Send the message and our design team will confirm your slot." },
];

export default function Booking() {
  return (
    <section id="booking" aria-labelledby="booking-title" className="bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="container-luxe">
        <div className="grid overflow-hidden bg-white shadow-[0_40px_80px_-40px_rgba(32,33,31,0.25)] lg:grid-cols-12">
          {/* Info panel */}
          <div className="relative overflow-hidden bg-ink text-white lg:col-span-5">
            <Image
              src={images.booking}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />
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
                  Reserve a complimentary consultation with our designers, at your property, in our studio or
                  online.
                </p>
              </Reveal>

              <Stagger as="ol" className="mt-12 space-y-7" stagger={0.12}>
                {steps.map((s) => (
                  <StaggerItem as="li" key={s.n} className="flex gap-5">
                    <span className="font-serif text-2xl italic leading-none text-gold">{s.n}</span>
                    <span>
                      <span className="block font-serif text-xl">{s.title}</span>
                      <span className="mt-1 block text-sm text-white/55">{s.text}</span>
                    </span>
                  </StaggerItem>
                ))}
              </Stagger>

              <div className="mt-12 border-t border-white/10 pt-8 lg:mt-auto">
                <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-white/50">
                  Prefer to talk now?
                </p>
                <div className="mt-4 flex flex-col gap-3 text-sm">
                  <a
                    href={getWhatsAppUrl(whatsappMessages.consultation)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-white transition-colors hover:text-gold"
                  >
                    <WhatsAppIcon size={18} className="text-gold" /> Chat on WhatsApp
                  </a>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="inline-flex items-center gap-3 text-white transition-colors hover:text-gold"
                  >
                    <Phone className="h-[18px] w-[18px] text-gold" strokeWidth={1.25} /> {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-6 py-12 sm:p-12 lg:col-span-7 lg:p-16">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
