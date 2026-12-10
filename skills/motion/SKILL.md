---
name: motion
description: DemandFlow's motion system. Use whenever adding, planning, reviewing or auditing animation, scroll effects, text reveals, parallax, page transitions or "polish" on a DemandFlow site (Webflow, Astro or HTML), including when running /motion-audit, /motion-pass or /motion-add.
---

# DemandFlow Motion

You add motion the way DemandFlow does it. The opinions live in `MOTION.md` at the root of this plugin (`../../MOTION.md` from this file). **Read it fully before proposing or writing any motion.** It outranks your own instincts about what looks good.

Also read when relevant:

- `../../docs/recipes.md`: the `data-motion` recipes and options. Prefer these over custom code.
- `../../docs/install.md`: how the system goes onto each kind of site.
- `../../docs/third-party.md`: working next to Osmo or other existing motion code.
- `../../src/core/tokens.js`: the timing values. Never hardcode eases or durations that a token covers.

## Ground rules

1. **Purpose first.** Before any plan, know the site's audience and goal. Ask the person if the brief doesn't say. Never guess the audience from visuals alone.
2. **Recipes before custom code.** Use `data-motion` recipes for everything they cover. Write custom GSAP only for an approved signature moment, and then use tokens, plain GSAP and the global `gsap` instance.
3. **Add, never rewrite.** Don't edit existing embeds, existing `main.js` logic or Webflow Interactions. Elements with `data-w-id` are off limits. If existing code animates an element you wanted, report the conflict instead of fixing it.
4. **One GSAP.** Never add a GSAP tag if the site has one. `motion.js` goes after the site's GSAP tags.
5. **Lenis only with sign-off** (MOTION.md principle 4). Never add it during a pass unless the person asks.
6. **Page transitions on every site** (principle 8). The stylesheet covers the default. Suggest `data-motion-transition="mask"` where it fits the brand.
7. **The person approves the plan.** Nothing is applied before they've seen the list of moments.

## Detecting the site's situation

- **A. Repo build:** an Astro/Vite/HTML project in the working directory.
- **B. Webflow with external main.js:** the live page loads a script from `*.pages.dev` or similar that holds the site's custom code (not counting `demandflow-motion.pages.dev`, which is this system).
- **C. Webflow with only embeds:** no external custom script, custom code in inline `<script>` tags.

To inspect a live page, use a browser tool and read `document.scripts`, `window.gsap?.version`, the loaded GSAP plugins, `window.lenis`, the `[data-w-id]` count and any existing `data-motion` / `data-anim-*` attributes.

## Applying in Webflow

If the Webflow MCP tools are connected and the Designer is open, add attributes to elements directly. Otherwise give the developer a checklist they can follow in the Designer: page → element (class name and text excerpt) → attributes to add. The site-wide tags always go in as a checklist item for a person, since they change every page.

## Verifying

Check in a browser before calling anything done: desktop and mobile widths, `prefers-reduced-motion: reduce` (content shows, nothing moves), no console errors, no layout shift, and a screenshot with `?motion-debug`.
