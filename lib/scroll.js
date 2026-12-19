/**
 * Tiny bridge to the page's Lenis smooth-scroll instance, so any component can
 * scroll to a target, or pause scrolling while a modal or menu is open, without
 * prop drilling. Falls back to native scrolling when Lenis is not running.
 */
let lenis = null;
let locks = 0;

// Room for the fixed navbar comes from `scroll-padding-top` in globals.css, which
// both Lenis and native scrolling honour, so no extra offset is added here.

export function setLenis(instance) {
  lenis = instance;
  // A lock taken before Lenis started (e.g. by the preloader) still applies.
  if (lenis && locks > 0) lenis.stop();
}

export function getLenis() {
  return lenis;
}

export function scrollToTarget(target, options = {}) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.6, ...options });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Stops page scrolling (reference counted) and returns a function that releases the lock. */
let previousOverflow = "";
export function lockScroll() {
  if (locks === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
  }
  locks += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks = Math.max(0, locks - 1);
    if (locks === 0) {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
    }
  };
}
