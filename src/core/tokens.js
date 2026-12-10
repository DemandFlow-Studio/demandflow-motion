/* ==========================================================================
   Motion tokens
   --------------------------------------------------------------------------
   The one place timing lives. Recipes read from here, so a site can be
   re-tuned without touching recipe code.

   Override per site (before the script loads):
     <script>window.motionTokens = { duration: { md: 0.9 } }</script>

   Values come from recent DemandFlow builds and are still being confirmed
   (see MOTION.md). Custom eases are registered below once they're agreed.
   ========================================================================== */

export const defaultTokens = {
  ease: {
    out: "expo.out", // entrances and reveals
    soft: "power3.out", // small UI moves, counters
    inOut: "power2.inOut", // state changes
    linear: "none", // scrubbed motion
  },

  duration: {
    xs: 0.2,
    sm: 0.5,
    md: 1,
    lg: 1.25,
    xl: 1.5,
    xxl: 2,
  },

  stagger: {
    tight: 0.075,
    loose: 0.1,
  },

  // Gaps between the parts of one moment (e.g. heading → paragraph in `intro`).
  offset: {
    follow: 0.15,
  },

  // Extra delay before load animations start (e.g. after a preloader).
  loadDelay: 0,

  // Where scroll reveals play: when the element's top passes this line.
  scrollStart: "top 90%",

  // Custom eases, registered with CustomEase when present.
  // name: SVG path data, e.g.  smooth: "M0,0 C0.16,1 0.3,1 1,1"
  // Use them anywhere a token is accepted: data-motion-ease="smooth".
  customEases: {},
};

export function buildTokens(overrides = {}) {
  const t = structuredClone(defaultTokens);
  for (const [group, value] of Object.entries(overrides)) {
    t[group] = typeof value === "object" && !Array.isArray(value) ? { ...t[group], ...value } : value;
  }
  return t;
}

// Accepts a token name ("md"), a number ("1.2") or a raw GSAP value ("expo.out").
export function resolveToken(tokens, group, value, fallback) {
  if (value === null || value === undefined || value === "") return fallback;
  const table = tokens[group] || {};
  if (value in table) return table[value];
  if (group === "ease" && value in tokens.customEases) return value;
  const n = parseFloat(value);
  return Number.isNaN(n) ? value : n;
}
