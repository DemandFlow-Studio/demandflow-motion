/* Small environment helpers shared by the core and recipes. */

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const hasFinePointer = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const isDebug = () => new URLSearchParams(window.location.search).has("motion-debug");

export function log(...args) {
  if (isDebug()) console.info("[motion]", ...args);
}

// Elements Webflow Interactions already animate are left alone.
export const ownedByWebflowIX = (el) => el.hasAttribute("data-w-id");

// Reads data-motion-<name>; returns fallback when absent.
export function attr(el, name, fallback = null) {
  const v = el.getAttribute(`data-motion-${name}`);
  return v === null ? fallback : v;
}

// Breakpoints match Webflow's defaults.
const breakpoints = {
  mobile: "(max-width: 479px)",
  mobileLandscape: "(max-width: 767px)",
  tablet: "(max-width: 991px)",
};

// data-motion-disable="tablet" turns an element's motion off at that size and below.
export function disabledHere(el) {
  const bp = attr(el, "disable");
  return Boolean(bp && breakpoints[bp] && window.matchMedia(breakpoints[bp]).matches);
}
