"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatContactMessage, getWhatsAppUrl, openWhatsApp } from "@/lib/whatsapp";
import { validateContact } from "@/lib/validation";
import { EASE } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import Field, { fieldA11y } from "./Field";

const initialValues = { name: "", email: "", phone: "", message: "" };
const order = ["name", "email", "phone", "message"];

/** Short enquiry form that sends the message through WhatsApp. */
export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sentUrl, setSentUrl] = useState("");
  const formRef = useRef(null);

  const update = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (submitted) setErrors(validateContact(next));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validateContact(values);
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    const url = getWhatsAppUrl(formatContactMessage(values));
    setSentUrl(url);
    openWhatsApp(url);
  };

  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `Website enquiry${values.name.trim() ? ` from ${values.name.trim()}` : ""}`
  )}&body=${encodeURIComponent(values.message)}`;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sentUrl ? (
        <motion.div
          key="sent"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          role="status"
          aria-live="polite"
          className="py-6"
        >
          <CircleCheck className="h-10 w-10 text-gold" strokeWidth={1} />
          <h3 className="mt-6 font-serif text-3xl text-charcoal">Your message is ready in WhatsApp.</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-stone">
            Please press <strong className="text-charcoal">Send</strong> in WhatsApp to deliver your enquiry to our
            team.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={sentUrl} variant="gold" size="sm">
              <WhatsAppIcon size={14} /> Open WhatsApp Again
            </Button>
            <Button
              variant="outlineDark"
              size="sm"
              onClick={() => {
                setValues(initialValues);
                setErrors({});
                setSubmitted(false);
                setSentUrl("");
              }}
            >
              Send Another Message
            </Button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          aria-label="Contact form"
          className="grid gap-8 sm:grid-cols-2"
        >
          <Field id="name" label="Name" required error={errors.name}>
            <input
              {...fieldA11y("name", errors.name)}
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={values.name}
              onChange={update}
              className="field-input"
              maxLength={80}
            />
          </Field>
          <Field id="contact-email" label="Email" required error={errors.email}>
            <input
              {...fieldA11y("contact-email", errors.email)}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@email.com"
              value={values.email}
              onChange={update}
              className="field-input"
              maxLength={120}
            />
          </Field>
          <Field id="phone" label="Phone (optional)" error={errors.phone} className="sm:col-span-2">
            <input
              {...fieldA11y("phone", errors.phone)}
              type="tel"
              autoComplete="tel"
              placeholder="+971 50 123 4567"
              value={values.phone}
              onChange={update}
              className="field-input"
              maxLength={20}
            />
          </Field>
          <Field id="message" label="Message" required error={errors.message} className="sm:col-span-2">
            <textarea
              {...fieldA11y("message", errors.message)}
              rows={4}
              placeholder="How can we help?"
              value={values.message}
              onChange={update}
              className="field-input resize-none"
              maxLength={1200}
            />
          </Field>
          <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
            <Button type="submit" variant="dark">
              <WhatsAppIcon size={16} /> Send via WhatsApp
            </Button>
            <a
              href={mailto}
              className="inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-stone transition-colors hover:text-gold"
            >
              <Mail className="h-4 w-4" strokeWidth={1.25} /> Or send by email
            </a>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
