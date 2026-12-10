/* ==========================================================================
   DemandFlow Motion: the glue
   --------------------------------------------------------------------------
   Finds every [data-motion] element in <body>, hands it to its recipe (plain
   GSAP), and decides when the result plays. Everything else on the page,
   including other GSAP code, Osmo components and Webflow Interactions, is
   left alone.
   ========================================================================== */

import { ensureGsap, useGsap, getGsap } from "./core/gsap.js";
import { buildTokens, resolveToken } from "./core/tokens.js";
import { attr, disabledHere, isDebug, log, ownedByWebflowIX, prefersReducedMotion } from "./core/env.js";
import { finish, playOnLoad, playOnScroll, sequence, splitAnimation } from "./core/play.js";
import { initLenis } from "./core/lenis.js";

import fade from "./recipes/fade.js";
import slideUp from "./recipes/slide-up.js";
import { childrenFade, childrenSlideUp, childrenClip } from "./recipes/children.js";
import { words, lines } from "./recipes/text.js";
import intro from "./recipes/intro.js";
import clipScale from "./recipes/clip-scale.js";
import imageReveal from "./recipes/image-reveal.js";
import parallax from "./recipes/parallax.js";
import counter from "./recipes/counter.js";
import magnetic from "./recipes/magnetic.js";
import sheen from "./recipes/sheen.js";

export const recipes = {
  fade,
  "slide-up": slideUp,
  "children-fade": childrenFade,
  "children-slide-up": childrenSlideUp,
  "children-clip": childrenClip,
  words,
  lines,
  intro,
  "clip-scale": clipScale,
  "image-reveal": imageReveal,
  parallax,
  counter,
  magnetic,
  sheen,
};

// Recipes that need SplitText.
const NEEDS_SPLIT = new Set(["words", "lines", "intro"]);

let ctx = null;
let stopLenis = null;

const html = () => document.documentElement;
const reveal = () => html().classList.remove("motion-loading");

const inView = (el) => {
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight && r.bottom > 0;
};

/**
 * Start the system.
 * @param {object}  [options]
 * @param {Element} [options.root]    only look inside this element (default <body>)
 * @param {object}  [options.gsap]    { gsap, ScrollTrigger, SplitText, CustomEase? } for bundled projects.
 *                                    When given, nothing is ever loaded from a CDN.
 * @param {Function}[options.lenis]   the Lenis class, for bundled projects using data-motion-lenis
 * @param {object}  [options.tokens]  token overrides for this site
 */
export async function init({ root, gsap: provided, lenis: Lenis, tokens: overrides } = {}) {
  const scope = root || document.body;
  const elements = [...scope.querySelectorAll("[data-motion]")];
  const shownEarly = [];

  try {
    if (isDebug()) html().classList.add("motion-debug");

    if (prefersReducedMotion()) {
      log("reduced motion is on, showing content without animation");
      return;
    }

    // Elements that won't animate here are shown straight away, not after the
    // fonts wait, so they never pop in late.
    for (const el of elements) {
      if (disabledHere(el) || ownedByWebflowIX(el)) {
        el.style.visibility = "visible";
        shownEarly.push(el);
      }
    }

    const tokens = buildTokens({ ...(window.motionTokens || {}), ...(overrides || {}) });
    const hasCustomEases = Object.keys(tokens.customEases).length > 0;

    let g;
    if (provided) {
      const { gsap, ...plugins } = provided;
      g = useGsap(gsap, plugins);
    } else {
      g = await ensureGsap(["ScrollTrigger", "SplitText", ...(hasCustomEases ? ["CustomEase"] : [])]);
    }

    if (hasCustomEases && g.CustomEase) {
      for (const [name, path] of Object.entries(tokens.customEases)) g.CustomEase.create(name, path);
    }

    // Text is split against real webfont metrics.
    await document.fonts.ready;
    stopLenis = await initLenis(g, { Lenis, allowCdn: !provided });

    // If the 2.5s fallback already showed the page (or the head snippet is
    // missing), anything on screen finishes in place instead of hiding again.
    const lateStart = !html().classList.contains("motion-loading");
    if (lateStart) log("started after content was shown; on-screen elements won't re-hide");

    const siteRecipes = window.motionRecipes || {};
    ctx = g.gsap.context(() => {});

    ctx.add(() => {
      for (const el of elements) {
        const name = el.getAttribute("data-motion");
        const recipe = siteRecipes[name] || recipes[name];

        if (!recipe) {
          console.warn(`[motion] no recipe called "${name}"`, el);
          continue;
        }
        if (ownedByWebflowIX(el)) {
          log("skipped, Webflow Interactions own this element", el);
          continue;
        }
        if (disabledHere(el)) continue;
        if (NEEDS_SPLIT.has(name) && !g.SplitText) {
          console.warn(`[motion] "${name}" needs SplitText, which wasn't passed to init()`, el);
          continue;
        }

        const m = {
          ...g,
          tokens,
          attr,
          // A data-motion-<name> value, read as a token, a number or a raw GSAP value.
          option: (optName, group, fallback) =>
            resolveToken(tokens, group, attr(el, optName), resolveToken(tokens, group, fallback, fallback)),
          split: (target, config, build) => splitAnimation(target, config, build, g, ctx),
          sequence: (parts) => sequence(parts, g),
          onCleanup: (fn) => ctx.add(() => fn),
        };

        try {
          const animation = recipe(el, m);
          if (!animation) continue; // self-managed (parallax, magnetic)

          const delay = parseFloat(attr(el, "delay", "0")) || 0;
          const onLoad = attr(el, "on") === "load";

          if (lateStart && inView(el)) finish(animation);

          if (onLoad) {
            if (!(lateStart && inView(el))) playOnLoad(animation, tokens.loadDelay + delay, g);
          } else {
            playOnScroll(el, animation, attr(el, "start", tokens.scrollStart), delay, g);
          }

          log(name, el);
        } catch (error) {
          console.error(`[motion] "${name}" failed`, error, el);
        }
      }
    });

    g.ScrollTrigger.refresh();
  } catch (error) {
    console.error(error);
  } finally {
    // Whatever happens, content is never left hidden.
    reveal();
    for (const el of shownEarly) el.style.removeProperty("visibility");
  }
}

// Undo everything this system did: splits, tweens, triggers, listeners, Lenis.
// Use before re-running init() after a client-side page swap.
export function destroy() {
  ctx?.revert();
  ctx = null;
  stopLenis?.();
  stopLenis = null;
}

export { getGsap };
