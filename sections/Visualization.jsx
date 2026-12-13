"use client";

import { ArrowRight, Box, ScanEye, Sparkles } from "lucide-react";
import { visualizationFeatures } from "@/data/content";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { requestBooking } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import RoomStudio from "@/components/three/RoomStudio";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

const featureIcons = [Sparkles, ScanEye, Box];

export default function Visualization() {
  return (
    <section
      id="visualization"
      aria-labelledby="viz-title"
      className="grain relative overflow-hidden bg-ink py-24 text-white sm:py-32 lg:py-40"
    >
      {/* Ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute left-[10%] top-1/3 h-[60vh] w-[60vh] rounded-full bg-gold/10 blur-[120px]" />
      <div className="container-luxe relative grid items-center gap-16 lg:grid-cols-12 lg:gap-14">
        {/* Interactive 3D room */}
        <div className="relative order-2 lg:order-1 lg:col-span-7">
          <RoomStudio />
        </div>

        {/* Copy */}
        <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
          <SectionHeading
            id="viz-title"
            tone="light"
            eyebrow="3D Design & Visualization"
            title="See Your Space Before It's Created."
            intro="Photorealistic 3D visualisations let you walk through your future home, compare materials and refine every detail with confidence, long before work begins on site."
            titleClassName="lg:text-[3.4rem]"
          />
          <Stagger className="mt-10 space-y-px" stagger={0.1}>
            {visualizationFeatures.map((f, i) => {
              const Icon = featureIcons[i % featureIcons.length];
              return (
                <StaggerItem key={f.title} className="group flex gap-5 border-t border-white/10 py-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-500 group-hover:rotate-[360deg] group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.1} />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/55">{f.text}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
          <Reveal delay={0.2} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button variant="gold" size="lg" onClick={() => requestBooking("3D Design & Visualization")}>
              <span className="sm:hidden">Request 3D Consultation</span>
              <span className="hidden sm:inline">Request a 3D Design Consultation</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
            </Button>
            <Button
              href={getWhatsAppUrl(whatsappMessages.visualization)}
              variant="outlineLight"
              size="lg"
              aria-label="Request a 3D consultation on WhatsApp"
              className="sm:w-14 sm:px-0"
            >
              <WhatsAppIcon size={18} />
              <span className="sm:sr-only">WhatsApp</span>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
