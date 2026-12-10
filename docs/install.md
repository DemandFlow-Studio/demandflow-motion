# Installing on a site

Every site falls into one of three situations. `/motion-audit` tells you which.

All three need the **head snippet**, pasted inline into `<head>` on **every page**. In a repo build that means the shared layout. In Webflow it's Site settings → Custom code → Head. Do this even if motion is only used on one page. It holds two things that must exist at first paint on every page:

- the rule that hides `[data-motion]` until it's ready (no flash), and
- the View Transitions opt-in. A page transition only runs when **both** pages opt in.

The snippet is [public/head.html](../public/head.html), also served at `https://demandflow-motion.pages.dev/v1/head.html`. Copy it, don't link it: a `<link>`ed or JS-imported stylesheet can arrive after first paint.

## A. Repo build (Astro, Vite, plain HTML in a repo)

Install from the release tarball (not a git dependency, so it works where npm blocks git installs):

```bash
npm install https://demandflow-motion.pages.dev/demandflow-motion-1.1.0.tgz gsap
```

Head snippet in the shared layout. In Astro:

```astro
---
import motionHead from "demandflow-motion/head.html?raw";
---
<head>
  <Fragment set:html={motionHead} />
  …
</head>
```

Start it once, client-side, passing in your own GSAP. In this mode nothing is ever loaded from a CDN, so it's safe under a `script-src 'self'` policy:

```js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { init } from "demandflow-motion";
import "demandflow-motion/motion.css"; // optional: only the ?motion-debug overlay

init({ gsap: { gsap, ScrollTrigger, SplitText } });
// With smooth scroll (<html data-motion-lenis>): import Lenis from "lenis"; init({ gsap: {…}, lenis: Lenis })
```

Site-specific motion goes in the project's own code: recipes through `window.motionRecipes`, or plain GSAP.

**Astro view transitions / Barba / swapped content:** call `destroy()` before the swap and `init()` after. Plain multi-page Astro needs nothing: every navigation is a fresh load, and the head snippet handles the transition.

## B. Webflow with an external `main.js` (Cloudflare Pages pipeline)

1. Head: the head snippet.
2. Footer: `motion.js` **after** the site's GSAP CDN tags, if it has them.
3. Custom moments go in the existing repo as their own module, not inside `motion.js`.

## C. Webflow with only embeds

Same as B, added site-wide. Don't edit existing embeds. Small site-specific recipes can go in one site-wide embed through `window.motionRecipes`.

## The footer tag (B and C)

```html
<script src="https://demandflow-motion.pages.dev/v1/motion.js"></script>
```

Optional, before it:

```html
<link rel="stylesheet" href="https://demandflow-motion.pages.dev/v1/motion.css"> <!-- ?motion-debug overlay only -->
<script>
  window.motionTokens = { loadDelay: 0.5 };   // per-site tuning
  window.motionRecipes = { /* site recipes */ };
</script>
```

On `<html>`: `data-motion-lenis` (smooth scroll), `data-motion-transition="mask"` (masked page transition), `data-motion-manual` (don't auto-start; call `dfMotion.init()` yourself).

## Removing it

Delete the snippet and the tag. Content shows as normal, with the `data-motion` attributes doing nothing.
