"use client";

import { ArrowRight, Box, ScanEye, Sparkles } from "lucide-react";
import { images } from "@/data/images";
import { visualizationFeatures } from "@/data/content";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { requestBooking } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { Parallax, Reveal, RevealImage, Stagger, StaggerItem } from "@/components/ui/motion";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

const featureIcons = [Sparkles, ScanEye, Box];

export default function Visualization() {
  return (
    <section
      id="visualization"
      aria-labelledby="viz-title"
      className="grain relative overflow-hidden bg-ink py-24 text-white sm:py-32 lg:py-40"
    >
      <div className="container-luxe relative grid items-center gap-20 lg:grid-cols-12 lg:gap-12">
        {/* Layered composition */}
        <div className="relative order-2 pb-16 lg:order-1 lg:col-span-7 lg:pb-24">
          <RevealImage
            src={images.visualization.main}
            alt="Photorealistic 3D render of a living room with an orange sofa and gallery wall"
            className="aspect-[4/3] w-[88%]"
            sizes="(min-width: 1024px) 50vw, 90vw"
            parallax={6}
          />
          <Parallax offset={70} className="absolute bottom-0 right-0 w-[48%]">
            <RevealImage
              src={images.visualization.secondary}
              alt="3D visualisation of a dining room with green velvet chairs"
              className="aspect-[4/5] w-full border-[8px] border-ink"
              sizes="(min-width: 1024px) 26vw, 45vw"
              delay={0.25}
              direction="left"
            />
          </Parallax>
          <Parallax offset={30} className="absolute -top-8 right-[6%] hidden w-[24%] sm:block">
            <RevealImage
              src={images.visualization.tertiary}
              alt="Concept render of a console with arched mirror and rattan pendant"
              className="aspect-square w-full border-[6px] border-ink"
              sizes="15vw"
              delay={0.45}
            />
          </Parallax>
          <Reveal
            delay={0.6}
            className="absolute bottom-6 left-0 flex items-center gap-3 bg-ivory px-5 py-4 text-charcoal shadow-2xl sm:bottom-10"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-wa-pulse absolute inline-flex h-full w-full rounded-full bg-gold" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
            </span>
            <span className="text-[0.62rem] font-medium uppercase tracking-[0.22em]">Concept Render · Living Room</span>
          </Reveal>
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
                <StaggerItem key={f.title} className="flex gap-5 border-t border-white/10 py-6">
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.1} />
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
