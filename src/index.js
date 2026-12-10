/* ==========================================================================
   DemandFlow Motion: the glue
   --------------------------------------------------------------------------
   Finds every [data-motion] element, hands it to its recipe (plain GSAP),
   and decides when the result plays. Everything else on the page, including
   other GSAP code, Osmo components and Webflow Interactions, is left alone.
   ========================================================================== */

import { ensureGsap, useGsap, getGsap } from "./core/gsap.js";
import { buildTokens, resolveToken } from "./core/tokens.js";
import { attr, disabledHere, isDebug, log, ownedByWebflowIX, prefersReducedMotion } from "./core/env.js";
import { playOnLoad, playOnScroll, splitAnimation } from "./core/play.js";
import { initLenis } from "./core/lenis.js";

import fade from "./recipes/fade.js";
import slideUp from "./recipes/slide-up.js";
import { childrenFade, childrenSlideUp } from "./recipes/children.js";
import { words, lines } from "./recipes/text.js";
import clipScale from "./recipes/clip-scale.js";
import parallax from "./recipes/parallax.js";
import counter from "./recipes/counter.js";

export const recipes = {
  fade,
  "slide-up": slideUp,
  "children-fade": childrenFade,
  "children-slide-up": childrenSlideUp,
  words,
  lines,
  "clip-scale": clipScale,
  parallax,
  counter,
};

let ctx = null;
let stopLenis = null;

const html = () => document.documentElement;
const reveal = () => html().classList.remove("motion-loading");

/**
 * Start the system.
 * @param {object}  [options]
 * @param {Element} [options.root=document]  only look inside this element
 * @param {object}  [options.gsap]           { gsap, ScrollTrigger, SplitText, CustomEase? } for bundled projects
 * @param {object}  [options.tokens]         token overrides for this site
 */
export async function init({ root = document, gsap: provided, tokens: overrides } = {}) {
  try {
    if (isDebug()) html().classList.add("motion-debug");

    if (prefersReducedMotion()) {
      log("reduced motion is on, showing content without animation");
      return;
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
    stopLenis = await initLenis(g);

    const siteRecipes = window.motionRecipes || {};

    ctx = g.gsap.context(() => {
      root.querySelectorAll("[data-motion]").forEach((el) => {
        const name = el.getAttribute("data-motion");
        const recipe = siteRecipes[name] || recipes[name];

        if (!recipe) return console.warn(`[motion] no recipe called "${name}"`, el);
        if (ownedByWebflowIX(el)) return log(`skipped, Webflow Interactions own this element`, el);
        if (disabledHere(el)) return;

        const m = {
          ...g,
          tokens,
          attr,
          // A data-motion-<name> value, read as a token, a number or a raw GSAP value.
          option: (optName, group, fallback) =>
            resolveToken(tokens, group, attr(el, optName), resolveToken(tokens, group, fallback, fallback)),
          split: (target, config, build) => splitAnimation(target, config, build, g),
        };

        const animation = recipe(el, m);
        if (!animation) return; // self-managed (e.g. parallax)

        const delay = parseFloat(attr(el, "delay", "0")) || 0;

        if (attr(el, "on") === "load") {
          playOnLoad(animation, tokens.loadDelay + delay, g);
        } else {
          const start = attr(el, "start", tokens.scrollStart);
          const play = delay ? { play: () => g.gsap.delayedCall(delay, () => animation.play()), pause: (t) => animation.pause(t) } : animation;
          playOnScroll(el, play, start, g);
        }

        log(name, el);
      });
    }, root === document ? undefined : root);

    g.ScrollTrigger.refresh();
  } catch (error) {
    console.error(error);
  } finally {
    // Whatever happens, content is never left hidden.
    reveal();
  }
}

// Undo everything this system did: splits, tweens, triggers, Lenis.
// Use before re-running init() after a client-side page swap.
export function destroy() {
  ctx?.revert();
  ctx = null;
  stopLenis?.();
  stopLenis = null;
}

export { getGsap };
