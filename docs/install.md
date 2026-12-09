# Installing on a site

Every site falls into one of three situations. `/motion-audit` tells you which.

## A. Repo build (Astro, Vite, plain HTML in a repo)

```bash
npm install github:DemandFlow-Studio/demandflow-motion gsap
```

```js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { init } from "demandflow-motion";
import "demandflow-motion/motion.css";

init({ gsap: { gsap, ScrollTrigger, SplitText } });
```

Add the head snippet (below) to the layout. Site-specific motion goes in the project's own `motion/` folder as recipes passed through `window.motionRecipes`, or as plain GSAP.

**Astro view transitions / Barba / swapped content:** call `destroy()` before the swap and `init()` after. Plain multi-page Astro needs nothing: every navigation is a fresh load, and `motion.css` handles the transition.

## B. Webflow with an external `main.js` (Cloudflare Pages pipeline)

1. Head: the snippet and stylesheet below.
2. Footer: `motion.js` **after** the site's GSAP CDN tags, if it has them.
3. Custom moments go in the existing repo as their own module, not inside `motion.js`.

## C. Webflow with only embeds

Same tags as B, added site-wide. Don't edit existing embeds. Small site-specific recipes can go in one site-wide embed through `window.motionRecipes`.

## The tags

Head:

```html
<script>document.documentElement.classList.add("motion-loading");setTimeout(function(){document.documentElement.classList.remove("motion-loading")},2500)</script>
<link rel="stylesheet" href="https://demandflow-studio.github.io/demandflow-motion/v1/motion.css">
```

Footer:

```html
<script src="https://demandflow-studio.github.io/demandflow-motion/v1/motion.js"></script>
```

Optional, before `motion.js`:

```html
<script>
  window.motionTokens = { loadDelay: 0.5 };   // per-site tuning
  window.motionRecipes = { /* site recipes */ };
</script>
```

On `<html>`: `data-motion-lenis` (smooth scroll, premium sites only), `data-motion-transition="mask"`, `data-motion-manual` (don't auto-start; call `dfMotion.init()` yourself).

## Removing it

Delete the tags. Content shows as normal, with the `data-motion` attributes doing nothing.
