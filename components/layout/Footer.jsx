import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();
  const socials = [
    { href: siteConfig.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: siteConfig.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  ];

  return (
    <footer className="grain relative overflow-hidden bg-ink text-white">
      {/* WhatsApp CTA band */}
      <div className="container-luxe relative border-b border-white/10 py-16 lg:py-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Begin your project</p>
            <h2 className="mt-6 font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Let&apos;s create a space that is <em className="text-gold">unmistakably yours.</em>
            </h2>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href={getWhatsAppUrl(whatsappMessages.general)} variant="gold" size="lg">
              <WhatsAppIcon size={18} /> Chat on WhatsApp
            </Button>
            <Button href="/#booking" variant="outlineLight" size="lg">
              Book a Consultation
            </Button>
          </div>
        </div>
      </div>

      <div className="container-luxe relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">{siteConfig.description}</p>
          <div className="mt-8 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} on ${label}`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h3 className="font-sans text-[0.68rem] font-medium uppercase tracking-[0.25em] text-gold">Explore</h3>
          <ul className="mt-6 space-y-3 text-sm text-white/65">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/projects" className="transition-colors hover:text-white">
                All Projects
              </Link>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="font-sans text-[0.68rem] font-medium uppercase tracking-[0.25em] text-gold">Services</h3>
          <ul className="mt-6 space-y-3 text-sm text-white/65">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="transition-colors hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <address className="not-italic lg:col-span-3">
          <h3 className="font-sans text-[0.68rem] font-medium uppercase tracking-[0.25em] text-gold">Studio</h3>
          <ul className="mt-6 space-y-4 text-sm text-white/65">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
              <a href={siteConfig.mapLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {siteConfig.address.line1}
                <br />
                {siteConfig.address.city}, {siteConfig.address.country}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
              <a href={`tel:${siteConfig.phone}`} className="hover:text-white">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex gap-3">
              <WhatsAppIcon size={16} className="mt-0.5 shrink-0 text-gold" />
              <a
                href={getWhatsAppUrl(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                WhatsApp Consultation <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
              <span>
                {siteConfig.workingHours[0].days}
                <br />
                {siteConfig.workingHours[0].hours}
              </span>
            </li>
          </ul>
        </address>
      </div>

      <div className="container-luxe relative flex flex-col gap-3 border-t border-white/10 py-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {siteConfig.legalName}. All rights reserved.
        </p>
        <p className="tracking-[0.2em] uppercase">Luxury Interior Design · {siteConfig.address.short}</p>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none relative select-none overflow-hidden whitespace-nowrap text-center font-serif text-[19vw] leading-[0.8] text-white/[0.035]"
      >
        {siteConfig.name}
      </p>
    </footer>
  );
}
