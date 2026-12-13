import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ContactForm from "@/components/forms/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export default function Contact() {
  const details = [
    {
      Icon: MapPin,
      label: "Studio",
      content: (
        <a href={siteConfig.mapLink} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
          {siteConfig.address.line1}
          <br />
          {siteConfig.address.city}, {siteConfig.address.country}
        </a>
      ),
    },
    {
      Icon: Phone,
      label: "Phone",
      content: (
        <a href={`tel:${siteConfig.phone}`} className="hover:text-gold">
          {siteConfig.phoneDisplay}
        </a>
      ),
    },
    {
      Icon: WhatsAppIcon,
      label: "WhatsApp",
      content: (
        <a
          href={getWhatsAppUrl(whatsappMessages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gold"
        >
          Message our design team
        </a>
      ),
    },
    {
      Icon: Mail,
      label: "Email",
      content: (
        <a href={`mailto:${siteConfig.email}`} className="hover:text-gold">
          {siteConfig.email}
        </a>
      ),
    },
    {
      Icon: Clock,
      label: "Working Hours",
      content: (
        <ul className="space-y-1">
          {siteConfig.workingHours.map((w) => (
            <li key={w.days} className="flex flex-wrap gap-x-3">
              <span className="text-charcoal">{w.days}</span>
              <span className="text-stone">{w.hours}</span>
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-white py-24 sm:py-32 lg:py-40">
      <div className="container-luxe">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="contact-title"
              eyebrow="Contact"
              title="Visit Our Dubai Studio."
              intro={`${siteConfig.legalName}: we welcome you by appointment to explore materials, samples and ideas for your project.`}
            />

            <Stagger as="ul" className="mt-12 space-y-7" stagger={0.08}>
              {details.map(({ Icon, label, content }) => (
                <StaggerItem as="li" key={label} className="flex gap-5 border-t border-charcoal/10 pt-6">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.25} size={20} />
                  <div className="text-[0.95rem] leading-relaxed text-charcoal">
                    <p className="mb-1.5 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-stone">{label}</p>
                    <div>{content}</div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.1} className="mt-10">
              <Button href={getWhatsAppUrl(whatsappMessages.consultation)} variant="gold" size="lg">
                <WhatsAppIcon size={18} /> WhatsApp Consultation
              </Button>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <Reveal className="relative aspect-[16/10] w-full overflow-hidden bg-beige/40">
              <iframe
                src={siteConfig.mapEmbedUrl}
                title={`Map showing the ${siteConfig.name} studio location in ${siteConfig.address.city}`}
                className="absolute inset-0 h-full w-full border-0 grayscale-[0.85] sepia-[0.15] transition-all duration-700 hover:grayscale-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </Reveal>

            <Reveal delay={0.15} className="mt-14">
              <h3 className="font-serif text-3xl text-charcoal sm:text-4xl">Send us a message</h3>
              <p className="mt-3 text-sm text-stone">
                Have a question before booking? Write to us and we&apos;ll respond promptly.
              </p>
              <div className="mt-10">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
