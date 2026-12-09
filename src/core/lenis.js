/* ==========================================================================
   Smooth scroll: opt-in only
   --------------------------------------------------------------------------
   MOTION.md: Lenis is a bonus for premium sites, never a default.
   Turn it on with <html data-motion-lenis>. Reuses window.Lenis if the page
   already has it, never runs on touch devices or with reduced motion.
   ========================================================================== */

import { hasFinePointer, prefersReducedMotion, log } from "./env.js";

const LENIS_SRC = "https://cdn.jsdelivr.net/npm/lenis@1.3.25/dist/lenis.min.js";

export async function initLenis({ gsap, ScrollTrigger }) {
  if (!document.documentElement.hasAttribute("data-motion-lenis")) return null;
  if (!hasFinePointer() || prefersReducedMotion()) return null;

  // A site that already runs its own Lenis keeps it.
  if (window.lenis) {
    log("Lenis already running on this page, leaving it alone");
    return null;
  }

  if (!window.Lenis) {
    await new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = window.motionConfig?.lenisSrc || LENIS_SRC;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  const lenis = new window.Lenis();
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
