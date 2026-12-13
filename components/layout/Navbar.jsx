"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { cn, EASE } from "@/lib/utils";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { InstagramIcon, FacebookIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

function subscribeScroll(callback) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}
const getScrolled = () => window.scrollY > 40;
const getServerScrolled = () => false;

export default function Navbar() {
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getServerScrolled);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const close = useCallback(() => setOpen(false), []);

  // Highlight the nav link of the section currently in view.
  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Lock page scroll and enable Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled && !open;

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,height] duration-500",
          solid
            ? "bg-ivory/92 shadow-[0_1px_0_rgba(37,37,34,0.08)] backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <nav
          aria-label="Primary"
          className={cn(
            "container-luxe flex items-center justify-between transition-[height] duration-500",
            solid ? "h-[72px]" : "h-[84px] lg:h-[96px]"
          )}
        >
          <Logo tone={solid ? "dark" : "light"} className="relative z-[60]" onClick={close} />

          <ul className="hidden items-center gap-9 xl:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "group relative py-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300",
                      solid ? "text-charcoal/75 hover:text-charcoal" : "text-white/80 hover:text-white",
                      isActive && (solid ? "text-charcoal" : "text-white")
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="relative z-[60] flex items-center gap-3 sm:gap-4">
            <a
              href={getWhatsAppUrl(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300",
                open
                  ? "border-white/25 text-white hover:border-gold hover:text-gold"
                  : solid
                    ? "border-charcoal/15 text-charcoal hover:border-gold hover:text-gold"
                    : "border-white/30 text-white hover:border-gold hover:text-gold"
              )}
            >
              <WhatsAppIcon size={18} />
            </a>
            <div className="hidden md:block">
              <Button href="/#booking" size="sm" variant="gold">
                Book a Consultation
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center xl:hidden"
            >
              <span className="relative block h-3 w-7">
                <motion.span
                  className={cn("absolute left-0 top-0 block h-px w-full", open || !solid ? "bg-white" : "bg-charcoal")}
                  animate={open ? { top: "50%", rotate: 45 } : { top: "0%", rotate: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                />
                <motion.span
                  className={cn(
                    "absolute bottom-0 right-0 block h-px",
                    open || !solid ? "bg-white" : "bg-charcoal"
                  )}
                  animate={
                    open ? { bottom: "50%", rotate: -45, width: "100%" } : { bottom: "0%", rotate: 0, width: "65%" }
                  }
                  transition={{ duration: 0.45, ease: EASE }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && <MobileMenu onClose={close} active={active} />}
      </AnimatePresence>
    </>
  );
}

function MobileMenu({ onClose, active }) {
  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink text-white xl:hidden"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <div className="container-luxe flex flex-1 flex-col pb-10 pt-32">
        <motion.ul
          className="flex flex-col"
          initial="hidden"
          animate="show"
          exit="hidden"
          variants={{
            hidden: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
            show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } },
          }}
        >
          {navLinks.map((link, i) => (
            <li key={link.id} className="overflow-hidden border-b border-white/10">
              <motion.div
                variants={{
                  hidden: { y: "100%", opacity: 0 },
                  show: { y: "0%", opacity: 1, transition: { duration: 0.8, ease: EASE } },
                }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="group flex items-baseline justify-between py-4"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="text-[0.65rem] tracking-[0.2em] text-gold">0{i + 1}</span>
                    <span
                      className={cn(
                        "font-serif text-[2.4rem] leading-none transition-colors duration-300 sm:text-5xl",
                        active === link.id ? "text-gold" : "text-white group-hover:text-gold"
                      )}
                    >
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 text-white/30 transition-all duration-300 group-hover:rotate-45 group-hover:text-gold"
                    strokeWidth={1.25}
                  />
                </Link>
              </motion.div>
            </li>
          ))}
        </motion.ul>

        <motion.div
          className="mt-auto pt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.75, duration: 0.8, ease: EASE } }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          <Button href="/#booking" onClick={onClose} variant="gold" size="lg" className="w-full sm:w-auto">
            Book a Consultation
          </Button>
          <div className="mt-10 grid gap-6 text-sm text-white/70 sm:grid-cols-2">
            <div className="space-y-3">
              <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-3 hover:text-gold">
                <Phone className="h-4 w-4 text-gold" strokeWidth={1.25} /> {siteConfig.phoneDisplay}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 hover:text-gold">
                <Mail className="h-4 w-4 text-gold" strokeWidth={1.25} /> {siteConfig.email}
              </a>
              <a
                href={getWhatsAppUrl(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-gold"
              >
                <WhatsAppIcon size={16} className="text-gold" /> WhatsApp Us
              </a>
            </div>
            <div className="flex items-end gap-4 sm:justify-end">
              <SocialLinks />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function SocialLinks() {
  const items = [
    { href: siteConfig.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: siteConfig.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  ];
  return items.map(({ href, label, Icon }) => (
    <a
      key={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold hover:text-gold"
    >
      <Icon />
    </a>
  ));
}
