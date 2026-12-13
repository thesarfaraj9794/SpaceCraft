/**
 * Signals the end of the opening preloader, so hero animations start the moment
 * the curtain lifts instead of playing unseen beneath it.
 */
let done = false;
const listeners = new Set();

export function markIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((fn) => fn());
  listeners.clear();
}

/** Runs `fn` once the intro has finished (immediately if it already has). Returns an unsubscribe function. */
export function onIntroDone(fn) {
  if (done) {
    fn();
    return () => {};
  }
  listeners.add(fn);
  return () => listeners.delete(fn);
}
