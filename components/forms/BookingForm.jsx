"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CircleCheck, RotateCcw } from "lucide-react";
import { budgetRanges, countryCodes, propertyTypes, serviceOptions, timeSlots } from "@/data/booking";
import { formatBookingMessage, getWhatsAppUrl, openWhatsApp } from "@/lib/whatsapp";
import { normalizeLocalNumber, todayISO, validateBooking } from "@/lib/validation";
import { BOOKING_PREFILL_EVENT, EASE } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import Field, { fieldA11y } from "./Field";

const initialValues = {
  fullName: "",
  countryCode: "+971",
  whatsapp: "",
  email: "",
  service: "",
  propertyType: "",
  location: "",
  budget: "",
  date: "",
  time: "",
  details: "",
};

// Order used to focus the first invalid field after submit.
const fieldOrder = Object.keys(initialValues);

export default function BookingForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sentUrl, setSentUrl] = useState("");
  const formRef = useRef(null);
  const dateRef = useRef(null);

  // Prevent past dates in the native date picker (set after mount to stay prerender-safe).
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = todayISO();
  }, [sentUrl]);

  // Allow other CTAs (e.g. "Request a 3D Design Consultation") to pre-select a service.
  useEffect(() => {
    const onPrefill = (e) => {
      const service = e.detail?.service;
      if (service && serviceOptions.includes(service)) {
        setSentUrl("");
        setValues((v) => ({ ...v, service }));
        setErrors((err) => ({ ...err, service: undefined }));
      }
    };
    window.addEventListener(BOOKING_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(BOOKING_PREFILL_EVENT, onPrefill);
  }, []);

  const update = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (submitted) setErrors(validateBooking(next));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validateBooking(values);
    setErrors(found);

    const firstInvalid = fieldOrder.find((key) => found[key]);
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const clean = {
      ...values,
      fullName: values.fullName.trim(),
      whatsapp: normalizeLocalNumber(values.whatsapp),
      email: values.email.trim(),
      location: values.location.trim(),
    };
    const url = getWhatsAppUrl(formatBookingMessage(clean));
    setSentUrl(url);
    openWhatsApp(url);
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
    setSentUrl("");
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {sentUrl ? (
          <motion.div
            key="confirmation"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex min-h-[560px] flex-col justify-center"
            role="status"
            aria-live="polite"
          >
            <CircleCheck className="h-12 w-12 text-gold" strokeWidth={1} />
            <h3 className="mt-8 font-serif text-4xl leading-tight text-charcoal sm:text-5xl">
              Almost there, {values.fullName.trim().split(" ")[0]}.
            </h3>
            <p className="mt-5 max-w-lg leading-relaxed text-stone">
              WhatsApp has opened with your consultation details already written for you.
            </p>
            <div className="mt-6 border-l-2 border-gold bg-ivory px-6 py-5">
              <p className="text-sm font-medium text-charcoal">
                Please press <strong>Send</strong> in WhatsApp to complete your inquiry.
              </p>
              <p className="mt-2 text-sm text-stone">
                Your request is only delivered to our team once the message is sent. We usually reply within
                working hours on the same day.
              </p>
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href={sentUrl} variant="gold">
                <WhatsAppIcon size={16} /> Open WhatsApp Again
              </Button>
              <Button variant="outlineDark" onClick={reset}>
                <RotateCcw className="h-4 w-4" strokeWidth={1.25} /> New Request
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: EASE }}
            aria-label="Consultation booking form"
          >
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              <Field id="fullName" label="Full Name" required error={errors.fullName} className="sm:col-span-2">
                <input
                  {...fieldA11y("fullName", errors.fullName)}
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={values.fullName}
                  onChange={update}
                  className="field-input"
                  maxLength={80}
                />
              </Field>

              <Field
                id="whatsapp"
                label="WhatsApp Number"
                required
                error={errors.whatsapp}
                hint="We'll reply to this number."
              >
                <div className="flex gap-3">
                  <label htmlFor="countryCode" className="sr-only">
                    Country code
                  </label>
                  <select
                    id="countryCode"
                    name="countryCode"
                    value={values.countryCode}
                    onChange={update}
                    className="field-input w-[6.5rem] shrink-0"
                    autoComplete="tel-country-code"
                  >
                    {countryCodes.map((c) => (
                      <option key={c.code + c.country} value={c.code}>
                        {c.code} {c.country}
                      </option>
                    ))}
                  </select>
                  <input
                    {...fieldA11y("whatsapp", errors.whatsapp, "We'll reply to this number.")}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    placeholder="50 123 4567"
                    value={values.whatsapp}
                    onChange={update}
                    className="field-input"
                    maxLength={20}
                  />
                </div>
              </Field>

              <Field id="email" label="Email Address" required error={errors.email}>
                <input
                  {...fieldA11y("email", errors.email)}
                  type="email"
                  autoComplete="email"
                  placeholder="name@email.com"
                  value={values.email}
                  onChange={update}
                  className="field-input"
                  maxLength={120}
                />
              </Field>

              <Field id="service" label="Service Required" required error={errors.service}>
                <select {...fieldA11y("service", errors.service)} value={values.service} onChange={update} className="field-input">
                  <option value="" disabled>
                    Select a service
                  </option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="propertyType" label="Property Type" required error={errors.propertyType}>
                <select
                  {...fieldA11y("propertyType", errors.propertyType)}
                  value={values.propertyType}
                  onChange={update}
                  className="field-input"
                >
                  <option value="" disabled>
                    Select property type
                  </option>
                  {propertyTypes.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="location" label="Project Location" required error={errors.location}>
                <input
                  {...fieldA11y("location", errors.location)}
                  type="text"
                  autoComplete="address-level2"
                  placeholder="e.g. Dubai Hills, Palm Jumeirah"
                  value={values.location}
                  onChange={update}
                  className="field-input"
                  maxLength={100}
                />
              </Field>

              <Field id="budget" label="Estimated Budget (AED)" required error={errors.budget}>
                <select {...fieldA11y("budget", errors.budget)} value={values.budget} onChange={update} className="field-input">
                  <option value="" disabled>
                    Select a budget range
                  </option>
                  {budgetRanges.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="date" label="Preferred Consultation Date" required error={errors.date}>
                <input
                  {...fieldA11y("date", errors.date)}
                  ref={dateRef}
                  type="date"
                  value={values.date}
                  onChange={update}
                  className="field-input"
                />
              </Field>

              <Field id="time" label="Preferred Time" required error={errors.time}>
                <select {...fieldA11y("time", errors.time)} value={values.time} onChange={update} className="field-input">
                  <option value="" disabled>
                    Select a time (GST)
                  </option>
                  {timeSlots.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                id="details"
                label="Additional Project Details"
                error={errors.details}
                className="sm:col-span-2"
              >
                <textarea
                  {...fieldA11y("details", errors.details)}
                  rows={4}
                  placeholder="Tell us about your space, style preferences, timeline or anything else we should know."
                  value={values.details}
                  onChange={update}
                  className="field-input resize-none"
                  maxLength={1500}
                />
              </Field>
            </div>

            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xs text-xs leading-relaxed text-stone">
                Submitting opens WhatsApp with your details pre-filled. Press <strong>Send</strong> to confirm.
              </p>
              <Button type="submit" variant="gold" size="lg">
                <WhatsAppIcon size={18} /> Book via WhatsApp <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
