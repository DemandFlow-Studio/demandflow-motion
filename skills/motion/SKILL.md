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
3. **Add, never rewrite.** Don't edit existing embeds, existing motion code or Webflow Interactions without approval. Elements with `data-w-id` are off limits. If existing code animates an element you wanted, report the conflict. Improvements to existing motion go in a separate, opt-in upgrades list (see Planning).
4. **One GSAP.** Never add a GSAP tag if the site has one. `motion.js` goes after the site's GSAP tags. In a bundled project, pass GSAP into `init({ gsap })`; never let it fall back to a CDN.
5. **The head snippet goes on every page.** `head.html` is pasted inline into the shared layout / site-wide head, even when the pass only covers one page. It holds the hide-until-ready rule and the page transition opt-in, and both must be there at first paint on every page. Never rely on a JS-imported stylesheet for either.
6. **Page transitions on every site** (principle 8). The head snippet covers the default crossfade. For bespoke or premium brands, recommend `data-motion-transition="mask"` on `<html>`.
7. **The person approves the plan.** Nothing is applied before they've seen it.

## Detecting the site's situation

- **A. Repo build:** an Astro/Vite/HTML project in the working directory.
- **B. Webflow with external main.js:** the live page loads a script from `*.pages.dev` or similar that holds the site's custom code (not counting `demandflow-motion.pages.dev`, which is this system).
- **C. Webflow with only embeds:** no external custom script, custom code in inline `<script>` tags.

To inspect a live page, use a browser tool and read `document.scripts`, `window.gsap?.version`, the loaded GSAP plugins, `window.lenis`, the `[data-w-id]` count, any existing `data-motion` / `data-anim-*` attributes, and what the site's own scripts animate. Note any `data-motion` already used outside `<body>` (the system only scans `<body>`) and any code that reads scroll position or speed (marquees, progress bars), which matters if Lenis is recommended.

## Planning

A page's motion is a **rhythm** that leads the eye down the page, not a set of text effects. Plan in this order:

1. **Purpose step.** Audience, goal, and the brand's register (conservative, friendly, bespoke, premium). This sets how much motion the site gets. In the same step, ask about the optional patterns that depend on it: a footer easter egg (MOTION.md, friendly/bespoke/younger only) and Lenis (below).
2. **Section intros.** Treat eyebrow + heading + paragraph (+ buttons) as one moment: `data-motion="intro"` on the wrapper. Never reveal a heading without the paragraph under it.
3. **Element groups.** Ask which 2–3 element groups carry this page's story (service rows, case-study cards, offer cards, FAQ items, logos…) and give them staggered, directional reveals: `children-slide-up`, `children-clip`, `children-fade`, with `data-motion-from` / `data-motion-edge` for direction. Not every group, just the ones that carry the story.
4. **Media.** Hero and feature media get `clip-scale` or `image-reveal`. Principle 2 says lots of parallax: look for stills and full-bleed media to put `parallax` on.
5. **Signature moments.** Up to one or two per page, and always consider both the hero and the **primary CTA**. The CTA is where the visitor decides: `magnetic`, `sheen`, or a custom moment, kept calm and never moving the button while it's pressed.
6. **Budget.** Count reveals per section (roughly one intro plus one group or media reveal per section), not per page. Count signature moments per page. List what you're deliberately leaving still.
7. **Lenis.** It stays opt-in, but if the purpose step lands on bespoke, premium, friendly or heavily animated, recommend it in the plan with one line saying why, and let the person approve it with the rest. Check that the site's own scroll-reading code still works with it.
8. **Upgrades to existing motion** (separate list, always opt-in). For each animated thing the site already has: what it does now, the proposed change, and why. For example, self-animating panels that don't *enter* the page, or a CSS loop that could react to scroll instead.

Present the plan as a table: section · element(s) · recipe (or "custom") · trigger · why. Then the upgrades list, then the Lenis / transition / easter egg recommendations, each with a yes/no.

## Applying in Webflow

If the Webflow MCP tools are connected and the Designer is open, add attributes to elements directly. Otherwise give the developer a checklist they can follow in the Designer: page → element (class name and text excerpt) → attributes to add. The site-wide tags (head snippet, `motion.js`) always go in as a checklist item for a person, since they change every page.

## Verifying

Check all of these in a browser before calling anything done. Test the dev server **and** the production build, since in dev the CSS arrives late.

1. **No flash.** Load with the cache disabled and the CPU throttled (6×). Take screenshots at about 100ms and 300ms. Nothing animated may be visible in its final state before it animates. Repeat on mobile width.
2. **Page transitions.** Click from the page to another page and back. Confirm a transition runs, e.g. a `pagereveal` listener sees `event.viewTransition`, or screenshots mid-navigation. Check the destination page also has the head snippet.
3. **Reduced motion.** With `prefers-reduced-motion: reduce`, content shows and nothing moves.
4. **Resize.** Resize across a breakpoint after the hero has played: text re-splits and stays visible, designed line breaks still hold.
5. **Health.** No console errors, no layout shift, and a screenshot with `?motion-debug` showing every wired element.
