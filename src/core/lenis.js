/* ==========================================================================
   Smooth scroll: opt-in only
   --------------------------------------------------------------------------
   MOTION.md: Lenis is a bonus for premium sites, never a default.
   Turn it on with <html data-motion-lenis>. Reuses window.Lenis if the page
   already has it, never runs on touch devices or with reduced motion.

   Bundled projects pass their imported Lenis to init({ lenis: Lenis }). In
   that mode nothing is ever fetched from a CDN (CSP-safe).
   ========================================================================== */

import { hasFinePointer, prefersReducedMotion, log } from "./env.js";

const LENIS_SRC = "https://cdn.jsdelivr.net/npm/lenis@1.3.25/dist/lenis.min.js";

export async function initLenis({ gsap, ScrollTrigger }, { Lenis: Provided, allowCdn }) {
  if (!document.documentElement.hasAttribute("data-motion-lenis")) return null;
  if (!hasFinePointer() || prefersReducedMotion()) return null;

  // A site that already runs its own Lenis keeps it.
  if (window.lenis) {
    log("Lenis already running on this page, leaving it alone");
    return null;
  }

  let LenisClass = Provided || window.Lenis;
  if (!LenisClass) {
    if (!allowCdn) {
      console.warn("[motion] data-motion-lenis is set but no Lenis was passed to init({ lenis }). Skipping smooth scroll.");
      return null;
    }
    await new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = window.motionConfig?.lenisSrc || LENIS_SRC;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
    LenisClass = window.Lenis;
  }

  const lenis = new LenisClass();
  // Native scroll events still fire with Lenis, so site code listening to
  // `scroll` keeps working; ScrollTrigger is also driven from Lenis directly.
  lenis.on("scroll", ScrollTrigger.update);
  const raf = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  window.lenis = lenis;

  return () => {
    gsap.ticker.remove(raf);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
    window.lenis = undefined;
  };
}
