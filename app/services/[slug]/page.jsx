import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getServiceBySlug, services } from "@/data/services";
import { processSteps } from "@/data/content";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import PageHero from "@/components/layout/PageHero";
import Button from "@/components/ui/Button";
import ServiceCard from "@/components/services/ServiceCard";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import Booking from "@/sections/Booking";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };
  return {
    title: `${service.title} in Dubai`,
    description: `${service.short} ${service.intro}`.slice(0, 158),
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} in Dubai, UAE`,
      description: service.short,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`Service ${service.number}`}
        title={service.title}
        intro={service.short}
        image={service.image}
        imageAlt={service.imageAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/#services" },
          { label: service.title },
        ]}
      />

      <section aria-label="Service details" className="bg-ivory py-20 sm:py-28 lg:py-36">
        <div className="container-luxe grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow">Overview</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 font-serif text-2xl leading-snug text-charcoal sm:text-[2rem]">{service.intro}</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-12 flex flex-col gap-3 sm:flex-row">
              <Button href="/#booking" variant="gold" size="lg">
                Book a Consultation
              </Button>
              <Button href={getWhatsAppUrl(whatsappMessages.service(service.title))} variant="outlineDark" size="lg">
                <WhatsAppIcon size={18} /> Enquire on WhatsApp
              </Button>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <h2 className="font-serif text-3xl text-charcoal">What&apos;s included</h2>
            </Reveal>
            <Stagger as="ul" className="mt-8 border-t border-charcoal/12" stagger={0.08}>
              {service.includes.map((item) => (
                <StaggerItem as="li" key={item} className="flex items-start gap-4 border-b border-charcoal/12 py-5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
                  <span className="text-[0.98rem] text-charcoal">{item}</span>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal delay={0.1}>
              <h2 className="mt-14 font-serif text-3xl text-charcoal">How we work</h2>
              <ol className="mt-6 space-y-3 text-sm text-stone">
                {processSteps.map((step) => (
                  <li key={step.number} className="flex gap-4">
                    <span className="text-gold">{step.number}</span>
                    <span>
                      <span className="text-charcoal">{step.title}</span> – {step.text}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="more-services" className="bg-white py-20 sm:py-28">
        <div className="container-luxe">
          <Reveal>
            <h2 id="more-services" className="font-serif text-4xl text-charcoal sm:text-5xl">
              Explore more services
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3 lg:gap-6">
            {others.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <ServiceCard service={s} imageClassName="aspect-[4/5]" sizes="(min-width: 768px) 33vw, 100vw" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Booking />
    </>
  );
}
