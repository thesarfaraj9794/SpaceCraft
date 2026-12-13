/** Joins class names, ignoring falsy values. */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/** Shared easing curve used across the site for a calm, premium feel. */
export const EASE = [0.22, 1, 0.36, 1];

export const BOOKING_PREFILL_EVENT = "booking:prefill";

/**
 * Scrolls to the booking section and pre-selects a service in the booking form.
 * Used by CTAs such as "Request a 3D Design Consultation".
 */
export function requestBooking(service) {
  window.dispatchEvent(new CustomEvent(BOOKING_PREFILL_EVENT, { detail: { service } }));
  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
