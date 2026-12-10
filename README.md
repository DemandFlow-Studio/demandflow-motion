# DemandFlow Motion

A way to add considered, premium motion to any site: Webflow, Astro or plain HTML. It's a set of opinions ([MOTION.md](MOTION.md)), timing tokens, and plain GSAP recipes you switch on with `data-motion` attributes. Claude Code commands then do a full motion pass on a site.

**It's a system, not a framework.** Recipes are short, readable GSAP functions. Nothing takes over the page: existing GSAP code, Osmo components, Webflow Interactions and inline embeds keep working, and removing two tags removes all of it.

- [MOTION.md](MOTION.md): the principles. Read first.
- [docs/recipes.md](docs/recipes.md): every `data-motion` value and option.
- [docs/install.md](docs/install.md): adding it to Webflow, Astro or HTML.
- [docs/third-party.md](docs/third-party.md): using Osmo and other components alongside it.
- [docs/claude-code.md](docs/claude-code.md): `/motion-audit`, `/motion-pass`, `/motion-add`.

## Quick start (Webflow)

**Site settings → Custom code → Head:** paste the head snippet, [public/head.html](public/head.html), inline. It goes on every page: it hides `[data-motion]` until ready and turns on page transitions.

**Footer (after any GSAP the site already loads):**

```html
<script src="https://demandflow-motion.pages.dev/v1/motion.js"></script>
```

Then add attributes in the Designer:

```html
<div data-motion="intro">
  <h2>Heading rises word by word</h2>
  <p>The paragraph follows, line by line.</p>
</div>
<div data-motion="children-slide-up">…service rows…</div>
<a data-motion="magnetic" href="/contact">Book a call</a>
```

Page transitions are on as soon as the head snippet is on every page.

## How it behaves

- **GSAP:** reuses the page's GSAP if there is one and loads only missing plugins, at the same version. If there's no GSAP, it loads one. It never adds a second copy.
- **No flash, no lock-in:** the inline head snippet hides `[data-motion]` only until setup finishes, never for more than 2.5s. If the script fails, content still shows. If setup runs late, anything already on screen finishes in place rather than hiding again.
- **Reduced motion:** nothing animates, content shows as is.
- **Webflow Interactions:** elements with `data-w-id` are skipped.
- **Lenis:** off unless `<html data-motion-lenis>`.
- **Debug:** add `?motion-debug` to any URL to outline every animated element with its recipe name.

## Tuning a site

Timing lives in tokens ([src/core/tokens.js](src/core/tokens.js)). Override per site without forking:

```html
<script>window.motionTokens = { duration: { md: 0.9 }, loadDelay: 0.5 }</script>
```

Site-specific recipes register the same way and are used like built-in ones:

```html
<script>
  window.motionRecipes = {
    "hero-sequence": (el, m) => m.gsap.timeline({ paused: true }).from(el.children, { yPercent: 100, stagger: m.tokens.stagger.tight, ease: m.tokens.ease.out })
  };
</script>
```

## Developing this repo

```bash
npm install
npm run dev     # open /demo/
npm run build   # dist/v1/ (motion.js, head.html, motion.css) + the npm tarball
```

Cloudflare Pages builds and deploys every push to `main` (project `demandflow-motion`, build command `npm run build`, output directory `dist`), so files are served from `https://demandflow-motion.pages.dev/v1/`. `v1` stays backwards compatible. A breaking change ships as `v2` so live sites never change under anyone.
