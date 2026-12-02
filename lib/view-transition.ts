import { flushSync } from "react-dom";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Run a DOM update inside a view transition (for shared-element morphs) when the browser
 * supports it and motion is allowed; otherwise just apply it.
 *
 * The update runs exactly once, even if the browser stalls or skips the transition:
 * after 250 ms without a frame we skip the morph and apply the change directly.
 */
export function withViewTransition(update: () => void) {
  if (!document.startViewTransition || reduceMotion() || document.visibilityState !== "visible") {
    update();
    return Promise.resolve();
  }
  let applied = false;
  const apply = () => {
    if (applied) return;
    applied = true;
    flushSync(update);
  };
  const transition = document.startViewTransition(apply);
  // A skipped transition rejects these promises; that's expected, not an error.
  transition.ready.catch(() => {});
  transition.updateCallbackDone.catch(() => {});
  const fallback = window.setTimeout(() => {
    if (!applied) {
      transition.skipTransition();
      apply();
    }
  }, 250);
  return transition.finished.catch(() => {}).finally(() => clearTimeout(fallback));
}
