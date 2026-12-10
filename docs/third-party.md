# Using Osmo and other components

The system is meant to sit alongside other motion code, not replace it.

## Why they don't clash

- **One GSAP.** Osmo components (and most Webflow snippets) use the global `gsap`. This system reuses that same instance and only adds plugins that are missing. Load the component's GSAP tags first, then `motion.js`.
- **Separate attributes.** The system only touches `[data-motion]`. Osmo's own `data-*` attributes are never read.
- **No global side effects.** It doesn't change `gsap.defaults()`, global ScrollTrigger config or `lagSmoothing` (except with Lenis switched on, which sets it the way Lenis needs).

## Making a component feel like the rest of the site

Paste the component as it is, then bring its timing in line with the tokens so it doesn't feel like a different hand:

- Entrance eases → `expo.out` or the site's custom ease.
- Durations → the nearest token.
- Staggers → `tight` or `loose`.

Keep its structure and logic as the author wrote it. Only retune timing.

## Turning a component into a recipe

If a component is used on several sites, wrap it as a recipe so it's switched on with `data-motion="name"` and reads the tokens. See "Writing a recipe" in [recipes.md](recipes.md). Keep a link to the original in a comment.

## Smooth scroll

If a component brings its own Lenis, don't also set `data-motion-lenis`. The system sees `window.lenis` and leaves it alone.
