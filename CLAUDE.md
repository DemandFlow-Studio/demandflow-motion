# Working on this repo

This is DemandFlow Motion: principles (MOTION.md), tokens, plain-GSAP recipes and a Claude Code plugin.

- **MOTION.md is owned by its maintainer.** Don't add, reword or remove principles unless asked. Suggest changes instead.
- **Recipes stay plain GSAP.** One short function per file, readable without knowing the rest of the system. No framework, no build-time magic.
- **Never bundle GSAP or Lenis** into `dist/`. The system reuses the page's copy or loads one.
- **Tokens over numbers.** New recipes read eases, durations and staggers from tokens.
- **`v1` is a promise.** Live sites load `/v1/`. Don't rename attributes or change recipe behaviour in a breaking way. That needs `v2`.
- **Test in a browser** with `demo/`: with and without page GSAP, reduced motion, a missing script (content must still show), no flash under CPU throttling (dev and build), and a page transition to `demo/page-2.html`.
- **Anything needed at first paint goes in `public/head.html`**, never only in `motion.css`.
- Element targeting is by `data-*` attributes, never classes.
