"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Briefcase,
  CalendarDays,
  Castle,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ConciergeBell,
  Hammer,
  House,
  MapPin,
  PencilLine,
  RotateCcw,
  Ruler,
  Store,
  Video,
} from "lucide-react";
import {
  bookingHours,
  bookingSteps,
  budgetRanges,
  countryCodes,
  meetingOptions,
  propertyTypes,
  serviceOptions,
  timeSlots,
} from "@/data/booking";
import { formatBookingMessage, formatDate, getWhatsAppUrl, openWhatsApp } from "@/lib/whatsapp";
import { normalizeLocalNumber, validateBooking } from "@/lib/validation";
import { BOOKING_PREFILL_EVENT, BOOKING_PROGRESS_EVENT, cn, EASE } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import Field, { fieldA11y } from "./Field";

const initialValues = {
  service: "",
  propertyType: "",
  location: "",
  budget: "",
  details: "",
  meeting: "",
  date: "",
  time: "",
  fullName: "",
  countryCode: "+971",
  whatsapp: "",
  email: "",
};

const LAST = bookingSteps.length - 1;
const popularAreas = ["Downtown Dubai", "Dubai Hills", "Palm Jumeirah", "Dubai Marina", "Emirates Hills", "Business Bay"];

function serviceIcon(title) {
  const t = title.toLowerCase();
  if (t.includes("residential")) return House;
  if (t.includes("villa")) return Castle;
  if (t.includes("commercial")) return Briefcase;
  if (t.includes("hospitality")) return ConciergeBell;
  if (t.includes("fit-out")) return Hammer;
  if (t.includes("planning")) return Ruler;
  if (t.includes("3d")) return Box;
  return CircleHelp;
}

const meetingIcons = { property: MapPin, studio: Store, online: Video };

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */

/** Radio rendered as a selectable tile. Native input keeps arrow-key navigation and screen reader support. */
function Choice({ name, value, checked, onChange, children, className, disabled = false }) {
  return (
    <label
      className={cn(
        "group/choice relative block cursor-pointer select-none",
        disabled && "pointer-events-none opacity-35",
        className
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="peer sr-only"
      />
      <span
        className={cn(
          "relative flex h-full overflow-hidden border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold",
          checked
            ? "border-ink bg-ink text-white shadow-[0_18px_40px_-18px_rgba(32,33,31,0.55)]"
            : "border-charcoal/12 bg-white text-charcoal hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-[0_14px_30px_-20px_rgba(32,33,31,0.4)]"
        )}
      >
        {children}
      </span>
    </label>
  );
}

function StepHeading({ step, title, intro, headingRef }) {
  return (
    <div className="mb-8">
      <p className="text-[0.62rem] font-medium uppercase tracking-[0.25em] text-gold">
        Step {String(step + 1).padStart(2, "0")} / {String(bookingSteps.length).padStart(2, "0")}
      </p>
      <h3 ref={headingRef} tabIndex={-1} className="mt-3 font-serif text-3xl leading-tight text-charcoal outline-none sm:text-4xl">
        {title}
      </h3>
      {intro && <p className="mt-2 text-sm text-stone">{intro}</p>}
    </div>
  );
}

function GroupLabel({ children, error, id, required = true }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-4">
      <p id={id} className="field-label !mb-0">
        {children}
        {required && (
          <span className="ml-1 text-gold" aria-hidden="true">
            *
          </span>
        )}
      </p>
      {error && (
        <p role="alert" className="text-xs text-[#a4553f]">
          {error}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Date helpers (client only: the schedule step never prerenders)     */
/* ------------------------------------------------------------------ */

const toISO = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function slotHour(slot) {
  const [time, period] = slot.split(" ");
  const h = Number(time.split(":")[0]) % 12;
  return period === "PM" ? h + 12 : h;
}

function buildCalendar() {
  const now = new Date();
  const days = Array.from({ length: 21 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    return {
      iso: toISO(d),
      dow: d.getDay(),
      weekday: d.toLocaleDateString("en-GB", { weekday: "short" }),
      day: d.getDate(),
      month: d.toLocaleDateString("en-GB", { month: "short" }),
    };
  });
  return { days, today: toISO(now), hour: now.getHours() };
}

function slotsFor(iso, calendar) {
  if (!iso) return timeSlots.map((t) => ({ t, ok: true }));
  const [y, m, d] = iso.split("-").map(Number);
  const dow = new Date(y, m - 1, d).getDay();
  const rule = bookingHours[dow];
  const last = rule?.lastSlot ? slotHour(rule.lastSlot) : 99;
  return timeSlots.map((t) => {
    const h = slotHour(t);
    const tooLate = h > last;
    const past = iso === calendar.today && h <= calendar.hour;
    return { t, ok: !tooLate && !past };
  });
}

/* ------------------------------------------------------------------ */
/*  Schedule step                                                      */
/* ------------------------------------------------------------------ */

function ScheduleStep({ values, errors, setFields, headingRef }) {
  const setField = (name, value) => setFields({ [name]: value });
  const [calendar] = useState(buildCalendar);
  const [customDate, setCustomDate] = useState(() => !!values.date && !calendar.days.some((d) => d.iso === values.date));
  const strip = useRef(null);
  const slots = slotsFor(values.date, calendar);

  const pickDate = (iso) => {
    // Drop a time that is not available on the newly chosen day.
    const available = slotsFor(iso, calendar).find((s) => s.t === values.time)?.ok;
    setFields(values.time && !available ? { date: iso, time: "" } : { date: iso });
  };

  const scrollStrip = (dir) => strip.current?.scrollBy({ left: dir * 280, behavior: "smooth" });

  return (
    <>
      <StepHeading
        step={2}
        title="When and where should we meet?"
        intro="Times are Gulf Standard Time (GST). We confirm every slot personally."
        headingRef={headingRef}
      />

      <div role="radiogroup" aria-labelledby="meeting-label">
        <GroupLabel id="meeting-label" error={errors.meeting}>
          Consultation type
        </GroupLabel>
        <div className="grid gap-3 sm:grid-cols-3">
          {meetingOptions.map((m) => {
            const Icon = meetingIcons[m.id];
            const on = values.meeting === m.label;
            return (
              <Choice key={m.id} name="meeting" value={m.label} checked={on} onChange={() => setField("meeting", m.label)}>
                <span className="flex w-full items-center gap-4 p-4 sm:flex-col sm:items-start sm:gap-5 sm:p-5">
                  <Icon className={cn("h-5 w-5 shrink-0 transition-colors", on ? "text-gold" : "text-gold-deep")} strokeWidth={1.25} />
                  <span>
                    <span className="block font-serif text-lg leading-tight">{m.label}</span>
                    <span className={cn("mt-1 block text-xs", on ? "text-white/60" : "text-stone")}>{m.text}</span>
                  </span>
                </span>
              </Choice>
            );
          })}
        </div>
      </div>

      <div className="mt-9">
        <div role="radiogroup" aria-labelledby="date-label">
          <div className="flex items-end justify-between gap-4">
            <GroupLabel id="date-label" error={errors.date}>
              Preferred date
            </GroupLabel>
            <div className="mb-3 hidden gap-1 sm:flex">
              {[-1, 1].map((dir) => (
                <button
                  key={dir}
                  type="button"
                  onClick={() => scrollStrip(dir)}
                  aria-label={dir < 0 ? "Earlier dates" : "Later dates"}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:border-gold hover:bg-gold hover:text-white"
                >
                  {dir < 0 ? <ChevronLeft className="h-4 w-4" strokeWidth={1.25} /> : <ChevronRight className="h-4 w-4" strokeWidth={1.25} />}
                </button>
              ))}
            </div>
          </div>

          {!customDate && (
            <div
              ref={strip}
              data-lenis-prevent-horizontal
              className="no-scrollbar -mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 pt-1"
            >
              {calendar.days.map((d, i) => {
                const on = values.date === d.iso;
                const note = bookingHours[d.dow]?.note;
                return (
                  <Choice
                    key={d.iso}
                    name="date"
                    value={d.iso}
                    checked={on}
                    onChange={() => pickDate(d.iso)}
                    className="w-[4.6rem] shrink-0 snap-start"
                  >
                    <span className="flex w-full flex-col items-center px-2 py-3 text-center">
                      <span className={cn("text-[0.58rem] font-medium uppercase tracking-[0.18em]", on ? "text-gold" : "text-stone")}>
                        {i === 0 ? "Today" : d.weekday}
                      </span>
                      <span className="mt-1.5 font-serif text-[1.7rem] leading-none">{d.day}</span>
                      <span className={cn("mt-1 text-[0.62rem] uppercase tracking-[0.15em]", on ? "text-white/60" : "text-stone")}>
                        {d.month}
                      </span>
                      <span
                        className={cn(
                          "mt-2 h-1 w-1 rounded-full",
                          note ? (on ? "bg-white/50" : "bg-gold/60") : "bg-transparent"
                        )}
                        title={note}
                      />
                    </span>
                  </Choice>
                );
              })}
            </div>
          )}
        </div>

        {customDate && (
          <input
            {...fieldA11y("date", errors.date)}
            type="date"
            min={calendar.today}
            value={values.date}
            onChange={(e) => pickDate(e.target.value)}
            className="field-input"
            aria-labelledby="date-label"
          />
        )}

        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-stone">
          <span className="inline-flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-gold/60" /> Saturday 10 AM – 5 PM · Sunday by appointment
          </span>
          <button
            type="button"
            onClick={() => setCustomDate((v) => !v)}
            className="inline-flex items-center gap-1.5 font-medium text-charcoal underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold"
          >
            <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.25} />
            {customDate ? "Show the next three weeks" : "Pick a later date"}
          </button>
        </div>
      </div>

      <div className="mt-9" role="radiogroup" aria-labelledby="time-label">
        <GroupLabel id="time-label" error={errors.time}>
          Preferred time
        </GroupLabel>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {slots.map(({ t, ok }) => (
            <Choice key={t} name="time" value={t} checked={values.time === t} onChange={() => setField("time", t)} disabled={!ok}>
              <span className="flex w-full items-center justify-center py-3 text-sm tabular-nums">{t}</span>
            </Choice>
          ))}
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Wizard                                                             */
/* ------------------------------------------------------------------ */

const panel = {
  enter: (dir) => ({ opacity: 0, x: dir * 60, filter: "blur(6px)" }),
  center: { opacity: 1, x: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } },
  exit: (dir) => ({ opacity: 0, x: dir * -60, filter: "blur(6px)" }),
};

export default function BookingForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [[step, direction], setStepState] = useState([0, 1]);
  const [attempted, setAttempted] = useState(() => new Set());
  const [sentUrl, setSentUrl] = useState("");
  const formRef = useRef(null);
  const headingRef = useRef(null);
  const moved = useRef(false);

  const goTo = (next) => {
    moved.current = true;
    setStepState(([current]) => [next, next > current ? 1 : -1]);
  };

  // Move focus to the new step's heading so keyboard and screen reader users follow along.
  useEffect(() => {
    if (!moved.current) return;
    const id = setTimeout(() => headingRef.current?.focus({ preventScroll: true }), 450);
    formRef.current?.closest("section")?.querySelector("[data-booking-top]")?.scrollIntoView?.({ block: "nearest" });
    return () => clearTimeout(id);
  }, [step]);

  // Let the side panel mirror the visitor's progress.
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent(BOOKING_PROGRESS_EVENT, { detail: { step, values, sent: Boolean(sentUrl) } })
    );
  }, [step, values, sentUrl]);

  // Other CTAs (e.g. "Request a 3D Design Consultation") can pre-select a service.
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

  const stepErrors = (all, index) =>
    Object.fromEntries(bookingSteps[index].fields.filter((f) => all[f]).map((f) => [f, all[f]]));

  /** Applies a patch of field values and refreshes errors on steps the visitor has already tried to leave. */
  const setFields = (patch) => {
    const next = { ...values, ...patch };
    setValues(next);
    if (attempted.size) {
      const all = validateBooking(next);
      const visible = {};
      attempted.forEach((i) => Object.assign(visible, stepErrors(all, i)));
      setErrors(visible);
    }
  };
  const setField = (name, value) => setFields({ [name]: value });

  const update = (e) => setField(e.target.name, e.target.value);

  const focusFirstInvalid = (found, index) => {
    const first = bookingSteps[index].fields.find((f) => found[f]);
    if (!first) return;
    setTimeout(() => {
      const el = formRef.current?.querySelector(`[name="${first}"]`);
      el?.focus({ preventScroll: true });
      (el?.closest("[role='radiogroup']") ?? el)?.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 50);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const all = validateBooking(values);
    const nextAttempted = new Set(attempted).add(step);
    setAttempted(nextAttempted);
    const current = stepErrors(all, step);

    if (Object.keys(current).length) {
      setErrors((prev) => ({ ...prev, ...current }));
      focusFirstInvalid(all, step);
      return;
    }
    setErrors((prev) => {
      const next = { ...prev };
      bookingSteps[step].fields.forEach((f) => delete next[f]);
      return next;
    });

    if (step < LAST) {
      goTo(step + 1);
      return;
    }

    // Final step: make sure nothing earlier was left incomplete.
    const broken = bookingSteps.findIndex((_, i) => Object.keys(stepErrors(all, i)).length);
    if (broken !== -1) {
      setAttempted(new Set(nextAttempted).add(broken));
      setErrors(stepErrors(all, broken));
      goTo(broken);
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
    setAttempted(new Set());
    setSentUrl("");
    moved.current = false;
    setStepState([0, -1]);
  };

  const summary = [
    { label: "Service", value: values.service, step: 0 },
    { label: "Property", value: values.propertyType, step: 0 },
    { label: "Location", value: values.location, step: 1 },
    { label: "Budget", value: values.budget, step: 1 },
    { label: "Consultation", value: values.meeting, step: 2 },
    { label: "When", value: values.date ? `${formatDate(values.date)}${values.time ? ` · ${values.time}` : ""}` : "", step: 2 },
  ];

  if (sentUrl) {
    return (
      <motion.div
        key="confirmation"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="flex min-h-[620px] flex-col justify-center"
        role="status"
        aria-live="polite"
      >
        <svg viewBox="0 0 52 52" className="h-16 w-16 text-gold" aria-hidden="true">
          <motion.circle
            cx="26"
            cy="26"
            r="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: EASE }}
          />
          <motion.path
            d="M15 27 l7 7 l15 -16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.7 }}
          />
        </svg>
        <h3 className="mt-8 font-serif text-4xl leading-tight text-charcoal sm:text-5xl">
          Almost there, {values.fullName.trim().split(" ")[0]}.
        </h3>
        <p className="mt-5 max-w-lg leading-relaxed text-stone">
          WhatsApp has opened with your consultation details already written for you.
        </p>

        <div className="mt-8 grid gap-px bg-charcoal/10 sm:grid-cols-2">
          {[
            ["Consultation", values.meeting],
            ["Preferred slot", `${formatDate(values.date)} · ${values.time}`],
          ].map(([k, v]) => (
            <div key={k} className="bg-ivory px-5 py-4">
              <p className="text-[0.6rem] font-medium uppercase tracking-[0.22em] text-stone">{k}</p>
              <p className="mt-1.5 text-sm text-charcoal">{v}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 border-l-2 border-gold bg-ivory px-6 py-5">
          <p className="text-sm font-medium text-charcoal">
            Please press <strong>Send</strong> in WhatsApp to complete your inquiry.
          </p>
          <p className="mt-2 text-sm text-stone">
            Your request is only delivered to our team once the message is sent. We usually reply within working
            hours on the same day.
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
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-label="Consultation booking form"
      className="flex min-h-[620px] flex-col"
    >
      {/* Progress */}
      <div data-booking-top className="scroll-mt-28">
        <ol className="grid grid-cols-4 gap-2">
          {bookingSteps.map((s, i) => {
            const done = i < step;
            const current = i === step;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => done && goTo(i)}
                  disabled={!done}
                  aria-current={current ? "step" : undefined}
                  className="group block w-full text-left disabled:cursor-default"
                >
                  <span className="relative block h-[2px] overflow-hidden bg-charcoal/10">
                    <motion.span
                      className="absolute inset-y-0 left-0 bg-gold"
                      initial={false}
                      animate={{ width: i <= step ? "100%" : "0%" }}
                      transition={{ duration: 0.8, ease: EASE }}
                    />
                  </span>
                  <span
                    className={cn(
                      "mt-3 hidden text-[0.6rem] font-medium uppercase tracking-[0.2em] transition-colors sm:block",
                      current ? "text-charcoal" : done ? "text-gold group-hover:text-gold-deep" : "text-stone/60"
                    )}
                  >
                    {s.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Steps */}
      <div className="relative mt-10 flex-1">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={panel}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: EASE }}
          >
            {step === 0 && (
              <>
                <StepHeading
                  step={0}
                  title="What are we designing together?"
                  intro="Choose the service closest to your project. You can refine everything with our designers later."
                  headingRef={headingRef}
                />
                <div role="radiogroup" aria-labelledby="service-label">
                  <GroupLabel id="service-label" error={errors.service}>
                    Service required
                  </GroupLabel>
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                    {serviceOptions.map((s) => {
                      const Icon = serviceIcon(s);
                      const on = values.service === s;
                      return (
                        <Choice key={s} name="service" value={s} checked={on} onChange={update}>
                          <span className="flex min-h-[8.5rem] w-full flex-col justify-between p-4">
                            <span className="flex items-start justify-between">
                              <Icon className={cn("h-6 w-6 transition-colors", on ? "text-gold" : "text-gold-deep")} strokeWidth={1} />
                              <span
                                className={cn(
                                  "h-3.5 w-3.5 rounded-full border transition-all duration-500",
                                  on ? "border-gold bg-gold shadow-[0_0_0_3px_rgba(184,155,114,0.25)]" : "border-charcoal/25"
                                )}
                              />
                            </span>
                            <span className="mt-4 block font-serif text-[1.05rem] leading-snug">{s}</span>
                          </span>
                        </Choice>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-9" role="radiogroup" aria-labelledby="property-label">
                  <GroupLabel id="property-label" error={errors.propertyType}>
                    Property type
                  </GroupLabel>
                  <div className="flex flex-wrap gap-2">
                    {propertyTypes.map((p) => (
                      <Choice key={p} name="propertyType" value={p} checked={values.propertyType === p} onChange={update}>
                        <span className="px-4 py-2.5 text-sm">{p}</span>
                      </Choice>
                    ))}
                  </div>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <StepHeading
                  step={1}
                  title="Tell us about the space."
                  intro="A rough idea is perfect. It helps us bring the right designer and references."
                  headingRef={headingRef}
                />
                <Field id="location" label="Project Location" required error={errors.location}>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" strokeWidth={1.25} />
                    <input
                      {...fieldA11y("location", errors.location)}
                      type="text"
                      autoComplete="address-level2"
                      placeholder="Community or area, e.g. Dubai Hills"
                      value={values.location}
                      onChange={update}
                      className="field-input !pl-7"
                      maxLength={100}
                    />
                  </div>
                </Field>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {popularAreas.map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setField("location", a)}
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs transition-colors duration-300",
                        values.location === a
                          ? "border-gold bg-gold text-white"
                          : "border-charcoal/12 text-stone hover:border-gold hover:text-charcoal"
                      )}
                    >
                      {a}
                    </button>
                  ))}
                </div>

                <div className="mt-9" role="radiogroup" aria-labelledby="budget-label">
                  <GroupLabel id="budget-label" error={errors.budget}>
                    Estimated budget (AED)
                  </GroupLabel>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {budgetRanges.map((b, i) => (
                      <Choice
                        key={b}
                        name="budget"
                        value={b}
                        checked={values.budget === b}
                        onChange={update}
                        className={cn(i === budgetRanges.length - 1 && budgetRanges.length % 2 === 1 && "sm:col-span-2")}
                      >
                        <span className="flex w-full items-center justify-between gap-3 px-4 py-3">
                          <span className="text-sm">{b}</span>
                          <span className="flex gap-0.5" aria-hidden="true">
                            {Array.from({ length: 6 }, (_, k) => (
                              <span
                                key={k}
                                className={cn(
                                  "h-3 w-[3px] transition-colors",
                                  k <= i && i < 6 ? (values.budget === b ? "bg-gold" : "bg-gold/50") : "bg-charcoal/10"
                                )}
                              />
                            ))}
                          </span>
                        </span>
                      </Choice>
                    ))}
                  </div>
                </div>

                <div className="mt-9">
                  <Field id="details" label="Anything else we should know?" error={errors.details}>
                    <textarea
                      {...fieldA11y("details", errors.details)}
                      rows={3}
                      placeholder="Style you love, rooms involved, timeline, inspiration links…"
                      value={values.details}
                      onChange={update}
                      className="field-input resize-none"
                      maxLength={1500}
                    />
                  </Field>
                  <p className="mt-1 text-right text-[0.65rem] tabular-nums text-stone/70">{values.details.length} / 1500</p>
                </div>
              </>
            )}

            {step === 2 && <ScheduleStep values={values} errors={errors} setFields={setFields} headingRef={headingRef} />}

            {step === 3 && (
              <>
                <StepHeading
                  step={3}
                  title="Where can we reach you?"
                  intro="We'll confirm your consultation on WhatsApp."
                  headingRef={headingRef}
                />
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
                  <Field id="whatsapp" label="WhatsApp Number" required error={errors.whatsapp} hint="We'll reply to this number.">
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
                </div>

                {/* Review */}
                <div className="mt-10 border border-charcoal/10 bg-ivory/60">
                  <p className="border-b border-charcoal/10 px-5 py-3 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-stone">
                    Your consultation
                  </p>
                  <dl className="grid sm:grid-cols-2">
                    {summary.map((row) => (
                      <div key={row.label} className="group flex items-start justify-between gap-3 border-b border-charcoal/[0.06] px-5 py-3.5 sm:odd:border-r">
                        <div className="min-w-0">
                          <dt className="text-[0.58rem] font-medium uppercase tracking-[0.2em] text-stone/80">{row.label}</dt>
                          <dd className="mt-1 truncate text-sm text-charcoal">{row.value || "—"}</dd>
                        </div>
                        <button
                          type="button"
                          onClick={() => goTo(row.step)}
                          aria-label={`Edit ${row.label.toLowerCase()}`}
                          className="mt-1 text-stone/60 transition-colors hover:text-gold"
                        >
                          <PencilLine className="h-3.5 w-3.5" strokeWidth={1.25} />
                        </button>
                      </div>
                    ))}
                  </dl>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="mt-10 flex flex-col-reverse gap-4 border-t border-charcoal/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="group inline-flex items-center justify-center gap-2 py-3 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-stone transition-colors hover:text-charcoal"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-500 group-hover:-translate-x-1" strokeWidth={1.25} />
            Back
          </button>
        ) : (
          <p className="max-w-xs text-xs leading-relaxed text-stone">
            Takes about a minute. Your details go straight to our design team on WhatsApp.
          </p>
        )}

        {step < LAST ? (
          <Button type="submit" variant="dark" size="lg">
            Continue <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
          </Button>
        ) : (
          <Button type="submit" variant="gold" size="lg">
            <WhatsAppIcon size={18} /> Book via WhatsApp <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
          </Button>
        )}
      </div>
    </form>
  );
}
