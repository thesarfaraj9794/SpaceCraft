import { services } from "@/data/services";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ServiceCard from "@/components/services/ServiceCard";
import { Reveal } from "@/components/ui/motion";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

// Asymmetric editorial layout: column span, image ratio and vertical offset per card.
const layout = [
  { col: "lg:col-span-7", ratio: "aspect-[4/5] sm:aspect-[4/3]", offset: "" },
  { col: "lg:col-span-5", ratio: "aspect-[4/5]", offset: "lg:mt-28" },
  { col: "lg:col-span-4", ratio: "aspect-[4/5]", offset: "" },
  { col: "lg:col-span-4", ratio: "aspect-[4/5]", offset: "lg:mt-16" },
  { col: "lg:col-span-4", ratio: "aspect-[4/5]", offset: "lg:mt-32" },
  { col: "lg:col-span-12", ratio: "aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/8]", offset: "", wide: true },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-white py-24 sm:py-32 lg:py-40">
      <div className="container-luxe">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-title"
            eyebrow="Our Expertise"
            title="Interiors Crafted for Every Way of Living."
            intro="From private penthouses to signature hospitality venues, our services cover the full journey from concept and design to turnkey fit-out."
          />
          <Reveal delay={0.2} className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button href="/#booking" variant="dark">
              Book a Consultation
            </Button>
            <Button href={getWhatsAppUrl(whatsappMessages.general)} variant="outlineDark">
              <WhatsAppIcon size={16} /> Discuss on WhatsApp
            </Button>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:mt-24 lg:grid-cols-12 lg:gap-6">
          {services.map((service, i) => {
            const l = layout[i % layout.length];
            return (
              <Reveal
                key={service.slug}
                delay={(i % 3) * 0.08}
                amount={0.15}
                tilt={14}
                y={60}
                className={[l.col, l.offset, l.wide ? "sm:col-span-2" : ""].join(" ")}
              >
                <ServiceCard
                  service={service}
                  imageClassName={l.ratio}
                  wide={l.wide}
                  sizes={l.wide ? "100vw" : "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"}
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
