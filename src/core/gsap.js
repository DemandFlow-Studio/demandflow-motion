/* ==========================================================================
   GSAP resolution
   --------------------------------------------------------------------------
   The system never brings a second copy of GSAP onto a page.

   1. Repo builds pass their own imported GSAP in with useGsap().
   2. Otherwise we reuse window.gsap if the page already has it (Webflow
      CDN, Osmo components, another script), and only load the plugins
      that are missing, at the same version as the page's GSAP.
   3. Only if there is no GSAP at all do we load our pinned version.
   ========================================================================== */

export const GSAP_VERSION = "3.15.0";

let api = null;

const cdnBase = () =>
  window.motionConfig?.gsapBase || "https://cdn.jsdelivr.net/npm/gsap@{version}/dist/";

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error(`[motion] could not load ${src}`));
    document.head.appendChild(s);
  });
}

// Hand the system an already-imported GSAP (npm / bundled projects).
export function useGsap(gsap, plugins = {}) {
  gsap.registerPlugin(...Object.values(plugins));
  api = { gsap, ...plugins };
  return api;
}

export function getGsap() {
  if (!api) throw new Error("[motion] GSAP isn't ready yet. Call init() first.");
  return api;
}

// Find or load GSAP plus the named plugins, without duplicating anything.
export async function ensureGsap(pluginNames = ["ScrollTrigger", "SplitText"]) {
  if (api && pluginNames.every((n) => api[n])) return api;

  if (!window.gsap) {
    await loadScript(cdnBase().replace("{version}", GSAP_VERSION) + "gsap.min.js");
  }

  const version = window.gsap.version;
  if (pluginNames.includes("SplitText") && compare(version, "3.13.0") < 0) {
    console.warn(`[motion] This page runs GSAP ${version}. SplitText needs 3.13+, so split animations may fail.`);
  }

  // Plugins load at the page's own GSAP version so they register cleanly.
  for (const name of pluginNames) {
    if (!window[name]) await loadScript(cdnBase().replace("{version}", version) + `${name}.min.js`);
  }

  const plugins = Object.fromEntries(pluginNames.map((n) => [n, window[n]]));
  return useGsap(window.gsap, plugins);
}

function compare(a, b) {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
  }
  return 0;
}
